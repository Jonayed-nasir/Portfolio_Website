import { ArrowDown, ArrowRight, Github, Globe, Linkedin, Mail, Youtube } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { XSocialIcon } from './TechBrandIcons';

export function HeroSection() {
  const { owner, featuredProduct, socialSlots } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].hero;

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
    <section
      id="top"
      className="relative bg-[#F7F8FA] overflow-hidden pt-10 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-0"
    >
      {/* Subtle light abstract geometric background sheen matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute right-[-6rem] top-12 w-[30rem] h-[30rem] rounded-[3.5rem] rotate-[-18deg] bg-[#EFF1F5]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center lg:min-h-[540px]">
          {/* Left Column matching Mohsin Zahoor Reference */}
          <div className="lg:col-span-6 lg:pb-16 z-10">
            <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.12em] uppercase text-[#666D76] mb-3">
              {t.hello}
            </p>

            <h1 className="font-name text-[clamp(3rem,5.9vw,4.95rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#111317]">
              <span>{t.firstName} </span>
              <span className="italic font-semibold text-[#E11D24]">{t.lastName}</span>
            </h1>

            <p className="font-display text-[clamp(1.25rem,2.3vw,1.9rem)] font-medium tracking-[-0.02em] text-[#2B3038] mt-2">
              {t.roleLine}
            </p>

            <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-[#666D76] mt-5 max-w-[30rem]">
              {t.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_12px_26px_-8px_rgba(225,29,36,0.52)] transition-all duration-200 whitespace-nowrap"
              >
                {t.ctaWork}
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-[#111317] bg-white hover:bg-[#FFF1F2] border border-[#D8DCE3] hover:border-[#E11D24]/40 rounded-full transition-colors duration-200 whitespace-nowrap"
              >
                {t.ctaTalk}
                <Mail className="w-4 h-4 text-[#111317]" />
              </a>
            </div>

            {/* Social / Product Quick Row matching reference bottom-left hero icons */}
            <div className="mt-8 flex items-center gap-2.5">
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="New Smart Agent website"
                title={featuredProduct.domainLabel}
                className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] hover:border-[#E11D24] hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors shadow-xs"
              >
                <Globe className="w-4 h-4" />
              </a>
              {socialSlots.map((slot) =>
                slot.href ? (
                  <a
                    key={slot.id}
                    href={slot.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={slot.label}
                    className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] hover:border-[#E11D24] hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors shadow-xs"
                  >
                    {iconForSocial(slot.id)}
                  </a>
                ) : (
                  <span
                    key={slot.id}
                    title={`${slot.label}: not added yet`}
                    aria-label={`${slot.label} not added yet`}
                    className="w-9 h-9 rounded-full bg-white/70 border border-[#ECEEF2] text-[#A1A8B3] flex items-center justify-center"
                  >
                    {iconForSocial(slot.id)}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right Column: Portrait framed against signature tilted crimson shape + handwritten callout */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-center items-end">
            <div className="relative w-full max-w-[23rem] sm:max-w-[25rem] lg:pb-8">
              {/* Bold Tilted Crimson Geometric Backing Shape — straight from reference */}
              <div
                aria-hidden="true"
                className="absolute -left-4 sm:-left-6 top-7 bottom-6 sm:bottom-12 right-10 sm:right-14 bg-[#E11D24] rounded-[2.25rem] rotate-[-6deg] shadow-[0_26px_50px_-18px_rgba(225,29,36,0.45)]"
              />

              {/* Crisp framed studio portrait */}
              <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-[#0B2D6B] shadow-[0_28px_60px_-24px_rgba(17,19,23,0.3)]">
                {owner.portraitUrl && (
                  <img
                    src={owner.portraitUrl}
                    alt={t.portraitAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
            </div>

            {/* Handwritten Script Callout matching reference "Designing Better Experiences" */}
            <div
              aria-hidden="true"
              className="hidden xl:flex flex-col items-start absolute right-0 top-10 rotate-[-7deg] select-none"
            >
              <span className="font-script text-[2.3rem] font-bold leading-[0.95] text-[#111317]">
                {t.scriptLine1}
              </span>
              <span className="font-script text-[2.3rem] font-bold leading-[0.95] text-[#111317]">
                {t.scriptLine2}
              </span>
              <span className="font-script text-[2.3rem] font-bold leading-[0.95] text-[#E11D24]">
                {t.scriptLine3}
              </span>
              <svg
                viewBox="0 0 130 14"
                fill="none"
                className="w-28 h-3 mt-1 text-[#E11D24]"
              >
                <path
                  d="M2 10C34 3 82 2 128 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Subtle vertical Scroll Down cue matching reference bottom-right */}
            <a
              href="#skills"
              className="hidden xl:inline-flex flex-col items-center gap-2 absolute right-2 bottom-8 text-[11px] font-semibold tracking-wide text-[#666D76] hover:text-[#E11D24] transition-colors"
            >
              <span aria-hidden="true" className="w-[1px] h-7 bg-[#C8CDD5]" />
              <span className="text-center leading-tight max-w-[3.5rem]">{t.scrollDown}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
