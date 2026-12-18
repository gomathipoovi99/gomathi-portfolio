import { FolderKanban } from 'lucide-react';
import { PageNavigation } from '../components/PageNavigation';
import {
  EMPTY_STATES,
  type NavItem,
  type PageId,
} from '../data/portfolioData';

interface ProjectsPageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

export function ProjectsPage({
  prevPage,
  nextPage,
  onNavigate,
}: ProjectsPageProps) {
  return (
    <section className="animate-page-enter mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          Engineering Showcase
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Projects
        </h1>
      </div>

      {/* Premium Empty-State Card */}
      <div className="relative mt-12 overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 px-6 py-20 text-center shadow-sm backdrop-blur-md sm:px-12 sm:py-28 dark:border-cyan-500/25 dark:bg-[#0D1729]/85 dark:shadow-[0_0_45px_rgba(6,182,212,0.12)]">
        {/* Subtle ambient cyan radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-400/12"
        />

        <div className="relative mx-auto flex max-w-lg flex-col items-center">
          <div className="animate-gentle-float inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-blue-500/15 text-cyan-700 shadow-[0_0_24px_rgba(6,182,212,0.18)] dark:border-cyan-400/35 dark:text-cyan-300 dark:shadow-[0_0_30px_rgba(34,211,238,0.22)]">
            <FolderKanban className="h-9 w-9" aria-hidden="true" />
          </div>

          <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {EMPTY_STATES.projects}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Academic builds, programming exercises, and software applications will be published in this space as they are completed.
          </p>
        </div>
      </div>

      <PageNavigation
        prevPage={prevPage}
        nextPage={nextPage}
        onNavigate={onNavigate}
      />
    </section>
  );
}
