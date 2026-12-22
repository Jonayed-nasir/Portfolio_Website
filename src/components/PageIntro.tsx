import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { JonayedLogo } from './JonayedLogo';

declare global {
  interface Window {
    __portfolioIntroDone?: boolean;
    __portfolioReelsReady?: boolean;
  }
}

const MIN_DISPLAY_MS = 650;
const MAX_WAIT_MS = 12000;
const EXIT_SETTLE_DELAY_MS = 220;

/**
 * Full-site content-aware loading curtain shown on initial visit or refresh.
 * Waits until the ENTIRE website is ready: window load, all webfonts, live
 * Reels API data, and every single <img> across all sections (including newly
 * mounted Reel thumbnails). Includes a safety cap so it never hangs forever.
 */
export function PageIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      window.__portfolioIntroDone = true;
      window.dispatchEvent(new CustomEvent('portfolio:intro-done'));
      return;
    }

    window.__portfolioIntroDone = false;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const startTime = performance.now();
    let windowLoaded = document.readyState === 'complete';
    let fontsReady = false;
    let reelsReady = Boolean(window.__portfolioReelsReady);
    let totalImages = 0;
    let loadedImages = 0;
    let targetProgress = 0.06;
    let currentProgress = 0.04;
    let finished = false;
    let rafId = 0;
    let finishTimer = 0;
    let exitInnerTimer = 0;
    let safetyTimer = 0;

    const trackedImages = new WeakSet<HTMLImageElement>();
    const imgCleanups: (() => void)[] = [];

    const recomputeAndCheck = () => {
      if (finished) {
        targetProgress = 1;
        return;
      }

      // Weighted progress: 20% window load, 20% fonts, 20% reels API, 40% all images
      const coreScore =
        (windowLoaded ? 0.2 : 0) +
        (fontsReady ? 0.2 : 0) +
        (reelsReady ? 0.2 : 0);
      const imageRatio = totalImages > 0 ? loadedImages / totalImages : reelsReady ? 1 : 0;
      targetProgress = Math.min(0.98, 0.06 + (coreScore + imageRatio * 0.4) * 0.92);

      const allImagesSettled = totalImages === 0 || loadedImages >= totalImages;
      if (windowLoaded && fontsReady && reelsReady && allImagesSettled) {
        triggerExit();
      }
    };

    const triggerExit = () => {
      if (finished) return;
      finished = true;
      targetProgress = 1;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

      window.clearTimeout(safetyTimer);
      finishTimer = window.setTimeout(() => {
        setDisplayProgress(100);
        exitInnerTimer = window.setTimeout(() => {
          document.documentElement.style.overflow = prevOverflow;
          window.__portfolioIntroDone = true;
          window.dispatchEvent(new CustomEvent('portfolio:intro-done'));
          setVisible(false);
        }, EXIT_SETTLE_DELAY_MS);
      }, remaining);
    };

    const trackImage = (img: HTMLImageElement) => {
      if (trackedImages.has(img)) return;
      trackedImages.add(img);
      totalImages += 1;

      const markSettled = () => {
        if (typeof img.decode === 'function' && img.naturalWidth > 0) {
          img
            .decode()
            .catch(() => {})
            .finally(() => {
              loadedImages += 1;
              recomputeAndCheck();
            });
        } else {
          loadedImages += 1;
          recomputeAndCheck();
        }
      };

      if (img.complete) {
        markSettled();
      } else {
        const onDone = () => {
          img.removeEventListener('load', onDone);
          img.removeEventListener('error', onDone);
          markSettled();
        };
        img.addEventListener('load', onDone, { once: true });
        img.addEventListener('error', onDone, { once: true });
        imgCleanups.push(() => {
          img.removeEventListener('load', onDone);
          img.removeEventListener('error', onDone);
        });
      }
    };

    const scanAllImages = () => {
      const imgs = document.querySelectorAll('img');
      imgs.forEach((img) => {
        // Ensure browser fetches even off-screen images immediately
        if (img.getAttribute('loading') === 'lazy') {
          img.setAttribute('loading', 'eager');
        }
        trackImage(img);
      });
      recomputeAndCheck();
    };

    // Initial full-page image scan
    scanAllImages();

    // Watch for newly mounted images (e.g. live Reels thumbnails from Google Sheets)
    const mutationObserver = new MutationObserver(() => {
      if (!finished) {
        scanAllImages();
      }
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // 1. Track window load (styles, scripts, subresources)
    let onWindowLoad: (() => void) | null = null;
    if (!windowLoaded) {
      onWindowLoad = () => {
        windowLoaded = true;
        scanAllImages();
      };
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    // 2. Track all webfonts so typography is crisp with zero jump
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          fontsReady = true;
          recomputeAndCheck();
        })
        .catch(() => {
          fontsReady = true;
          recomputeAndCheck();
        });
    } else {
      fontsReady = true;
    }

    // 3. Track initial live Reels fetch + scan the newly mounted Reel thumbnails
    let onReelsReady: (() => void) | null = null;
    if (!reelsReady) {
      onReelsReady = () => {
        reelsReady = true;
        scanAllImages();
      };
      window.addEventListener('portfolio:reels-ready', onReelsReady, { once: true });
    }

    recomputeAndCheck();

    // Safety cap guarantees the site always opens even if an external image/sheet hangs
    safetyTimer = window.setTimeout(triggerExit, MAX_WAIT_MS);

    // Smoothly interpolate visual progress bar toward actual loaded ratio
    const animate = () => {
      const speed = finished ? 0.24 : 0.1;
      currentProgress += (targetProgress - currentProgress) * speed;
      if (finished && 1 - currentProgress < 0.005) {
        currentProgress = 1;
      }
      setDisplayProgress(Math.round(currentProgress * 100));
      if (!finished || currentProgress < 1) {
        rafId = window.requestAnimationFrame(animate);
      }
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      mutationObserver.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      window.clearTimeout(exitInnerTimer);
      window.clearTimeout(safetyTimer);
      if (onWindowLoad) window.removeEventListener('load', onWindowLoad);
      if (onReelsReady) window.removeEventListener('portfolio:reels-ready', onReelsReady);
      imgCleanups.forEach((fn) => fn());
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-intro-curtain"
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-102%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0A0D12] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Soft internal crimson glow */}
          <div className="absolute w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.22)_0%,transparent_66%)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div className="p-3.5 rounded-[22px] bg-white shadow-[0_24px_56px_-14px_rgba(225,29,36,0.5),inset_0_1px_0_rgba(255,255,255,1)]">
              <JonayedLogo size="md" />
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="font-name text-[20px] sm:text-[22px] font-bold tracking-[0.02em] text-white"
              >
                Jonayed Nasir
              </motion.p>
            </div>

            {/* Real-progress sweeping crimson-to-teal hairline */}
            <div className="w-40 flex flex-col items-center gap-2 mt-1">
              <div className="w-full h-[2px] rounded-full bg-white/12 overflow-hidden">
                <div
                  className="h-full w-full origin-left bg-gradient-to-r from-[#E11D24] via-[#FF5F65] to-[#0F9B8E] transition-transform duration-150 ease-out"
                  style={{ transform: `scaleX(${Math.max(0.04, displayProgress / 100)})` }}
                />
              </div>
              <span className="tabular-nums text-[11px] font-medium tracking-[0.14em] text-white/50">
                {String(displayProgress).padStart(2, '0')}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
