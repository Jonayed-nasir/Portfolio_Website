import { Github, Globe, Linkedin, Mail, Youtube } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { JonayedLogo } from './JonayedLogo';
import { XSocialIcon } from './TechBrandIcons';

export function Footer() {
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
    <footer className="bg-white border-t border-[#ECEEF2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-9">
        {/* Main Footer Row matching reference */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <a href="#top" className="inline-flex items-center gap-2.5 whitespace-nowrap">
            <JonayedLogo size="sm" />
            <div className="flex flex-col leading-none">
              <span className="font-name text-[16.5px] font-bold tracking-[-0.015em] text-[#111317]">
                {owner.displayName}
              </span>
              <span className="text-[10.5px] font-medium text-[#666D76] mt-1">
                {navT.roleMini}
              </span>
            </div>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-semibold text-[#666D76]"
          >
            <a href="#top" className="hover:text-[#E11D24] transition-colors whitespace-nowrap">
              {navT.home}
            </a>
            <a href="#skills" className="hover:text-[#E11D24] transition-colors whitespace-nowrap">
              {navT.skills}
            </a>
            <a href="#about" className="hover:text-[#E11D24] transition-colors whitespace-nowrap">
              {navT.about}
            </a>
            <a href="#new-smart-agent" className="hover:text-[#E11D24] transition-colors whitespace-nowrap">
              {navT.product}
            </a>
            <a href="#projects" className="hover:text-[#E11D24] transition-colors whitespace-nowrap">
              {navT.projects}
            </a>
            <a href="#contact" className="hover:text-[#E11D24] transition-colors whitespace-nowrap">
              {navT.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {owner.email && (
              <a
                href={`mailto:${owner.email}`}
                aria-label={owner.email}
                title={owner.email}
                className="w-8 h-8 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] hover:border-[#E11D24] hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={featuredProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="New Smart Agent"
              className="w-8 h-8 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] hover:border-[#E11D24] hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
            {socialSlots.map((slot) =>
              slot.href ? (
                <a
                  key={slot.id}
                  href={slot.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={slot.label}
                  className="w-8 h-8 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] hover:border-[#E11D24] hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors"
                >
                  {iconForSocial(slot.id)}
                </a>
              ) : (
                <span
                  key={slot.id}
                  title={`${slot.label}: not added yet`}
                  className="w-8 h-8 rounded-full bg-[#F7F8FA] border border-[#ECEEF2] text-[#A1A8B3] flex items-center justify-center"
                >
                  {iconForSocial(slot.id)}
                </span>
              )
            )}
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="mt-7 pt-6 border-t border-[#ECEEF2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#666D76]">
          <p>
            &copy; {year} {owner.displayName}. {footT.rights}
          </p>
          <p>{footT.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
