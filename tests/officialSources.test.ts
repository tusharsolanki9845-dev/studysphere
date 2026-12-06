import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OFFICIAL_FREE_SOURCES } from '../src/shared/officialSources';

test('curated free-learning sources have safe canonical metadata', () => {
  assert.ok(OFFICIAL_FREE_SOURCES.length >= 1, 'the source directory should not be empty');

  const ids = new Set<string>();
  const urls = new Set<string>();

  for (const source of OFFICIAL_FREE_SOURCES) {
    assert.ok(source.id.trim(), 'every source needs an ID');
    assert.ok(!ids.has(source.id), `duplicate source ID: ${source.id}`);
    ids.add(source.id);

    assert.ok(source.name.trim(), `source ${source.id} needs a name`);
    assert.ok(source.category.trim(), `source ${source.id} needs a category`);
    assert.ok(source.coverage.trim(), `source ${source.id} needs coverage text`);
    assert.ok(source.licenseNote.trim(), `source ${source.id} needs a licensing/reuse note`);

    const canonicalUrl = new URL(source.url);
    assert.equal(canonicalUrl.protocol, 'https:', `source ${source.id} must use HTTPS`);
    assert.equal(canonicalUrl.username, '', `source ${source.id} must not contain URL credentials`);
    assert.equal(canonicalUrl.password, '', `source ${source.id} must not contain URL credentials`);
    assert.ok(!urls.has(source.url), `duplicate source URL: ${source.url}`);
    urls.add(source.url);
  }
});
