import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  isRouteTransition: boolean;
}

const WAVE_LETTERS = 'BAWAAL'.split('');

export const Preloader: React.FC<PreloaderProps> = ({ isRouteTransition }) => {
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setInitialLoading(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = initialLoading || isRouteTransition;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={isRouteTransition ? 'route-wave' : 'initial-wave'}
          initial={{ y: initialLoading ? '0%' : '105%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-115%' }}
          transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[2000] pointer-events-auto select-none"
          aria-live="assertive"
        >
          {/* Top Cartoon Wave Edge (for sweep-up entrance) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute -top-[90px] left-0 w-full h-[92px] text-[#F91814] fill-current"
          >
            <path d="M0,70 C240,120 420,10 720,65 C1020,120 1200,15 1440,65 L1440,120 L0,120 Z" />
          </svg>

          {/* Main Wave Curtain Body */}
          <div className="relative w-full h-full bg-[#F91814] flex flex-col items-center justify-center overflow-hidden">
            {/* Mustard Secondary Inner Wave Accent */}
            <motion.div
              animate={{ x: ['-4%', '4%', '-4%'] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
              className="absolute inset-x-[-10%] bottom-0 h-[28%] opacity-90 pointer-events-none"
            >
              <svg
                viewBox="0 0 1440 200"
                preserveAspectRatio="none"
                className="w-full h-full text-[#FFD750] fill-current"
              >
                <path d="M0,80 C240,160 480,10 720,90 C960,170 1200,20 1440,90 L1440,200 L0,200 Z" />
              </svg>
            </motion.div>

            {/* Bouncing Cartoon Steam & Spice Doodles */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              animate={{ y: [0, -14, 0], rotate: [-10, 12, -10] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="absolute top-[20%] left-[16%] max-md:left-[8%] size-[5.5vw] max-md:size-[14vw]"
            >
              <circle cx="40" cy="40" r="34" fill="#FFD750" stroke="#FFFFFF" strokeWidth="5" />
              <path d="M24 38 Q40 20 56 38 Q40 54 24 38 Z" fill="#F91814" />
            </motion.svg>

            <motion.svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              animate={{ y: [0, 12, 0], rotate: [12, -12, 12] }}
              transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
              className="absolute top-[22%] right-[16%] max-md:right-[8%] size-[5vw] max-md:size-[13vw]"
            >
              <polygon
                points="40,6 49,28 73,28 54,43 61,67 40,53 19,67 26,43 7,28 31,28"
                fill="#FFFFFF"
                stroke="#1B1B1B"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Cartoon Wave-Bouncing Letters */}
            <div className="relative z-10 flex items-center gap-[0.4vw] max-md:gap-[1vw]">
              {WAVE_LETTERS.map((letter, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    y: [0, -22, 0],
                    scaleY: [1, 1.16, 0.9, 1],
                    rotate: [idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 5 : -5, idx % 2 === 0 ? -4 : 4],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.72,
                    delay: idx * 0.06,
                    ease: 'easeInOut',
                  }}
                  className="inline-block font-modak text-[#F5E3CD] text-[10vw] max-md:text-[18vw] leading-none text-stroke-small"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 0.9 }}
              className="relative z-10 mt-[1vw] max-md:mt-[3vw] bg-[#1B1B1B] text-[#FFD750] rounded-full px-[1.8vw] py-[0.45vw] max-md:px-[5vw] max-md:py-[1.5vw] text-[1.2vw] max-md:text-[3.8vw] uppercase tracking-[0.22em] border-2 border-white"
            >
              {isRouteTransition ? 'SIZZLING NEXT PAGE...' : 'FIRING UP THE TAWA & WOK'}
            </motion.p>
          </div>

          {/* Bottom Cartoon Wave Edge (for sweep-out exit) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute -bottom-[90px] left-0 w-full h-[92px] text-[#FFD750] fill-current"
          >
            <path d="M0,0 L1440,0 L1440,45 C1200,105 960,5 720,60 C480,115 240,15 0,60 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
