import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  getYouTubeThumbUrl,
  type VideoEntry,
} from '../data/portfolioConfig';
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

interface ReelsApiResponse {
  configured: boolean;
  reels: VideoEntry[];
}

function ReelThumbnail({ reel }: { reel: VideoEntry }) {
  const candidates = [
    ...(reel.thumbnailUrl ? [reel.thumbnailUrl] : []),
    getYouTubeThumbUrl(reel.videoId, 'vertical'),
    getYouTubeThumbUrl(reel.videoId, 'hq'),
  ].filter(Boolean);

  const [step, setStep] = useState(0);
  const src = candidates[Math.min(step, candidates.length - 1)];

  const advance = () => {
    setStep((prev) => (prev < candidates.length - 1 ? prev + 1 : prev));
  };

  if (!src) {
    return (
      <div className="w-full h-full bg-[#111317] flex items-center justify-center">
        <Play className="w-8 h-8 text-white/40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={reel.title}
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={advance}
      onLoad={(e) => {
        const img = e.currentTarget;
        if (img.naturalWidth > 0 && img.naturalWidth <= 120 && step < candidates.length - 1) {
          advance();
        }
      }}
      className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
    />
  );
}

export function ProjectsVideoSection() {
  const { featuredProduct, initialVideos, reelsOrder } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].projects;
  const productT = TRANSLATIONS[lang].product;

  const [reels, setReels] = useState<VideoEntry[]>(initialVideos);
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselRafRef = useRef<number | null>(null);

  useEffect(() => {
    if (reels.length > 0 && activeCarouselIdx >= reels.length) {
      setActiveCarouselIdx(0);
    }
  }, [reels.length, activeCarouselIdx]);

  useEffect(() => {
    return () => {
      if (carouselRafRef.current !== null) {
        window.cancelAnimationFrame(carouselRafRef.current);
      }
    };
  }, []);

  const handleCarouselScroll = () => {
    if (carouselRafRef.current !== null) return;
    carouselRafRef.current = window.requestAnimationFrame(() => {
      carouselRafRef.current = null;
      const container = carouselRef.current;
      if (!container) return;
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      const cards = container.querySelectorAll<HTMLElement>('[data-carousel-item]');
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveCarouselIdx((prev) => (prev === closestIdx ? prev : closestIdx));
    });
  };

  const scrollToReelCard = (idx: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>('[data-carousel-item]');
    const target = cards[idx];
    if (!target) return;
    const targetLeft = target.offsetLeft - (container.clientWidth - target.offsetWidth) / 2;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveCarouselIdx(idx);
  };

  useEffect(() => {
    let active = true;
    let initialSignaled = false;
    const signalReelsReady = () => {
      if (initialSignaled) return;
      initialSignaled = true;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          (window as Window & { __portfolioReelsReady?: boolean }).__portfolioReelsReady = true;
          window.dispatchEvent(new CustomEvent('portfolio:reels-ready'));
        });
      });
    };

    const loadReels = async () => {
      try {
        const response = await fetch(`/api/reels?order=${encodeURIComponent(reelsOrder)}`, {
          cache: 'no-store',
        });
        if (!response.ok) return;
        const data = (await response.json()) as ReelsApiResponse;
        if (active && data.configured && Array.isArray(data.reels)) {
          setReels(data.reels);
        }
      } catch {
        // Keep current reels silently on transient network error
      } finally {
        signalReelsReady();
      }
    };

    void loadReels();

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadReels();
      }
    }, 20_000);

    const onFocus = () => {
      void loadReels();
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void loadReels();
      }
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reelsOrder]);

  useEffect(() => {
    if (activeReelIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveReelIndex(null);
      } else if (reels.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveReelIndex((prev) => (prev === null ? null : (prev + 1) % reels.length));
        } else if (e.key === 'ArrowLeft') {
          setActiveReelIndex((prev) =>
            prev === null ? null : (prev - 1 + reels.length) % reels.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeReelIndex, reels.length]);

  const activeReel = activeReelIndex !== null ? reels[activeReelIndex] ?? null : null;

  const reelsGridClass =
    reels.length === 1
      ? 'hidden md:grid grid-cols-1 max-w-[320px] gap-6 sm:gap-7'
      : reels.length === 2
        ? 'hidden md:grid grid-cols-2 max-w-[660px] gap-5 sm:gap-7'
        : reels.length === 3
          ? 'hidden md:grid grid-cols-2 lg:grid-cols-3 max-w-[1000px] gap-5 sm:gap-7'
          : 'hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7';

  return (
    <section id="projects" className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Subtle ambient pearl-rose & teal light fields for refractive Liquid Glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-2 absolute top-16 right-[-8rem] w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(15,155,142,0.10)_0%,rgba(56,189,248,0.03)_44%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none apple-aura-1 absolute bottom-12 left-[-8rem] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.08)_0%,rgba(225,29,36,0.025)_42%,transparent_72%)] will-change-transform"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Portfolio Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                aria-hidden="true"
                className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot"
              />
              <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#E11D24]">
                {t.kicker}
              </p>
            </div>
            <h2 className="font-display text-[clamp(2.3rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#111317] text-balance">
              <KineticHeadline text={t.heading} accentLastWord />
            </h2>
            <p className="text-[16.5px] sm:text-[17.5px] leading-[1.66] text-[#5B636E] mt-3.5">
              {t.subtitle}
            </p>
          </div>

          <a
            href={featuredProduct.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E11D24] hover:text-[#111317] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
          >
            {t.viewProductLink}
            <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Project 01 Apple Liquid Glass Feature Card */}
        <ScrollStage3D tiltAngle={7}>
          <AppleGlassCard
            tilt={false}
            className="group/feature relative rounded-[32px] apple-glass-strong p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center transition-shadow duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_38px_76px_-32px_rgba(17,19,23,0.24),inset_0_1.5px_0_rgba(255,255,255,1)]"
          >
            <div className="relative z-10 lg:col-span-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.04em] text-[#5B636E] mb-5">
                <span className="tabular-nums font-bold text-[#E11D24]">01</span>
                <span aria-hidden="true">·</span>
                <span>{t.projectMeta}</span>
              </div>

              <NewSmartAgentLogo size="md" tone="light" />
              <p className="text-[16.5px] leading-[1.7] text-[#4E5560] mt-4.5 max-w-[44ch]">
                {productT.tagline} {productT.coverStatement}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <MagneticWrap strength={0.2}>
                  <a
                    href={featuredProduct.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-gloss-sweep inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-bold text-white bg-[#111317] hover:bg-[#E11D24] rounded-full shadow-[0_12px_28px_-12px_rgba(17,19,23,0.45)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {t.visitLink}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </MagneticWrap>
                <a
                  href="#new-smart-agent"
                  className="text-[13.5px] font-semibold text-[#5B636E] hover:text-[#111317] transition-colors whitespace-nowrap"
                >
                  {t.readMore}
                </a>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-7">
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group apple-gloss-sweep block overflow-hidden rounded-[22px] bg-[#F1F8F7] shadow-[0_24px_54px_-26px_rgba(17,19,23,0.28),0_2px_8px_rgba(17,19,23,0.06)] ring-1 ring-white/80 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
              >
                <NewSmartAgentAnimatedAd className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]" />
              </a>
            </div>
          </AppleGlassCard>
        </ScrollStage3D>

        {/* Apple Liquid Glass Read-Only Vertical 9:16 YouTube Reels Showcase */}
        <div className="mt-20 pt-14 border-t border-black/[0.06]">
          <div className="mb-10 max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span
                aria-hidden="true"
                className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot"
              />
              <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#E11D24]">
                {t.reelsKicker}
              </p>
            </div>
            <h3 className="font-display text-[clamp(1.95rem,3.4vw,2.7rem)] font-extrabold tracking-[-0.03em] text-[#111317] text-balance">
              <KineticHeadline text={t.videosHeading} accentLastWord />
            </h3>
            <p className="text-[15.5px] text-[#5B636E] mt-2.5">
              {reels.length > 0 ? t.videosCount(reels.length) : t.videosSubtitle}
            </p>
          </div>

          {reels.length > 0 ? (
            <>
              {/* Mobile Touch-Swipe Horizontal Snap Carousel with Center Focus */}
              <div className="md:hidden">
                <div
                  ref={carouselRef}
                  onScroll={handleCarouselScroll}
                  className={`flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-4 no-scrollbar ${
                    reels.length === 1 ? 'justify-center' : ''
                  }`}
                >
                  {reels.map((reel, idx) => {
                    const isCentered = idx === activeCarouselIdx;
                    return (
                      <article
                        key={reel.id}
                        data-carousel-item
                        data-mobile-card
                        data-carousel-center={isCentered ? 'true' : 'false'}
                        className={`group shrink-0 snap-center flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          reels.length === 1
                            ? 'w-[82vw] max-w-[320px]'
                            : 'w-[76vw] max-w-[290px]'
                        } ${
                          isCentered ? 'scale-100 opacity-100' : 'scale-[0.93] opacity-72'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveReelIndex(idx)}
                          aria-label={`${t.playReel}: ${reel.title}`}
                          className="block w-full text-left cursor-pointer focus-visible:outline-none"
                        >
                          <AppleGlassCard
                            darkSpotlight
                            tilt={false}
                            className={`apple-gloss-sweep aspect-[9/16] w-full rounded-[28px] bg-[#0A0D12] ring-1 ring-inset transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isCentered
                                ? 'ring-white/40 shadow-[0_30px_58px_-20px_rgba(10,13,18,0.44),0_8px_20px_-6px_rgba(225,29,36,0.22)]'
                                : 'ring-white/18 shadow-[0_18px_38px_-22px_rgba(10,13,18,0.28)]'
                            }`}
                          >
                            <ReelThumbnail reel={reel} />

                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-b from-black/38 via-transparent to-black/38 pointer-events-none"
                            />

                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none z-10"
                            />

                            <div className="absolute top-4 left-4 right-4 z-10 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.03em] text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                              <span className="tabular-nums font-bold">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {reel.category && (
                                <>
                                  <span aria-hidden="true" className="text-white/55">
                                    ·
                                  </span>
                                  <span className="truncate">{reel.category}</span>
                                </>
                              )}
                            </div>

                            <span
                              aria-hidden="true"
                              className={`reel-play-ripple absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full backdrop-blur-xl ring-1 ring-inset text-white flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                isCentered
                                  ? 'scale-105 bg-[#E11D24]/88 ring-white/65 shadow-[0_16px_34px_-8px_rgba(225,29,36,0.58)]'
                                  : 'bg-white/22 ring-white/45 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.38)]'
                              }`}
                            >
                              <Play className="w-5 h-5 fill-current ml-0.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
                            </span>
                          </AppleGlassCard>

                          <div className="pt-3.5 px-1">
                            <h4
                              className={`font-display text-[16.5px] font-bold leading-[1.34] tracking-[-0.015em] line-clamp-2 transition-colors duration-200 ${
                                isCentered ? 'text-[#E11D24]' : 'text-[#111317]'
                              }`}
                            >
                              {reel.title}
                            </h4>
                            <div className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-[#5B636E]">
                              <span>{t.playReel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>

                {/* Mobile Interactive Carousel Dot Pagination */}
                {reels.length > 1 && (
                  <div className="mt-3 flex items-center justify-center gap-2">
                    {reels.map((reel, idx) => {
                      const isActive = idx === activeCarouselIdx;
                      return (
                        <button
                          key={reel.id}
                          type="button"
                          onClick={() => scrollToReelCard(idx)}
                          aria-label={`${idx + 1}: ${reel.title}`}
                          aria-current={isActive ? 'true' : undefined}
                          className={`h-1.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                            isActive
                              ? 'w-7 bg-[#E11D24] shadow-[0_2px_10px_rgba(225,29,36,0.45)]'
                              : 'w-1.5 bg-[#CBD2DC] hover:bg-[#9BA5B4]'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Desktop Multi-Column Grid with Opposing Scroll Convergence */}
              <div className={reelsGridClass}>
                {reels.map((reel, idx) => (
                  <ScrollConvergeCard
                    key={reel.id}
                    from={idx % 2 === 0 ? 'left' : 'right'}
                    distance={44}
                  >
                    <article className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => setActiveReelIndex(idx)}
                        aria-label={`${t.playReel}: ${reel.title}`}
                        className="block w-full text-left cursor-pointer focus-visible:outline-none"
                      >
                        {/* Sculpted 9:16 3D Tilt Liquid Glass Hardware Frame */}
                        <AppleGlassCard
                          darkSpotlight
                          maxTilt={4}
                          className="apple-gloss-sweep aspect-[9/16] w-full rounded-[28px] sm:rounded-[30px] bg-[#0A0D12] shadow-[0_26px_54px_-22px_rgba(10,13,18,0.34),0_4px_12px_-4px_rgba(10,13,18,0.12)] ring-1 ring-inset ring-white/25 transition-shadow duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_38px_72px_-24px_rgba(10,13,18,0.46),0_10px_24px_-8px_rgba(10,13,18,0.2)] group-focus-visible:ring-2 group-focus-visible:ring-[#E11D24]"
                        >
                          <ReelThumbnail reel={reel} />

                          {/* Subtle optical top & bottom scrim */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-b from-black/38 via-transparent to-black/35 pointer-events-none transition-opacity duration-500 group-hover:opacity-80"
                          />

                          {/* Specular top glass rim highlight */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none z-10"
                          />

                          {/* Quiet unboxed top metadata */}
                          <div className="absolute top-4 left-4 right-4 z-10 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.03em] text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                            <span className="tabular-nums font-bold">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {reel.category && (
                              <>
                                <span aria-hidden="true" className="text-white/55">
                                  ·
                                </span>
                                <span className="truncate">{reel.category}</span>
                              </>
                            )}
                          </div>

                          {/* Liquid Glass Play Control with ripple pulse */}
                          <span
                            aria-hidden="true"
                            className="reel-play-ripple absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 w-15 h-15 rounded-full bg-white/24 backdrop-blur-xl ring-1 ring-inset ring-white/55 text-white flex items-center justify-center shadow-[0_16px_38px_-8px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.75)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-[#E11D24]/90 group-hover:ring-white/70 group-hover:shadow-[0_18px_40px_-8px_rgba(225,29,36,0.55)]"
                          >
                            <Play className="w-5 h-5 fill-current ml-0.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
                          </span>
                        </AppleGlassCard>

                        {/* Clean Apple Store-style Typography Below Frame */}
                        <div className="pt-4 px-1">
                          <h4 className="font-display text-[16.5px] sm:text-[17.5px] font-bold text-[#111317] leading-[1.35] tracking-[-0.015em] line-clamp-2 transition-colors duration-200 group-hover:text-[#E11D24]">
                            {reel.title}
                          </h4>
                          <div className="mt-1.5 flex items-center gap-1 text-[13px] font-semibold text-[#5B636E] transition-colors duration-200 group-hover:text-[#111317]">
                            <span>{t.playReel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                      </button>
                    </article>
                  </ScrollConvergeCard>
                ))}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
              {t.emptySlots.map((slot) => (
                <div key={slot.index} className="flex flex-col">
                  <div className="aspect-[9/16] rounded-[28px] sm:rounded-[30px] bg-[#F5F5F7] border border-dashed border-[#D6DBE4] p-5 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#666D76]">
                      <span className="tabular-nums font-bold text-[#E11D24]">{slot.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>9:16</span>
                    </div>

                    <div className="flex flex-col items-center text-center gap-3">
                      <span className="w-14 h-14 rounded-full bg-white/80 backdrop-blur-md ring-1 ring-inset ring-black/5 text-[#111317]/40 flex items-center justify-center shadow-[0_8px_20px_-10px_rgba(17,19,23,0.18)]">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.04em] text-[#666D76]">
                        {t.upcomingLabel}
                      </span>
                    </div>

                    <div className="h-3" aria-hidden="true" />
                  </div>

                  <div className="pt-4 px-1">
                    <p className="font-display text-[15px] font-bold text-[#111317] leading-snug">
                      {slot.label}
                    </p>
                    <p className="text-[12.5px] text-[#666D76] mt-1">
                      {slot.sublabel}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Apple Spotlight Frosted-Glass Vertical 9:16 Player Modal */}
      {activeReel && activeReelIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReelIndex(null);
          }}
          className="animate-backdrop-fade fixed inset-0 z-[75] bg-[#07090D]/80 backdrop-blur-2xl p-4 sm:p-6 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setActiveReelIndex(null)}
            aria-label={t.closePlayer}
            className="absolute top-4 right-4 sm:top-7 sm:right-7 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-xl ring-1 ring-inset ring-white/20 text-white flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {reels.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveReelIndex((activeReelIndex - 1 + reels.length) % reels.length)
                }
                aria-label={t.prevReel}
                className="hidden sm:flex absolute left-7 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-xl ring-1 ring-inset ring-white/20 text-white items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveReelIndex((activeReelIndex + 1) % reels.length)}
                aria-label={t.nextReel}
                className="hidden sm:flex absolute right-7 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-xl ring-1 ring-inset ring-white/20 text-white items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="animate-spotlight-in w-full max-w-[390px] flex flex-col gap-4">
            <div className="aspect-[9/16] max-h-[76vh] w-full rounded-[30px] overflow-hidden bg-black ring-1 ring-white/20 shadow-[0_38px_90px_-18px_rgba(0,0,0,0.85)] mx-auto">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeReel.videoId}?autoplay=1&rel=0`}
                title={activeReel.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/60 mb-0.5">
                  <span className="tabular-nums">
                    {String(activeReelIndex + 1).padStart(2, '0')} /{' '}
                    {String(reels.length).padStart(2, '0')}
                  </span>
                  {activeReel.category && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{activeReel.category}</span>
                    </>
                  )}
                </div>
                <p className="font-display text-[14.5px] font-bold text-white truncate">
                  {activeReel.title}
                </p>
                {activeReel.note && (
                  <p className="text-xs text-white/65 truncate mt-0.5">{activeReel.note}</p>
                )}
              </div>
              <a
                href={activeReel.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E11D24] hover:bg-[#C8141A] text-white text-xs font-bold whitespace-nowrap shrink-0 shadow-[0_10px_24px_-8px_rgba(225,29,36,0.6)] transition-all duration-200 hover:-translate-y-0.5"
              >
                {t.openYoutube}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
