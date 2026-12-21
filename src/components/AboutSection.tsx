import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { owner, featuredProduct } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].about;

  return (
    <section
      id="about"
      className="relative bg-white py-20 md:py-28 overflow-hidden"
    >
      {/* Subtle decorative crimson dot grid matching reference top-right of About */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 right-14 w-24 h-20 ref-dot-grid opacity-25"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Organic Sculpted Portrait Frame + Red Shape + Floating Real Product Badge */}
          <Reveal className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[23rem] sm:max-w-[25rem] pt-6 pb-6">
              {/* Handwritten Callout + Curved Red Arrow matching reference "Creative Thinker" */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col items-center absolute -left-6 -top-2 rotate-[-10deg] select-none z-20"
              >
                <span className="font-script text-[1.85rem] font-bold leading-[0.9] text-[#111317]">
                  {t.scriptLabel1}
                </span>
                <span className="font-script text-[1.85rem] font-bold leading-[0.9] text-[#111317]">
                  {t.scriptLabel2}
                </span>
                <svg
                  viewBox="0 0 42 28"
                  fill="none"
                  className="w-9 h-7 text-[#E11D24] mt-1"
                >
                  <path
                    d="M4 4C16 14 26 18 37 19M37 19L30 12M37 19L29 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Bold Crimson Geometric Backing Shape on Right Side */}
              <div
                aria-hidden="true"
                className="absolute right-[-12px] top-12 bottom-10 w-28 bg-[#E11D24] rounded-[2rem] rotate-[12deg] shadow-[0_20px_45px_-16px_rgba(225,29,36,0.45)]"
              />

              {/* Organic Sculpted Portrait */}
              <div className="relative aspect-[4/4.2] w-full overflow-hidden organic-portrait-frame bg-[#0B2D6B] border-4 border-white shadow-[0_24px_55px_-20px_rgba(17,19,23,0.28)] z-10">
                {owner.portraitUrl && (
                  <img
                    src={owner.portraitUrl}
                    alt={owner.displayName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>

              {/* Floating Verified Flagship Badge with REAL New Smart Agent logo */}
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -left-2 sm:-left-6 bottom-4 z-20 rounded-2xl bg-white border border-[#ECEEF2] shadow-[0_20px_44px_-14px_rgba(17,19,23,0.22)] px-4 py-3 flex items-center gap-3.5 hover:border-[#E11D24]/40 hover:-translate-y-0.5 transition-all"
              >
                <span className="w-11 h-11 rounded-xl bg-white border border-[#ECEEF2] overflow-hidden flex items-center justify-center shrink-0">
                  {featuredProduct.logoUrl && (
                    <img
                      src={featuredProduct.logoUrl}
                      alt={`${featuredProduct.name} logo`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain scale-[1.48]"
                    />
                  )}
                </span>
                <div>
                  <p className="font-display text-[14.5px] font-bold text-[#111317] leading-tight whitespace-nowrap">
                    {t.badgeTitle}
                  </p>
                  <p className="text-[11.5px] font-medium text-[#666D76] mt-0.5 whitespace-nowrap">
                    {t.badgeSubtitle}
                  </p>
                </div>
              </a>
            </div>
          </Reveal>

          {/* Right Column: About Copy + 3 Honest Focus Highlights + Red Pill Button */}
          <Reveal delay={60} className="lg:col-span-7">
            <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#E11D24] mb-3">
              {t.kicker}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111317]">
              {t.headingLead}
            </h2>
            <p className="font-display text-[clamp(1.2rem,2.1vw,1.65rem)] font-medium tracking-[-0.02em] text-[#2B3038] mt-1">
              {t.headingRole}
            </p>

            <p className="text-[15.5px] leading-[1.78] text-[#666D76] mt-5 max-w-2xl">
              {t.summary}
            </p>
            <p className="text-[15px] leading-[1.78] text-[#666D76] mt-3.5 max-w-2xl">
              {t.secondary}
            </p>

            {/* 3 Clean Focus Pillars in place of fake numbers (strict no dummy data) */}
            <div className="mt-8 pt-7 border-t border-[#ECEEF2] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <p className="font-display text-[13px] font-bold text-[#E11D24]">
                    {pillar.label}
                  </p>
                  <p className="text-[14px] font-bold text-[#111317] mt-1">
                    {pillar.title}
                  </p>
                  <p className="text-[12.5px] leading-[1.58] text-[#666D76] mt-1">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_12px_26px_-8px_rgba(225,29,36,0.52)] transition-all duration-200 whitespace-nowrap"
              >
                {t.ctaTogether}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
