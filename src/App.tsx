import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useHashRouter } from './hooks/useHashRouter';
import { AboutPage } from './pages/AboutPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { ContactPage } from './pages/ContactPage';
import { EducationPage } from './pages/EducationPage';
import { HomePage } from './pages/HomePage';
import { InternshipPage } from './pages/InternshipPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';
import { SkillsPage } from './pages/SkillsPage';

const THEME_STORAGE_KEY = 'gomathi-portfolio-theme';

export default function App() {
  const { currentPage, navigate, prevPage, nextPage } = useHashRouter();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return (
          <AboutPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'education':
        return (
          <EducationPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'skills':
        return (
          <SkillsPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'internship':
        return (
          <InternshipPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'projects':
        return (
          <ProjectsPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'certifications':
        return (
          <CertificationsPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'resume':
        return (
          <ResumePage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      case 'contact':
        return (
          <ContactPage
            prevPage={prevPage}
            nextPage={nextPage}
            onNavigate={navigate}
          />
        );
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#060D1B] dark:text-slate-100">
      {/* Subtle engineering grid + ambient top horizon glow */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 bg-tech-grid"
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-gradient-to-b from-cyan-500/[0.08] via-blue-500/[0.04] to-transparent dark:from-cyan-400/[0.09] dark:via-blue-600/[0.06] dark:to-transparent"
      />

      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main key={currentPage} className="relative z-10 flex-1">
        {renderPage()}
      </main>

      <Footer currentPage={currentPage} onNavigate={navigate} />
    </div>
  );
}
