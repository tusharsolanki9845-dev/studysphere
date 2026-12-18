import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, CalendarClock, Check, Download, Flame, Layers, Plus, RotateCw, Target, Trash2, Upload } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { useCatalog } from '../lib/catalogContext';
import { exportStudyLogCsv } from '../lib/exportStudyCsv';
import { Link, useRouter } from '../lib/router';
import {
  BOX_INTERVAL_DAYS,
  KEYS,
  addDays,
  addStudyMinutes,
  computeStreak,
  exportBackup,
  importBackup,
  localDateKey,
  useBookmarks,
  useStored,
  type StudyLog,
} from '../lib/studyStore';

type TabId = 'overview' | 'progress' | 'exams' | 'saved' | 'cards';
const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: Flame },
  { id: 'progress', label: 'Syllabus Progress', icon: Target },
  { id: 'exams', label: 'Exam Countdown', icon: CalendarClock },
  { id: 'saved', label: 'Saved Subjects', icon: Bookmark },
  { id: 'cards', label: 'Flashcards', icon: Layers },
];

interface Exam { id: string; subject: string; date: string }
interface Card { id: string; deck: string; front: string; back: string; known: boolean; box?: number; due?: string }

const card = 'rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5';
const input =
  'w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#0F172A] dark:text-slate-100';
const btn =
  'inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors disabled:opacity-50';
const ghost =
  'inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 hover:border-[#1D4ED8] transition-colors';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

function daysUntil(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  const target = new Date(y, m - 1, d).getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((target - today) / 864e5);
}

const GOAL_OPTIONS = [30, 60, 90, 120, 180];

function GoalCard({ log }: { log: StudyLog }) {
  const [goal, setGoal] = useStored<number>(KEYS.goal, 60);
  const todayMin = log[localDateKey()] ?? 0;
  const pct = Math.min(100, Math.round((todayMin / goal) * 100));
  const weekBars = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = localDateKey(d);
    const min = log[key] ?? 0;
    const label = d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2);
    return { key, label, min, met: min >= goal };
  });
  const weekMin = weekBars.reduce((a, b) => a + b.min, 0);
  const daysHit = weekBars.filter((b) => b.met).length;
  const maxBar = Math.max(goal, ...weekBars.map((b) => b.min), 1);
  return (
    <div className={`${card} md:col-span-3`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><Target className="w-4 h-4 text-emerald-600" /> Daily goal</div>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-slate-500 dark:text-slate-400">Target</span>
          <select className={`${input} !w-auto`} value={goal} onChange={(e) => setGoal(Number(e.target.value))} aria-label="Daily study goal in minutes">
            {GOAL_OPTIONS.map((m) => <option key={m} value={m}>{m} min</option>)}
          </select>
        </label>
      </div>
      <div className="mt-3 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Today's goal progress">
        <div className={`h-full rounded-full transition-all ${pct >= 100 ? 'bg-emerald-500' : 'bg-[#1D4ED8]'}`} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-sm">
        {todayMin} / {goal} min today{pct >= 100 ? ' — goal reached!' : ''} · {weekMin} min this week · goal met on {daysHit} of the last 7 days
      </p>
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
        <svg viewBox="0 0 210 56" className="w-full h-14 overflow-visible" role="img" aria-label="7-day study activity chart">
          <line
            x1={0}
            x2={210}
            y1={Math.round(44 - (goal / maxBar) * 38)}
            y2={Math.round(44 - (goal / maxBar) * 38)}
            stroke="currentColor"
            strokeDasharray="3 3"
            className="text-slate-300 dark:text-slate-700"
          />
          {weekBars.map((bar, idx) => {
            const h = bar.min === 0 ? 4 : Math.max(6, Math.round((bar.min / maxBar) * 38));
            return (
              <g key={bar.key} transform={`translate(${idx * 30}, 0)`}>
                <rect
                  x={6}
                  y={44 - h}
                  width={18}
                  height={h}
                  rx={4}
                  className={bar.met ? 'fill-emerald-500' : bar.min > 0 ? 'fill-[#1D4ED8]' : 'fill-slate-200 dark:fill-slate-800'}
                >
                  <title>{`${bar.key}: ${bar.min} min`}</title>
                </rect>
                <text x={15} y={55} textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function BackupCard({ log }: { log: StudyLog }) {
  const [msg, setMsg] = useState('');
  const download = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studysphere-backup-${localDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Backup downloaded.');
  };
  const restore = (file: File | undefined) => {
    if (!file) return;
    file.text().then((text) => {
      try {
        const n = importBackup(text);
        setMsg(`Restored ${n} section${n === 1 ? '' : 's'}. Reloading…`);
        window.setTimeout(() => window.location.reload(), 700);
      } catch (err) {
        setMsg(err instanceof Error ? err.message : 'Could not read that file.');
      }
    }, () => setMsg('Could not read that file.'));
  };
  return (
    <div className={`${card} md:col-span-3`}>
      <p className="text-sm font-medium">Back up your progress</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Your streak, goals, flashcards, checklists and exams live only in this browser. Download a backup to move them to another device or keep them safe.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" className={ghost} onClick={download}><Download className="w-4 h-4" />Download backup</button>
        <button type="button" className={ghost} onClick={() => exportStudyLogCsv(log)}><Download className="w-4 h-4" />Export study CSV</button>
        <label className={`${ghost} cursor-pointer`}>
          <Upload className="w-4 h-4" />Restore from file
          <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => { restore(e.target.files?.[0]); e.target.value = ''; }} />
        </label>
        {msg && <span role="status" className="text-sm text-slate-600 dark:text-slate-300">{msg}</span>}
      </div>
    </div>
  );
}

function ProgressTab() {
  const { catalog } = useCatalog();
  const { codes } = useBookmarks();
  const [checked] = useStored<Record<string, boolean>>(KEYS.checklist, {});
  const rows = useMemo(
    () =>
      catalog.subjects
        .map((s) => {
          const topics = s.units.flatMap((u) => u.topics);
          const done = topics.filter((t) => checked[t.id]).length;
          return { s, total: topics.length, done, pct: topics.length ? Math.round((done / topics.length) * 100) : 0 };
        })
        .filter((r) => r.total > 0 && (r.done > 0 || codes.includes(r.s.code.toUpperCase())))
        .sort((a, b) => b.pct - a.pct),
    [catalog.subjects, checked, codes]
  );
  if (!rows.length) {
    return (
      <EmptyState
        contextLabel="Syllabus progress"
        title="No progress tracked yet"
        description="Tick topics in the Unit Revision Checklist, or save a subject, and its completion will show up here."
        primaryAction={{ label: 'Open the checklist', to: '/tools?tab=checklist' }}
      />
    );
  }
  const avg = Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length);
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500 dark:text-slate-400">{rows.length} subject{rows.length === 1 ? '' : 's'} tracked · average {avg}% revised</p>
      {rows.map(({ s, total, done, pct }) => (
        <Link key={s.id} to={`/tools?tab=checklist&subject=${encodeURIComponent(s.code)}`} className={`${card} block hover:border-[#1D4ED8] transition-colors`}>
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold">{s.code} — {s.name}</p>
            <span className="text-sm font-medium">{pct}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.code} revision progress`}>
            <div className="h-full bg-[#1D4ED8] dark:bg-blue-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{done} of {total} topics revised</p>
        </Link>
      ))}
    </div>
  );
}

function Overview({ log, exams }: { log: StudyLog; exams: Exam[] }) {
  const streak = computeStreak(log);
  const todayMin = log[localDateKey()] ?? 0;
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { label: d.toLocaleDateString(undefined, { weekday: 'short' }), min: log[localDateKey(d)] ?? 0 };
  });
  const max = Math.max(60, ...week.map((w) => w.min));
  const next = exams
    .map((e) => ({ ...e, left: daysUntil(e.date) }))
    .filter((e) => e.left >= 0)
    .sort((a, b) => a.left - b.left)[0];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className={card}>
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Flame className="w-4 h-4 text-orange-500" /> Study streak
        </div>
        <p className="mt-2 text-4xl font-bold">{streak} <span className="text-base font-medium">day{streak === 1 ? '' : 's'}</span></p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Studied today: {todayMin} min</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[15, 30, 60].map((m) => (
            <button key={m} type="button" className={ghost} onClick={() => addStudyMinutes(m)}>+{m} min</button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Completed Focus Timer sessions are added automatically.</p>
      </div>
      <div className={card}>
        <p className="text-sm text-slate-500 dark:text-slate-400">Next exam</p>
        {next ? (
          <>
            <p className="mt-2 text-4xl font-bold">{next.left === 0 ? 'Today' : `${next.left}d`}</p>
            <p className="mt-1 text-sm">{next.subject}</p>
          </>
        ) : (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No upcoming exams. Add one in Exam Countdown.</p>
        )}
      </div>
      <div className={card}>
        <p className="text-sm text-slate-500 dark:text-slate-400">Last 7 days (minutes)</p>
        {week.every((w) => w.min === 0) ? (
          <div className="mt-3 h-28 flex flex-col justify-end">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              No study minutes logged yet — tap <span className="font-mono">+15 min</span> or finish a Focus Timer sprint to start tracking.
            </p>
            <div className="flex items-end gap-2">
              {week.map((w, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full h-1 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">{w.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-3 flex items-end gap-2 h-28">
            {week.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                <div className="w-full rounded-t bg-[#1D4ED8] dark:bg-blue-500" style={{ height: `${(w.min / max) * 100}%`, minHeight: w.min ? 4 : 0 }} title={`${w.min} min`} />
                <span className="text-[10px] text-slate-500 dark:text-slate-400">{w.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <GoalCard log={log} />
      <BackupCard log={log} />
    </div>
  );
}

function Exams({ exams, setExams }: { exams: Exam[]; setExams: (u: Exam[] | ((p: Exam[]) => Exam[])) => void }) {
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState('');
  const [formErr, setFormErr] = useState('');
  const add = () => {
    if (!subject.trim() || !date) {
      setFormErr('Enter both an exam subject/paper and a date.');
      return;
    }
    setFormErr('');
    setExams((p) => [...p, { id: uid(), subject: subject.trim(), date }]);
    setSubject('');
    setDate('');
  };
  const sorted = [...exams].sort((a, b) => (a.date < b.date ? -1 : 1));
  return (
    <div className="space-y-4">
      <div className={`${card} space-y-2`}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input className={input} placeholder="Subject or paper (e.g. BCS301)" value={subject} onChange={(e) => { setSubject(e.target.value); if (formErr) setFormErr(''); }} onKeyDown={(e) => e.key === 'Enter' && add()} aria-label="Exam subject" />
          <input className={`${input} sm:max-w-[190px]`} type="date" value={date} onChange={(e) => { setDate(e.target.value); if (formErr) setFormErr(''); }} aria-label="Exam date" />
          <button type="button" className={btn} onClick={add}><Plus className="w-4 h-4" />Add</button>
        </div>
        {formErr && <p role="alert" className="text-xs text-red-600 dark:text-red-400">{formErr}</p>}
      </div>
      {sorted.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">No exams yet.</p>}
      {sorted.map((e) => {
        const left = daysUntil(e.date);
        return (
          <div key={e.id} className={`${card} flex items-center justify-between gap-3`}>
            <div>
              <p className="font-semibold">{e.subject}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(e.date + 'T00:00').toLocaleDateString(undefined, { dateStyle: 'medium' })}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-lg font-bold ${left >= 0 && left <= 3 ? 'text-red-600 dark:text-red-400' : ''}`}>
                {left < 0 ? 'Done' : left === 0 ? 'Today' : `${left} days`}
              </span>
              <button type="button" className={ghost} onClick={() => setExams((p) => p.filter((x) => x.id !== e.id))} aria-label={`Remove ${e.subject}`}><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Saved() {
  const { catalog } = useCatalog();
  const { codes, toggle } = useBookmarks();
  const subjects = useMemo(() => catalog.subjects.filter((s) => codes.includes(s.code.toUpperCase())), [catalog.subjects, codes]);
  if (!subjects.length) {
    return <EmptyState contextLabel="Saved" title="No saved subjects yet" description="Open any subject and press Save to keep it here for quick access." primaryAction={{ label: 'Browse subjects', to: '/subjects' }} />;
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {subjects.map((s) => (
        <div key={s.id} className={`${card} flex items-start justify-between gap-3`}>
          <Link to={`/subjects/${encodeURIComponent(s.code)}`} className="min-w-0">
            <p className="font-semibold hover:text-[#1D4ED8] dark:hover:text-blue-400">{s.code} — {s.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Semester {s.semester} · {s.credits} credits</p>
          </Link>
          <button type="button" className={ghost} onClick={() => toggle(s.code)} aria-label={`Unsave ${s.code}`}><Trash2 className="w-4 h-4" /></button>
        </div>
      ))}
    </div>
  );
}

function isDue(c: Card, today: string): boolean {
  if (c.due) return c.due <= today;
  return !c.known; // legacy cards: unlearned ones are due, learned ones are not
}

function Flashcards() {
  const [cards, setCards] = useStored<Card[]>(KEYS.cards, []);
  const [deck, setDeck] = useState('General');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [cardErr, setCardErr] = useState('');
  const [reviewing, setReviewing] = useState(false);
  const [session, setSession] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);

  const today = localDateKey();
  const dueCount = useMemo(() => cards.filter((c) => isDue(c, today)).length, [cards, today]);
  const current = cards.find((c) => c.id === session[0]);

  const add = () => {
    if (!front.trim() || !back.trim()) {
      setCardErr('Enter both a front question/term and a back answer/definition.');
      return;
    }
    setCardErr('');
    setCards((p) => [...p, { id: uid(), deck: deck.trim() || 'General', front: front.trim(), back: back.trim(), known: false, box: 0, due: localDateKey() }]);
    setFront('');
    setBack('');
  };

  const start = () => {
    setSession(cards.filter((c) => isDue(c, today)).map((c) => c.id));
    setFlipped(false);
    setReviewing(true);
  };

  /** Leitner: a correct answer moves the card up a box (longer gap); a miss sends it back to box 0 and repeats it this session. */
  const grade = (correct: boolean) => {
    if (!current) return;
    const id = current.id;
    setCards((p) =>
      p.map((c) => {
        if (c.id !== id) return c;
        const box = correct ? Math.min((c.box ?? (c.known ? 3 : 0)) + 1, BOX_INTERVAL_DAYS.length - 1) : 0;
        return { ...c, box, known: correct && box >= 3, due: correct ? addDays(localDateKey(), BOX_INTERVAL_DAYS[box]) : localDateKey() };
      })
    );
    setSession((q) => (correct ? q.slice(1) : [...q.slice(1), id]));
    setFlipped(false);
  };

  if (reviewing) {
    return (
      <div className="max-w-xl mx-auto space-y-4">
        {current ? (
          <>
            <p className="text-sm text-slate-500 dark:text-slate-400">{session.length} card{session.length === 1 ? '' : 's'} left · {current.deck} · box {(current.box ?? 0) + 1} of {BOX_INTERVAL_DAYS.length}</p>
            <button type="button" onClick={() => setFlipped((f) => !f)} className={`${card} w-full min-h-[200px] text-center text-lg flex items-center justify-center`} aria-live="polite">
              {flipped ? current.back : current.front}
            </button>
            <div className="flex gap-3 justify-center">
              <button type="button" className={ghost} onClick={() => setFlipped((f) => !f)}><RotateCw className="w-4 h-4" />Flip</button>
              <button type="button" className={ghost} onClick={() => grade(false)}>Again</button>
              <button type="button" className={btn} onClick={() => grade(true)}><Check className="w-4 h-4" />Got it</button>
            </div>
          </>
        ) : (
          <p className={`${card} text-center`}>Session complete. Cards you got right will come back after a longer gap.</p>
        )}
        <div className="text-center"><button type="button" className={ghost} onClick={() => { setReviewing(false); setSession([]); setFlipped(false); }}>Back to deck</button></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className={`${card} space-y-3`}>
        <div className="grid gap-3 sm:grid-cols-[160px_1fr_1fr]">
          <input className={input} value={deck} onChange={(e) => setDeck(e.target.value)} placeholder="Deck" aria-label="Deck name" />
          <input className={input} value={front} onChange={(e) => { setFront(e.target.value); if (cardErr) setCardErr(''); }} placeholder="Question / term" aria-label="Front of card" />
          <input className={input} value={back} onChange={(e) => { setBack(e.target.value); if (cardErr) setCardErr(''); }} onKeyDown={(e) => e.key === 'Enter' && add()} placeholder="Answer / definition" aria-label="Back of card" />
        </div>
        {cardErr && <p role="alert" className="text-xs text-red-600 dark:text-red-400">{cardErr}</p>}
        <div className="flex flex-wrap gap-3">
          <button type="button" className={btn} onClick={add}><Plus className="w-4 h-4" />Add card</button>
          <button type="button" className={ghost} disabled={!dueCount} onClick={start}>Review {dueCount} due card{dueCount === 1 ? '' : 's'}</button>
          {cards.length > 0 && <button type="button" className={ghost} onClick={() => setCards((p) => p.map((c) => ({ ...c, known: false, box: 0, due: localDateKey() })))}>Reset schedule</button>}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Spaced repetition: cards you know come back after 1, 2, 4, 8, then 16 days; missed cards return today.</p>
      </div>
      {cards.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">Make cards for formulas, definitions and key terms. They are stored only in this browser.</p>}
      {cards.length > 0 && dueCount === 0 && <p className="text-sm text-emerald-700 dark:text-emerald-400">Nothing due today — come back tomorrow.</p>}
      {cards.map((c) => (
        <div key={c.id} className={`${card} flex items-start justify-between gap-3`}>
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">{c.deck}{c.due ? (isDue(c, today) ? ' · due today' : ` · next ${new Date(c.due + 'T00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}`) : ''}</p>
            <p className="font-semibold">{c.front}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{c.back}</p>
          </div>
          <button type="button" className={ghost} onClick={() => setCards((p) => p.filter((x) => x.id !== c.id))} aria-label="Delete card"><Trash2 className="w-4 h-4" /></button>
        </div>
      ))}
    </div>
  );
}

export function MyStudyPage() {
  const { getParam, search } = useRouter();
  const initial = (TABS.find((t) => t.id === getParam('tab'))?.id ?? 'overview') as TabId;
  const [tab, setTab] = useState<TabId>(initial);
  const [log] = useStored<StudyLog>(KEYS.log, {});
  const [exams, setExams] = useStored<Exam[]>(KEYS.exams, []);

  useEffect(() => {
    const next = TABS.find((t) => t.id === getParam('tab'))?.id;
    if (next) setTab(next);
  }, [search, getParam]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
      const idx = Number(e.key) - 1;
      if (Number.isInteger(idx) && idx >= 0 && idx < TABS.length) setTab(TABS[idx].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div>
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'My Study' }]}
        title="My Study"
        description="Your streak, daily goal, syllabus progress, exam countdowns, saved subjects and spaced-repetition flashcards. Everything is saved privately in this browser."
      />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div role="tablist" className="flex flex-wrap gap-2">
          {TABS.map((t, idx) => {
            const Icon = t.icon;
            const on = t.id === tab;
            return (
              <button key={t.id} role="tab" aria-selected={on} type="button" onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${on ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]' : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1D4ED8]'}`}>
                <Icon className="w-4 h-4" />{t.label}
                <kbd className={`ml-1 text-[10px] px-1.5 py-0.5 rounded font-mono ${on ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{idx + 1}</kbd>
              </button>
            );
          })}
        </div>
        {tab === 'overview' && <Overview log={log} exams={exams} />}
        {tab === 'progress' && <ProgressTab />}
        {tab === 'exams' && <Exams exams={exams} setExams={setExams} />}
        {tab === 'saved' && <Saved />}
        {tab === 'cards' && <Flashcards />}
      </div>
    </div>
  );
}
