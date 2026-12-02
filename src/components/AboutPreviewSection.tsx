import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StickerCTA } from './StickerCTA';
import { useRouter } from '../context/RouterContext';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_SHOTS = [
  {
    src: '/assets/images/about-roll.jpg',
    alt: 'Flaky hand-tossed Chicken Kathi Roll with mint chutney',
    tilt: 'md:rotate-[5deg] max-md:-rotate-[6deg]',
    label: 'TAWA ROLLS',
  },
  {
    src: '/assets/images/about-momos.jpg',
    alt: 'Bamboo-steamed Himalayan momos with red chilli garlic chutney',
    tilt: 'md:-rotate-[4deg] max-md:rotate-[4deg] md:-translate-y-[2vw]',
    label: 'STEAMED MOMOS',
  },
  {
    src: '/assets/images/about-wok.jpg',
    alt: 'Roaring high-flame iron wok tossing chilli chicken and noodles',
    tilt: 'md:rotate-[6deg] max-md:-rotate-[4deg]',
    label: 'IRON WOK',
  },
];

export const AboutPreviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { navigate } = useRouter();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 50,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.about-gallery-card').forEach((card, i) => {
        gsap.to(card, {
          yPercent: i % 2 === 0 ? -8 : 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#F5E3CD] py-[8vw] max-md:py-[14vw] px-[2.5vw] max-md:px-[4vw] overflow-hidden"
    >
      <div className="max-w-[94vw] mx-auto flex flex-col items-center text-center">
        {/* Tilted Modak Eyebrow */}
        <div className="about-reveal -rotate-5 max-md:rotate-0 font-modak text-[#F91814] text60 text-stroke-small mb-[1vw] max-md:mb-[3vw]">
          LUCKNOW CRAFT
        </div>

        {/* Giant Heading300 */}
        <h2 className="about-reveal heading300 text-[#F91814] text-stroke-180 uppercase max-w-[85vw] max-md:max-w-full">
          STEAMED SIZZLED FULLY LOADED
        </h2>

        {/* Subcopy + Sticker CTA */}
        <div className="about-reveal mt-[2.5vw] max-md:mt-[6vw] max-w-[38vw] max-md:max-w-[88vw] space-y-[1.8vw] max-md:space-y-[5vw]">
          <p className="text40 text-[#1B1B1B]">
            Every spice blend is roasted and ground in-house at LDA Colony. Flaky parathas hit hot
            iron tawas while bamboo steamers and roaring woks turn out blistering hot bites all day.
          </p>
          <div>
            <StickerCTA
              label="ORDER NOW"
              variant="mustard"
              onClick={() => navigate('/menu')}
            />
          </div>
        </div>

        {/* 3 Rotated Media Cards */}
        <div className="mt-[6vw] max-md:mt-[10vw] flex items-center justify-center gap-[3.5vw] max-md:gap-[4vw] flex-wrap">
          {GALLERY_SHOTS.map((shot) => (
            <div
              key={shot.label}
              className={`about-gallery-card group relative w-[20vw] h-[25vw] max-md:w-[42vw] max-md:h-[52vw] rounded-[4%] overflow-hidden border-[0.35vw] max-md:border-[1vw] border-white shadow-[0_1vw_2.5vw_rgba(27,27,27,0.16)] ${shot.tilt} transition-transform duration-500 hover:rotate-0 hover:scale-105`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute bottom-[1vw] left-[1vw] max-md:bottom-[2.5vw] max-md:left-[2.5vw] bg-[#FFD750] text-[#1B1B1B] font-modak text-[1.2vw] max-md:text-[3.5vw] px-[0.9vw] py-[0.2vw] max-md:px-[2.5vw] max-md:py-[0.5vw] rounded-full border border-white">
                {shot.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
