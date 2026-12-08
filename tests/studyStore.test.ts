import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOX_INTERVAL_DAYS, addDays } from '../src/lib/studyStore';

test('addDays crosses month and year boundaries', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-02-27', 2), '2026-03-01');
  assert.equal(addDays('2026-12-08', 0), '2026-12-08');
});

test('Leitner intervals grow and start at zero', () => {
  assert.equal(BOX_INTERVAL_DAYS[0], 0);
  for (let i = 1; i < BOX_INTERVAL_DAYS.length; i++) {
    assert.ok(BOX_INTERVAL_DAYS[i] > BOX_INTERVAL_DAYS[i - 1]);
  }
});
