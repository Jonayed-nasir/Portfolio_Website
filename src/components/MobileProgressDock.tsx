import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

const SECTION_IDS = ['top', 'skills', 'about', 'new-smart-agent', 'projects', 'contact'] as const;

/**
 * Thumb-friendly Apple Liquid Glass floating progress & section indicator pill (mobile only).
 * Appears smoothly after scrolling down, showing live section name, index, and progress bar.
 */
export function MobileProgressDock() {
  const { lang } = useLanguage();
  const navT = TRANSLATIONS[lang].nav;
  const { scrollYProgress } = useScroll();

  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionLabels: Record<(typeof SECTION_IDS)[number], string> = {
    top: navT.home,
    skills: navT.skills,
    about: navT.about,
    'new-smart-agent': navT.product,
    projects: navT.projects,
    contact: navT.contact,
  };

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);
      if (window.scrollY < 160) {
        setActiveIndex(0);
      }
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
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best && window.scrollY >= 160) {
          const idx = SECTION_IDS.indexOf(best.target.id as (typeof SECTION_IDS)[number]);
          if (idx >= 0) setActiveIndex(idx);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentId = SECTION_IDS[activeIndex] ?? 'top';
  const currentLabel = sectionLabels[currentId];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
        >
          <div className="relative overflow-hidden apple-glass-nav rounded-full pl-4 pr-1.5 py-1.5 flex items-center gap-3 shadow-[0_18px_40px_-14px_rgba(17,19,23,0.3)]">
            <span
              aria-hidden="true"
              className="relative w-2 h-2 rounded-full bg-[#E11D24] text-[#E11D24] hype-pulse-dot shrink-0"
            />

            <AnimatePresence mode="wait">
              <motion.span
                key={currentId}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="text-[12.5px] font-bold text-[#111317] whitespace-nowrap"
              >
                {currentLabel}
              </motion.span>
            </AnimatePresence>

            <span className="text-[11px] font-extrabold tabular-nums text-[#5B636E] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')}/{String(SECTION_IDS.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="w-7 h-7 rounded-full bg-[#111317] text-white flex items-center justify-center shrink-0 active:scale-90 transition-transform cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>

            {/* Razor-thin live scroll progress bar integrated on bottom edge */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scrollYProgress }}
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2.5px] origin-left bg-gradient-to-r from-[#E11D24] via-[#FF4D54] to-[#0F9B8E]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
