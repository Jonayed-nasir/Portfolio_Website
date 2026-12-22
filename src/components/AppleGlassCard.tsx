import { useRef, type ReactNode, type MouseEvent } from 'react';

interface AppleGlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  maxTilt?: number;
  darkSpotlight?: boolean;
}

/**
 * Interactive Apple Liquid Glass surface with cursor-tracking specular caustics
 * and optional 60fps micro 3D tilt (automatically ignored on touch/reduced-motion).
 */
export function AppleGlassCard({
  children,
  className = '',
  tilt = true,
  maxTilt = 4,
  darkSpotlight = false,
}: AppleGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty('--mx', `${px}px`);
    el.style.setProperty('--my', `${py}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (tilt && rect.width > 0 && rect.height > 0) {
      const rx = ((py / rect.height) - 0.5) * -(maxTilt * 2);
      const ry = ((px / rect.width) - 0.5) * (maxTilt * 2);
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (tilt) {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`apple-spotlight ${darkSpotlight ? 'apple-spotlight-dark' : ''} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
