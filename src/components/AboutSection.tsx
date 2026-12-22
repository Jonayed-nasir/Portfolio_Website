import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { Reveal } from './Reveal';
import { AppleGlassCard } from './AppleGlassCard';
import {
  KineticHeadline,
  MagneticWrap,
  ScrollConvergeCard,
  ScrollStage3D,
} from './MotionPrimitives';

export function AboutSection() {
  const { owner, featuredProduct } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].about;

  return (
    <section
      id="about"
      className="relative bg-white py-20 md:py-28 overflow-hidden"
    >
      {/* Ambient refractive light orbs behind organic portrait and glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-2 absolute top-8 -left-24 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.10)_0%,rgba(225,29,36,0.03)_42%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute bottom-0 right-[-5rem] w-[26rem] h-[26rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.09)_0%,rgba(56,189,248,0.03)_45%,transparent_72%)] will-change-transform"
      />

      {/* Subtle decorative crimson dot grid matching top-right of About */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 right-14 w-24 h-20 ref-dot-grid opacity-20"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Organic Sculpted Glass Portrait Frame + Red Shape + Floating Liquid Glass Badge */}
          <ScrollStage3D tiltAngle={7} className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[23rem] sm:max-w-[25rem] pt-6 pb-6">
              {/* Handwritten Callout + Curved Red Arrow */}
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
                  <motion.path
                    d="M4 4C16 14 26 18 37 19M37 19L30 12M37 19L29 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>

              {/* Bold Crimson Geometric Backing Shape on Right Side */}
              <div
                aria-hidden="true"
                className="absolute right-[-12px] top-12 bottom-10 w-28 bg-[#E11D24] rounded-[2rem] rotate-[12deg] shadow-[0_24px_50px_-16px_rgba(225,29,36,0.45)]"
              />

              {/* Sculpted Frosted Glass Bezel around Organic Portrait */}
              <div className="relative p-2 organic-portrait-frame apple-glass-strong shadow-[0_30px_64px_-22px_rgba(17,19,23,0.24)] z-10">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden organic-portrait-frame bg-[#0B2D6B]">
                  {owner.portraitUrl && (
                    <img
                      src={owner.portraitUrl}
                      alt={owner.displayName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                    />
                  )}
                </div>
              </div>

              {/* Floating Verified Liquid Glass Badge with transparent RGBA nsa logo */}
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-strong apple-float-soft absolute -left-2 sm:-left-6 bottom-4 z-20 rounded-[22px] px-4 py-3 flex items-center gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_54px_-18px_rgba(15,155,142,0.28)]"
              >
                <span className="w-11 h-11 rounded-[14px] bg-[#EBF7F6]/85 ring-1 ring-inset ring-[#0F9B8E]/15 flex items-center justify-center shrink-0 p-1.5">
                  <img
                    src="/assets/aistudio/nsa-logo-transparent.png"
                    alt={`${featuredProduct.name} logo`}
                    className="w-full h-full object-contain"
                  />
                </span>
                <div>
                  <p className="font-display text-[14.5px] font-bold text-[#111317] leading-tight whitespace-nowrap">
                    {t.badgeTitle}
                  </p>
                  <p className="text-[11.5px] font-medium text-[#5B636E] mt-0.5 whitespace-nowrap">
                    {t.badgeSubtitle}
                  </p>
                </div>
              </a>
            </div>
          </ScrollStage3D>

          {/* Right Column: About Copy + 3 Liquid Glass Focus Pillars + CTA */}
          <Reveal delay={60} className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-3.5">
              <span
                aria-hidden="true"
                className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot"
              />
              <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#E11D24]">
                {t.kicker}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.45rem,4.4vw,3.55rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#111317]">
              <KineticHeadline text={t.headingLead} accentLastWord />
            </h2>
            <p className="font-display text-[clamp(1.35rem,2.3vw,1.85rem)] font-semibold tracking-[-0.02em] text-[#2B3038] mt-2">
              {t.headingRole}
            </p>

            <p className="text-[16.5px] sm:text-[17.5px] leading-[1.72] text-[#5B636E] mt-6 max-w-2xl">
              {t.summary}
            </p>
            <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#5B636E] mt-4 max-w-2xl">
              {t.secondary}
            </p>

            {/* 3 Sculpted Liquid Glass Focus Pillars converging from left / bottom / right on scroll */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {t.pillars.map((pillar, idx) => (
                <ScrollConvergeCard
                  key={pillar.label}
                  from={idx === 0 ? 'left' : idx === 2 ? 'right' : 'bottom'}
                  distance={52}
                >
                  <div data-mobile-card className="h-full">
                    <AppleGlassCard
                      maxTilt={4}
                      className="mobile-card-elevate group apple-glass apple-gloss-sweep rounded-[24px] p-5 sm:p-6 h-full transition-shadow duration-300 hover:shadow-[0_26px_52px_-24px_rgba(225,29,36,0.22),inset_0_1.5px_0_rgba(255,255,255,1)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mobile-watermark-rise pointer-events-none select-none absolute -bottom-2 right-3 font-display text-[3.6rem] font-black leading-none text-[#E11D24]/[0.05] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#E11D24]/[0.11] group-hover:-translate-y-1.5"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="relative z-10 font-display text-[12.5px] font-bold text-[#E11D24]">
                        {pillar.label}
                      </p>
                      <p className="relative z-10 text-[16.5px] font-bold text-[#111317] mt-2 leading-snug tracking-[-0.015em]">
                        {pillar.title}
                      </p>
                      <p className="relative z-10 text-[14px] leading-[1.6] text-[#5B636E] mt-2">
                        {pillar.detail}
                      </p>
                      <div
                        aria-hidden="true"
                        className="skill-beam pointer-events-none absolute inset-x-5 bottom-0 h-[2px] rounded-full opacity-0 z-10"
                      />
                    </AppleGlassCard>
                  </div>
                </ScrollConvergeCard>
              ))}
            </div>

            <div className="mt-9">
              <MagneticWrap strength={0.2}>
                <a
                  href="#contact"
                  className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_14px_30px_-8px_rgba(225,29,36,0.52)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  {t.ctaTogether}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticWrap>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
