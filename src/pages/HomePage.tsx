import {
  ArrowRight,
  Code2,
  FileText,
  GraduationCap,
  Mail,
  User,
} from 'lucide-react';
import { ProfilePortrait } from '../components/ProfilePortrait';
import {
  COMPUTER_SKILLS,
  EDUCATION_LIST,
  PROFILE,
  TECHNICAL_SKILLS,
  type PageId,
} from '../data/portfolioData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const highlights: Array<{
    title: string;
    detail: string;
    meta: string;
    page: PageId;
    icon: typeof User;
  }> = [
    {
      title: 'About & Objective',
      detail: 'Dedicated engineering student eager to learn and contribute.',
      meta: 'Career Objective',
      page: 'about',
      icon: User,
    },
    {
      title: 'Education',
      detail: EDUCATION_LIST[0].institution,
      meta: `${EDUCATION_LIST[0].meta} · ${EDUCATION_LIST[0].status}`,
      page: 'education',
      icon: GraduationCap,
    },
    {
      title: 'Technical & Computer Skills',
      detail: TECHNICAL_SKILLS.map((s) => s.name).join(' · '),
      meta: COMPUTER_SKILLS.map((s) => s.name).join(' · '),
      page: 'skills',
      icon: Code2,
    },
    {
      title: 'Resume & Contact',
      detail: 'View or download a print-ready copy of my resume.',
      meta: PROFILE.email,
      page: 'resume',
      icon: FileText,
    },
  ];

  return (
    <div className="animate-page-enter">
      {/* Split-Screen Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography & Actions */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-cyan-700 dark:text-cyan-300">
              Computer Science &amp; Engineering Portfolio
            </p>

            <div className="space-y-4">
              <h1 className="animate-hero-reveal font-display text-[2.15rem] leading-[1.15] font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] dark:text-white">
                Hello, I&apos;m{' '}
                <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent whitespace-nowrap dark:from-cyan-300 dark:via-sky-300 dark:to-blue-400">
                  {PROFILE.name}
                </span>
              </h1>
              <p className="animate-hero-reveal-delayed font-display text-lg font-medium text-slate-700 sm:text-2xl dark:text-cyan-100/90">
                {PROFILE.title}
              </p>
            </div>

            <p className="animate-hero-reveal-delayed max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.careerObjective}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-900/15 transition-all duration-150 hover:from-cyan-500 hover:to-blue-500 hover:shadow-[0_0_24px_rgba(34,211,238,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0"
              >
                <span>Explore My Portfolio</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all duration-150 hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:border-cyan-500/30 dark:bg-[#0E1726]/85 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              >
                <FileText className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all duration-150 hover:border-blue-500/50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0E1726]/85 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          {/* Right Column: Original Profile Photograph */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <ProfilePortrait size="hero" />
          </div>
        </div>
      </section>

      {/* Full-Width Portfolio Highlights Row */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="border-t border-slate-200 pt-12 dark:border-cyan-500/15">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Portfolio Overview
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Navigate directly to academic credentials, technical skills, and resume details.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/45 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-cyan-500/15 dark:bg-[#0D1729]/80 dark:hover:border-cyan-400/45 dark:hover:shadow-[0_0_25px_rgba(6,182,212,0.12)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cyan-600 dark:text-slate-500 dark:group-hover:text-cyan-300"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-cyan-200/75 truncate">
                    {item.meta}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
