import assert from 'node:assert/strict';
import { test } from 'node:test';
import { INITIAL_CATALOG_DATA } from '../src/shared/seedData';
import { PUBLIC_SITE_PATHS, buildRobotsTxt, buildSitemapXml } from '../src/shared/siteRoutes';

function findDuplicates(items: Array<{ id: string }>): string[] {
  const seen = new Set<string>();
  const dups: string[] = [];
  for (const item of items) {
    if (seen.has(item.id)) dups.push(item.id);
    seen.add(item.id);
  }
  return dups;
}

test('bundled catalog has unique IDs, unique subject codes, and valid subject references', () => {
  assert.deepEqual(findDuplicates(INITIAL_CATALOG_DATA.universities), []);
  assert.deepEqual(findDuplicates(INITIAL_CATALOG_DATA.courses), []);
  assert.deepEqual(findDuplicates(INITIAL_CATALOG_DATA.branches), []);
  assert.deepEqual(findDuplicates(INITIAL_CATALOG_DATA.subjects), []);
  assert.deepEqual(findDuplicates(INITIAL_CATALOG_DATA.notes), []);
  assert.deepEqual(findDuplicates(INITIAL_CATALOG_DATA.pyqs), []);

  const codes = new Set<string>();
  const dupCodes: string[] = [];
  for (const subject of INITIAL_CATALOG_DATA.subjects) {
    const code = subject.code.toUpperCase();
    if (codes.has(code)) dupCodes.push(subject.code);
    codes.add(code);
  }
  assert.deepEqual(dupCodes, []);

  for (const note of INITIAL_CATALOG_DATA.notes) {
    assert.ok(codes.has(note.subjectCode.toUpperCase()), `orphan note subjectCode: ${note.subjectCode}`);
  }
  for (const pyq of INITIAL_CATALOG_DATA.pyqs) {
    assert.ok(codes.has(pyq.subjectCode.toUpperCase()), `orphan pyq subjectCode: ${pyq.subjectCode}`);
  }
});

test('every AKTU and CCSU course has branches, subjects, notes, and PYQs', () => {
  const aktuAndCcsuCourses = INITIAL_CATALOG_DATA.courses.filter(
    (c) => c.universityId === 'uni-aktu' || c.universityId === 'uni-ccsu'
  );
  assert.ok(aktuAndCcsuCourses.length >= 26, `expected >= 26 AKTU+CCSU courses, got ${aktuAndCcsuCourses.length}`);

  for (const course of aktuAndCcsuCourses) {
    const branches = INITIAL_CATALOG_DATA.branches.filter((b) => b.courseId === course.id);
    assert.ok(branches.length >= 1, `${course.id} should have at least 1 branch`);

    const subjects = INITIAL_CATALOG_DATA.subjects.filter((s) => s.courseId === course.id);
    assert.ok(subjects.length >= 1, `${course.id} should have at least 1 subject`);

    const subjectCodes = new Set(subjects.map((s) => s.code.toUpperCase()));
    const notes = INITIAL_CATALOG_DATA.notes.filter((n) => subjectCodes.has(n.subjectCode.toUpperCase()));
    const pyqs = INITIAL_CATALOG_DATA.pyqs.filter((p) => subjectCodes.has(p.subjectCode.toUpperCase()));
    assert.ok(notes.length >= 1, `${course.id} should have at least 1 study note`);
    assert.ok(pyqs.length >= 1, `${course.id} should have at least 1 PYQ blueprint`);
  }
});

test('sitemap and robots include all public routes and exclude admin/api', () => {
  const xml = buildSitemapXml('https://studysphere-44q.pages.dev');
  for (const path of PUBLIC_SITE_PATHS) {
    assert.ok(xml.includes(`<loc>https://studysphere-44q.pages.dev${path}</loc>`), `missing ${path}`);
  }
  assert.ok(!xml.includes('/admin'));
  const robots = buildRobotsTxt('https://studysphere-44q.pages.dev');
  assert.ok(robots.includes('Disallow: /api/'));
  assert.ok(robots.includes('Disallow: /admin'));
});
