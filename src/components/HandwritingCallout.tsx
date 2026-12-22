import { useEffect, useRef } from 'react';

interface HandwritingCalloutProps {
  line1: string;
  line2: string;
  line3: string;
  variant?: 'desktop' | 'mobile';
}

interface LineMetrics {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Cubic Bezier matching the underline path: M2 10 C34 3 82 2 128 7 (viewBox 130x14)
function sampleUnderlineBezier(t: number, width: number, height: number) {
  const u = 1 - t;
  const x =
    u * u * u * 2 +
    3 * u * u * t * 34 +
    3 * u * t * t * 82 +
    t * t * t * 128;
  const y =
    u * u * u * 10 +
    3 * u * u * t * 3 +
    3 * u * t * t * 2 +
    t * t * t * 7;
  return {
    x: (x / 130) * width,
    y: (y / 14) * height,
  };
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

// Timeline segments (ms)
const T_ENTER = 420;
const T_WRITE_1 = 760;
const T_HOP_12 = 240;
const T_WRITE_2 = 760;
const T_HOP_23 = 240;
const T_WRITE_3 = 760;
const T_HOP_UL = 220;
const T_DRAW_UL = 580;
const T_EXIT = 440;
const T_HOLD = 3800;
const T_RESET = 380;

const S1 = T_ENTER;
const S2 = S1 + T_WRITE_1;
const S3 = S2 + T_HOP_12;
const S4 = S3 + T_WRITE_2;
const S5 = S4 + T_HOP_23;
const S6 = S5 + T_WRITE_3;
const S7 = S6 + T_HOP_UL;
const S8 = S7 + T_DRAW_UL;
const S9 = S8 + T_EXIT;
const S10 = S9 + T_HOLD;
const TOTAL_CYCLE = S10 + T_RESET;

export function HandwritingCallout({
  line1,
  line2,
  line3,
  variant = 'desktop',
}: HandwritingCalloutProps) {
  const isMobile = variant === 'mobile';
  const penSize = isMobile ? 36 : 56;
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  const underlineWrapRef = useRef<HTMLDivElement>(null);
  const underlinePathRef = useRef<SVGPathElement>(null);
  const penRef = useRef<HTMLDivElement>(null);
  const penInkDotRef = useRef<HTMLSpanElement>(null);
  const penBodyAccentRef = useRef<SVGPathElement>(null);
  const penNibTipRef = useRef<SVGPathElement>(null);
  const inkLayerRef = useRef<HTMLDivElement>(null);
  const replayRequestedRef = useRef(false);
  const hasMountedRef = useRef(false);

  const handleReplay = () => {
    replayRequestedRef.current = true;
  };

  useEffect(() => {
    const root = rootRef.current;
    const pen = penRef.current;
    const inkLayer = inkLayerRef.current;
    const ulWrap = underlineWrapRef.current;
    const ulPath = underlinePathRef.current;
    const inkDot = penInkDotRef.current;
    const penAccent = penBodyAccentRef.current;
    const penNib = penNibTipRef.current;

    if (!root || !pen || !inkLayer || !ulWrap || !ulPath) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pathLength = ulPath.getTotalLength();
    ulPath.style.strokeDasharray = `${pathLength}`;

    const setStaticComplete = () => {
      lineRefs.current.forEach((el) => {
        if (el) el.style.clipPath = 'inset(-28% -8% -28% -8%)';
      });
      ulPath.style.strokeDashoffset = '0';
      inkLayer.style.opacity = '1';
      pen.style.opacity = '0';
      if (inkDot) inkDot.style.opacity = '0';
    };

    if (prefersReduced) {
      setStaticComplete();
      return;
    }

    const measure = () => {
      const lines: LineMetrics[] = lineRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0, w: 100, h: 36 };
        // Use unrotated local offsets relative to root
        return {
          x: el.offsetLeft,
          y: el.offsetTop,
          w: el.offsetWidth,
          h: el.offsetHeight,
        };
      });
      const ul = {
        x: ulWrap.offsetLeft,
        y: ulWrap.offsetTop,
        w: ulWrap.offsetWidth || 112,
        h: ulWrap.offsetHeight || 12,
      };
      return { lines, ul };
    };

    let metrics = measure();

    const setLineProgress = (idx: number, p: number) => {
      const el = lineRefs.current[idx];
      if (!el) return;
      if (p <= 0) {
        el.style.clipPath = 'inset(-28% 108% -28% -8%)';
      } else if (p >= 1) {
        el.style.clipPath = 'inset(-28% -8% -28% -8%)';
      } else {
        const rightInset = Math.max(-8, (1 - p) * 100);
        el.style.clipPath = `inset(-28% ${rightInset}% -28% -8%)`;
      }
    };

    const setInkColor = (isRed: boolean) => {
      const color = isRed ? '#E11D24' : '#111317';
      if (inkDot) {
        inkDot.style.backgroundColor = color;
        inkDot.style.boxShadow = isRed
          ? '0 0 10px 2px rgba(225,29,36,0.55)'
          : '0 0 8px 1px rgba(17,19,23,0.35)';
      }
      if (penAccent) {
        penAccent.setAttribute('fill', isRed ? '#E11D24' : '#2C323D');
      }
      if (penNib) {
        penNib.setAttribute('stroke', isRed ? '#E11D24' : '#111317');
      }
    };

    // Hide everything initially so pen writes from blank slate cleanly
    setLineProgress(0, 0);
    setLineProgress(1, 0);
    setLineProgress(2, 0);
    ulPath.style.strokeDashoffset = `${pathLength}`;
    pen.style.opacity = '0';
    inkLayer.style.opacity = '1';

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';
    const introAlreadyDone =
      hasMountedRef.current ||
      Boolean((window as Window & { __portfolioIntroDone?: boolean }).__portfolioIntroDone);
    let introReady = introAlreadyDone;
    let elapsed = introAlreadyDone ? 0 : -260;
    hasMountedRef.current = true;
    let lastTs: number | null = null;

    const onIntroDone = () => {
      introReady = true;
      elapsed = -240; // Brief graceful breath as curtain lifts
      lastTs = null;
      metrics = measure();
    };
    if (!introAlreadyDone) {
      window.addEventListener('portfolio:intro-done', onIntroDone, { once: true });
    }

    // Wait briefly for Caveat webfont so widths measure accurately
    document.fonts?.ready?.then(() => {
      metrics = measure();
    });

    const onResize = () => {
      metrics = measure();
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) lastTs = null;
      },
      { threshold: 0.05 }
    );
    observer.observe(root);

    const onVisibility = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible) lastTs = null;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const drawPen = (
      x: number,
      y: number,
      opacity: number,
      angleDeg: number,
      liftScale: number,
      showInkDot: boolean
    ) => {
      pen.style.opacity = `${opacity}`;
      pen.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(1)}deg) scale(${liftScale.toFixed(3)})`;
      if (inkDot) {
        inkDot.style.opacity = showInkDot ? `${opacity}` : '0';
      }
    };

    const tick = (ts: number) => {
      rafId = window.requestAnimationFrame(tick);

      if (!introReady && (window as Window & { __portfolioIntroDone?: boolean }).__portfolioIntroDone) {
        introReady = true;
        elapsed = -240;
        lastTs = null;
        metrics = measure();
      }

      if (!introReady || !isVisible || !isTabVisible || root.offsetParent === null) {
        lastTs = ts;
        return;
      }

      if (replayRequestedRef.current) {
        replayRequestedRef.current = false;
        metrics = measure();
        elapsed = 0;
        lastTs = ts;
      }

      const dt = lastTs === null ? 16 : Math.min(ts - lastTs, 50);
      lastTs = ts;
      elapsed += dt;

      if (elapsed < 0) {
        // Still waiting for curtain reveal
        return;
      }

      if (elapsed >= TOTAL_CYCLE) {
        elapsed = elapsed % TOTAL_CYCLE;
        metrics = measure();
      }

      const { lines, ul } = metrics;
      const l0 = lines[0];
      const l1 = lines[1];
      const l2 = lines[2];

      // Baseline offsets so nib sits near lower writing edge of Caveat strokes
      const yFactor = isMobile ? 0.68 : 0.66;
      const l0Start = { x: l0.x + 2, y: l0.y + l0.h * yFactor };
      const l0End = { x: l0.x + l0.w + 2, y: l0.y + l0.h * yFactor };
      const l1Start = { x: l1.x + 2, y: l1.y + l1.h * yFactor };
      const l1End = { x: l1.x + l1.w + 2, y: l1.y + l1.h * yFactor };
      const l2Start = { x: l2.x + 2, y: l2.y + l2.h * yFactor };
      const l2End = { x: l2.x + l2.w + 2, y: l2.y + l2.h * yFactor };
      const ulStartLocal = sampleUnderlineBezier(0, ul.w, ul.h);
      const ulStart = { x: ul.x + ulStartLocal.x, y: ul.y + ulStartLocal.y };
      const ulEndLocal = sampleUnderlineBezier(1, ul.w, ul.h);
      const ulEnd = { x: ul.x + ulEndLocal.x, y: ul.y + ulEndLocal.y };
      const wobbleAmp = isMobile ? 3.2 : 5.2;
      const enterOffsetX = isMobile ? 22 : 38;
      const enterOffsetY = isMobile ? 20 : 34;

      if (elapsed < S1) {
        // Pen swoops smoothly onto paper at start of line 1
        const p = easeOutCubic(elapsed / T_ENTER);
        inkLayer.style.opacity = '1';
        setLineProgress(0, 0);
        setLineProgress(1, 0);
        setLineProgress(2, 0);
        ulPath.style.strokeDashoffset = `${pathLength}`;
        setInkColor(false);
        const px = l0Start.x + (1 - p) * enterOffsetX;
        const py = l0Start.y - (1 - p) * enterOffsetY;
        drawPen(px, py, p, -8 + (1 - p) * 14, 1.08 - p * 0.08, p > 0.8);
      } else if (elapsed < S2) {
        // Writing line 1 ("Building")
        const raw = (elapsed - S1) / T_WRITE_1;
        const p = easeInOutQuad(raw);
        setLineProgress(0, p);
        setLineProgress(1, 0);
        setLineProgress(2, 0);
        ulPath.style.strokeDashoffset = `${pathLength}`;
        setInkColor(false);
        const wobbleY = Math.sin(raw * Math.PI * 10) * wobbleAmp * Math.sin(raw * Math.PI);
        const wobbleRot = Math.cos(raw * Math.PI * 8) * 3.8;
        drawPen(l0Start.x + p * l0.w, l0Start.y + wobbleY, 1, -4 + wobbleRot, 1, true);
      } else if (elapsed < S3) {
        // Lift & hop from line 1 end to line 2 start
        const raw = (elapsed - S2) / T_HOP_12;
        const p = easeInOutCubic(raw);
        setLineProgress(0, 1);
        setInkColor(false);
        const arc = Math.sin(raw * Math.PI) * -10;
        const px = l0End.x + (l1Start.x - l0End.x) * p;
        const py = l0End.y + (l1Start.y - l0End.y) * p + arc;
        drawPen(px, py, 1, -4 + Math.sin(raw * Math.PI) * 10, 1 + Math.sin(raw * Math.PI) * 0.08, false);
      } else if (elapsed < S4) {
        // Writing line 2 ("Smart AI")
        const raw = (elapsed - S3) / T_WRITE_2;
        const p = easeInOutQuad(raw);
        setLineProgress(0, 1);
        setLineProgress(1, p);
        setLineProgress(2, 0);
        setInkColor(false);
        const wobbleY = Math.sin(raw * Math.PI * 11) * wobbleAmp * Math.sin(raw * Math.PI);
        const wobbleRot = Math.cos(raw * Math.PI * 9) * 3.8;
        drawPen(l1Start.x + p * l1.w, l1Start.y + wobbleY, 1, -4 + wobbleRot, 1, true);
      } else if (elapsed < S5) {
        // Lift & hop from line 2 end to line 3 start (ink switches to crimson!)
        const raw = (elapsed - S4) / T_HOP_23;
        const p = easeInOutCubic(raw);
        setLineProgress(0, 1);
        setLineProgress(1, 1);
        setInkColor(raw > 0.45);
        const arc = Math.sin(raw * Math.PI) * -10;
        const px = l1End.x + (l2Start.x - l1End.x) * p;
        const py = l1End.y + (l2Start.y - l1End.y) * p + arc;
        drawPen(px, py, 1, -4 + Math.sin(raw * Math.PI) * 10, 1 + Math.sin(raw * Math.PI) * 0.08, false);
      } else if (elapsed < S6) {
        // Writing line 3 ("Systems" in crimson)
        const raw = (elapsed - S5) / T_WRITE_3;
        const p = easeInOutQuad(raw);
        setLineProgress(0, 1);
        setLineProgress(1, 1);
        setLineProgress(2, p);
        setInkColor(true);
        const wobbleY = Math.sin(raw * Math.PI * 10) * wobbleAmp * Math.sin(raw * Math.PI);
        const wobbleRot = Math.cos(raw * Math.PI * 8) * 3.8;
        drawPen(l2Start.x + p * l2.w, l2Start.y + wobbleY, 1, -4 + wobbleRot, 1, true);
      } else if (elapsed < S7) {
        // Lift & glide to underline start
        const raw = (elapsed - S6) / T_HOP_UL;
        const p = easeInOutCubic(raw);
        setLineProgress(2, 1);
        setInkColor(true);
        const arc = Math.sin(raw * Math.PI) * -8;
        const px = l2End.x + (ulStart.x - l2End.x) * p;
        const py = l2End.y + (ulStart.y - l2End.y) * p + arc;
        drawPen(px, py, 1, -3 + Math.sin(raw * Math.PI) * 9, 1 + Math.sin(raw * Math.PI) * 0.07, false);
      } else if (elapsed < S8) {
        // Drawing the curved red underline strictly along the Bezier
        const raw = (elapsed - S7) / T_DRAW_UL;
        const p = easeInOutCubic(raw);
        setInkColor(true);
        ulPath.style.strokeDashoffset = `${pathLength * (1 - p)}`;
        const local = sampleUnderlineBezier(p, ul.w, ul.h);
        drawPen(ul.x + local.x, ul.y + local.y, 1, -6 + p * 8, 1, true);
      } else if (elapsed < S9) {
        // Pen gracefully lifts off paper and fades out
        const raw = (elapsed - S8) / T_EXIT;
        const p = easeOutCubic(raw);
        ulPath.style.strokeDashoffset = '0';
        setInkColor(true);
        drawPen(ulEnd.x + p * 28, ulEnd.y - p * 30, 1 - p, 2 + p * 16, 1 + p * 0.12, false);
      } else if (elapsed < S10) {
        // Hold finished handwritten artwork cleanly on screen
        inkLayer.style.opacity = '1';
        ulPath.style.strokeDashoffset = '0';
        pen.style.opacity = '0';
        if (inkDot) inkDot.style.opacity = '0';
      } else {
        // Soft fade out before next loop replay
        const raw = (elapsed - S10) / T_RESET;
        inkLayer.style.opacity = `${(1 - easeInOutCubic(raw)).toFixed(3)}`;
        pen.style.opacity = '0';
        if (inkDot) inkDot.style.opacity = '0';
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('portfolio:intro-done', onIntroDone);
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
    };
  }, [line1, line2, line3, isMobile]);

  const textClass = isMobile
    ? 'font-script text-[1.22rem] sm:text-[1.45rem] font-bold leading-[0.94] whitespace-nowrap will-change-[clip-path]'
    : 'font-script text-[2.3rem] font-bold leading-[0.95] whitespace-nowrap will-change-[clip-path]';

  const gradientSuffix = isMobile ? 'mobile' : 'desktop';

  return (
    <div
      ref={rootRef}
      onClick={handleReplay}
      aria-hidden="true"
      className={
        isMobile
          ? 'xl:hidden flex flex-col items-start absolute -top-9 right-0 sm:-top-8 sm:-right-6 z-20 select-none cursor-pointer -rotate-[6deg] rounded-[18px] bg-white/90 backdrop-blur-md px-3 py-1.5 sm:px-3.5 sm:py-2 ring-1 ring-white shadow-[0_14px_30px_-10px_rgba(17,19,23,0.22),inset_0_1px_0_rgba(255,255,255,1)]'
          : 'hidden xl:flex flex-col items-start absolute right-0 top-8 z-20 select-none cursor-pointer -rotate-[7deg]'
      }
    >
      {/* Handwritten Ink Layer */}
      <div ref={inkLayerRef} className="flex flex-col items-start will-change-[opacity]">
        <span
          ref={(el) => {
            lineRefs.current[0] = el;
          }}
          className={`${textClass} text-[#111317]`}
        >
          {line1}
        </span>
        <span
          ref={(el) => {
            lineRefs.current[1] = el;
          }}
          className={`${textClass} text-[#111317]`}
        >
          {line2}
        </span>
        <span
          ref={(el) => {
            lineRefs.current[2] = el;
          }}
          className={`${textClass} text-[#E11D24]`}
        >
          {line3}
        </span>

        <div ref={underlineWrapRef} className={isMobile ? 'w-16 sm:w-20 h-2 mt-0.5' : 'w-28 h-3 mt-1'}>
          <svg
            viewBox="0 0 130 14"
            fill="none"
            className="w-full h-full text-[#E11D24]"
          >
            <path
              ref={underlinePathRef}
              d="M2 10C34 3 82 2 128 7"
              stroke="currentColor"
              strokeWidth={isMobile ? '3.6' : '3'}
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Sleek Animated Fountain Pen (tip anchored precisely at 0,0) */}
      <div
        ref={penRef}
        className="pointer-events-none absolute top-0 left-0 w-0 h-0 z-30 will-change-transform"
        style={{ opacity: 0, transformOrigin: '0 0' }}
      >
        {/* Live ink contact glow dot at exact nib point */}
        <span
          ref={penInkDotRef}
          className={`block absolute rounded-full bg-[#111317] ${
            isMobile ? '-left-[2px] -top-[2px] w-[4px] h-[4px]' : '-left-[2.5px] -top-[2.5px] w-[5px] h-[5px]'
          }`}
          style={{ opacity: 0 }}
        />

        {/* Custom crafted luxury fountain pen angled up-right from nib origin (0,0) */}
        <svg
          width={penSize}
          height={penSize}
          viewBox="0 0 56 56"
          fill="none"
          style={{ transform: `translateY(-${penSize}px)` }}
          className="overflow-visible drop-shadow-[0_6px_9px_rgba(17,19,23,0.28)]"
        >
          {/* Metallic calligraphy nib pointing exactly to (0, 56) */}
          <path
            d="M0 56L5.5 41.5L14.5 50.5L0 56Z"
            fill={`url(#pen-nib-metal-${gradientSuffix})`}
            stroke="#1F242D"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          {/* Nib ink slit & breather hole */}
          <path
            ref={penNibTipRef}
            d="M0 56L7.5 48.5"
            stroke="#111317"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="8.2" cy="47.8" r="1.15" fill="#1F242D" />

          {/* Grip collar & dynamic ink accent ring */}
          <path
            ref={penBodyAccentRef}
            d="M4.8 40.8L15.2 51.2L18.4 48L8 37.6L4.8 40.8Z"
            fill="#2C323D"
          />
          <path
            d="M8.6 37L19 47.4L20.8 45.6L10.4 35.2L8.6 37Z"
            fill={`url(#pen-silver-band-${gradientSuffix})`}
          />

          {/* Main sculpted obsidian fountain pen barrel */}
          <path
            d="M10.4 35.2L20.8 45.6L48.5 17.9C51.4 15 51.4 10.3 48.5 7.4C45.6 4.5 40.9 4.5 38 7.4L10.4 35.2Z"
            fill={`url(#pen-barrel-${gradientSuffix})`}
          />

          {/* Crisp glossy barrel specular reflection */}
          <path
            d="M14.2 35.4L40.4 9.2"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* Sleek metallic pocket clip */}
          <path
            d="M36.5 14.2L45.5 5.2"
            stroke="#CBD2DC"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <defs>
            <linearGradient
              id={`pen-barrel-${gradientSuffix}`}
              x1="18"
              y1="32"
              x2="46"
              y2="10"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#14181F" />
              <stop offset="52%" stopColor="#262C36" />
              <stop offset="100%" stopColor="#0E1116" />
            </linearGradient>
            <linearGradient
              id={`pen-nib-metal-${gradientSuffix}`}
              x1="0"
              y1="56"
              x2="14"
              y2="42"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F1F4F8" />
              <stop offset="55%" stopColor="#D3D8E0" />
              <stop offset="100%" stopColor="#9EA6B2" />
            </linearGradient>
            <linearGradient
              id={`pen-silver-band-${gradientSuffix}`}
              x1="8"
              y1="36"
              x2="21"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E5E9F0" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#9AA3B2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
