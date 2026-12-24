import { Github, Globe, Linkedin, Mail, Youtube } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { JonayedLogo } from './JonayedLogo';
import { XSocialIcon } from './TechBrandIcons';
import { MagneticWrap } from './MotionPrimitives';

import type { PageRoute } from '../App';

interface FooterProps {
  onNavigatePage: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigatePage }: FooterProps) {
  const { owner, featuredProduct, socialSlots } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const navT = TRANSLATIONS[lang].nav;
  const footT = TRANSLATIONS[lang].footer;
  const year = new Date().getFullYear();

  const iconForSocial = (id: string) => {
    switch (id) {
      case 'github':
        return <Github className="w-4 h-4" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'youtube':
        return <Youtube className="w-4 h-4" />;
      case 'x':
        return <XSocialIcon className="w-3.5 h-3.5" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <footer className="bg-white/80 backdrop-blur-2xl border-t border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-9">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('home', 'top');
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap"
          >
            <JonayedLogo size="sm" />
            <div className="flex flex-col leading-none">
              <span className="font-name text-[16.5px] font-bold tracking-[-0.015em] text-[#111317]">
                {owner.displayName}
              </span>
              <span className="text-[10.5px] font-medium text-[#5B636E] mt-1">
                {navT.roleMini}
              </span>
            </div>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-semibold text-[#5B636E]"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'top');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.home}
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'skills');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.skills}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'about');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.about}
            </a>
            <a
              href="#new-smart-agent"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'new-smart-agent');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.product}
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'projects');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.projects}
            </a>
            <a
              href="#/books"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('books');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.books}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home', 'contact');
              }}
              className="hover:text-[#E11D24] transition-colors whitespace-nowrap"
            >
              {navT.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {owner.email && (
              <MagneticWrap strength={0.28}>
                <a
                  href={`mailto:${owner.email}`}
                  aria-label={owner.email}
                  title={owner.email}
                  className="w-9 h-9 rounded-full apple-glass-pill hover:bg-[#E11D24] hover:border-[#E11D24] hover:text-white text-[#111317] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </MagneticWrap>
            )}
            <MagneticWrap strength={0.28}>
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="New Smart Agent"
                className="w-9 h-9 rounded-full apple-glass-pill hover:bg-[#E11D24] hover:border-[#E11D24] hover:text-white text-[#111317] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
            </MagneticWrap>
            {socialSlots.map((slot) =>
              slot.href ? (
                <MagneticWrap key={slot.id} strength={0.28}>
                  <a
                    href={slot.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={slot.label}
                    className="w-9 h-9 rounded-full apple-glass-pill hover:bg-[#E11D24] hover:border-[#E11D24] hover:text-white text-[#111317] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {iconForSocial(slot.id)}
                  </a>
                </MagneticWrap>
              ) : (
                <span
                  key={slot.id}
                  title={`${slot.label}: not added yet`}
                  className="w-9 h-9 rounded-full bg-black/[0.03] ring-1 ring-inset ring-black/[0.05] text-[#A1A8B3] flex items-center justify-center"
                >
                  {iconForSocial(slot.id)}
                </span>
              )
            )}
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="mt-7 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-[#5B636E]">
          <p>
            &copy; {year} {owner.displayName}. {footT.rights}
          </p>
          <p>{footT.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
