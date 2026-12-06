export interface OfficialAcademicSource {
  id: string;
  name: string;
  category: string;
  coverage: string;
  url: string;
  licenseNote: string;
}

/**
 * Curated official references. StudySphere links to third-party sources by default
 * and only republishes material when the exact item has a compatible licence.
 */
export const OFFICIAL_FREE_SOURCES: OfficialAcademicSource[] = [
  {
    id: 'src-aktu',
    name: 'AKTU Official Website',
    category: 'Official University',
    coverage: 'Datesheets, official syllabus circulars, academic calendar, and exam notices.',
    url: 'https://aktu.ac.in',
    licenseNote: 'Official portal link; StudySphere does not mirror university documents.',
  },
  {
    id: 'src-nptel',
    name: 'NPTEL',
    category: 'Open Engineering Lectures',
    coverage: 'Free IIT/IISc engineering, science, and humanities courses and lecture modules.',
    url: 'https://nptel.ac.in/courses',
    licenseNote: 'Link to the canonical course. Reuse only material clearly covered by NPTEL’s CC BY-NC-SA notice.',
  },
  {
    id: 'src-swayam',
    name: 'SWAYAM',
    category: 'National Learning Platform',
    coverage: 'Government of India MOOCs, credit-transfer courses, and open study resources.',
    url: 'https://swayam.gov.in',
    licenseNote: 'Official learning-platform link; course terms apply to each resource.',
  },
  {
    id: 'src-ncert',
    name: 'NCERT Textbooks',
    category: 'Official School Curriculum',
    coverage: 'Official school textbooks, exemplar problems, and national curriculum resources.',
    url: 'https://ncert.nic.in/textbook.php',
    licenseNote: 'NCERT copyright applies. StudySphere links only and does not copy, host, or repackage NCERT books.',
  },
  {
    id: 'src-openstax',
    name: 'OpenStax',
    category: 'Open Textbooks',
    coverage: 'Free textbooks in mathematics, science, computing, business, and more.',
    url: 'https://openstax.org/subjects',
    licenseNote: 'Check the exact edition. Current guidance generally uses CC BY-NC-SA; attribute, mark changes, and share adaptations alike.',
  },
  {
    id: 'src-mit-ocw',
    name: 'MIT OpenCourseWare',
    category: 'Open University Courses',
    coverage: 'Free syllabi, lecture notes, assignments, exams, and selected videos across university subjects.',
    url: 'https://ocw.mit.edu',
    licenseNote: 'Eligible materials are generally CC BY-NC-SA 4.0; check item-level notices and exclude third-party readings.',
  },
  {
    id: 'src-khan',
    name: 'Khan Academy',
    category: 'Free Lessons & Practice',
    coverage: 'Free school and foundational university lessons, exercises, and videos.',
    url: 'https://www.khanacademy.org',
    licenseNote: 'Prefer official links or permitted video embeds. Do not scrape or mirror the platform; item-level licences apply.',
  },
  {
    id: 'src-saylor',
    name: 'Saylor Academy',
    category: 'Free College Courses',
    coverage: 'Self-paced college-level courses across computing, business, science, and humanities.',
    url: 'https://www.saylor.org/CourseCatalog',
    licenseNote: 'Link to course pages by default; reuse only text with an explicit item-level open licence and attribution.',
  },
  {
    id: 'src-openlearn',
    name: 'OpenLearn',
    category: 'Free Open University Courses',
    coverage: 'Free short courses and learning materials across computing, science, business, and humanities.',
    url: 'https://www.open.edu/openlearn/',
    licenseNote: 'Use canonical links and check the licence on each item before adapting or redistributing material.',
  },
  {
    id: 'src-open-textbook-library',
    name: 'Open Textbook Library',
    category: 'Open Textbooks',
    coverage: 'Peer-reviewed open textbooks in business, computing, mathematics, science, and social sciences.',
    url: 'https://open.umn.edu/opentextbooks',
    licenseNote: 'Check each book’s licence, attribution requirements, and modification permissions before reuse.',
  },
  {
    id: 'src-oer-commons',
    name: 'OER Commons',
    category: 'Open Educational Resources',
    coverage: 'Searchable open educational materials from schools, colleges, and public education projects.',
    url: 'https://oercommons.org/',
    licenseNote: 'Licence terms vary by item. Link to the original resource and follow its attribution and reuse conditions.',
  },
  {
    id: 'src-freecodecamp',
    name: 'freeCodeCamp',
    category: 'Free Coding Curriculum',
    coverage: 'Interactive programming, web development, data analysis, and computer science practice.',
    url: 'https://www.freecodecamp.org/learn/',
    licenseNote: 'Use official course links or permitted embeds; do not scrape or mirror lessons without following the project licence.',
  },
];
