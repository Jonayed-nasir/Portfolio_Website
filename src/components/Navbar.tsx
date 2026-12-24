import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Mail, Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { JonayedLogo } from './JonayedLogo';
import { MagneticWrap } from './MotionPrimitives';

import type { PageRoute } from '../App';

const SECTION_IDS = ['top', 'skills', 'about', 'new-smart-agent', 'projects', 'contact'];

interface NavbarProps {
  currentPage: PageRoute;
  onNavigatePage: (page: PageRoute, sectionId?: string) => void;
}

export function Navbar({ currentPage, onNavigatePage }: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const scrolledRef = useRef(false);

  const { scrollYProgress } = useScroll();

  const navLinks: { id: string; label: string; href: string; page: PageRoute }[] = [
    { id: 'top', label: t.home, href: '#top', page: 'home' },
    { id: 'skills', label: t.skills, href: '#skills', page: 'home' },
    { id: 'about', label: t.about, href: '#about', page: 'home' },
    { id: 'new-smart-agent', label: t.product, href: '#new-smart-agent', page: 'home' },
    { id: 'projects', label: t.projects, href: '#projects', page: 'home' },
    { id: 'books', label: t.books, href: '#/books', page: 'books' },
    { id: 'contact', label: t.contact, href: '#contact', page: 'home' },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nextScrolled = y > 24;
      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (y < 160) setActiveId((prev) => (prev === 'top' ? prev : 'top'));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentPage === 'books') return;
    if (typeof IntersectionObserver === 'undefined') return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && window.scrollY >= 160) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  const effectiveActiveId = currentPage === 'books' ? 'books' : activeId;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'pt-2.5 px-2.5 sm:pt-3 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      {/* Direct GPU-synced razor-thin scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none origin-left bg-gradient-to-r from-[#E11D24] via-[#FF4D54] to-[#0F9B8E] will-change-transform"
        style={{ scaleX: scrollYProgress }}
      />

      <div
        className={`mx-auto w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between gap-2 sm:gap-4 ${
          scrolled
            ? 'max-w-[1220px] h-14 sm:h-16 px-3 sm:px-6 rounded-full apple-glass-nav'
            : 'max-w-7xl h-16 sm:h-20 px-4 sm:px-8 lg:px-12 bg-transparent'
        }`}
      >
        {/* Zone 1: Bold Red/Black JN Monogram + Jonayed Nasir */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePage('home', 'top');
          }}
          className="inline-flex items-center gap-2 sm:gap-2.5 group min-w-0 shrink"
        >
          <span className="shrink-0 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
            <JonayedLogo size={scrolled ? 'sm' : 'md'} />
          </span>
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-name text-[15px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#111317] group-hover:text-[#E11D24] transition-colors truncate">
              {PORTFOLIO_CONFIG.owner.displayName}
            </span>
            <span className="hidden sm:block text-[10.5px] font-medium text-[#5B636E] mt-0.5 truncate">
              {t.roleMini}
            </span>
          </div>
        </a>

        {/* Zone 2: Spring-sliding active indicator desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 px-1.5 py-1 rounded-full shrink-0"
        >
          {navLinks.map((link) => {
            const isActive = effectiveActiveId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage(link.page, link.page === 'home' ? link.id : undefined);
                }}
                aria-current={isActive ? 'true' : undefined}
                className={`relative px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'font-bold text-[#E11D24]'
                    : 'font-semibold text-[#111317]/75 hover:text-[#111317]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#E11D24]/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Liquid Glass ENG | বাংলা toggle + Magnetic Crimson CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center p-0.5 rounded-full bg-black/[0.055] backdrop-blur-md shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] whitespace-nowrap"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`relative px-2 sm:px-2.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-wide rounded-full transition-colors duration-200 cursor-pointer ${
                lang === 'en' ? 'text-[#111317]' : 'text-[#5B636E] hover:text-[#111317]'
              }`}
            >
              {lang === 'en' && (
                <motion.span
                  layoutId="nav-lang-pill"
                  transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_3px_10px_-3px_rgba(17,19,23,0.18)] -z-10"
                />
              )}
              ENG
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`relative font-bn px-2.5 sm:px-3 py-1 text-[11px] sm:text-[12px] font-bold leading-none rounded-full transition-colors duration-200 cursor-pointer ${
                lang === 'bn' ? 'text-[#111317]' : 'text-[#5B636E] hover:text-[#111317]'
              }`}
            >
              {lang === 'bn' && (
                <motion.span
                  layoutId="nav-lang-pill"
                  transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_3px_10px_-3px_rgba(17,19,23,0.18)] -z-10"
                />
              )}
              বাংলা
            </button>
          </div>

          <div className="hidden sm:block">
            <MagneticWrap strength={0.18}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('home', 'contact');
                }}
                className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2.5 text-[13px] font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_10px_22px_-8px_rgba(225,29,36,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {t.contactCta}
                <Mail className="w-3.5 h-3.5" />
              </a>
            </MagneticWrap>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isOpen}
            className="lg:hidden apple-glass-pill shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#111317] hover:text-[#E11D24] transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-2 mx-2.5 sm:mx-6 rounded-[26px] apple-glass-strong px-5 py-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    onNavigatePage(link.page, link.page === 'home' ? link.id : undefined);
                  }}
                  className={`py-3 px-3 rounded-2xl text-[15px] flex items-center justify-between transition-colors ${
                    effectiveActiveId === link.id
                      ? 'font-bold text-[#E11D24] bg-[#E11D24]/[0.08]'
                      : 'font-semibold text-[#111317]/80 hover:bg-black/[0.04]'
                  }`}
                >
                  <span>{link.label}</span>
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  onNavigatePage('home', 'contact');
                }}
                className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_10px_22px_-8px_rgba(225,29,36,0.5)] transition-colors"
              >
                {t.contactCta}
                <Mail className="w-4 h-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
