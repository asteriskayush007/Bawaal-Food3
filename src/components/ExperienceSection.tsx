import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-text', {
        y: 45,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 0.92, y: 30 },
          {
            scale: 1.02,
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F91814] pt-[9vw] pb-[9vw] max-md:pt-[18vw] max-md:pb-[16vw] px-[2.5vw] max-md:px-[4vw] overflow-hidden text-[#F5E3CD]"
    >
      {/* Top Wavy Section Transition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-[4.5vw] max-md:h-[8vw] text-[#F5E3CD] fill-current"
      >
        <path d="M0,0 L1440,0 L1440,35 C1180,85 960,5 720,45 C480,85 260,5 0,40 Z" />
      </svg>

      <div className="max-w-[95vw] mx-auto flex flex-col items-center">
        <div className="exp-text -rotate-8 max-md:rotate-0 font-modak text-[#FFD750] text60 opacity-95 mb-[0.5vw] max-md:mb-[3vw]">
          EXPERIENCE
        </div>

        <h2 className="exp-text heading300 text-[#F5E3CD] text-center uppercase max-w-[88vw] max-md:max-w-full">
          FOOD THAT FEELS GOOD
        </h2>

        <div className="relative mt-[3.5vw] max-md:mt-[8vw] w-full flex items-center justify-between max-md:flex-col gap-[3vw] max-md:gap-[6vw]">
          <div className="exp-text w-[20vw] max-md:w-[82vw] max-md:text-center space-y-[0.8vw]">
            <p className="text40 text-[#F5E3CD]">
              57 Recipes
              <br />
              Roasted In-House
              <br />
              Zero Shortcuts
            </p>
          </div>

          <div
            ref={photoRef}
            className="relative w-[52vw] max-md:w-[90vw] aspect-[3/2] rounded-[2vw] max-md:rounded-[5vw] overflow-hidden shadow-[0_1.5vw_3.5vw_rgba(27,27,27,0.3)] border-[0.35vw] max-md:border-[1vw] border-[#F5E3CD]/40"
          >
            <img
              src="/assets/images/experience-hands.jpg"
              alt="Hands holding BAWAAL FOOD flaky chicken kathi roll and crispy momo skewer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="sticker-peel absolute bottom-[1.5vw] right-[2vw] max-md:bottom-[3vw] max-md:right-[3vw] rotate-[12deg] font-modak text-[#F4A804] text-[3vw] max-md:text-[7vw] leading-[0.85] text-stroke-small text-center"
            >
              BOLD
              <br />
              FLAVOUR
            </div>
          </div>

          <div className="exp-text w-[20vw] max-md:w-[82vw] text-right max-md:text-center space-y-[0.8vw]">
            <p className="text40 text-[#F5E3CD]">
              100% Fresh Cuts
              <br />
              No Additives
              <br />
              True Lucknow Heat
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
