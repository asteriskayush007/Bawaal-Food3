import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface StickerCTAProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: 'mustard' | 'red' | 'dark';
  className?: string;
}

export const StickerCTA: React.FC<StickerCTAProps> = ({
  label,
  onClick,
  href,
  variant = 'mustard',
  className = '',
}) => {
  const palette =
    variant === 'red'
      ? 'bg-[#F91814] text-[#F5E3CD] hover:bg-[#1B1B1B] hover:text-[#FFD750]'
      : variant === 'dark'
      ? 'bg-[#1B1B1B] text-[#F5E3CD] hover:bg-[#F91814] hover:text-white'
      : 'bg-[#FFD750] text-[#1B1B1B] hover:bg-[#1B1B1B] hover:text-[#FFD750]';

  const content = (
    <>
      <span className="tracking-wide uppercase">{label}</span>
      <span className="inline-flex items-center justify-center rounded-full bg-white/90 text-[#1B1B1B] size-[2.2vw] max-md:size-[7vw] transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="size-[1.3vw] max-md:size-[4vw]" strokeWidth={2.5} />
      </span>
    </>
  );

  const sharedClasses = `group sticker-peel inline-flex items-center gap-[1vw] max-md:gap-[3vw] rounded-full px-[2vw] py-[0.8vw] max-md:px-[6vw] max-md:py-[2.5vw] text-[1.7vw] max-md:text-[4.8vw] font-mouse cursor-pointer border-2 border-white shadow-[0_0.6vw_1.8vw_rgba(27,27,27,0.18)] transition-colors duration-300 ${palette} ${className}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={sharedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {content}
    </button>
  );
};
