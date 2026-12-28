import { ExternalLink, ClipboardCheck } from 'lucide-react';
import { CourseHubPage } from './CourseHubPage';

export function AktuPage() {
  return (
    <>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 px-4 py-3.5 sm:px-5">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1D4ED8] text-white shrink-0">
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                IEC College &amp; AKTU student?
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Track attendance, What-If skip simulation, internal marks (/50), and SGPA on Campus Track.
              </p>
            </div>
          </div>
          <a
            href="https://campustrack-iec.pages.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F172A] dark:bg-blue-600 text-white text-xs font-semibold hover:bg-[#1B2A4A] dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Campus Track</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <CourseHubPage courseId="course-aktu-btech" />
    </>
  );
}
