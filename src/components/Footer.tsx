import React from 'react';
import gsap from 'gsap';
import { BUSINESS_INFO } from '../data/business';
import { useRouter } from '../context/RouterContext';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();
  const brandChars = BUSINESS_INFO.shortBrand.split('');

  const handleLetterBoing = (e: React.MouseEvent<HTMLSpanElement>) => {
    gsap.fromTo(
      e.currentTarget,
      { scaleY: 1.25, scaleX: 0.85, y: -12 },
      { scaleY: 1, scaleX: 1, y: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.45)' }
    );
  };

  return (
    <footer className="relative w-full bg-[#F5E3CD] pt-[6vw] pb-[1.5vw] max-md:pt-[14vw] max-md:pb-[6vw] px-[2.5vw] max-md:px-[4vw] overflow-hidden border-t border-black/10">
      <div className="max-w-[95vw] mx-auto grid grid-cols-12 max-md:grid-cols-1 gap-[3vw] max-md:gap-[8vw] mb-[3vw] max-md:mb-[8vw]">
        {/* Navigation Column */}
        <div className="col-span-4 space-y-[1vw] max-md:space-y-[3vw]">
          <p className="text-[1.1vw] max-md:text-[3.5vw] uppercase tracking-widest text-[#1B1B1B]/60">
            EXPLORE BAWAAL
          </p>
          <ul className="flex flex-wrap gap-x-[2vw] gap-y-[0.6vw] max-md:gap-[4vw]">
            {[
              { label: 'Home', to: '/' as const },
              { label: 'Menu', to: '/menu' as const },
              { label: 'Spices', to: '/spices' as const },
              { label: 'About', to: '/about' as const },
              { label: 'Contact', to: '/contact' as const },
            ].map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => navigate(link.to)}
                  className="text40 text-[#1B1B1B] hover:text-[#F91814] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <p className="text-[1.1vw] max-md:text-[3.5vw] text-[#1B1B1B]/70 pt-[0.5vw]">
            {BUSINESS_INFO.footerStamp}
          </p>
        </div>

        {/* Lucknow Kitchen Location */}
        <div className="col-span-5 space-y-[0.8vw] max-md:space-y-[2.5vw]">
          <p className="text-[1.1vw] max-md:text-[3.5vw] uppercase tracking-widest text-[#1B1B1B]/60">
            LUCKNOW KITCHEN
          </p>
          <p className="text40 text-[#1B1B1B]">{BUSINESS_INFO.address}</p>
          <p className="text-[1.3vw] max-md:text-[4vw] text-[#1B1B1B]/80">{BUSINESS_INFO.hours}</p>
        </div>

        {/* Direct Order & Copyright */}
        <div className="col-span-3 flex flex-col items-end max-md:items-start justify-between gap-[1.5vw] max-md:gap-[4vw]">
          <div className="flex flex-col items-end max-md:items-start gap-[0.5vw]">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="text40 text-[#F91814] hover:text-[#1B1B1B] transition-colors"
            >
              {BUSINESS_INFO.phone}
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F91814] text-[#F5E3CD] rounded-full px-[1.4vw] py-[0.45vw] max-md:px-[5vw] max-md:py-[1.8vw] text-[1.15vw] max-md:text-[3.8vw] uppercase tracking-wider hover:bg-[#1B1B1B] transition-colors"
            >
              ORDER VIA WHATSAPP
            </a>
          </div>
          <p className="text-[1.05vw] max-md:text-[3.4vw] text-[#1B1B1B]/65 text-right max-md:text-left">
            © 2026 {BUSINESS_INFO.brandName} — All rights reserved
          </p>
        </div>
      </div>

      {/* Giant Edge-to-Edge Unclipped Modak Footer Wordmark */}
      <div
        aria-label={BUSINESS_INFO.shortBrand}
        className="w-full pt-[1vw] max-md:pt-[3vw] flex items-center justify-center overflow-visible select-none"
      >
        <div className="heading600 text-[#F91814] text-stroke-footer text-center whitespace-nowrap">
          {brandChars.map((ch, idx) => (
            <span
              key={idx}
              onMouseEnter={handleLetterBoing}
              className="inline-block hover:text-[#FFD750] transition-colors"
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};
