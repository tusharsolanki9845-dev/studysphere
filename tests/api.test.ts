import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

process.env.TURSO_DATABASE_URL = '';
process.env.TURSO_AUTH_TOKEN = '';
process.chdir(fs.mkdtempSync(path.join(os.tmpdir(), 'studysphere-api-')));

const { handleApi } = await import('../src/api/handler');
const { catalogStore } = await import('../src/server/store');

const ADMIN = 'test-admin-token-123456';
const env = { adminToken: ADMIN };
const call = (method: string, url: string, body?: unknown, token?: string) =>
  handleApi(
    new Request(`http://x${url}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
    catalogStore,
    env,
    `ip-${Math.random()}`
  );

const code = catalogStore.getCatalog().subjects[0].code;
const note = {
  title: 'Moderation flow test note',
  authorName: 'Tester',
  license: 'CC BY 4.0',
  summary: 'x',
  contentMarkdown: 'Original content that is long enough to pass.',
  confirmedOriginal: true,
};

test('uploads are held as pending and hidden from the public catalog', async () => {
  const res = await call('POST', `/api/subjects/${code}/notes`, note);
  assert.equal(res.status, 202);
  const { id, status } = (await res.json()) as { id: string; status: string };
  assert.equal(status, 'pending');
  const catalog = (await (await call('GET', '/api/catalog')).json()) as { notes: Array<{ id: string }> };
  assert.ok(!catalog.notes.some((n) => n.id === id));
});

test('admin endpoints reject missing or wrong tokens', async () => {
  assert.equal((await call('GET', '/api/admin/submissions')).status, 401);
  assert.equal((await call('GET', '/api/admin/submissions', undefined, 'wrong-token-wrong-token')).status, 401);
});

test('approve publishes, reject keeps hidden, delete removes', async () => {
  const mk = async () =>
    ((await (await call('POST', `/api/subjects/${code}/notes`, note)).json()) as { id: string }).id;
  const visible = async (id: string) =>
    ((await (await call('GET', '/api/catalog')).json()) as { notes: Array<{ id: string }> }).notes.some((n) => n.id === id);

  const a = await mk();
  const b = await mk();
  const queue = (await (await call('GET', '/api/admin/submissions', undefined, ADMIN)).json()) as { notes: Array<{ id: string }> };
  assert.ok(queue.notes.some((n) => n.id === a));

  assert.equal((await call('POST', '/api/admin/review', { kind: 'note', id: a, action: 'approve' }, ADMIN)).status, 200);
  assert.equal((await call('POST', '/api/admin/review', { kind: 'note', id: b, action: 'reject' }, ADMIN)).status, 200);
  assert.equal(await visible(a), true);
  assert.equal(await visible(b), false);

  assert.equal((await call('POST', '/api/admin/review', { kind: 'note', id: a, action: 'delete' }, ADMIN)).status, 200);
  assert.equal(await visible(a), false);
});

test('bundled content cannot be altered through the review API', async () => {
  const bundled = catalogStore.getCatalog().notes.find((n) => n.status === undefined);
  if (!bundled) return;
  const res = await call('POST', '/api/admin/review', { kind: 'note', id: bundled.id, action: 'delete' }, ADMIN);
  assert.equal(res.status, 404);
});

test('admin API is disabled when no token is configured', async () => {
  const res = await handleApi(new Request('http://x/api/admin/submissions'), catalogStore, {}, 'ip');
  assert.equal(res.status, 404);
});

test('contact messages can be marked reviewed and deleted', async () => {
  const res = await call('POST', '/api/contact', {
    name: 'Tester',
    email: 'a@b.co',
    category: 'General',
    message: 'Hello this is a test message',
  });
  const { id } = (await res.json()) as { id: string };
  assert.equal((await call('POST', '/api/admin/contact', { id, action: 'reviewed' }, ADMIN)).status, 200);
  assert.equal((await call('POST', '/api/admin/contact', { id, action: 'delete' }, ADMIN)).status, 200);
  assert.equal((await call('POST', '/api/admin/contact', { id, action: 'delete' }, ADMIN)).status, 404);
});
