import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Spring-lagged interactive cursor ring & dot (desktop fine pointers only).
 * Automatically expands over links, buttons, and interactive cards.
 */
export function MotionCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.4 });

  const visibleRef = useRef(false);
  const hoveredRef = useRef(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="tab"], input, textarea'));
      if (hoveredRef.current !== interactive) {
        hoveredRef.current = interactive;
        setHovered(interactive);
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hovered ? 1.65 : 1,
          borderColor: hovered ? 'rgba(225, 29, 36, 0.72)' : 'rgba(17, 19, 23, 0.30)',
          backgroundColor: hovered ? 'rgba(225, 29, 36, 0.08)' : 'rgba(255, 255, 255, 0.0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-[1.5px] backdrop-blur-[1px]"
      />
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 1.5 : hovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#E11D24]"
      />
    </div>
  );
}

/**
 * Magnetic spring wrapper pulling interactive CTAs subtly toward the cursor.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 20, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 320, damping: 20, mass: 0.35 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Giant ultra-subtle background display text that continuously drifts horizontally
 * linked to vertical page scroll.
 */
export function ScrollDriftText({
  text,
  direction = 'left',
  className = '',
}: {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? ['4%', '-12%'] : ['-12%', '4%']
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none select-none overflow-hidden w-full"
    >
      <motion.span
        style={{ x }}
        className={`block font-display font-black uppercase tracking-[-0.04em] leading-none whitespace-nowrap will-change-transform ${className}`}
      >
        {text}
      </motion.span>
    </div>
  );
}

/**
 * GPU-composited scroll-linked entrance stage: smoothly rises and scales into focus
 * without triggering backdrop-filter re-rasterization on nested glass surfaces.
 */
export function ScrollStage3D({
  children,
  className = '',
  tiltAngle = 8,
}: {
  children: ReactNode;
  className?: string;
  tiltAngle?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 58%'],
  });
  const scaleStart = tiltAngle >= 8 ? 0.96 : 0.97;
  const scale = useTransform(scrollYProgress, [0, 1], [scaleStart, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.85, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          scale,
          y,
          opacity,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Masked word-by-word kinetic slam reveal for editorial headlines.
 */
export function KineticHeadline({
  text,
  className = '',
  accentLastWord = false,
  accentColorClass = 'text-[#E11D24]',
}: {
  text: string;
  className?: string;
  accentLastWord?: boolean;
  accentColorClass?: string;
}) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => {
        const isLast = accentLastWord && idx === words.length - 1;
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ y: 18, opacity: 0.01 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.54,
              delay: Math.min(idx * 0.045, 0.26),
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block ${isLast ? accentColorClass : ''}`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

/**
 * Scroll-linked opposing horizontal row reveal.
 * Even rows glide Left -> Center -> Right while odd rows glide Right -> Center -> Left
 * strictly tied to vertical scroll progress (pure GPU transform/opacity, zero lag).
 */
export function ScrollOpposingRow({
  children,
  direction = 'ltr',
  distance = 72,
  className = '',
}: {
  children: ReactNode;
  direction?: 'ltr' | 'rtl';
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [effectiveDist, setEffectiveDist] = useState(distance);

  useEffect(() => {
    const update = () => {
      setEffectiveDist(window.innerWidth < 768 ? Math.round(distance * 0.36) : distance);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [distance]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'end 6%'],
  });

  const sign = direction === 'ltr' ? 1 : -1;
  const x = useTransform(
    scrollYProgress,
    [0, 0.32, 0.68, 1],
    [-effectiveDist * sign, 0, 0, effectiveDist * 0.72 * sign]
  );
  const y = useTransform(scrollYProgress, [0, 0.3, 0.72, 1], [18, 0, 0, -10]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.72, 1], [0.955, 1, 1, 0.975]);
  const opacity = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [0.3, 1, 1, 0.62]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ x, y, scale, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked converging card for 3- or 4-column card grids.
 * Side cards glide inward from left/right while middle cards rise upward into alignment.
 */
export function ScrollConvergeCard({
  children,
  from = 'left',
  distance = 58,
  className = '',
}: {
  children: ReactNode;
  from?: 'left' | 'right' | 'bottom';
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [effectiveDist, setEffectiveDist] = useState(distance);

  useEffect(() => {
    const update = () => {
      setEffectiveDist(window.innerWidth < 768 ? Math.round(distance * 0.36) : distance);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [distance]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'end 8%'],
  });

  const xInput = from === 'left' ? -effectiveDist : from === 'right' ? effectiveDist : 0;
  const xOut = from === 'left' ? effectiveDist * 0.55 : from === 'right' ? -effectiveDist * 0.55 : 0;
  const yInput = from === 'bottom' ? 38 : 18;

  const x = useTransform(scrollYProgress, [0, 0.34, 0.68, 1], [xInput, 0, 0, xOut]);
  const y = useTransform(scrollYProgress, [0, 0.34, 0.72, 1], [yInput, 0, 0, -12]);
  const scale = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [0.95, 1, 1, 0.975]);
  const opacity = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [0.3, 1, 1, 0.62]);

  return (
    <div ref={ref} className={`h-full ${className}`}>
      <motion.div
        style={{ x, y, scale, opacity }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

