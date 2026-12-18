import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, type PageId } from '../data/portfolioData';

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase().trim();
  if (!cleaned) return 'home';
  const matched = NAV_ITEMS.find((item) => item.id === cleaned);
  return matched ? matched.id : 'home';
}

export function useHashRouter() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToPage(window.location.hash);
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageId) => {
    const target = NAV_ITEMS.find((item) => item.id === page);
    const nextHash = target ? target.hash : '#/';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === currentPage);
  const prevPage =
    currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : NAV_ITEMS[NAV_ITEMS.length - 1];
  const nextPage =
    currentIndex < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIndex + 1] : NAV_ITEMS[0];

  return {
    currentPage,
    navigate,
    prevPage,
    nextPage,
  };
}
