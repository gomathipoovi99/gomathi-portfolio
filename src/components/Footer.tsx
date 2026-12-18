import { ArrowUp, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type PageId } from '../data/portfolioData';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-slate-200 bg-white/90 transition-colors duration-200 dark:border-cyan-500/15 dark:bg-[#050B17]/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-display text-xl font-bold tracking-wider text-slate-900 dark:text-white"
            >
              {PROFILE.brandMark}
            </a>
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
              {PROFILE.title}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Dedicated to continuous learning, practical software engineering, and
              meaningful contribution to technology teams.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Quick Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.hash}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      className={`transition-colors whitespace-nowrap ${
                        isActive
                          ? 'font-medium text-cyan-700 dark:text-cyan-300'
                          : 'text-slate-600 hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Contact Information
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-2.5 text-slate-600 transition-colors hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                <Phone className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span className="font-mono tabular-nums">{PROFILE.phone}</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 text-slate-600 transition-colors hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300 break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-top */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center dark:border-slate-800/80">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-cyan-500/40 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:border-cyan-500/20 dark:bg-[#0E1726] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
