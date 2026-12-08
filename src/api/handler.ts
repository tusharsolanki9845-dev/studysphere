/**
 * Runtime-neutral StudySphere API.
 * Uses only Web-standard Request/Response, so the same code runs inside the
 * Express server (Node) and inside a Cloudflare Worker.
 */
import type {
  CatalogData,
  ContactSubmission,
  ModerationStatus,
  PyqPaper,
  PyqSection,
  StudyNote,
} from '../shared/types';
import { searchCatalog } from './search';

export class StorageQuotaError extends Error {
  readonly code = 'FREE_QUOTA_REACHED';
  constructor(message: string) {
    super(message);
    this.name = 'StorageQuotaError';
  }
}

export type ItemKind = 'note' | 'pyq' | 'contact';

export interface ReviewQueue {
  notes: StudyNote[];
  pyqs: PyqPaper[];
  contacts: ContactSubmission[];
}

/** Storage contract implemented by the Node store and the Cloudflare D1 store. */
export interface Repo {
  /** Bundled catalog plus APPROVED community content only. */
  publicCatalog(): Promise<CatalogData>;
  addNote(note: StudyNote): Promise<void>;
  addPyq(pyq: PyqPaper): Promise<void>;
  addContact(msg: ContactSubmission): Promise<void>;
  /** Everything awaiting a human decision (pending items and unread messages). */
  reviewQueue(): Promise<ReviewQueue>;
  setStatus(kind: 'note' | 'pyq', id: string, status: ModerationStatus): Promise<boolean>;
  setContactStatus(id: string, status: ContactSubmission['status']): Promise<boolean>;
  remove(kind: ItemKind, id: string): Promise<boolean>;
  storageLabel(): string;
}

export interface ApiEnv {
  /** Enables /api/admin/* when set. Never exposed to the browser bundle. */
  adminToken?: string;
  /** Comma-separated exact origins allowed by CORS. Leave unset for same-origin deployments. */
  frontendOrigins?: string;
}

// ---------- helpers ----------

function cleanText(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function normalizeCompactText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, maxLen);
}

function validateSafeHttpUrl(raw: unknown): { valid: boolean; url?: string } {
  if (raw === undefined || raw === null || String(raw).trim() === '') return { valid: true };
  if (typeof raw !== 'string') return { valid: false };
  const trimmed = raw.trim();
  if (trimmed.length > 500) return { valid: false };
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return { valid: false };
    return { valid: true, url: parsed.toString() };
  } catch {
    return { valid: false };
  }
}

const VALID_CONTACT_CATEGORIES = new Set<ContactSubmission['category']>([
  'Resource Request',
  'Original Contribution',
  'Syllabus Correction',
  'Copyright Notice',
  'General',
]);
const VALID_NOTE_LICENSES = new Set<StudyNote['license']>(['CC BY-SA 4.0', 'CC BY 4.0']);
const VALID_PYQ_SESSIONS = new Set<PyqPaper['examSession']>(['Odd Semester', 'Even Semester']);
const VALID_PYQ_TYPES = new Set<PyqPaper['paperType']>([
  'End Semester',
  'Carry Over',
  'Original Practice Blueprint',
]);

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...SECURITY_HEADERS, ...headers },
  });
}

const fail = (status: number, error: string, extra: Record<string, unknown> = {}) =>
  json({ error, ...extra }, status);

// ---------- rate limiting (per runtime instance; add a WAF rule for hard limits) ----------

const buckets = new Map<string, { count: number; resetAt: number }>();

function rateLimited(name: string, ip: string, windowMs: number, max: number): number | null {
  const now = Date.now();
  if (buckets.size >= 5_000) {
    for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
    if (buckets.size >= 5_000) {
      const first = buckets.keys().next().value;
      if (first !== undefined) buckets.delete(first);
    }
  }
  const key = `${name}:${ip}`;
  const entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  if (entry.count >= max) return Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
  entry.count += 1;
  return null;
}

const LIMITS = {
  search: { windowMs: 60_000, max: 60, msg: 'Too many search requests in a short time. Please wait a few seconds and try again.' },
  upload: { windowMs: 15 * 60_000, max: 10, msg: 'Upload rate limit reached to protect free-tier resources. Please try again in a few minutes.' },
  contact: { windowMs: 15 * 60_000, max: 6, msg: 'Submission rate limit reached. Please wait a few minutes before sending another message.' },
  admin: { windowMs: 15 * 60_000, max: 60, msg: 'Too many admin requests. Please wait and try again.' },
} as const;

function limit(name: keyof typeof LIMITS, ip: string): Response | null {
  const l = LIMITS[name];
  const retry = rateLimited(name, ip, l.windowMs, l.max);
  if (retry === null) return null;
  const res = fail(429, l.msg);
  res.headers.set('Retry-After', String(retry));
  return res;
}

// ---------- admin auth ----------

async function digest(value: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
}

/** Constant-time comparison of SHA-256 digests, so token length and content do not leak via timing. */
async function tokenMatches(provided: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([digest(provided), digest(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function isAdmin(req: Request, env: ApiEnv): Promise<boolean> {
  const expected = env.adminToken?.trim();
  if (!expected || expected.length < 16) return false;
  const header = req.headers.get('Authorization') ?? '';
  const provided = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  return provided ? tokenMatches(provided, expected) : false;
}

// ---------- CORS ----------

function corsHeaders(req: Request, env: ApiEnv): Record<string, string> | null {
  const allowed = new Set(
    (env.frontendOrigins ?? '')
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean)
  );
  const origin = req.headers.get('Origin');
  if (!allowed.size || !origin) return {};
  if (!allowed.has(origin)) return null;
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
}

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const text = await req.text();
    if (text.length > 100_000) return null;
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

// ---------- main handler ----------

export async function handleApi(
  req: Request,
  repo: Repo,
  env: ApiEnv,
  clientIp: string
): Promise<Response> {
  const cors = corsHeaders(req, env);
  const hasPreflight = req.method === 'OPTIONS' && req.headers.get('Access-Control-Request-Method');
  if (cors === null) {
    return hasPreflight ? new Response(null, { status: 403 }) : withHeaders(await route(req, repo, env, clientIp), { Vary: 'Origin' });
  }
  if (hasPreflight) return new Response(null, { status: 204, headers: cors });
  return withHeaders(await route(req, repo, env, clientIp), cors);
}

function withHeaders(res: Response, headers: Record<string, string>): Response {
  for (const [k, v] of Object.entries(headers)) res.headers.set(k, v);
  return res;
}

async function route(req: Request, repo: Repo, env: ApiEnv, ip: string): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = req.method;

  try {
    if (method === 'GET' && path === '/api/health') {
      return json({ status: 'ok', service: 'StudySphere API', storage: repo.storageLabel() }, 200, {
        'Cache-Control': 'no-store',
      });
    }

    if (method === 'GET' && path === '/api/catalog') {
      const cache = url.searchParams.has('fresh')
        ? 'no-store'
        : 'public, max-age=60, stale-while-revalidate=300';
      return json(await repo.publicCatalog(), 200, { 'Cache-Control': cache });
    }

    if (method === 'GET' && path === '/api/search') {
      const limited = limit('search', ip);
      if (limited) return limited;
      const q = cleanText(url.searchParams.get('q'), 120).toLowerCase();
      const rawLimit = Number(url.searchParams.get('limit'));
      const rawPage = Number(url.searchParams.get('page'));
      const lim = Number.isInteger(rawLimit) && rawLimit >= 1 && rawLimit <= 50 ? rawLimit : 24;
      const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;
      const headers = { 'Cache-Control': 'public, max-age=30, stale-while-revalidate=120' };
      if (!q) return json({ query: '', results: [], total: 0, page, limit: lim }, 200, headers);
      return json(searchCatalog(await repo.publicCatalog(), q, page, lim), 200, headers);
    }

    const submit = path.match(/^\/api\/subjects\/([^/]+)\/(notes|pyqs)$/);
    if (method === 'POST' && submit) {
      const limited = limit('upload', ip);
      if (limited) return limited;
      const body = await readJson(req);
      if (!body) return fail(400, 'Request body must be valid JSON under 100 KB.');
      const code = cleanText(decodeURIComponent(submit[1]), 20).toUpperCase();
      const catalog = await repo.publicCatalog();
      const subject = catalog.subjects.find((s) => s.code.toUpperCase() === code);
      if (!subject) return fail(404, `Subject ${code} was not found.`);
      return submit[2] === 'notes' ? submitNote(repo, subject.code, subject.name, body) : submitPyq(repo, subject.code, body);
    }

    if (method === 'POST' && path === '/api/contact') {
      const limited = limit('contact', ip);
      if (limited) return limited;
      const body = await readJson(req);
      if (!body) return fail(400, 'Request body must be valid JSON under 100 KB.');
      return submitContact(repo, body);
    }

    if (path.startsWith('/api/admin')) return adminRoute(req, repo, env, ip, path, method);

    return fail(404, 'API endpoint not found.');
  } catch (err) {
    if (err instanceof StorageQuotaError) return fail(507, err.message, { code: err.code });
    console.error('API error:', err);
    return fail(500, 'Something went wrong. Existing data is intact.');
  }
}

// ---------- public submissions (always land as PENDING) ----------

const PENDING_MESSAGE =
  'Thank you! Your contribution was received and is waiting for review. It will appear on the site once an editor approves it.';

async function submitNote(repo: Repo, subjectCode: string, subjectName: string, body: Record<string, unknown>) {
  const title = cleanText(body.title, 160);
  const authorName = cleanText(body.authorName, 80);
  const license = cleanText(body.license, 40) as StudyNote['license'];
  const summary = cleanText(body.summary, 400);
  const contentMarkdown = normalizeCompactText(body.contentMarkdown, 25000);
  const unitNumber =
    body.unitNumber !== undefined && body.unitNumber !== '' && body.unitNumber !== null
      ? Number(body.unitNumber)
      : undefined;
  const urlCheck = validateSafeHttpUrl(body.resourceUrl);

  if (body.confirmedOriginal !== true)
    return fail(400, 'Please confirm that this note is original or openly licensed before uploading.');
  if (title.length < 4) return fail(400, 'Please provide a note title (at least 4 characters).');
  if (authorName.length < 2) return fail(400, 'Please provide an author or contributor name.');
  if (!VALID_NOTE_LICENSES.has(license)) return fail(400, 'Please select a valid open license.');
  if (unitNumber !== undefined && (!Number.isInteger(unitNumber) || unitNumber < 1 || unitNumber > 10))
    return fail(400, 'Unit number must be a valid integer between 1 and 10.');
  if (!urlCheck.valid) return fail(400, 'External resource URL must start with http:// or https://.');
  if (contentMarkdown.length < 20 && !urlCheck.url)
    return fail(400, 'Provide original study guide text (at least 20 characters) or a verified http(s) URL.');

  const note: StudyNote = {
    id: `note-${crypto.randomUUID()}`,
    title,
    subjectCode,
    unitNumber,
    authorName,
    license,
    summary: summary || `Original unit study guide for ${subjectCode} — ${subjectName}.`,
    contentMarkdown,
    resourceUrl: urlCheck.url,
    featured: false,
    publishedAt: new Date().toISOString().slice(0, 10),
    status: 'pending',
  };
  await repo.addNote(note);
  return json({ ok: true, id: note.id, title: note.title, status: 'pending', message: PENDING_MESSAGE }, 202);
}

async function submitPyq(repo: Repo, subjectCode: string, body: Record<string, unknown>) {
  const title = cleanText(body.title, 160);
  const examYear = Number(body.examYear);
  const examSession = cleanText(body.examSession, 30) as PyqPaper['examSession'];
  const paperType = cleanText(body.paperType, 40) as PyqPaper['paperType'];
  const authorNote = cleanText(body.authorNote, 400);
  const questionsText = normalizeCompactText(body.questionsText, 16000);
  const urlCheck = validateSafeHttpUrl(body.resourceUrl);

  if (body.confirmedOriginal !== true)
    return fail(400, 'Please confirm that this paper or blueprint is copyright-safe before uploading.');
  if (title.length < 4) return fail(400, 'Please provide a paper title (at least 4 characters).');
  if (!Number.isInteger(examYear) || examYear < 2015 || examYear > 2030)
    return fail(400, 'Exam year must be between 2015 and 2030.');
  if (!VALID_PYQ_SESSIONS.has(examSession) || !VALID_PYQ_TYPES.has(paperType))
    return fail(400, 'Please select a valid exam session and paper type.');
  if (!urlCheck.valid) return fail(400, 'External resource URL must start with http:// or https://.');
  if (paperType !== 'Original Practice Blueprint' && questionsText.trim())
    return fail(
      400,
      'Official End Semester / Carry Over papers may be linked to their official source, but their question text must not be copied here. Enter questions only for an original practice blueprint.'
    );
  if (questionsText.length < 15 && !urlCheck.url)
    return fail(400, 'Enter original practice questions or provide a verified http(s) paper URL.');

  const questions = questionsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 30)
    .map((line, idx) => ({ number: `Q${idx + 1}`, text: line.slice(0, 500), marks: 7 }));
  const sections: PyqSection[] | undefined = questions.length
    ? [{ name: 'Uploaded Questions', instruction: `Contributed practice / exam questions for ${subjectCode}.`, questions }]
    : undefined;

  const pyq: PyqPaper = {
    id: `pyq-${crypto.randomUUID()}`,
    title,
    subjectCode,
    examYear,
    examSession,
    paperType,
    authorNote: authorNote || `Contributed exam paper blueprint for ${subjectCode}.`,
    durationMinutes: 180,
    maxMarks: 70,
    sections,
    resourceUrl: urlCheck.url,
    featured: false,
    publishedAt: new Date().toISOString().slice(0, 10),
    status: 'pending',
  };
  await repo.addPyq(pyq);
  return json({ ok: true, id: pyq.id, title: pyq.title, status: 'pending', message: PENDING_MESSAGE }, 202);
}

async function submitContact(repo: Repo, body: Record<string, unknown>) {
  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 160);
  const category = cleanText(body.category, 60) as ContactSubmission['category'];
  const subjectContext = cleanText(body.subjectContext, 120);
  const message = normalizeCompactText(body.message, 2000);

  if (name.length < 2) return fail(400, 'Please provide your name (at least 2 characters).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, 'Please provide a valid email address.');
  if (!VALID_CONTACT_CATEGORIES.has(category)) return fail(400, 'Please select a valid inquiry category.');
  if (message.length < 10) return fail(400, 'Please enter a message of at least 10 characters.');

  const submission: ContactSubmission = {
    id: `msg-${crypto.randomUUID()}`,
    name,
    email,
    category,
    subjectContext: subjectContext || undefined,
    message,
    createdAt: new Date().toISOString(),
    status: 'new',
  };
  await repo.addContact(submission);
  return json(
    { ok: true, id: submission.id, message: 'Your message has been recorded for review by the StudySphere editorial team.' },
    201
  );
}

// ---------- admin ----------

async function adminRoute(req: Request, repo: Repo, env: ApiEnv, ip: string, path: string, method: string) {
  const noStore = { 'Cache-Control': 'no-store' };
  if (!env.adminToken?.trim()) return fail(404, 'Admin tools are not enabled on this server.');
  const limited = limit('admin', ip);
  if (limited) return limited;
  if (!(await isAdmin(req, env))) return json({ error: 'Unauthorized.' }, 401, { ...noStore, 'WWW-Authenticate': 'Bearer' });

  if (method === 'GET' && path === '/api/admin/submissions') {
    return json(await repo.reviewQueue(), 200, noStore);
  }

  if (method === 'POST' && path === '/api/admin/review') {
    const body = await readJson(req);
    const kind = body?.kind;
    const id = cleanText(body?.id, 80);
    const action = body?.action;
    if ((kind !== 'note' && kind !== 'pyq') || !id || !['approve', 'reject', 'delete'].includes(String(action)))
      return fail(400, 'Provide kind (note|pyq), id and action (approve|reject|delete).');
    const ok =
      action === 'delete'
        ? await repo.remove(kind, id)
        : await repo.setStatus(kind, id, action === 'approve' ? 'approved' : 'rejected');
    return ok ? json({ ok: true }, 200, noStore) : fail(404, 'That item was not found (it may be bundled content).');
  }

  if (method === 'POST' && path === '/api/admin/contact') {
    const body = await readJson(req);
    const id = cleanText(body?.id, 80);
    const action = body?.action;
    if (!id || (action !== 'reviewed' && action !== 'delete')) return fail(400, 'Provide id and action (reviewed|delete).');
    const ok = action === 'delete' ? await repo.remove('contact', id) : await repo.setContactStatus(id, 'reviewed');
    return ok ? json({ ok: true }, 200, noStore) : fail(404, 'Message not found.');
  }

  return fail(404, 'API endpoint not found.');
}
