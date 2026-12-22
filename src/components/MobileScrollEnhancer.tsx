import { useEffect } from 'react';

/**
 * Mobile-only Scroll-Linked Active Card Highlighter (hover replacement for touch screens).
 * Uses a single lightweight IntersectionObserver targeting [data-mobile-card] elements:
 * whichever card passes through the middle reading band lights up with its brand glow,
 * conic border rim, watermark rise, and bottom laser beam — 0 scroll listeners, 60fps.
 */
export function MobileScrollEnhancer() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const media = window.matchMedia('(max-width: 767px)');
    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const clearAll = () => {
      document.querySelectorAll('[data-mobile-active="true"]').forEach((el) => {
        el.removeAttribute('data-mobile-active');
      });
    };

    const bind = () => {
      observer?.disconnect();
      mutationObserver?.disconnect();

      if (!media.matches) {
        clearAll();
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-mobile-active', 'true');
            } else {
              entry.target.removeAttribute('data-mobile-active');
            }
          }
        },
        {
          rootMargin: '-28% 0px -30% 0px',
          threshold: 0.25,
        }
      );

      const observeCards = () => {
        document.querySelectorAll('[data-mobile-card]').forEach((card) => {
          observer?.observe(card);
        });
      };

      observeCards();

      // Re-observe dynamically rendered cards (e.g., when switching Skills filter tabs)
      mutationObserver = new MutationObserver(() => {
        observeCards();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    };

    bind();
    media.addEventListener('change', bind);

    return () => {
      media.removeEventListener('change', bind);
      observer?.disconnect();
      mutationObserver?.disconnect();
      clearAll();
    };
  }, []);

  return null;
}
