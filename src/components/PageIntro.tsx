import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { JonayedLogo } from './JonayedLogo';

/**
 * Ultra-snappy theatrical curtain reveal shown once on first paint (~1.0s).
 * Respects prefers-reduced-motion and unmounts cleanly afterward so zero GPU cost remains.
 */
export function PageIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 980);
    return () => window.clearTimeout(timer);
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
          className="fixed inset-0 z-[100] bg-[#0A0D12] flex flex-col items-center justify-center overflow-hidden pointer-events-none select-none"
        >
          {/* Soft internal crimson glow */}
          <div className="absolute w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(225,29,36,0.22)_0%,transparent_66%)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 12 }}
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
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-name text-[20px] sm:text-[22px] font-bold tracking-[0.02em] text-white"
              >
                Jonayed Nasir
              </motion.p>
            </div>

            {/* Razor-thin sweeping crimson progress hairline */}
            <div className="w-36 h-[2px] rounded-full bg-white/12 overflow-hidden mt-1">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.82, ease: [0.65, 0, 0.35, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#E11D24] via-[#FF5F65] to-[#0F9B8E]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
