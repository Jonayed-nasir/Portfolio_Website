import { useState, useEffect } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { JonayedLogo } from './JonayedLogo';

const SECTION_IDS = ['top', 'skills', 'about', 'new-smart-agent', 'projects', 'contact'];

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');

  const navLinks = [
    { id: 'top', label: t.home, href: '#top' },
    { id: 'skills', label: t.skills, href: '#skills' },
    { id: 'about', label: t.about, href: '#about' },
    { id: 'new-smart-agent', label: t.product, href: '#new-smart-agent' },
    { id: 'projects', label: t.projects, href: '#projects' },
    { id: 'contact', label: t.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (window.scrollY < 160) setActiveId('top');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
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
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-20 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#ECEEF2] shadow-[0_4px_20px_-14px_rgba(17,19,23,0.12)]'
          : 'bg-[#F7F8FA] border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Zone 1: Bold Red/Black JN Monogram + Jonayed Nasir */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group whitespace-nowrap shrink-0"
        >
          <JonayedLogo size="md" />
          <div className="flex flex-col leading-none">
            <span className="font-name text-[17.5px] font-bold tracking-[-0.015em] text-[#111317] group-hover:text-[#E11D24] transition-colors">
              {PORTFOLIO_CONFIG.owner.displayName}
            </span>
            <span className="text-[10.5px] font-medium text-[#666D76] mt-1">
              {t.roleMini}
            </span>
          </div>
        </a>

        {/* Zone 2: Clean centered single-line links with crimson active underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-1 text-[13.5px] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'font-bold text-[#E11D24]'
                    : 'font-semibold text-[#111317]/75 hover:text-[#E11D24]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-5 h-[2.5px] rounded-full bg-[#E11D24]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: ENG | BNG toggle + Crimson pill Contact button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center p-0.5 rounded-full bg-[#ECEEF2] border border-[#E2E5EB] whitespace-nowrap"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-[11px] font-bold tracking-wide rounded-full transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#111317] shadow-xs'
                  : 'text-[#666D76] hover:text-[#111317]'
              }`}
            >
              ENG
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`font-bn px-3 py-1 text-[12px] font-bold leading-none rounded-full transition-all cursor-pointer ${
                lang === 'bn'
                  ? 'bg-white text-[#111317] shadow-xs'
                  : 'text-[#666D76] hover:text-[#111317]'
              }`}
            >
              বাংলা
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_8px_18px_-6px_rgba(225,29,36,0.48)] transition-all duration-200 whitespace-nowrap shrink-0"
          >
            {t.contactCta}
            <Mail className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#ECEEF2] bg-white text-[#111317] hover:border-[#E11D24] hover:text-[#E11D24] transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-b border-[#ECEEF2] px-6 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`py-3 text-[15px] border-b border-[#ECEEF2] last:border-b-0 flex items-center justify-between ${
                  activeId === link.id
                    ? 'font-bold text-[#E11D24]'
                    : 'font-semibold text-[#111317]/80'
                }`}
              >
                <span>{link.label}</span>
                {activeId === link.id && (
                  <span className="w-2 h-2 rounded-full bg-[#E11D24]" />
                )}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full transition-colors"
            >
              {t.contactCta}
              <Mail className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
