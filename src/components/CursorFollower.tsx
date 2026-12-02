import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CARTOON_TRAIL = [
  { id: 'momo', bg: '#FFD750', border: '#1B1B1B', label: 'Momo' },
  { id: 'chilli', bg: '#F91814', border: '#FFFFFF', label: 'Chilli' },
  { id: 'mint', bg: '#60A905', border: '#FFFFFF', label: 'Mint' },
];

export const CursorFollower: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cursorMode, setCursorMode] = useState<'default' | 'interactive' | 'card'>('default');
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    const mainX = pointerRef.current
      ? gsap.quickTo(pointerRef.current, 'x', { duration: 0.14, ease: 'power3.out' })
      : null;
    const mainY = pointerRef.current
      ? gsap.quickTo(pointerRef.current, 'y', { duration: 0.14, ease: 'power3.out' })
      : null;

    const trailX = badgeRefs.current.map((el, i) =>
      el ? gsap.quickTo(el, 'x', { duration: 0.28 + i * 0.1, ease: 'power3.out' }) : null
    );
    const trailY = badgeRefs.current.map((el, i) =>
      el ? gsap.quickTo(el, 'y', { duration: 0.28 + i * 0.1, ease: 'power3.out' }) : null
    );

    // Subtle idle cartoon wiggle on trail badges
    const wiggleTweens = badgeRefs.current.map((el, i) =>
      el
        ? gsap.to(el, {
            rotation: i % 2 === 0 ? 16 : -16,
            duration: 0.7 + i * 0.15,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        : null
    );

    let active = false;

    const handleMove = (e: MouseEvent) => {
      if (!active && containerRef.current) {
        active = true;
        containerRef.current.style.opacity = '1';
      }

      mainX?.(e.clientX);
      mainY?.(e.clientY);

      trailX.forEach((fn, i) => fn?.(e.clientX + 26 + i * 18));
      trailY.forEach((fn, i) => fn?.(e.clientY + 26 + Math.sin(i * 1.4) * 10));

      const target = e.target as HTMLElement | null;
      if (target?.closest('article.group')) {
        setCursorMode('card');
      } else if (target?.closest('button, a, input, textarea')) {
        setCursorMode('interactive');
      } else {
        setCursorMode('default');
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => {
      if (containerRef.current) {
        active = false;
        containerRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      wiggleTweens.forEach((t) => t?.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed max-md:hidden inset-0 pointer-events-none z-[1800] opacity-0 transition-opacity duration-200"
    >
      {/* Main Cartoon Cursor Bubble */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border-2 border-[#1B1B1B] shadow-[0_4px_12px_rgba(27,27,27,0.22)] transition-all duration-200 ${
            isPressed ? 'scale-75' : 'scale-100'
          } ${
            cursorMode === 'card'
              ? 'px-3 py-1 bg-[#FFD750] text-[#1B1B1B] font-modak text-sm'
              : cursorMode === 'interactive'
              ? 'size-9 bg-[#F91814]/90 text-white scale-110'
              : 'size-5 bg-[#F91814] text-white'
          }`}
        >
          {cursorMode === 'card' ? 'YUM!' : cursorMode === 'interactive' ? '✦' : ''}
        </div>
      </div>

      {/* Trailing Cartoon Vector Ingredient Medallions */}
      {CARTOON_TRAIL.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            badgeRefs.current[idx] = el;
          }}
          style={{
            backgroundColor: item.bg,
            borderColor: item.border,
            zIndex: 3 - idx,
          }}
          className="fixed top-0 left-0 size-[2vw] rounded-full border-2 shadow-md grid place-items-center -translate-x-1/2 -translate-y-1/2"
        >
          {item.id === 'momo' && (
            <svg viewBox="0 0 32 32" className="w-[70%] h-[70%]">
              <path
                d="M6 20 C6 11 12 7 16 7 C20 7 26 11 26 20 C26 23 22 25 16 25 C10 25 6 23 6 20 Z"
                fill="#FFF8EB"
                stroke="#1B1B1B"
                strokeWidth="2.2"
              />
              <path d="M12 10 L16 14 L20 10" fill="none" stroke="#1B1B1B" strokeWidth="1.8" />
            </svg>
          )}
          {item.id === 'chilli' && (
            <svg viewBox="0 0 32 32" className="w-[70%] h-[70%]">
              <path
                d="M21 7 C25 11 23 23 11 25 C8 25 7 22 10 20 C16 17 18 11 17 8 Z"
                fill="#FFD750"
                stroke="#1B1B1B"
                strokeWidth="2"
              />
              <path d="M18 8 L22 4" stroke="#60A905" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          )}
          {item.id === 'mint' && (
            <svg viewBox="0 0 32 32" className="w-[70%] h-[70%]">
              <path
                d="M8 24 C8 12 16 7 24 8 C23 17 18 24 8 24 Z"
                fill="#FFF8EB"
                stroke="#1B1B1B"
                strokeWidth="2"
              />
              <path d="M10 22 L20 12" stroke="#60A905" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
