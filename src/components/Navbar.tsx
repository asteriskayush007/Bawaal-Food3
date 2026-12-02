import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { BUSINESS_INFO } from '../data/business';

export const Navbar: React.FC = () => {
  const { route, navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkHero, setIsDarkHero] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setIsDarkHero(route === '/menu' || route === '/spices');
  }, [route]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (!navRef.current || menuOpen) return;

      if (currentY > 120 && currentY > lastScrollY.current) {
        gsap.to(navRef.current, { y: '-110%', duration: 0.35, ease: 'power3.out' });
      } else {
        gsap.to(navRef.current, { y: '0%', duration: 0.35, ease: 'power3.out' });
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!dropdownRef.current) return;
    if (menuOpen) {
      gsap.fromTo(
        dropdownRef.current,
        { scale: 0.82, opacity: 0, y: -12 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.38,
          ease: 'back.out(1.7)',
          transformOrigin: '100% 0%',
        }
      );
    }
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLink = (
    to: '/' | '/menu' | '/spices' | '/about' | '/contact',
    hash?: string
  ) => {
    setMenuOpen(false);
    navigate(to, { hash });
  };

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 w-full z-[999] px-[2.5vw] py-[1.1vw] max-md:px-[4vw] max-md:py-[3.5vw] flex items-center justify-between pointer-events-none"
    >
      {/* Left: Cartoon Bouncy Wordmark */}
      <button
        type="button"
        onClick={() => handleLink('/')}
        className="pointer-events-auto font-modak text-[#F91814] text-[3.8vw] max-md:text-[10vw] leading-none text-stroke-small cursor-pointer hover:scale-110 hover:-rotate-3 transition-transform duration-300"
        aria-label="BAWAAL FOOD Home"
      >
        {BUSINESS_INFO.shortBrand}
      </button>

      {/* Right: Action Pills + Dropdown Menu */}
      <div className="relative pointer-events-auto flex items-center gap-[0.8vw] max-md:gap-[2.5vw]">
        <button
          type="button"
          onClick={() => handleLink('/menu')}
          className="bg-[#F91814] text-[#F5E3CD] rounded-full px-[1.6vw] py-[0.5vw] max-md:px-[5vw] max-md:py-[1.8vw] text-[1.3vw] max-md:text-[4vw] tracking-wide uppercase hover:bg-[#1B1B1B] hover:text-[#FFD750] hover:scale-105 transition-all duration-300 cursor-pointer shadow-md border-2 border-white"
        >
          ORDER MENU
        </button>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex items-center gap-[0.6vw] max-md:gap-[2vw] rounded-full px-[1.4vw] py-[0.5vw] max-md:px-[4vw] max-md:py-[1.8vw] text-[1.3vw] max-md:text-[4vw] tracking-wide uppercase border-2 transition-all duration-300 cursor-pointer backdrop-blur-md shadow-sm ${
            isDarkHero
              ? 'text-white border-white/50 hover:border-white bg-black/35'
              : 'text-[#1B1B1B] border-[#1B1B1B]/25 hover:border-[#1B1B1B] bg-white/65'
          }`}
        >
          <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
          {menuOpen ? (
            <X className="size-[1.2vw] max-md:size-[4vw]" strokeWidth={2.3} />
          ) : (
            <Menu className="size-[1.2vw] max-md:size-[4vw]" strokeWidth={2.3} />
          )}
        </button>

        {/* Crav-style Red Rounded Top-Right Dropdown */}
        {menuOpen && (
          <nav
            id="main-menu"
            ref={dropdownRef}
            aria-label="Primary Navigation"
            className="absolute right-0 top-[calc(100%+0.9vw)] max-md:top-[calc(100%+3vw)] w-[19.5vw] max-md:w-[78vw] p-[2vw] max-md:p-[6vw] bg-[#F91814] rounded-[1.4vw] max-md:rounded-[4.5vw] shadow-[0_1.2vw_3.5vw_rgba(27,27,27,0.3)] border-[0.22vw] max-md:border-[0.6vw] border-white text-[#F5E3CD] flex flex-col gap-[0.45vw] max-md:gap-[2vw]"
          >
            {[
              { label: 'HOME', to: '/' as const },
              { label: 'MENU & CART', to: '/menu' as const },
              { label: 'CORRIDORS', to: '/' as const, hash: 'corridors' },
              { label: 'OUR SPICES', to: '/spices' as const },
              { label: 'ABOUT US', to: '/about' as const },
              { label: 'CONTACT', to: '/contact' as const },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item.to, item.hash)}
                className={`text-left font-modak text-[2.15vw] max-md:text-[7.8vw] leading-[1.08] tracking-wide transition-transform duration-200 hover:translate-x-2 hover:text-[#FFD750] cursor-pointer ${
                  route === item.to && !item.hash ? 'text-[#FFD750]' : 'text-[#F5E3CD]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="mt-[1.2vw] max-md:mt-[4vw] pt-[1vw] max-md:pt-[3vw] border-t border-white/25 text-[0.95vw] max-md:text-[3.4vw] tracking-widest uppercase text-white/90">
              {BUSINESS_INFO.originStamp}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
