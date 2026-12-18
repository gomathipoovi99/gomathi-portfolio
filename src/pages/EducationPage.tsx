import { BookOpen, GraduationCap, School } from 'lucide-react';
import { PageNavigation } from '../components/PageNavigation';
import {
  EDUCATION_LIST,
  type NavItem,
  type PageId,
} from '../data/portfolioData';

interface EducationPageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

const TIMELINE_ICONS = [GraduationCap, BookOpen, School];

export function EducationPage({
  prevPage,
  nextPage,
  onNavigate,
}: EducationPageProps) {
  return (
    <section className="animate-page-enter mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          Academic Qualifications
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Education
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          A vertical timeline of my formal education in computer science and engineering.
        </p>
      </div>

      {/* Vertical Education Timeline */}
      <div className="relative mt-12">
        {/* Vertical glowing line */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-5 w-px bg-gradient-to-b from-cyan-500 via-blue-500/60 to-slate-300 sm:left-6 dark:from-cyan-400 dark:via-blue-500/50 dark:to-slate-800"
        />

        <ol className="space-y-8">
          {EDUCATION_LIST.map((edu, index) => {
            const Icon = TIMELINE_ICONS[index] ?? GraduationCap;
            const stepNumber = String(index + 1).padStart(2, '0');

            return (
              <li key={edu.degree} className="relative pl-14 sm:pl-18">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/40 bg-white text-cyan-700 shadow-sm sm:h-12 sm:w-12 dark:border-cyan-400/40 dark:bg-[#0A1426] dark:text-cyan-300 dark:shadow-[0_0_18px_rgba(34,211,238,0.2)]"
                >
                  <Icon className="h-5 w-5" />
                </span>

                {/* Glass Timeline Card */}
                <article className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 backdrop-blur-md transition-all duration-200 hover:border-cyan-500/45 hover:shadow-md sm:p-8 dark:border-cyan-500/20 dark:bg-[#0D1729]/85 dark:hover:border-cyan-400/45 dark:hover:shadow-[0_0_26px_rgba(6,182,212,0.12)]">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                      <span className="font-mono tabular-nums">{stepNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {edu.meta}
                        {edu.status ? ` (${edu.status})` : ''}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                    {edu.degree}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {edu.institution}
                  </p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <PageNavigation
        prevPage={prevPage}
        nextPage={nextPage}
        onNavigate={onNavigate}
      />
    </section>
  );
}
