import { INITIAL_CATALOG_DATA } from '../src/shared/seedData';
import type { CatalogData, ContactSubmission, ModerationStatus, PyqPaper, StudyNote } from '../src/shared/types';
import { StorageQuotaError, type ItemKind, type Repo, type ReviewQueue } from '../src/api/handler';

// Minimal D1 typings so the project needs no extra type package.
export interface D1Result<T = unknown> { results: T[]; meta?: { changes?: number } }
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = unknown>(): Promise<D1Result<T>>;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<D1Result>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<D1Result[]>;
}

const MAX_PER_KIND = { note: 2000, pyq: 2000, contact: 1000 } as const;
const CATALOG_TTL_MS = 30_000;

interface Row { json: string }

let catalogCache: { at: number; adsEnabled: boolean; catalog: CatalogData } | null = null;

export class D1Repo implements Repo {
  constructor(private readonly db: D1Database, private readonly adsEnabled: boolean) {}

  storageLabel(): string {
    return 'd1';
  }

  private seed(): CatalogData {
    const seed = JSON.parse(JSON.stringify(INITIAL_CATALOG_DATA)) as CatalogData;
    seed.settings.adsEnabled = this.adsEnabled;
    return seed;
  }

  private async rows<T>(sql: string, ...args: unknown[]): Promise<T[]> {
    const res = await this.db.prepare(sql).bind(...args).all<Row>();
    const out: T[] = [];
    for (const r of res.results) {
      try { out.push(JSON.parse(r.json) as T); } catch { /* skip corrupt row */ }
    }
    return out;
  }

  async publicCatalog(): Promise<CatalogData> {
    if (
      catalogCache &&
      catalogCache.adsEnabled === this.adsEnabled &&
      Date.now() - catalogCache.at < CATALOG_TTL_MS
    ) {
      return catalogCache.catalog;
    }
    const seed = this.seed();
    const [notes, pyqs] = await Promise.all([
      this.rows<StudyNote>("SELECT json FROM items WHERE kind='note' AND status='approved' ORDER BY created_at DESC"),
      this.rows<PyqPaper>("SELECT json FROM items WHERE kind='pyq' AND status='approved' ORDER BY created_at DESC"),
    ]);
    const known = new Set([...seed.notes.map((n) => n.id), ...seed.pyqs.map((p) => p.id)]);
    const catalog: CatalogData = {
      ...seed,
      notes: [...notes.filter((n) => !known.has(n.id)), ...seed.notes],
      pyqs: [...pyqs.filter((p) => !known.has(p.id)), ...seed.pyqs],
    };
    catalogCache = { at: Date.now(), adsEnabled: this.adsEnabled, catalog };
    return catalog;
  }

  private async insert(kind: ItemKind, item: { id: string }, status: string): Promise<void> {
    const count = await this.db.prepare('SELECT COUNT(*) AS n FROM items WHERE kind = ?').bind(kind).first<{ n: number }>();
    if ((count?.n ?? 0) >= MAX_PER_KIND[kind]) {
      throw new StorageQuotaError('Capacity for this content type is full. Existing content remains available; please try again later.');
    }
    await this.db
      .prepare('INSERT INTO items (id, kind, status, json, created_at) VALUES (?, ?, ?, ?, ?)')
      .bind(item.id, kind, status, JSON.stringify(item), new Date().toISOString())
      .run();
  }

  addNote(note: StudyNote) { return this.insert('note', note, note.status ?? 'pending'); }
  addPyq(pyq: PyqPaper) { return this.insert('pyq', pyq, pyq.status ?? 'pending'); }
  addContact(msg: ContactSubmission) { return this.insert('contact', msg, msg.status); }

  async reviewQueue(): Promise<ReviewQueue> {
    const [notes, pyqs, contacts] = await Promise.all([
      this.rows<StudyNote>("SELECT json FROM items WHERE kind='note' AND status='pending' ORDER BY created_at ASC"),
      this.rows<PyqPaper>("SELECT json FROM items WHERE kind='pyq' AND status='pending' ORDER BY created_at ASC"),
      this.rows<ContactSubmission>("SELECT json FROM items WHERE kind='contact' ORDER BY created_at DESC LIMIT 200"),
    ]);
    return { notes, pyqs, contacts };
  }

  async setStatus(kind: 'note' | 'pyq', id: string, status: ModerationStatus): Promise<boolean> {
    const row = await this.db.prepare('SELECT json FROM items WHERE id = ? AND kind = ?').bind(id, kind).first<Row>();
    if (!row) return false;
    const item = { ...JSON.parse(row.json), status };
    await this.db
      .prepare('UPDATE items SET status = ?, json = ? WHERE id = ?')
      .bind(status, JSON.stringify(item), id)
      .run();
    catalogCache = null;
    return true;
  }

  async setContactStatus(id: string, status: ContactSubmission['status']): Promise<boolean> {
    const row = await this.db.prepare("SELECT json FROM items WHERE id = ? AND kind = 'contact'").bind(id).first<Row>();
    if (!row) return false;
    await this.db
      .prepare('UPDATE items SET status = ?, json = ? WHERE id = ?')
      .bind(status, JSON.stringify({ ...JSON.parse(row.json), status }), id)
      .run();
    return true;
  }

  async remove(kind: ItemKind, id: string): Promise<boolean> {
    const res = await this.db.prepare('DELETE FROM items WHERE id = ? AND kind = ?').bind(id, kind).run();
    catalogCache = null;
    return (res.meta?.changes ?? 0) > 0;
  }

  /** Retention: delete messages and rejected submissions older than `days`. */
  async purgeOld(days: number): Promise<void> {
    const cutoff = new Date(Date.now() - days * 864e5).toISOString();
    await this.db
      .prepare("DELETE FROM items WHERE created_at < ? AND (kind = 'contact' OR status = 'rejected')")
      .bind(cutoff)
      .run();
  }
}
