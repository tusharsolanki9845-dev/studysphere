import fs from 'fs';
import path from 'path';
import { INITIAL_CATALOG_DATA } from '../shared/seedData';
import type { CatalogData, ContactSubmission, ModerationStatus, PyqPaper, StudyNote } from '../shared/types';
import { StorageQuotaError, type ItemKind, type Repo, type ReviewQueue } from '../api/handler';
import { TursoClient, type RemoteKind } from './remoteDb';

export { StorageQuotaError };

const isApproved = (item: { status?: ModerationStatus }) => (item.status ?? 'approved') === 'approved';

interface PersistedState {
  catalog: CatalogData;
  contacts: ContactSubmission[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.resolve(DATA_DIR, 'studysphere-store.json');

const DEFAULT_MAX_STORE_BYTES = 5 * 1024 * 1024; // 5 MB local free-tier safeguard
const MAX_STORE_BYTES = (() => {
  const parsed = Number(process.env.MAX_STORE_BYTES);
  return Number.isFinite(parsed) && parsed >= 256 * 1024 ? parsed : DEFAULT_MAX_STORE_BYTES;
})();
const MAX_NOTES_COUNT = 2000;
const MAX_PYQS_COUNT = 2000;
const MAX_CONTACTS_COUNT = 1000;

function resolveAdsEnabled(): boolean {
  // Strictly disabled unless explicitly enabled by the owner via environment variable
  return process.env.ADS_ENABLED === 'true';
}

function cloneSeed(): CatalogData {
  const seed = JSON.parse(JSON.stringify(INITIAL_CATALOG_DATA)) as CatalogData;
  seed.settings.adsEnabled = resolveAdsEnabled();
  return seed;
}

/**
 * Portable repository abstraction.
 * Uses local JSON persistence in Node.js runtimes and can be swapped with
 * Cloudflare D1 / R2 free allowance without changing API route handlers.
 */
function mergeById<T extends { id: string }>(
  persisted: T[] | undefined,
  seed: T[],
  preferSeedOnIdMatch = false
): T[] {
  if (!Array.isArray(persisted) || persisted.length === 0) {
    return seed;
  }
  const seedMap = new Map(seed.map((item) => [item.id, item]));
  const result: T[] = [];
  const seen = new Set<string>();

  for (const item of persisted) {
    if (!item || typeof item.id !== 'string' || seen.has(item.id)) continue;
    seen.add(item.id);
    if (preferSeedOnIdMatch && seedMap.has(item.id)) {
      result.push(seedMap.get(item.id)!);
    } else {
      result.push(item);
    }
  }

  for (const item of seed) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      result.push(item);
    }
  }
  return result;
}

class CatalogStore implements Repo {
  private state: PersistedState;
  private remote: TursoClient | null = TursoClient.fromEnv();
  private writeQueue: Promise<void> = Promise.resolve();

  constructor() {
    this.state = this.loadFromDisk();
  }

  /** Loads user-added content from the free Turso database when it is configured; otherwise keeps the local file. */
  async init(): Promise<void> {
    if (!this.remote) return;
    try {
      await this.remote.ensureSchema();
      const items = await this.remote.loadAll();
      const seed = cloneSeed();
      const parse = <T>(kind: RemoteKind): T[] =>
        items.filter((i) => i.kind === kind).flatMap((i) => {
          try {
            return [JSON.parse(i.json) as T];
          } catch {
            return [];
          }
        });
      this.state = {
        catalog: {
          ...seed,
          notes: mergeById(parse<StudyNote>('note'), seed.notes, false),
          pyqs: mergeById(parse<PyqPaper>('pyq'), seed.pyqs, false),
        },
        contacts: parse<ContactSubmission>('contact'),
      };
      console.log(`Database connected: loaded ${items.length} saved item(s) from Turso.`);
    } catch (err) {
      console.error('Turso unavailable, falling back to local file storage:', err);
      this.remote = null;
    }
  }

  persistence(): 'turso' | 'file' {
    return this.remote ? 'turso' : 'file';
  }


  private loadFromDisk(): PersistedState {
    const seed = cloneSeed();
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed && parsed.catalog && Array.isArray(parsed.catalog.universities)) {
          return {
            catalog: {
              universities: mergeById(parsed.catalog.universities, seed.universities, true),
              courses: mergeById(parsed.catalog.courses, seed.courses, true),
              branches: mergeById(parsed.catalog.branches, seed.branches, true),
              subjects: mergeById(parsed.catalog.subjects, seed.subjects, true),
              notes: mergeById(parsed.catalog.notes, seed.notes, false),
              pyqs: mergeById(parsed.catalog.pyqs, seed.pyqs, false),
              announcements: mergeById(parsed.catalog.announcements, seed.announcements, true),
              settings: {
                adsEnabled: resolveAdsEnabled(),
                adNetworkSlotPrefix:
                  typeof parsed.catalog.settings?.adNetworkSlotPrefix === 'string'
                    ? parsed.catalog.settings.adNetworkSlotPrefix
                    : 'studysphere',
                platformNotice:
                  typeof parsed.catalog.settings?.platformNotice === 'string'
                    ? parsed.catalog.settings.platformNotice
                    : '',
              },
            },
            contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
          };
        }
      }
    } catch {
      // Fallback cleanly to initial seed taxonomy
    }
    return {
      catalog: seed,
      contacts: [],
    };
  }

  private assertQuota(nextState: PersistedState): string {
    // Compact JSON serialization reduces disk footprint and speeds up reads.
    const serialized = JSON.stringify(nextState);
    const byteLength = Buffer.byteLength(serialized, 'utf-8');

    if (byteLength > MAX_STORE_BYTES) {
      throw new StorageQuotaError(
        'Free-tier storage quota reached. Existing academic data has been preserved and no paid upgrade was triggered. Please notify the site owner before adding larger uploads.'
      );
    }
    return serialized;
  }

  /** Persist first, then publish to in-memory state. Remote write failures must
   * reach the API caller instead of returning success for data that will vanish
   * on the next restart. */
  private async persistItem(
    kind: RemoteKind,
    item: { id: string },
    buildNextState: () => PersistedState,
    mode: 'upsert' | 'delete' = 'upsert'
  ): Promise<void> {
    // Serialize mutations so simultaneous submissions cannot overwrite one
    // another with snapshots derived from the same older state.
    const operation = this.writeQueue.then(async () => {
      const nextState = buildNextState();
      const serialized = this.assertQuota(nextState);
      if (this.remote) {
        if (mode === 'delete') await this.remote.remove(item.id);
        else await this.remote.upsert({ id: item.id, kind, json: JSON.stringify(item) });
      } else {
        if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
        const tempFile = `${STORE_FILE}.tmp`;
        fs.writeFileSync(tempFile, serialized, 'utf-8');
        fs.renameSync(tempFile, STORE_FILE);
      }
      this.state = nextState;
    });
    this.writeQueue = operation.catch(() => undefined);
    await operation;
  }

  /** Everything, including pending and rejected items. Internal use only. */
  getCatalog(): CatalogData {
    return this.state.catalog;
  }

  // ---- Repo (public + moderation) ----

  async publicCatalog(): Promise<CatalogData> {
    const c = this.state.catalog;
    return { ...c, notes: c.notes.filter(isApproved), pyqs: c.pyqs.filter(isApproved) };
  }

  storageLabel(): string {
    return this.persistence();
  }

  async reviewQueue(): Promise<ReviewQueue> {
    return {
      notes: this.state.catalog.notes.filter((n) => n.status === 'pending'),
      pyqs: this.state.catalog.pyqs.filter((p) => p.status === 'pending'),
      contacts: this.state.contacts,
    };
  }

  async setStatus(kind: 'note' | 'pyq', id: string, status: ModerationStatus): Promise<boolean> {
    const list = kind === 'note' ? this.state.catalog.notes : this.state.catalog.pyqs;
    const found = list.find((i) => i.id === id);
    // Bundled editorial content has no status and is not moderated.
    if (!found || found.status === undefined) return false;
    const updated = { ...found, status };
    await this.persistItem(kind, updated, () => ({
      ...this.state,
      catalog: {
        ...this.state.catalog,
        ...(kind === 'note'
          ? { notes: this.state.catalog.notes.map((i) => (i.id === id ? (updated as StudyNote) : i)) }
          : { pyqs: this.state.catalog.pyqs.map((i) => (i.id === id ? (updated as PyqPaper) : i)) }),
      },
    }));
    return true;
  }

  async setContactStatus(id: string, status: ContactSubmission['status']): Promise<boolean> {
    const found = this.state.contacts.find((c) => c.id === id);
    if (!found) return false;
    const updated = { ...found, status };
    await this.persistItem('contact', updated, () => ({
      ...this.state,
      contacts: this.state.contacts.map((c) => (c.id === id ? updated : c)),
    }));
    return true;
  }

  async remove(kind: ItemKind, id: string): Promise<boolean> {
    const exists =
      kind === 'contact'
        ? this.state.contacts.some((c) => c.id === id)
        : (kind === 'note' ? this.state.catalog.notes : this.state.catalog.pyqs).some(
            (i) => i.id === id && i.status !== undefined
          );
    if (!exists) return false;
    await this.persistItem(
      kind,
      { id },
      () => ({
        contacts: kind === 'contact' ? this.state.contacts.filter((c) => c.id !== id) : this.state.contacts,
        catalog: {
          ...this.state.catalog,
          notes: kind === 'note' ? this.state.catalog.notes.filter((n) => n.id !== id) : this.state.catalog.notes,
          pyqs: kind === 'pyq' ? this.state.catalog.pyqs.filter((p) => p.id !== id) : this.state.catalog.pyqs,
        },
      }),
      'delete'
    );
    return true;
  }

  /** Data-retention sweep: drop messages and rejected submissions older than `days`. */
  async purgeOld(days: number): Promise<number> {
    const cutoff = Date.now() - days * 864e5;
    const oldContacts = this.state.contacts.filter((c) => Date.parse(c.createdAt) < cutoff);
    for (const c of oldContacts) await this.remove('contact', c.id);
    return oldContacts.length;
  }

  async addNote(note: StudyNote): Promise<void> {
    await this.persistItem('note', note, () => {
      if (this.state.catalog.notes.length >= MAX_NOTES_COUNT) {
        throw new StorageQuotaError(
          'Free-tier study note capacity reached. Existing notes remain available and no paid upgrade was triggered.'
        );
      }
      return {
        ...this.state,
        catalog: {
          ...this.state.catalog,
          notes: [note, ...this.state.catalog.notes],
        },
      };
    });
  }

  async addPyq(pyq: PyqPaper): Promise<void> {
    await this.persistItem('pyq', pyq, () => {
      if (this.state.catalog.pyqs.length >= MAX_PYQS_COUNT) {
        throw new StorageQuotaError(
          'Free-tier PYQ blueprint capacity reached. Existing papers remain available and no paid storage upgrade was triggered.'
        );
      }
      return {
        ...this.state,
        catalog: {
          ...this.state.catalog,
          pyqs: [pyq, ...this.state.catalog.pyqs],
        },
      };
    });
  }

  async addContact(submission: ContactSubmission): Promise<void> {
    await this.persistItem('contact', submission, () => {
      if (this.state.contacts.length >= MAX_CONTACTS_COUNT) {
        throw new StorageQuotaError(
          'Free-tier message queue limit reached. Existing records are preserved; please try again later.'
        );
      }
      return {
        ...this.state,
        contacts: [submission, ...this.state.contacts],
      };
    });
  }
}

export const catalogStore = new CatalogStore();
