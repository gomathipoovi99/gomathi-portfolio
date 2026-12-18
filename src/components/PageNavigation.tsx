import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { NavItem, PageId } from '../data/portfolioData';

interface PageNavigationProps {
  prevPage: NavItem;
  nextPage: NavItem;
  onNavigate: (page: PageId) => void;
}

export function PageNavigation({
  prevPage,
  nextPage,
  onNavigate,
}: PageNavigationProps) {
  return (
    <div className="no-print mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-cyan-500/15">
      <button
        type="button"
        onClick={() => onNavigate(prevPage.id)}
        className="group inline-flex min-h-11 items-center gap-2.5 rounded-xl border border-slate-200 bg-white/80 px-5 py-2.5 text-sm font-medium text-slate-700 backdrop-blur-sm transition-all duration-150 hover:border-cyan-500/40 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:border-cyan-500/20 dark:bg-[#0E1726]/80 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
        <span>Previous: {prevPage.label}</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate(nextPage.id)}
        className="group inline-flex min-h-11 items-center gap-2.5 rounded-xl border border-cyan-600/30 bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:from-cyan-500 hover:to-blue-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:border-cyan-400/30"
      >
        <span>Next: {nextPage.label}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
