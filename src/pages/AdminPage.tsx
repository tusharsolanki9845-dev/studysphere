import { useCallback, useEffect, useState } from 'react';
import { Check, Download, Inbox, LogOut, RefreshCw, Trash2, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { api, type ReviewQueue } from '../lib/api';
import { exportModerationQueueCsv } from '../lib/exportStudyCsv';

const TOKEN_KEY = 'studysphere_admin_token';
const card = 'rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5';
const input =
  'w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm';
const btn =
  'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-colors disabled:opacity-50';

function readToken(): string {
  try {
    return window.sessionStorage.getItem(TOKEN_KEY) ?? '';
  } catch {
    return '';
  }
}

export function AdminPage() {
  const [token, setToken] = useState(readToken);
  const [draft, setDraft] = useState('');
  const [queue, setQueue] = useState<ReviewQueue | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');

  const load = useCallback(async (t: string) => {
    setError('');
    try {
      setQueue(await api.adminQueue(t));
    } catch (err) {
      setQueue(null);
      setError(err instanceof Error ? err.message : 'Could not load the review queue.');
      if (err instanceof Error && /unauthor/i.test(err.message)) {
        setToken('');
        try { window.sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
      }
    }
  }, []);

  useEffect(() => {
    if (token) void load(token);
  }, [token, load]);

  // Keep the admin page out of search results.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const signIn = () => {
    const t = draft.trim();
    if (!t) return;
    try { window.sessionStorage.setItem(TOKEN_KEY, t); } catch { /* ignore */ }
    setToken(t);
    setDraft('');
  };

  const signOut = () => {
    try { window.sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
    setToken('');
    setQueue(null);
  };

  const act = async (id: string, fn: () => Promise<unknown>) => {
    setBusy(id);
    setError('');
    try {
      await fn();
      await load(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed.');
    } finally {
      setBusy('');
    }
  };

  return (
    <div>
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Admin' }]}
        title="Editorial review"
        description="Approve or reject community uploads before they appear publicly, and handle contact messages."
      />
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {!token ? (
          <div className={`${card} max-w-md space-y-3`}>
            <label className="text-sm font-medium" htmlFor="admin-token">Admin token</label>
            <input id="admin-token" type="password" className={input} value={draft} autoComplete="off"
              onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && signIn()} />
            <button type="button" className={`${btn} bg-[#1D4ED8] text-white border-[#1D4ED8]`} onClick={signIn}>Sign in</button>
            {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {queue ? `${queue.notes.length} notes · ${queue.pyqs.length} papers pending · ${queue.contacts.filter((c) => c.status === 'new').length} new messages` : 'Loading…'}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!queue}
                  className={`${btn} border-slate-300 dark:border-slate-700`}
                  onClick={() => queue && exportModerationQueueCsv(queue)}
                >
                  <Download className="w-4 h-4" />Export CSV
                </button>
                <button type="button" className={`${btn} border-slate-300 dark:border-slate-700`} onClick={() => void load(token)}>
                  <RefreshCw className="w-4 h-4" />Refresh
                </button>
                <button type="button" className={`${btn} border-slate-300 dark:border-slate-700`} onClick={signOut}>
                  <LogOut className="w-4 h-4" />Sign out
                </button>
              </div>
            </div>
            {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

            {queue && (
              <>
                <h2 className="text-lg font-semibold">Pending study notes</h2>
                {queue.notes.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">Nothing waiting.</p>}
                {queue.notes.map((n) => (
                  <div key={n.id} className={`${card} space-y-2`}>
                    <p className="font-semibold">{n.title} <span className="text-xs font-normal text-slate-500">· {n.subjectCode}{n.unitNumber ? ` · Unit ${n.unitNumber}` : ''}</span></p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">By {n.authorName} · {n.license} · {n.publishedAt}</p>
                    {n.resourceUrl && <a href={n.resourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-sm text-[#1D4ED8] dark:text-blue-400 break-all">{n.resourceUrl}</a>}
                    <pre className="text-sm whitespace-pre-wrap max-h-56 overflow-auto rounded-lg bg-slate-50 dark:bg-slate-900 p-3">{n.contentMarkdown || n.summary}</pre>
                    <ReviewButtons disabled={busy === n.id}
                      onApprove={() => act(n.id, () => api.adminReview(token, 'note', n.id, 'approve'))}
                      onReject={() => act(n.id, () => api.adminReview(token, 'note', n.id, 'reject'))}
                      onDelete={() => act(n.id, () => api.adminReview(token, 'note', n.id, 'delete'))} />
                  </div>
                ))}

                <h2 className="text-lg font-semibold">Pending papers / blueprints</h2>
                {queue.pyqs.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">Nothing waiting.</p>}
                {queue.pyqs.map((p) => (
                  <div key={p.id} className={`${card} space-y-2`}>
                    <p className="font-semibold">{p.title} <span className="text-xs font-normal text-slate-500">· {p.subjectCode} · {p.examSession} {p.examYear} · {p.paperType}</span></p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{p.authorNote}</p>
                    {p.resourceUrl && <a href={p.resourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-sm text-[#1D4ED8] dark:text-blue-400 break-all">{p.resourceUrl}</a>}
                    {p.sections?.flatMap((s) => s.questions).slice(0, 8).map((q, idx) => <p key={`${p.id}-q-${idx}`} className="text-sm"><b>{q.number}.</b> {q.text}</p>)}
                    <ReviewButtons disabled={busy === p.id}
                      onApprove={() => act(p.id, () => api.adminReview(token, 'pyq', p.id, 'approve'))}
                      onReject={() => act(p.id, () => api.adminReview(token, 'pyq', p.id, 'reject'))}
                      onDelete={() => act(p.id, () => api.adminReview(token, 'pyq', p.id, 'delete'))} />
                  </div>
                ))}

                <h2 className="text-lg font-semibold flex items-center gap-2"><Inbox className="w-5 h-5" />Messages</h2>
                {queue.contacts.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">No messages.</p>}
                {queue.contacts.map((c) => (
                  <div key={c.id} className={`${card} space-y-2`}>
                    <p className="font-semibold">{c.category}{c.subjectContext ? ` · ${c.subjectContext}` : ''}
                      {c.status === 'new' && <span className="ml-2 text-xs rounded-full bg-amber-100 text-amber-800 px-2 py-0.5">new</span>}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{c.name} · {c.email} · {new Date(c.createdAt).toLocaleString()}</p>
                    <p className="text-sm whitespace-pre-wrap">{c.message}</p>
                    <div className="flex gap-2">
                      {c.status === 'new' && (
                        <button type="button" disabled={busy === c.id} className={`${btn} border-slate-300 dark:border-slate-700`}
                          onClick={() => act(c.id, () => api.adminContact(token, c.id, 'reviewed'))}><Check className="w-4 h-4" />Mark reviewed</button>
                      )}
                      <button type="button" disabled={busy === c.id} className={`${btn} border-red-300 text-red-700 dark:text-red-400`}
                        onClick={() => act(c.id, () => api.adminContact(token, c.id, 'delete'))}><Trash2 className="w-4 h-4" />Delete</button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ReviewButtons(props: { disabled: boolean; onApprove: () => void; onReject: () => void; onDelete: () => void }) {
  return (
    <div className="flex flex-wrap gap-2 pt-1">
      <button type="button" disabled={props.disabled} onClick={props.onApprove} className={`${btn} bg-emerald-600 text-white border-emerald-600`}><Check className="w-4 h-4" />Approve</button>
      <button type="button" disabled={props.disabled} onClick={props.onReject} className={`${btn} border-slate-300 dark:border-slate-700`}><X className="w-4 h-4" />Reject</button>
      <button type="button" disabled={props.disabled} onClick={props.onDelete} className={`${btn} border-red-300 text-red-700 dark:text-red-400`}><Trash2 className="w-4 h-4" />Delete</button>
    </div>
  );
}
