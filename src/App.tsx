import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { TRANSLATIONS } from './data/translations';
import { MotionCursor } from './components/MotionPrimitives';
import { PageIntro } from './components/PageIntro';
import { MobileScrollEnhancer } from './components/MobileScrollEnhancer';
import { MobileProgressDock } from './components/MobileProgressDock';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KineticRibbon } from './components/KineticRibbon';
import { AboutSection } from './components/AboutSection';
import { NewSmartAgentSection } from './components/NewSmartAgentSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsVideoSection } from './components/ProjectsVideoSection';
import { ContactSection } from './components/ContactSection';
import { BooksPage } from './components/BooksPage';
import { Footer } from './components/Footer';

export type PageRoute = 'home' | 'books';

function getPageFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/books' || hash === '#books') return 'books';
  return 'home';
}

function PortfolioShell() {
  const { lang } = useLanguage();
  const skipLabel = TRANSLATIONS[lang].skipToContent;
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentPage === 'books') {
      (window as Window & { __portfolioReelsReady?: boolean }).__portfolioReelsReady = true;
      window.dispatchEvent(new CustomEvent('portfolio:reels-ready'));
    }
  }, [currentPage]);

  const navigatePage = useCallback((page: PageRoute, sectionId?: string) => {
    if (page === 'books') {
      if (window.location.hash !== '#/books') {
        window.history.pushState(null, '', '#/books');
      }
      setCurrentPage('books');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetId = sectionId && sectionId !== 'top' ? sectionId : '';
    const nextHash = targetId ? `#${targetId}` : '#top';
    const wasBooks = getPageFromHash() === 'books';

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setCurrentPage('home');

    const scrollToTarget = () => {
      if (!targetId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasBooks) {
      window.setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111317]">
      <PageIntro />
      <MotionCursor />
      <MobileScrollEnhancer />
      {currentPage === 'home' && <MobileProgressDock />}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#E11D24] focus:text-white focus:rounded-full focus:text-sm focus:font-semibold"
      >
        {skipLabel}
      </a>

      <Navbar currentPage={currentPage} onNavigatePage={navigatePage} />

      <main id="main-content" className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {currentPage === 'books' ? (
            <motion.div
              key="route-books"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col"
            >
              <BooksPage onBack={() => navigatePage('home', 'top')} />
            </motion.div>
          ) : (
            <motion.div
              key="route-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <HeroSection />
              <KineticRibbon />
              <SkillsSection />
              <AboutSection />
              <NewSmartAgentSection />
              <ProjectsVideoSection />
              <ContactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigatePage={navigatePage} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </MotionConfig>
  );
}
