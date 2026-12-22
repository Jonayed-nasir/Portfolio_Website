import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Maximize2,
  RotateCw,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { NewSmartAgentLogo } from './NewSmartAgentLogo';
import { NewSmartAgentAnimatedAd } from './NewSmartAgentAnimatedAd';
import { Reveal } from './Reveal';
import { AppleGlassCard } from './AppleGlassCard';
import {
  KineticHeadline,
  MagneticWrap,
  ScrollConvergeCard,
  ScrollStage3D,
} from './MotionPrimitives';

export function NewSmartAgentSection() {
  const { featuredProduct } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].product;

  const [activeCapId, setActiveCapId] = useState(t.capabilities[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [capPaused, setCapPaused] = useState(false);

  const activeCapability =
    t.capabilities.find((cap) => cap.id === activeCapId) ?? t.capabilities[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  // Gentle auto-tour across CORE CAPABILITIES tabs (pauses on hover/click or reduced motion)
  useEffect(() => {
    if (capPaused || lightboxOpen) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveCapId((current) => {
        const idx = t.capabilities.findIndex((c) => c.id === current);
        const next = (idx + 1) % t.capabilities.length;
        return t.capabilities[next].id;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [capPaused, lightboxOpen, t.capabilities]);

  return (
    <section
      id="new-smart-agent"
      className="relative overflow-hidden bg-[#F4F8F8] border-y border-black/[0.05] py-20 md:py-28"
    >
      {/* Refractive mint-teal ambient light fields so macOS glass bar visibly bends color */}
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute top-20 left-[-8rem] w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.16)_0%,rgba(20,201,184,0.06)_42%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-2 absolute bottom-[-6rem] right-[-6rem] w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,rgba(15,155,142,0.05)_44%,transparent_72%)] will-change-transform"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Product Header Row */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#0F9B8E] mb-4">
              {t.kicker}
            </p>
            <NewSmartAgentLogo size="lg" tone="light" />
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.3rem)] font-extrabold leading-[1.09] tracking-[-0.035em] text-[#111317] mt-5 [text-wrap:balance]">
              <KineticHeadline text={t.tagline} />
            </h2>
            <p className="text-[16.5px] sm:text-[18px] leading-[1.68] text-[#5B636E] mt-4 max-w-xl">
              {t.introduction}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <MagneticWrap strength={0.2}>
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-gloss-sweep inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#0A3A3A] hover:bg-[#0F9B8E] rounded-full shadow-[0_14px_30px_-10px_rgba(10,58,58,0.48)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                {t.visitCta}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticWrap>
          </div>
        </Reveal>

        {/* Authentic macOS Safari Liquid Glass Window Showcase */}
        {featuredProduct.coverUrl && (
          <ScrollStage3D tiltAngle={9}>
            <div className="rounded-[26px] overflow-hidden apple-glass-strong shadow-[0_38px_80px_-28px_rgba(10,58,58,0.22),0_12px_28px_-14px_rgba(15,155,142,0.14)]">
              {/* Translucent macOS Liquid Glass Title & Address Bar */}
              <div className="h-13 px-4 sm:px-5 bg-white/55 backdrop-blur-2xl border-b border-white/75 flex items-center justify-between gap-3 select-none shadow-[inset_0_1px_0_rgba(255,255,255,0.98)]">
                {/* Traffic Light Window Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-[#FF5F57] ring-1 ring-inset ring-[#E0443E]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]"
                  />
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-[#FEBC2E] ring-1 ring-inset ring-[#D89E24]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]"
                  />
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-[#28C840] ring-1 ring-inset ring-[#1AAB29]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]"
                  />

                  <div className="hidden md:flex items-center gap-1 ml-3 text-[#7D8794]">
                    <ChevronLeft className="w-4 h-4" />
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </div>
                </div>

                {/* Centered Liquid Glass Safari Address Capsule */}
                <a
                  href={featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 max-w-md h-8 px-3.5 rounded-full bg-white/75 hover:bg-white ring-1 ring-inset ring-black/[0.06] shadow-[0_2px_8px_-4px_rgba(17,19,23,0.08),inset_0_1px_0_rgba(255,255,255,1)] flex items-center justify-center gap-2 text-[12px] font-medium text-[#374151] hover:text-[#0A3A3A] transition-all truncate"
                >
                  <Lock className="w-3 h-3 text-[#0F9B8E] shrink-0" />
                  <span className="truncate">https://{featuredProduct.domainLabel}</span>
                </a>

                {/* Right Browser Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={featuredProduct.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.visitCta}
                    className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full text-[#5B636E] hover:bg-white/80 hover:text-[#0A3A3A] transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={t.expandCover}
                    className="inline-flex items-center justify-center gap-1.5 px-3 h-8 rounded-full text-[11.5px] font-semibold text-[#374151] hover:bg-white/85 hover:text-[#0F9B8E] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.expandCover}</span>
                  </button>
                </div>
              </div>

              {/* Live Animated Commercial Cover inside the macOS Window */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={t.expandCover}
                className="group relative block w-full bg-[#F1F8F7] cursor-zoom-in overflow-hidden text-left"
              >
                <NewSmartAgentAnimatedAd className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.012]" />
              </button>

              {/* Translucent macOS Glass Footer Bar */}
              <div className="px-5 py-3.5 bg-white/60 backdrop-blur-xl border-t border-white/75 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5B636E]">
                <span className="font-medium text-[#111317]">{t.coverStatement}</span>
                <a
                  href={featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#0F9B8E] hover:text-[#0A3A3A] transition-colors whitespace-nowrap"
                >
                  {featuredProduct.domainLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </ScrollStage3D>
        )}

        {/* 3 Liquid Glass Problem Cards with Flowing Teal Energy Connector & Laser Beams */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5 mb-5">
            <span
              aria-hidden="true"
              className="relative w-2 h-2 rounded-full bg-[#0F9B8E] text-[#0F9B8E] hype-pulse-dot"
            />
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F9B8E]">
              {t.problemsHeading}
            </p>
          </div>

          <div className="relative">
            {/* Flowing energy beam linking cards 01 -> 02 -> 03 on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none nsa-energy-line absolute left-10 right-10 top-11 h-[2px] rounded-full bg-[#0F9B8E]/15 z-0"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {t.problems.map((problem, idx) => (
                <ScrollConvergeCard
                  key={problem.index}
                  from={idx === 0 ? 'left' : idx === 2 ? 'right' : 'bottom'}
                  distance={62}
                >
                  <div data-mobile-card className="h-full">
                    <AppleGlassCard
                      maxTilt={4.5}
                      className="mobile-card-elevate group apple-glass apple-gloss-sweep rounded-[26px] p-6 h-full transition-all duration-300 hover:shadow-[0_30px_60px_-24px_rgba(15,155,142,0.28),inset_0_1.5px_0_rgba(255,255,255,1)]"
                    >
                      {/* Subtle corner teal ambient bloom on hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.22)_0%,transparent_70%)] opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
                      />

                      {/* Giant ghost watermark index rising on hover */}
                      <span
                        aria-hidden="true"
                        className="mobile-watermark-rise pointer-events-none select-none absolute -bottom-3 right-4 font-display text-[4.8rem] font-black leading-none text-[#0F9B8E]/[0.06] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#0F9B8E]/[0.13] group-hover:-translate-y-2 group-hover:scale-105"
                      >
                        {problem.index}
                      </span>

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="mobile-badge-pop inline-flex items-center justify-center w-10 h-10 text-xs font-extrabold tabular-nums text-[#0F9B8E] bg-[#EAF7F6] ring-1 ring-inset ring-[#0F9B8E]/25 rounded-[14px] shadow-[0_6px_14px_-6px_rgba(15,155,142,0.28)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-[-4deg] group-hover:bg-[#0A3A3A] group-hover:text-white">
                          {problem.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#0F9B8E]/35 transition-all duration-300 group-hover:bg-[#0F9B8E] group-hover:scale-150"
                        />
                      </div>

                      <h3 className="relative z-10 font-display text-[18.5px] font-bold tracking-[-0.02em] text-[#111317] mt-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
                        {problem.title}
                      </h3>
                      <p className="relative z-10 text-[15px] leading-[1.66] text-[#5B636E] mt-2.5">
                        {problem.description}
                      </p>

                      {/* Expanding bottom teal laser hairline */}
                      <div
                        aria-hidden="true"
                        className="nsa-beam pointer-events-none absolute inset-x-6 bottom-0 h-[2.5px] rounded-full opacity-0 z-10"
                      />
                    </AppleGlassCard>
                  </div>
                </ScrollConvergeCard>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Capability Switcher with Auto-Tour Progress Bar & Staggered Reveals */}
        <Reveal
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div
            className="lg:col-span-4"
            onMouseEnter={() => setCapPaused(true)}
            onMouseLeave={() => setCapPaused(false)}
          >
            <div className="flex items-center gap-2.5 mb-4">
              <span
                aria-hidden="true"
                className="relative w-2 h-2 rounded-full bg-[#0F9B8E] text-[#0F9B8E] hype-pulse-dot"
              />
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F9B8E]">
                {t.capabilitiesHeading}
              </p>
            </div>
            <div
              role="tablist"
              aria-label="New Smart Agent capabilities"
              className="flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar"
            >
              {t.capabilities.map((cap, idx) => {
                const isActive = cap.id === activeCapability.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCapId(cap.id);
                      setCapPaused(true);
                    }}
                    className={`relative overflow-hidden text-left px-5 py-4 rounded-[18px] text-[15px] font-bold transition-colors duration-250 whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'text-white'
                        : 'apple-glass-pill text-[#5B636E] hover:text-[#111317]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nsa-cap-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-[18px] bg-[#0A3A3A] shadow-[0_14px_28px_-10px_rgba(10,58,58,0.5)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span
                        className={`text-[11px] tabular-nums font-extrabold ${
                          isActive ? 'text-[#2DD4BF]' : 'text-[#0F9B8E]/70'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{cap.label}</span>
                    </span>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25 }}
                        className="relative z-10 hidden lg:inline-flex text-[#2DD4BF]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.span>
                    )}

                    {/* Animated auto-cycle progress hairline inside active tab */}
                    {isActive && !capPaused && !lightboxOpen && (
                      <motion.span
                        key={`prog-${activeCapId}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.2, ease: 'linear' }}
                        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2.5px] origin-left bg-gradient-to-r from-[#0F9B8E] via-[#2DD4BF] to-[#5EEAD4] z-20"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            onMouseEnter={() => setCapPaused(true)}
            onMouseLeave={() => setCapPaused(false)}
            className="relative lg:col-span-8 apple-glass-strong rounded-[28px] p-7 md:p-9 overflow-hidden shadow-[0_28px_60px_-28px_rgba(10,58,58,0.22),inset_0_1.5px_0_rgba(255,255,255,1)]"
          >
            {/* Subtle spinning geometric ring watermark */}
            <div
              aria-hidden="true"
              className="hero-orbit-ring pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full border border-dashed border-[#0F9B8E]/18"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 w-52 h-52 rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.12)_0%,transparent_70%)]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCapability.id}
                initial={{ opacity: 0, x: 18, y: 6 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: -16, y: -4 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F9B8E] mb-2">
                  <span className="w-4 h-[2px] rounded-full bg-[#0F9B8E]" />
                  <span>{activeCapability.label}</span>
                </div>
                <h3 className="font-display text-[1.6rem] md:text-[1.95rem] font-extrabold tracking-[-0.025em] text-[#111317]">
                  {activeCapability.title}
                </h3>
                <p className="text-[16.5px] leading-[1.7] text-[#5B636E] mt-3.5 max-w-2xl">
                  {activeCapability.description}
                </p>
                <ul className="mt-7 space-y-3.5 border-t border-black/[0.06] pt-6">
                  {activeCapability.points.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08 + idx * 0.065,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-[15.5px] md:text-[16.5px] text-[#111317] flex items-start gap-3"
                    >
                      <motion.span
                        initial={{ scale: 0.4, rotate: -25 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 20,
                          delay: 0.1 + idx * 0.065,
                        }}
                        className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF7F6] ring-1 ring-inset ring-[#0F9B8E]/25 text-[#0F9B8E] flex items-center justify-center shrink-0"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </motion.span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Honest Verified Integrations Line */}
        <Reveal className="mt-10 pt-7 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <div>
            <span className="font-bold text-[#111317]">
              {t.integrationsHeading}
            </span>
            <span className="text-[#666D76] ml-0 sm:ml-3 block sm:inline mt-1 sm:mt-0">
              {featuredProduct.verifiedIntegrations.length > 0
                ? featuredProduct.verifiedIntegrations
                    .filter((item) => item.verified)
                    .map((item) => item.name)
                    .join(' · ')
                : t.integrationsNote}
            </span>
          </div>
          <a
            href={featuredProduct.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#0F9B8E] hover:text-[#0A3A3A] transition-colors whitespace-nowrap shrink-0"
          >
            {featuredProduct.domainLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </Reveal>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="New Smart Agent animated preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="animate-backdrop-fade fixed inset-0 z-[70] bg-[#07090D]/82 backdrop-blur-2xl p-4 md:p-10 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t.closeLightbox}
            className="absolute top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-xl ring-1 ring-inset ring-white/20 text-white transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="animate-spotlight-in max-w-6xl w-full rounded-[28px] overflow-hidden bg-white shadow-[0_38px_90px_-18px_rgba(0,0,0,0.85)] ring-1 ring-white/15">
            <NewSmartAgentAnimatedAd />
          </div>
        </div>
      )}
    </section>
  );
}
