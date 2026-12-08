import type { CatalogData, SearchResultItem } from '../shared/types';

export function searchCatalog(
  catalog: CatalogData,
  q: string,
  page: number,
  limit: number
): { query: string; total: number; page: number; limit: number; results: SearchResultItem[] } {
  const courseById = new Map(catalog.courses.map((c) => [c.id, c]));
  const courseByUniId = new Map(catalog.courses.map((c) => [c.universityId, c]));
  const results: SearchResultItem[] = [];

  for (const uni of catalog.universities) {
    if (
      uni.name.toLowerCase().includes(q) ||
      uni.shortName.toLowerCase().includes(q) ||
      uni.state.toLowerCase().includes(q)
    ) {
      const linkedCourse = courseByUniId.get(uni.id);
      results.push({
        type: 'university',
        id: uni.id,
        title: `${uni.shortName} — ${uni.name}`,
        subtitle: `${uni.city}, ${uni.state}`,
        route: linkedCourse ? `/courses/${encodeURIComponent(linkedCourse.id)}` : '/universities',
        meta: uni.status === 'active' ? 'Active Institution' : 'Planned Architecture',
      });
    }
  }

  for (const course of catalog.courses) {
    if (
      course.name.toLowerCase().includes(q) ||
      course.shortName.toLowerCase().includes(q) ||
      course.degreeLevel.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q)
    ) {
      results.push({
        type: 'course',
        id: course.id,
        title: `${course.shortName} — ${course.name}`,
        subtitle: course.description,
        route: `/courses/${encodeURIComponent(course.id)}`,
        meta: `${course.degreeLevel} · ${course.durationYears} Yr`,
      });
    }
  }

  for (const branch of catalog.branches) {
    if (
      branch.name.toLowerCase().includes(q) ||
      branch.code.toLowerCase().includes(q) ||
      branch.description.toLowerCase().includes(q)
    ) {
      const parentCourse = courseById.get(branch.courseId);
      results.push({
        type: 'branch',
        id: branch.id,
        title: `${branch.code} — ${branch.name}`,
        subtitle: branch.description,
        route: `/subjects?course=${encodeURIComponent(branch.courseId)}&branch=${encodeURIComponent(branch.code)}`,
        meta: parentCourse ? `${parentCourse.shortName} · Branch` : 'Academic Branch',
      });
    }
  }

  for (const subject of catalog.subjects) {
    const parentCourse = courseById.get(subject.courseId);
    const termLabel = parentCourse?.degreeLevel === 'Secondary' ? 'Term' : 'Sem';

    if (
      subject.code.toLowerCase().includes(q) ||
      subject.name.toLowerCase().includes(q) ||
      subject.summary.toLowerCase().includes(q)
    ) {
      results.push({
        type: 'subject',
        id: subject.id,
        title: `${subject.code} — ${subject.name}`,
        subtitle: subject.summary,
        route: `/subjects/${encodeURIComponent(subject.code)}`,
        meta: `${parentCourse?.shortName ?? 'Course'} · ${termLabel} ${subject.semester} · ${subject.credits} Credits`,
      });
    }

    for (const unit of subject.units) {
      if (unit.title.toLowerCase().includes(q)) {
        results.push({
          type: 'topic',
          id: unit.id,
          title: `Unit ${unit.unitNumber}: ${unit.title}`,
          subtitle: `${subject.code} · ${subject.name}`,
          route: `/subjects/${encodeURIComponent(subject.code)}`,
          meta: `Syllabus Unit · ${termLabel} ${subject.semester}`,
        });
      }
      for (const topic of unit.topics) {
        if (topic.title.toLowerCase().includes(q)) {
          results.push({
            type: 'topic',
            id: topic.id,
            title: topic.title,
            subtitle: `${subject.code} ${subject.name} · Unit ${unit.unitNumber}`,
            route: `/subjects/${encodeURIComponent(subject.code)}`,
            meta: `Syllabus Topic · ${termLabel} ${subject.semester}`,
          });
        }
      }
    }
  }

  for (const note of catalog.notes) {
    if (
      note.title.toLowerCase().includes(q) ||
      note.subjectCode.toLowerCase().includes(q) ||
      note.summary.toLowerCase().includes(q)
    ) {
      results.push({
        type: 'note',
        id: note.id,
        title: note.title,
        subtitle: note.summary,
        route: `/subjects/${encodeURIComponent(note.subjectCode)}?tab=notes`,
        meta: `Study Note · ${note.subjectCode}`,
      });
    }
  }

  for (const pyq of catalog.pyqs) {
    if (
      pyq.title.toLowerCase().includes(q) ||
      pyq.subjectCode.toLowerCase().includes(q) ||
      String(pyq.examYear).includes(q)
    ) {
      results.push({
        type: 'pyq',
        id: pyq.id,
        title: pyq.title,
        subtitle: `${pyq.examSession} ${pyq.examYear} · ${pyq.paperType}`,
        route: `/subjects/${encodeURIComponent(pyq.subjectCode)}?tab=pyq`,
        meta: `PYQ · ${pyq.subjectCode}`,
      });
    }
  }

  const start = (page - 1) * limit;
  return { query: q, total: results.length, page, limit, results: results.slice(start, start + limit) };
}
