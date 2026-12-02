import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const FullBleedShowcase: React.FC = () => {
  const wrapRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      aria-label="Sizzling Wok and Crispy Momos Showcase"
      className="relative w-full h-[78vh] max-md:h-[52vh] overflow-hidden bg-[#1B1B1B]"
    >
      <img
        ref={imgRef}
        src="/assets/images/fullbleed-wok-sizzle.jpg"
        alt="Macro close-up of sizzling wok-charred hakka noodles, honey chilli potato, and steamed dumplings"
        loading="lazy"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20 pointer-events-none" />
    </section>
  );
};
