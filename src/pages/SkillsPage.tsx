import {
  Code2,
  Cpu,
  FileText,
  Globe,
  Presentation,
  Terminal,
} from 'lucide-react';
import { PageNavigation } from '../components/PageNavigation';
import {
  COMPUTER_SKILLS,
  TECHNICAL_SKILLS,
  type NavItem,
  type PageId,
} from '../data/portfolioData';

interface SkillsPageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

const TECHNICAL_ICONS: Record<string, typeof Code2> = {
  C: Terminal,
  'C++': Cpu,
  Java: Code2,
};

const COMPUTER_ICONS: Record<string, typeof FileText> = {
  'MS Word': FileText,
  'MS PowerPoint': Presentation,
  'Internet Browsing': Globe,
};

export function SkillsPage({ prevPage, nextPage, onNavigate }: SkillsPageProps) {
  return (
    <section className="animate-page-enter mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          Capabilities &amp; Tools
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Skills
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Programming languages and computer productivity skills developed through academic coursework.
        </p>
      </div>

      {/* Technical Skills Section */}
      <div className="mt-12 space-y-6">
        <div className="border-b border-slate-200 pb-3 dark:border-cyan-500/15">
          <h2 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl dark:text-white">
            01. Technical Skills
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Core programming languages
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TECHNICAL_SKILLS.map((skill) => {
            const Icon = TECHNICAL_ICONS[skill.name] ?? Code2;
            return (
              <article
                key={skill.name}
                className="group rounded-2xl border border-slate-200/90 bg-white/85 p-7 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/45 hover:shadow-md dark:border-cyan-500/20 dark:bg-[#0D1729]/85 dark:hover:border-cyan-400/50 dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.14)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 text-cyan-700 ring-1 ring-cyan-500/20 dark:text-cyan-300 dark:ring-cyan-400/25">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Programming Language
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.summary}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Computer Skills Section */}
      <div className="mt-14 space-y-6">
        <div className="border-b border-slate-200 pb-3 dark:border-cyan-500/15">
          <h2 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl dark:text-white">
            02. Computer Skills
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Office productivity and everyday digital fluency
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {COMPUTER_SKILLS.map((skill) => {
            const Icon = COMPUTER_ICONS[skill.name] ?? Globe;
            return (
              <article
                key={skill.name}
                className="group rounded-2xl border border-slate-200/90 bg-white/85 p-7 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45 hover:shadow-md dark:border-blue-500/20 dark:bg-[#0D1729]/85 dark:hover:border-cyan-400/50 dark:hover:shadow-[0_0_28px_rgba(59,130,246,0.14)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-cyan-500/15 text-blue-700 ring-1 ring-blue-500/20 dark:text-blue-300 dark:ring-blue-400/25">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Computer Skill
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.summary}
                </p>
              </article>
            );
          })}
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
