import { Suspense, lazy, type ComponentType } from 'react';
import { Layout } from './components/Layout';
import { EmptyState } from './components/EmptyState';
import { CatalogProvider } from './lib/catalogContext';
import { FocusProvider } from './lib/focusContext';
import { HierarchyProvider } from './lib/hierarchyContext';
import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/themeContext';
import { HomePage } from './pages/HomePage';

function lazyNamed<P = Record<string, never>, K extends string = string>(
  loader: () => Promise<Record<K, ComponentType<P>>>,
  name: K
) {
  return lazy(() => loader().then((mod) => ({ default: mod[name] })));
}

const AdminPage = lazyNamed(() => import('./pages/AdminPage'), 'AdminPage');
const AboutPage = lazyNamed(() => import('./pages/AboutPage'), 'AboutPage');
const AktuPage = lazyNamed(() => import('./pages/AktuPage'), 'AktuPage');
const ContactPage = lazyNamed(() => import('./pages/ContactPage'), 'ContactPage');
const CourseHubPage = lazyNamed<{ courseId: string }, 'CourseHubPage'>(() => import('./pages/CourseHubPage'), 'CourseHubPage');
const CoursesPage = lazyNamed(() => import('./pages/CoursesPage'), 'CoursesPage');
const ExplorePage = lazyNamed(() => import('./pages/ExplorePage'), 'ExplorePage');
const CopyrightPolicyPage = lazyNamed(() => import('./pages/LegalPages'), 'CopyrightPolicyPage');
const PrivacyPolicyPage = lazyNamed(() => import('./pages/LegalPages'), 'PrivacyPolicyPage');
const TermsPage = lazyNamed(() => import('./pages/LegalPages'), 'TermsPage');
const MyStudyPage = lazyNamed(() => import('./pages/MyStudyPage'), 'MyStudyPage');
const NotesPage = lazyNamed(() => import('./pages/NotesPage'), 'NotesPage');
const PyqPage = lazyNamed(() => import('./pages/PyqPage'), 'PyqPage');
const SchoolPage = lazyNamed(() => import('./pages/SchoolPage'), 'SchoolPage');
const SubjectDetailPage = lazyNamed<{ subjectCode: string }, 'SubjectDetailPage'>(() => import('./pages/SubjectDetailPage'), 'SubjectDetailPage');
const SubjectsPage = lazyNamed(() => import('./pages/SubjectsPage'), 'SubjectsPage');
const SyllabusPage = lazyNamed(() => import('./pages/SyllabusPage'), 'SyllabusPage');
const ToolsPage = lazyNamed(() => import('./pages/ToolsPage'), 'ToolsPage');
const UniversitiesPage = lazyNamed(() => import('./pages/UniversitiesPage'), 'UniversitiesPage');

function PageFallback() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[55vh] space-y-6 animate-pulse" aria-busy="true" aria-label="Loading page">
      <div className="h-8 w-64 rounded-lg bg-slate-200/80 dark:bg-slate-800/80" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
        <div className="h-36 rounded-xl bg-slate-200/60 dark:bg-slate-800/60" />
        <div className="h-36 rounded-xl bg-slate-200/60 dark:bg-slate-800/60" />
        <div className="h-36 rounded-xl bg-slate-200/60 dark:bg-slate-800/60" />
      </div>
    </div>
  );
}

function AppRoutes() {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/explore') return <ExplorePage />;
  if (pathname === '/universities') return <UniversitiesPage />;
  if (pathname === '/aktu') return <AktuPage />;
  if (pathname === '/courses') return <CoursesPage />;
  if (pathname.startsWith('/courses/')) {
    const courseId = decodeURIComponent(pathname.slice('/courses/'.length));
    return <CourseHubPage courseId={courseId} />;
  }
  if (pathname === '/subjects') return <SubjectsPage />;
  if (pathname.startsWith('/subjects/')) {
    const code = pathname.slice('/subjects/'.length);
    return <SubjectDetailPage subjectCode={code} />;
  }
  if (pathname === '/notes') return <NotesPage />;
  if (pathname === '/pyq') return <PyqPage />;
  if (pathname === '/syllabus') return <SyllabusPage />;
  if (pathname === '/tools') return <ToolsPage />;
  if (pathname === '/my-study') return <MyStudyPage />;
  if (pathname === '/school') return <SchoolPage />;
  if (pathname === '/admin') return <AdminPage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
  if (pathname === '/terms') return <TermsPage />;
  if (pathname === '/copyright-policy') return <CopyrightPolicyPage />;

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <EmptyState
        contextLabel="404 · Page Not Found"
        title="This StudySphere route does not exist"
        description="Use the navigation bar or return home to browse AKTU B.Tech syllabi, subjects, notes, PYQs, and study tools."
        primaryAction={{ label: 'Return Home', to: '/' }}
        secondaryAction={{ label: 'Explore Hierarchy', to: '/explore' }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FocusProvider>
        <RouterProvider>
          <CatalogProvider>
            <HierarchyProvider>
              <Layout>
                <Suspense fallback={<PageFallback />}>
                  <AppRoutes />
                </Suspense>
              </Layout>
            </HierarchyProvider>
          </CatalogProvider>
        </RouterProvider>
      </FocusProvider>
    </ThemeProvider>
  );
}
