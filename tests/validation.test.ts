import assert from 'node:assert/strict';
import test from 'node:test';
import { escapeCsvCell } from '../src/lib/exportStudyCsv';
import { flashcardDraftSchema, studyBackupSchema } from '../src/shared/validation';

test('studyBackupSchema accepts valid StudySphere backups and rejects invalid ones', () => {
  const valid = studyBackupSchema.safeParse({
    format: 'studysphere-backup',
    version: 1,
    data: { studysphere_daily_goal_v1: 60 },
  });
  assert.equal(valid.success, true);

  const bad = studyBackupSchema.safeParse({
    format: 'other-app',
    data: {},
  });
  assert.equal(bad.success, false);
});

test('flashcardDraftSchema trims input and requires non-empty front and back', () => {
  const ok = flashcardDraftSchema.safeParse({ deck: 'OS', front: '  Mutex  ', back: '  Binary lock  ' });
  assert.equal(ok.success, true);
  if (ok.success) {
    assert.equal(ok.data.front, 'Mutex');
    assert.equal(ok.data.back, 'Binary lock');
  }

  const empty = flashcardDraftSchema.safeParse({ deck: 'OS', front: '   ', back: 'Lock' });
  assert.equal(empty.success, false);
});

test('escapeCsvCell neutralizes spreadsheet formula injection', () => {
  assert.equal(escapeCsvCell('=CMD("calc")'), '"\'=CMD(""calc"")"');
  assert.equal(escapeCsvCell('+1+2'), '"\'+1+2"');
  assert.equal(escapeCsvCell('@SUM(A1)'), '"\'@SUM(A1)"');
  assert.equal(escapeCsvCell('Normal Note'), '"Normal Note"');
});
