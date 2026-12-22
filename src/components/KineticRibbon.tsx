import { useEffect, useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

/**
 * Velocity-reactive obsidian kinetic marquee ribbon separating Hero and Skills.
 * Accelerates smoothly with scroll velocity and pauses automatically off-screen.
 */
export function KineticRibbon() {
  const labels = PORTFOLIO_CONFIG.skills.map((skill) => skill.name.toUpperCase());
  const repeated = [...labels, ...labels, ...labels, ...labels];

  const containerRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(true);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 60, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [-1800, 0, 1800], [-3.2, 0, 3.2]);
  const directionRef = useRef(1);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const wrap = (min: number, max: number, v: number) => {
    const range = max - min;
    return ((((v - min) % range) + range) % range) + min;
  };

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_t, delta) => {
    if (pausedRef.current || !inViewRef.current) return;
    const dt = Math.min(delta, 50) / 1000;
    const vf = velocityFactor.get();
    if (vf < -0.05) directionRef.current = -1;
    else if (vf > 0.05) directionRef.current = 1;
    const moveBy = directionRef.current * (-1.6 - Math.abs(vf) * 0.9) * dt;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative overflow-hidden bg-[#0A0D12] border-y border-white/10 py-4 sm:py-4.5 select-none shadow-[0_18px_40px_-18px_rgba(10,13,18,0.62)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E11D24]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#0A0D12] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#0A0D12] to-transparent z-10" />

      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span className="font-display text-[12px] sm:text-[14px] font-extrabold tracking-[0.16em] text-white/90 px-4 sm:px-6 transition-colors duration-200 hover:text-white whitespace-nowrap">
              {label}
            </span>
            <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#E11D24] shadow-[0_0_12px_rgba(225,29,36,0.95)] shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
