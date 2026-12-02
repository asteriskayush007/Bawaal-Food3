import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const dishWrapRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const eyesGroupRef = useRef<SVGSVGElement>(null);
  const leftEyeRef = useRef<SVGGElement>(null);
  const rightEyeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Cartoon Elastic Entrance Timeline
      const tl = gsap.timeline({ delay: 0.72 });

      tl.from('.hero-headline-char', {
        y: 90,
        scaleY: 1.45,
        scaleX: 0.75,
        rotation: (i) => (i % 2 === 0 ? -12 : 12),
        opacity: 0,
        duration: 0.9,
        stagger: 0.045,
        ease: 'elastic.out(1.05, 0.5)',
      })
        .from(
          dishWrapRef.current,
          {
            scale: 0.55,
            y: 80,
            rotation: -6,
            opacity: 0,
            duration: 0.95,
            ease: 'elastic.out(1, 0.55)',
          },
          '-=0.65'
        )
        .from(
          '.hero-sticker',
          {
            scale: 0,
            rotation: -35,
            opacity: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'elastic.out(1.1, 0.45)',
          },
          '-=0.55'
        )
        .from(
          '.hero-brand-char',
          {
            y: 55,
            scale: 0.6,
            opacity: 0,
            duration: 0.75,
            stagger: 0.05,
            ease: 'back.out(2.1)',
          },
          '-=0.5'
        )
        .from(
          '.hero-copy-col',
          {
            y: 28,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.45'
        );

      // 2. Continuous Cartoon Floating & Breathing on Feast Centerpiece
      gsap.to(dishWrapRef.current, {
        y: -12,
        scaleY: 1.02,
        scaleX: 0.99,
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });

      // 3. Playful Rocking on Cartoon Stickers & Steam Doodles
      gsap.to('.hero-sticker-left', {
        rotation: 18,
        y: -6,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.hero-sticker-right', {
        rotation: -18,
        y: 6,
        duration: 2.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.hero-steam-line', {
        y: -10,
        opacity: 0.35,
        duration: 1.3,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 4. Periodic Cartoon Eye Blink
      const blinkTl = gsap.timeline({ repeat: -1, repeatDelay: 3.1 });
      blinkTl
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 0.08,
          transformOrigin: 'center center',
          duration: 0.09,
          ease: 'power2.in',
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 1,
          duration: 0.14,
          ease: 'back.out(2)',
        });

      // 5. Kinetic Scroll Parallax
      gsap.to(headlineRef.current, {
        yPercent: -14,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to(brandRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    // Interactive Cursor Tracking for Pac-man Eyes
    const onMouseMove = (e: MouseEvent) => {
      if (!eyesGroupRef.current) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = Math.max(-7, Math.min(7, ((e.clientX - cx) / cx) * 7));
      const dy = Math.max(-5, Math.min(5, ((e.clientY - cy) / cy) * 5));
      gsap.to(eyesGroupRef.current, {
        x: dx,
        y: dy,
        duration: 0.25,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  // Cartoon jelly-boing when hovering individual letters
  const handleLetterBoing = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = e.currentTarget;
    gsap.fromTo(
      el,
      { scaleY: 1.28, scaleX: 0.82, y: -14 },
      { scaleY: 1, scaleX: 1, y: 0, duration: 0.65, ease: 'elastic.out(1.2, 0.4)' }
    );
  };

  const titleChars = 'THE FEAST'.split('');
  const brandChars = 'BAWAAL'.split('');

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full bg-[#F5E3CD] pt-[6.5vw] max-md:pt-[20vw] pb-[3.5vw] max-md:pb-[10vw] px-[2.5vw] max-md:px-[4vw] flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Cartoon Radial Halftone Accent Behind Centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[52vw] h-[52vw] max-md:w-[90vw] max-md:h-[90vw] rounded-full bg-[#FFD750]/25 blur-[60px]"
      />

      {/* Center Composition */}
      <div className="relative flex-1 flex flex-col items-center justify-center mt-[1vw] max-md:mt-[4vw]">
        {/* Top-Left Rotated Sticker ("STEAMED FRESH") */}
        <div
          aria-hidden="true"
          className="hero-sticker hero-sticker-left sticker-peel absolute left-[10%] top-[5%] max-md:left-[2%] max-md:top-[-3%] z-30 rotate-[12deg] max-md:rotate-[8deg] select-none"
        >
          <div className="font-modak text-[#F4A804] text-[3.3vw] max-md:text-[7vw] leading-[0.82] text-stroke-small text-center">
            STEAMED
            <br />
            FRESH
          </div>
        </div>

        {/* Giant 26vw Red Cartoon Headline Behind the Feast */}
        <h1
          ref={headlineRef}
          aria-label="THE FEAST"
          className="relative z-10 font-mouse text-[#F91814] text-[26vw] max-md:text-[25vw] leading-[0.8] text-stroke-180 select-none text-center whitespace-nowrap tracking-tight"
        >
          {titleChars.map((ch, i) => (
            <span
              key={i}
              onMouseEnter={handleLetterBoing}
              className="hero-headline-char inline-block transition-colors hover:text-[#FFD750]"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>

        {/* Centerpiece Feast Image + Cartoon Steam + Pac-Man Eyes */}
        <div
          ref={dishWrapRef}
          className="relative z-20 -mt-[13.5vw] max-md:-mt-[9vw] w-[37vw] max-md:w-[76vw] aspect-square flex items-center justify-center"
        >
          {/* Cartoon Rising Steam Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 60"
            className="absolute -top-[5%] left-[32%] w-[28%] pointer-events-none opacity-85"
          >
            <path
              className="hero-steam-line"
              d="M25 50 Q15 35 28 22 Q38 12 24 4"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              className="hero-steam-line"
              d="M60 54 Q72 36 58 22 Q48 10 62 3"
              fill="none"
              stroke="#FFD750"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              className="hero-steam-line"
              d="M95 50 Q85 34 96 20 Q105 10 92 4"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>

          <img
            src="/assets/images/hero-feast-cutout.png"
            alt="BAWAAL FOOD stacked momos and flaky chicken kathi roll drizzled with chilli garlic and mint chutneys"
            className="w-full h-full object-contain drop-shadow-[0_1.5vw_2vw_rgba(27,27,27,0.18)] select-none"
          />

          {/* Interactive Pac-Man Eyes & Eyebrows */}
          <svg
            ref={eyesGroupRef}
            aria-hidden="true"
            viewBox="0 0 220 110"
            className="absolute top-[11%] left-[21%] w-[36%] pointer-events-none drop-shadow-sm"
          >
            <path
              d="M 18 28 Q 42 8 68 22"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 145 18 Q 170 6 195 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <g ref={leftEyeRef} transform="translate(55, 62)">
              <path d="M 0 0 L 24 -18 A 30 30 0 1 0 24 18 Z" fill="#FFFFFF" />
            </g>
            <g ref={rightEyeRef} transform="translate(152, 58)">
              <path d="M 0 0 L 24 -18 A 30 30 0 1 0 24 18 Z" fill="#FFFFFF" />
            </g>
          </svg>

          {/* Bottom-Right Rotated Sticker ("BOLD SPICES") */}
          <div
            aria-hidden="true"
            className="hero-sticker hero-sticker-right sticker-peel absolute -right-[15%] top-[28%] max-md:-right-[5%] max-md:top-[12%] z-30 -rotate-[12deg] max-md:-rotate-[8deg] select-none"
          >
            <div className="font-modak text-[#F4A804] text-[3.3vw] max-md:text-[7vw] leading-[0.82] text-stroke-small text-center">
              BOLD
              <br />
              SPICES
            </div>
          </div>
        </div>

        {/* Overlapping Interactive Cartoon Wordmark */}
        <div
          ref={brandRef}
          className="relative z-30 -mt-[4.8vw] max-md:-mt-[6vw] font-modak text-[#F4A804] text-[15vw] max-md:text-[21vw] leading-[0.78] text-stroke-180 select-none text-center whitespace-nowrap"
        >
          {brandChars.map((ch, i) => (
            <span
              key={i}
              onMouseEnter={handleLetterBoing}
              className="hero-brand-char inline-block hover:text-[#F91814] transition-colors"
            >
              {ch}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Flanking Editorial Columns with Clean Formatting */}
      <div className="relative z-30 flex items-end justify-between max-md:flex-col max-md:items-center max-md:text-center gap-[3vw] max-md:gap-[5vw] mt-[1.5vw] max-md:mt-[6vw]">
        <div className="hero-copy-col max-w-[24vw] max-md:max-w-[88vw] space-y-[0.5vw] max-md:space-y-[2vw]">
          <span className="inline-block bg-[#F91814] text-[#F5E3CD] rounded-full px-[0.9vw] py-[0.2vw] max-md:px-[3vw] max-md:py-[0.8vw] text-[0.95vw] max-md:text-[3.2vw] uppercase tracking-widest">
            HOT IRON TAWA
          </span>
          <p className="text40 text-[#1B1B1B]">
            Flaky laccha parathas tossed fresh to lock in smoky charcoal tikka and house mint
            chutney.
          </p>
        </div>

        <div className="hero-copy-col hidden md:flex items-center gap-[0.6vw] bg-white/75 backdrop-blur-sm border border-black/10 rounded-full px-[1.3vw] py-[0.45vw] text-[1.1vw] uppercase tracking-widest text-[#1B1B1B]/80 shadow-sm">
          <span className="inline-block size-[0.6vw] rounded-full bg-[#60A905] animate-pulse" />
          <span>LDA COLONY · LUCKNOW · 6 AM – 11:30 PM</span>
        </div>

        <div className="hero-copy-col max-w-[24vw] max-md:max-w-[88vw] text-right max-md:text-center space-y-[0.5vw] max-md:space-y-[2vw]">
          <span className="inline-block bg-[#FFD750] text-[#1B1B1B] rounded-full px-[0.9vw] py-[0.2vw] max-md:px-[3vw] max-md:py-[0.8vw] text-[0.95vw] max-md:text-[3.2vw] uppercase tracking-widest border border-[#1B1B1B]/15">
            BAMBOO &amp; WOK
          </span>
          <p className="text40 text-[#1B1B1B]">
            Hand-pleated momos and roaring high-flame wok dishes served blistering hot in Lucknow.
          </p>
        </div>
      </div>
    </section>
  );
};
