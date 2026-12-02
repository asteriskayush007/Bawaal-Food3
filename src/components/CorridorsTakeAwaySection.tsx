import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CORRIDORS } from '../data/business';
import { useRouter } from '../context/RouterContext';
import { StickerCTA } from './StickerCTA';

gsap.registerPlugin(ScrollTrigger);

export const CorridorsTakeAwaySection: React.FC = () => {
  const [activeId, setActiveId] = useState(CORRIDORS[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const { navigate } = useRouter();

  const activeCorridor = CORRIDORS.find((c) => c.id === activeId) ?? CORRIDORS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.corridor-badge', {
        scale: 0.75,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'elastic.out(1, 0.55)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="corridors"
      ref={sectionRef}
      className="relative w-full bg-[#F5E3CD] py-[8vw] max-md:py-[14vw] px-[2.5vw] max-md:px-[4vw] overflow-hidden"
    >
      <div className="max-w-[92vw] mx-auto flex flex-col items-center text-center">
        <div className="font-modak text-[#F91814] text60 text-stroke-small mb-[1vw] max-md:mb-[3vw]">
          FOUR MASTER CORRIDORS
        </div>

        <h2 className="heading300 text-white text-stroke-180-mustard uppercase max-w-[88vw] max-md:max-w-full">
          CRAFT THAT TRAVELS HOT
        </h2>

        <p className="text40 text-[#1B1B1B] max-w-[44vw] max-md:max-w-[88vw] mt-[2vw] max-md:mt-[5vw]">
          Dive into our four curated lanes from LDA Colony, Lucknow—flaky iron-tawa rolls,
          bamboo-steamed momos, wok-charred starters, and roaring street noodles.
        </p>

        {/* Interactive Tilted Corridor Labels */}
        <div className="mt-[4vw] max-md:mt-[8vw] flex flex-wrap items-center justify-center gap-[1.8vw] max-md:gap-[3.5vw]">
          {CORRIDORS.map((corridor) => {
            const isActive = corridor.id === activeId;
            return (
              <button
                key={corridor.id}
                type="button"
                onClick={() => setActiveId(corridor.id)}
                style={{
                  transform: `rotate(${isActive ? 0 : corridor.rotation}deg) scale(${isActive ? 1.08 : 1})`,
                  backgroundColor: isActive ? '#1B1B1B' : corridor.accentColor,
                  color: isActive ? '#FFD750' : '#FFFFFF',
                }}
                className="corridor-badge sticker-peel rounded-[1.2vw] max-md:rounded-[3.5vw] px-[2vw] py-[0.85vw] max-md:px-[5vw] max-md:py-[2.2vw] font-modak text-[2.2vw] max-md:text-[5.5vw] leading-none border-[0.25vw] max-md:border-[0.7vw] border-white shadow-[0_0.8vw_2vw_rgba(27,27,27,0.16)] cursor-pointer transition-all duration-300"
              >
                {corridor.number} · {corridor.name}
              </button>
            );
          })}
        </div>

        {/* Animated Corridor Showcase Card */}
        <div className="mt-[4.5vw] max-md:mt-[8vw] w-full max-w-[74vw] max-md:max-w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCorridor.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="bg-white rounded-[2.2vw] max-md:rounded-[5.5vw] p-[2.8vw] max-md:p-[6vw] border-[0.3vw] max-md:border-[0.8vw] border-black/5 shadow-[0_1.2vw_3vw_rgba(27,27,27,0.09)] grid grid-cols-12 max-md:grid-cols-1 items-center gap-[3vw] max-md:gap-[6vw] text-left"
            >
              <div className="col-span-5 flex items-center justify-center bg-[#F5E3CD]/60 rounded-[1.6vw] max-md:rounded-[4vw] p-[2vw] max-md:p-[6vw] relative overflow-hidden">
                <div className="checkered-band absolute inset-x-0 top-[38%] h-[24%] opacity-85" />
                <img
                  src={activeCorridor.image}
                  alt={activeCorridor.name}
                  className="relative z-10 size-[19vw] max-md:size-[48vw] object-contain drop-shadow-[0_1vw_1.5vw_rgba(27,27,27,0.18)] transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="col-span-7 space-y-[1.2vw] max-md:space-y-[3.5vw]">
                <div className="inline-flex items-center gap-[0.8vw] max-md:gap-[2.5vw] bg-[#F5E3CD] rounded-full px-[1.2vw] py-[0.35vw] max-md:px-[3.5vw] max-md:py-[1vw] text-[1.1vw] max-md:text-[3.5vw] uppercase tracking-widest text-[#1B1B1B]">
                  <span>CORRIDOR {activeCorridor.number}</span>
                  <span>·</span>
                  <span className="text-[#F91814]">{activeCorridor.dishCount} KITCHEN RECIPES</span>
                </div>

                <h3 className="heading180 text-[#F91814] leading-[0.88]">{activeCorridor.subtitle}</h3>

                <p className="text40 text-[#1B1B1B]">{activeCorridor.description}</p>

                <div className="pt-[0.8vw] max-md:pt-[2vw]">
                  <StickerCTA
                    label={`EXPLORE ${activeCorridor.name}`}
                    variant="red"
                    onClick={() => navigate('/menu', { category: activeCorridor.id })}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
