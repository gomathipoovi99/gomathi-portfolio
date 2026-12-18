import { Check, Download, Mail, Phone, Printer } from 'lucide-react';
import { useState } from 'react';
import { PageNavigation } from '../components/PageNavigation';
import {
  COMPUTER_SKILLS,
  EDUCATION_LIST,
  INTERNSHIP,
  PROFILE,
  TECHNICAL_SKILLS,
  type NavItem,
  type PageId,
} from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

interface ResumePageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

export function ResumePage({
  prevPage,
  nextPage,
  onNavigate,
}: ResumePageProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    downloadResumePdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="animate-page-enter mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Header & Working Download / Print Actions */}
      <div className="no-print flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
            Curriculum Vitae
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Resume
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-cyan-500 hover:to-blue-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>PDF Downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm font-medium text-slate-800 backdrop-blur-sm transition-colors duration-150 hover:border-cyan-500/45 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:border-cyan-500/25 dark:bg-[#0E1726]/85 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print Resume</span>
          </button>
        </div>
      </div>

      {/* Print-Ready Structured Resume Sheet */}
      <article className="print-sheet mt-10 rounded-3xl border border-slate-200/90 bg-white/95 p-7 shadow-sm backdrop-blur-md sm:p-11 dark:border-cyan-500/20 dark:bg-[#0D1729]/90 dark:shadow-[0_0_35px_rgba(6,182,212,0.08)]">
        {/* Resume Header */}
        <header className="border-b border-slate-200 pb-6 dark:border-cyan-500/20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {PROFILE.name}
          </h2>
          <p className="mt-1.5 text-base font-medium text-cyan-700 dark:text-cyan-300">
            {PROFILE.title}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <Phone className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <span className="font-mono tabular-nums">{PROFILE.phone}</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </header>

        <div className="mt-8 space-y-9">
          {/* Career Objective */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-cyan-300">
              Career Objective
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
              {PROFILE.careerObjective}
            </p>
          </section>

          {/* Educational Qualifications */}
          <section className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-cyan-300">
              Educational Qualifications
            </h3>
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col gap-1.5 py-4 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                      {edu.institution}
                    </p>
                  </div>
                  <p className="font-mono text-xs font-medium text-cyan-700 tabular-nums shrink-0 dark:text-cyan-300">
                    {edu.meta}
                    {edu.status ? ` (${edu.status})` : ''}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Internship */}
          <section className="space-y-3 border-t border-slate-200 pt-7 dark:border-slate-800/80">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-cyan-300">
              Internship
            </h3>
            <div>
              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {INTERNSHIP.role}
              </h4>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                {INTERNSHIP.company}
              </p>
            </div>
          </section>

          {/* Skills & Languages Grid */}
          <div className="grid grid-cols-1 gap-8 border-t border-slate-200 pt-7 sm:grid-cols-3 dark:border-slate-800/80">
            <section className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-cyan-300">
                Technical Skills
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {TECHNICAL_SKILLS.map((skill) => (
                  <li key={skill.name} className="font-medium">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-cyan-300">
                Computer Skills
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {COMPUTER_SKILLS.map((skill) => (
                  <li key={skill.name} className="font-medium">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-cyan-300">
                Languages
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {PROFILE.languages.map((lang) => (
                  <li key={lang} className="font-medium">
                    {lang}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>

      <PageNavigation
        prevPage={prevPage}
        nextPage={nextPage}
        onNavigate={onNavigate}
      />
    </section>
  );
}
