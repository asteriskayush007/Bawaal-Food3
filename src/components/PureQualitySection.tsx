import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FLOATING_BADGES = [
  {
    id: 'chilli',
    title: 'KASHMIRI CHILLI',
    pos: 'top-[10%] left-[8%] max-md:top-[3%] max-md:left-[4%]',
    speed: -34,
    rotate: '-rotate-12',
    accent: '#F91814',
  },
  {
    id: 'mint',
    title: 'FRESH PUDINA',
    pos: 'top-[18%] right-[8%] max-md:top-[9%] max-md:right-[4%]',
    speed: 30,
    rotate: 'rotate-12',
    accent: '#60A905',
  },
  {
    id: 'momo',
    title: 'HAND-FOLDED',
    pos: 'bottom-[15%] left-[10%] max-md:bottom-[8%] max-md:left-[5%]',
    speed: 28,
    rotate: 'rotate-6',
    accent: '#F4A804',
  },
  {
    id: 'garlic',
    title: 'ROASTED GARLIC',
    pos: 'bottom-[12%] right-[10%] max-md:bottom-[3%] max-md:right-[5%]',
    speed: -30,
    rotate: '-rotate-6',
    accent: '#662C00',
  },
];

export const PureQualitySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.pq-line', {
        y: 55,
        scaleY: 1.2,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.pq-float').forEach((el) => {
        const speed = Number(el.dataset.speed || 20);
        gsap.to(el, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F5E3CD] py-[11vw] max-md:py-[20vw] px-[2.5vw] max-md:px-[4vw] overflow-hidden"
    >
      {/* Floating Parallax Cartoon Ingredient Medallions */}
      {FLOATING_BADGES.map((item) => (
        <div
          key={item.title}
          data-speed={item.speed}
          className={`pq-float sticker-peel absolute ${item.pos} ${item.rotate} z-20 bg-white rounded-full px-[1.4vw] py-[0.75vw] max-md:px-[3.5vw] max-md:py-[1.8vw] border-[0.25vw] max-md:border-[0.65vw] border-[#F4A804] shadow-[0_0.8vw_2vw_rgba(27,27,27,0.14)] flex items-center gap-[0.65vw] max-md:gap-[1.8vw]`}
        >
          <span
            style={{ backgroundColor: item.accent }}
            className="size-[1.8vw] max-md:size-[4.8vw] rounded-full grid place-items-center text-white font-modak text-[1vw] max-md:text-[2.8vw] border border-[#1B1B1B]"
          >
            ✦
          </span>
          <span className="font-modak text-[#1B1B1B] text-[1.15vw] max-md:text-[3.2vw] tracking-wide">
            {item.title}
          </span>
        </div>
      ))}

      {/* Center Stacked Stroke Typography */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="pq-line font-modak text-[#F4A804] text60 text-stroke-small mb-[1.5vw] max-md:mb-[4vw] -rotate-4">
          PURE QUALITY
        </span>

        <h2 className="heading300 text-[#F91814] text-stroke-180 uppercase flex flex-col items-center">
          <span className="pq-line block">EVERY LAYER</span>
          <span className="pq-line block">PACKED WITH</span>
          <span className="pq-line block">SIGNATURE</span>
          <span className="pq-line block">FLAVOUR</span>
        </h2>
      </div>
    </section>
  );
};
