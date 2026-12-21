import { useEffect, useState } from 'react';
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
import { Reveal } from './Reveal';

export function NewSmartAgentSection() {
  const { featuredProduct } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].product;

  const [activeCapId, setActiveCapId] = useState(t.capabilities[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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

  return (
    <section
      id="new-smart-agent"
      className="bg-[#F7F8FA] border-y border-[#ECEEF2] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Product Header Row */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#0F9B8E] mb-4">
              {t.kicker}
            </p>
            <NewSmartAgentLogo size="lg" tone="light" />
            <h2 className="font-display text-[clamp(1.85rem,3.3vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#111317] mt-5 [text-wrap:balance]">
              {t.tagline}
            </h2>
            <p className="text-[15.5px] leading-[1.72] text-[#666D76] mt-3.5 max-w-xl">
              {t.introduction}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={featuredProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#0A3A3A] hover:bg-[#0F9B8E] rounded-full shadow-[0_12px_26px_-10px_rgba(10,58,58,0.45)] transition-colors duration-200 whitespace-nowrap"
            >
              {t.visitCta}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        {/* Premium macOS Safari Browser Window Showcase */}
        {featuredProduct.coverUrl && (
          <Reveal delay={60}>
            <div className="rounded-2xl overflow-hidden bg-white border border-[#DCE1E8] shadow-[0_32px_70px_-24px_rgba(17,19,23,0.22),0_12px_28px_-14px_rgba(15,155,142,0.12)]">
              {/* Sleek macOS Title & Address Bar */}
              <div className="h-12 sm:h-13 px-4 sm:px-5 bg-gradient-to-b from-[#F9FAFB] to-[#EEF0F4] border-b border-[#DFE3E8] flex items-center justify-between gap-3 select-none">
                {/* Traffic Light Window Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-[#FF5F57] border border-[#E0443E]"
                  />
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]"
                  />
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-[#28C840] border border-[#1AAB29]"
                  />

                  <div className="hidden md:flex items-center gap-1 ml-3 text-[#8C95A2]">
                    <ChevronLeft className="w-4 h-4" />
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </div>
                </div>

                {/* Centered Safari Address Bar */}
                <a
                  href={featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 max-w-md h-8 px-3.5 rounded-lg bg-white border border-[#D6DBE2] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] flex items-center justify-center gap-2 text-[12px] font-medium text-[#374151] hover:border-[#0F9B8E] hover:text-[#0A3A3A] transition-colors truncate"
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
                    className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#666D76] hover:bg-white hover:text-[#0A3A3A] transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={t.expandCover}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 h-8 rounded-lg text-[11.5px] font-semibold text-[#374151] hover:bg-white hover:text-[#0F9B8E] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.expandCover}</span>
                  </button>
                </div>
              </div>

              {/* Crisp HD Cover Canvas inside the macOS Window */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={t.expandCover}
                className="group relative block w-full bg-[#EAF7F6] cursor-zoom-in overflow-hidden"
              >
                <img
                  src={featuredProduct.coverUrl}
                  alt="New Smart Agent: AI-Powered Business Automation and Smart Customer Support"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.012]"
                />
              </button>

              {/* Subtle macOS Status Footer */}
              <div className="px-5 py-3 bg-[#F9FAFB] border-t border-[#E6E9EE] flex flex-wrap items-center justify-between gap-3 text-xs text-[#666D76]">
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
          </Reveal>
        )}

        {/* 3 Clean White Problem Cards */}
        <Reveal className="mt-14">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F9B8E] mb-5">
            {t.problemsHeading}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.problems.map((problem) => (
              <div
                key={problem.index}
                className="group relative overflow-hidden rounded-2xl bg-white border border-[#E6E9EE] hover:border-[#0F9B8E]/45 shadow-[0_14px_34px_-22px_rgba(17,19,23,0.16)] hover:-translate-y-0.5 transition-all p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#0F9B8E] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
                <span className="inline-flex items-center justify-center w-9 h-9 text-xs font-bold tabular-nums text-[#0F9B8E] bg-[#EAF7F6] border border-[#0F9B8E]/15 rounded-xl">
                  {problem.index}
                </span>
                <h3 className="font-display text-[16px] font-bold text-[#111317] mt-4">
                  {problem.title}
                </h3>
                <p className="text-sm leading-[1.68] text-[#666D76] mt-2">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Interactive Capability Switcher */}
        <Reveal className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F9B8E] mb-4">
              {t.capabilitiesHeading}
            </p>
            <div
              role="tablist"
              aria-label="New Smart Agent capabilities"
              className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0"
            >
              {t.capabilities.map((cap) => {
                const isActive = cap.id === activeCapability.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCapId(cap.id)}
                    className={`text-left px-4 py-3.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[#0A3A3A] text-white border-[#0A3A3A] shadow-sm'
                        : 'bg-white text-[#666D76] border-[#ECEEF2] hover:text-[#111317] hover:border-[#0F9B8E]/40'
                    }`}
                  >
                    {cap.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-8 rounded-2xl bg-white border border-[#ECEEF2] shadow-[0_14px_34px_-22px_rgba(17,19,23,0.16)] p-7 md:p-9"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold tracking-[-0.02em] text-[#111317]">
              {activeCapability.title}
            </h3>
            <p className="text-[15px] leading-[1.72] text-[#666D76] mt-3 max-w-2xl">
              {activeCapability.description}
            </p>
            <ul className="mt-6 space-y-3 border-t border-[#ECEEF2] pt-6">
              {activeCapability.points.map((point) => (
                <li
                  key={point}
                  className="text-sm md:text-[15px] text-[#111317] flex items-start gap-3"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF7F6] text-[#0F9B8E] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Honest Verified Integrations Line */}
        <Reveal className="mt-10 pt-7 border-t border-[#E2E5EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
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
      {lightboxOpen && featuredProduct.coverUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="New Smart Agent cover preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="fixed inset-0 z-[70] bg-black/88 p-4 md:p-10 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t.closeLightbox}
            className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-6xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl">
            <img
              src={featuredProduct.coverUrl}
              alt="New Smart Agent full-resolution cover preview"
              referrerPolicy="no-referrer"
              className="w-full h-auto block max-h-[85vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
