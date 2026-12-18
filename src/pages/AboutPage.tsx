import { BookOpen, Code2, Globe, GraduationCap } from 'lucide-react';
import { PageNavigation } from '../components/PageNavigation';
import { ProfilePortrait } from '../components/ProfilePortrait';
import {
  COMPUTER_SKILLS,
  EDUCATION_LIST,
  PROFILE,
  TECHNICAL_SKILLS,
  type NavItem,
  type PageId,
} from '../data/portfolioData';

interface AboutPageProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ prevPage, nextPage, onNavigate }: AboutPageProps) {
  const profileDetails = [
    {
      label: 'Current Degree',
      value: EDUCATION_LIST[0].degree,
      subtext: `${EDUCATION_LIST[0].institution} · ${EDUCATION_LIST[0].meta}`,
      icon: GraduationCap,
    },
    {
      label: 'Technical Foundation',
      value: TECHNICAL_SKILLS.map((s) => s.name).join(' · '),
      subtext: 'Core programming languages studied',
      icon: Code2,
    },
    {
      label: 'Computer Proficiency',
      value: COMPUTER_SKILLS.map((s) => s.name).join(' · '),
      subtext: 'Productivity and digital tools',
      icon: BookOpen,
    },
    {
      label: 'Languages',
      value: PROFILE.languages.join(' · '),
      subtext: 'Communication languages',
      icon: Globe,
    },
  ];

  return (
    <section className="animate-page-enter mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Page Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          Profile &amp; Career Objective
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          About Me
        </h1>
      </div>

      {/* Main Split Profile Card */}
      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left: Portrait & Identity */}
        <div className="lg:col-span-4 space-y-5">
          <ProfilePortrait size="about" />
          <div className="text-center lg:text-left space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
              {PROFILE.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {EDUCATION_LIST[0].institution}
            </p>
          </div>
        </div>

        {/* Right: Career Objective Card & Academic Snapshot */}
        <div className="lg:col-span-8 space-y-8">
          <div className="rounded-2xl border border-slate-200/90 bg-white/85 p-7 shadow-sm backdrop-blur-md sm:p-9 dark:border-cyan-500/20 dark:bg-[#0D1729]/85 dark:shadow-[0_0_30px_rgba(6,182,212,0.08)]">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Career Objective
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
              {PROFILE.careerObjective}
            </p>
          </div>

          {/* Factual Academic & Skill Overview Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {profileDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <div
                  key={detail.label}
                  className="rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md transition-colors duration-150 hover:border-cyan-500/35 dark:border-cyan-500/15 dark:bg-[#0D1729]/75 dark:hover:border-cyan-400/35"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {detail.label}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {detail.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {detail.subtext}
                  </p>
                </div>
              );
            })}
          </div>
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
