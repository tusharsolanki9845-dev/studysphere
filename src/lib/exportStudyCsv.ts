import type { ReviewQueue } from './api';
import type { StudyLog } from './studyStore';

export function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const raw = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number>>) {
  const csv = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportStudyLogCsv(log: StudyLog) {
  const entries = Object.entries(log).sort(([a], [b]) => b.localeCompare(a));
  const headers = ['Date', 'Minutes Studied', 'Hours'];
  const rows = entries.map(([date, minutes]) => [date, minutes, (minutes / 60).toFixed(2)]);
  downloadCsv(`studysphere-study-log.csv`, headers, rows);
}

export function exportModerationQueueCsv(queue: ReviewQueue) {
  const headers = ['Kind', 'ID', 'Title / Category', 'Subject / Sender', 'Status', 'Created / Date'];
  const rows: Array<Array<string | number>> = [
    ...queue.notes.map((n) => ['Note', n.id, n.title, `${n.subjectCode} · ${n.authorName}`, n.status ?? 'pending', n.publishedAt ?? '']),
    ...queue.pyqs.map((p) => ['PYQ', p.id, p.title, `${p.subjectCode} · ${p.examSession} ${p.examYear}`, p.status ?? 'pending', String(p.examYear)]),
    ...queue.contacts.map((c) => ['Message', c.id, c.category, `${c.name} <${c.email}>`, c.status, c.createdAt ?? '']),
  ];
  downloadCsv('studysphere-review-queue.csv', headers, rows);
}
