import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Globe, Linkedin, Mail, Youtube } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { XSocialIcon } from './TechBrandIcons';
import { MagneticWrap } from './MotionPrimitives';

export function HeroSection() {
  const { owner, featuredProduct, socialSlots } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].hero;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const wordmarkX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['0px', '72px']);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0px', '-36px']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0px', '28px']);
  const badgeY = useTransform(scrollYProgress, [0, 1], ['0px', '-58px']);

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
      ref={sectionRef}
      className="relative bg-[#F5F5F7] overflow-hidden pt-10 pb-16 md:pt-14 md:pb-24 lg:pt-14 lg:pb-0"
    >
      {/* Massive kinetic PORTFOLIO backdrop display wordmark with Framer Motion scroll drift */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-6 sm:top-4 md:top-2 lg:top-5 flex justify-center overflow-hidden z-[0]"
      >
        <motion.span
          style={{ x: wordmarkX, y: wordmarkY, scale: wordmarkScale }}
          className="kinetic-hero-wordmark font-display font-black uppercase text-[clamp(5.2rem,19vw,16.5rem)] whitespace-nowrap"
        >
          PORTFOLIO
        </motion.span>
      </div>

      {/* Soft breathing Apple pearl-crimson & sky-teal refractive light fields */}
      <div
        aria-hidden="true"
        className="apple-aura-1 pointer-events-none absolute -top-24 left-[12%] w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.14)_0%,rgba(255,220,224,0.06)_48%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="apple-aura-2 pointer-events-none absolute -bottom-24 right-[6%] w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.14)_0%,rgba(198,244,238,0.08)_46%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute right-[-5rem] top-10 w-[30rem] h-[30rem] rounded-[3.75rem] rotate-[-18deg] bg-white/45 backdrop-blur-sm border border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center lg:min-h-[580px]">
          {/* Left Column with smooth masked kinetic reveals + scroll lift */}
          <motion.div style={{ y: copyY }} className="lg:col-span-6 lg:pb-16 z-10 will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 mb-3"
            >
              <span
                aria-hidden="true"
                className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot"
              />
              <p className="text-[13px] sm:text-[14px] font-bold tracking-[0.14em] uppercase text-[#666D76]">
                {t.hello}
              </p>
            </motion.div>

            <h1 className="font-name text-[clamp(3.35rem,6.8vw,5.75rem)] font-bold leading-[1.02] tracking-[-0.028em] text-[#111317]">
              <span className="inline-block overflow-hidden py-1 -my-1 align-bottom">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block mr-[0.22em]"
                >
                  {t.firstName}
                </motion.span>
              </span>
              <span className="inline-block overflow-hidden py-1 -my-1 align-bottom">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.76, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block italic font-semibold text-[#E11D24]"
                >
                  {t.lastName}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(1.4rem,2.6vw,2.15rem)] font-semibold tracking-[-0.025em] text-[#2B3038] mt-3"
            >
              {t.roleLine}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="text-[16.5px] sm:text-[18px] leading-[1.68] text-[#5B636E] mt-5 max-w-[33rem]"
            >
              {t.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap strength={0.2}>
                <a
                  href="#projects"
                  className="group apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full shadow-[0_14px_30px_-10px_rgba(225,29,36,0.58),inset_0_1px_0_rgba(255,255,255,0.3)] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>{t.ctaWork}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.18}>
                <a
                  href="#contact"
                  className="apple-glass-pill inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-[#111317] hover:text-[#E11D24] rounded-full transition-colors duration-200 whitespace-nowrap"
                >
                  {t.ctaTalk}
                  <Mail className="w-4 h-4" />
                </a>
              </MagneticWrap>
            </motion.div>

            {/* Liquid Glass Social / Product Quick Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex items-center gap-2.5"
            >
              <MagneticWrap strength={0.25}>
                <a
                  href={featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="New Smart Agent website"
                  title={featuredProduct.domainLabel}
                  className="apple-glass-pill w-10 h-10 rounded-full hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors duration-200"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </MagneticWrap>
              {socialSlots.map((slot) =>
                slot.href ? (
                  <MagneticWrap key={slot.id} strength={0.25}>
                    <a
                      href={slot.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={slot.label}
                      className="apple-glass-pill w-10 h-10 rounded-full hover:text-[#E11D24] text-[#111317] flex items-center justify-center transition-colors duration-200"
                    >
                      {iconForSocial(slot.id)}
                    </a>
                  </MagneticWrap>
                ) : (
                  <span
                    key={slot.id}
                    title={`${slot.label}: not added yet`}
                    aria-label={`${slot.label} not added yet`}
                    className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-md border border-white/70 text-[#9CA3AF] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                  >
                    {iconForSocial(slot.id)}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Right Column: Apple Glass-Framed Portrait with continuous 3D parallax */}
          <div className="lg:col-span-6 relative flex justify-center items-end">
            <motion.div
              style={{ y: portraitY, scale: portraitScale }}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[23rem] sm:max-w-[25.5rem] lg:pb-10 will-change-transform"
            >
              {/* Slow orbiting dashed ring behind portrait */}
              <div
                aria-hidden="true"
                className="hero-orbit-ring pointer-events-none hidden sm:block absolute -inset-7 rounded-full border border-dashed border-[#E11D24]/22 -z-10"
              />

              {/* Signature tilted crimson translucent shape */}
              <div
                aria-hidden="true"
                className="absolute -left-4 sm:-left-6 top-7 bottom-6 sm:bottom-14 right-10 sm:right-14 bg-gradient-to-br from-[#E11D24] to-[#B81218] rounded-[2.6rem] rotate-[-6deg] shadow-[0_28px_56px_-18px_rgba(225,29,36,0.48),inset_0_1px_0_rgba(255,255,255,0.28)]"
              />

              {/* Sculpted Liquid Glass Portrait Bezel */}
              <div className="relative p-2 rounded-[2.5rem] apple-glass-strong shadow-[0_32px_72px_-26px_rgba(17,19,23,0.32)]">
                <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[2rem] bg-[#0B2D6B]">
                  {owner.portraitUrl && (
                    <img
                      src={owner.portraitUrl}
                      alt={t.portraitAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/18 to-transparent"
                  />
                </div>
              </div>

              {/* Floating Liquid Glass Product Pill (independent parallax speed!) */}
              <motion.a
                style={{ y: badgeY }}
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-strong absolute right-3 bottom-3 sm:-right-8 sm:bottom-16 z-20 rounded-[18px] sm:rounded-[22px] px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3 max-w-[calc(100%-1.5rem)] will-change-transform"
              >
                <img
                  src="/assets/aistudio/nsa-logo-transparent.png"
                  alt="New Smart Agent"
                  className="w-8 sm:w-9 h-auto block shrink-0"
                />
                <div className="leading-tight min-w-0">
                  <p className="font-display text-[12px] sm:text-[13px] font-bold text-[#111317] whitespace-nowrap">
                    {featuredProduct.name}
                  </p>
                  <p className="text-[10.5px] sm:text-[11px] font-medium text-[#0F9B8E] whitespace-nowrap">
                    {featuredProduct.domainLabel}
                  </p>
                </div>
              </motion.a>
            </motion.div>

            {/* Handwritten Script Callout */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, rotate: -14, scale: 0.9 }}
              animate={{ opacity: 1, rotate: -7, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="hidden xl:flex flex-col items-start absolute right-0 top-8 select-none"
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
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  d="M2 10C34 3 82 2 128 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Animated Scroll Down Cue */}
            <a
              href="#skills"
              className="hidden xl:inline-flex flex-col items-center gap-2 absolute right-2 bottom-8 text-[11px] font-semibold tracking-wide text-[#666D76] hover:text-[#E11D24] transition-colors"
            >
              <span aria-hidden="true" className="w-[1px] h-7 bg-[#C8CDD5]" />
              <span className="text-center leading-tight max-w-[3.5rem]">{t.scrollDown}</span>
              <ArrowDown className="w-3.5 h-3.5 apple-scroll-cue" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
