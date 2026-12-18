import { Briefcase, Building2, Code2 } from 'lucide-react';
import { PageNavigation } from '../components/PageNavigation';
import {
  INTERNSHIP,
  type NavItem,
  type PageId,
} from '../data/portfolioData';

interface InternshipPageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

export function InternshipPage({
  prevPage,
  nextPage,
  onNavigate,
}: InternshipPageProps) {
  return (
    <section className="animate-page-enter mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          Industry Training
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Internship
        </h1>
      </div>

      {/* Elegant Internship Information Card */}
      <div className="relative mt-12">
        {/* Subtle ambient cyan/blue aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/12 via-blue-500/8 to-cyan-400/12 blur-2xl dark:from-cyan-400/14 dark:via-blue-500/10 dark:to-cyan-300/12"
        />

        <article className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-8 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/45 hover:shadow-lg sm:p-11 dark:border-cyan-500/25 dark:bg-[#0D1729]/90 dark:shadow-[0_0_40px_rgba(6,182,212,0.1)] dark:hover:border-cyan-400/55 dark:hover:shadow-[0_0_50px_rgba(34,211,238,0.18)]">
          {/* Subtle top luminous hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent dark:via-cyan-400/70"
          />

          <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
            {/* Professional Internship Icon */}
            <div className="animate-gentle-float inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-blue-500/15 text-cyan-700 shadow-[0_0_20px_rgba(6,182,212,0.16)] transition-transform duration-200 group-hover:scale-105 dark:border-cyan-400/35 dark:text-cyan-300 dark:shadow-[0_0_26px_rgba(34,211,238,0.2)]">
              <Briefcase className="h-8 w-8" aria-hidden="true" />
            </div>

            {/* Prominent Company & Role Information */}
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-cyan-700 dark:text-cyan-300">
                  Internship Organization
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  {INTERNSHIP.company}
                </h2>
                <p className="font-display text-xl font-semibold text-blue-700 sm:text-2xl dark:text-cyan-200">
                  {INTERNSHIP.role}
                </p>
              </div>

              {/* Structured Factual Summary Row */}
              <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-cyan-500/15">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Company
                    </p>
                    <p className="mt-0.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {INTERNSHIP.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Role
                    </p>
                    <p className="mt-0.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {INTERNSHIP.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      <PageNavigation
        prevPage={prevPage}
        nextPage={nextPage}
        onNavigate={onNavigate}
      />
    </section>
  );
}
