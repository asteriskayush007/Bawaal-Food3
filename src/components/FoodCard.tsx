import React from 'react';
import { Plus, Flame, Clock } from 'lucide-react';
import type { MenuItem } from '../data/menu';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  item: MenuItem;
}

export const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addItem } = useCart();

  return (
    <article className="group relative bg-white rounded-[2vw] max-md:rounded-[5.5vw] h-[33vw] max-md:h-auto max-md:min-h-[84vw] overflow-hidden flex flex-col justify-between p-[1.8vw] max-md:p-[5vw] border-2 border-white shadow-[0_0.5vw_2vw_rgba(27,27,27,0.06)] hover:shadow-[0_1.2vw_3vw_rgba(27,27,27,0.14)] hover:-translate-y-1 transition-all duration-300">
      {/* Signature Red & White Checkered Center Band Behind Dish Image */}
      <div
        aria-hidden="true"
        className="checkered-band absolute inset-x-0 top-[34%] max-md:top-[28%] h-[22%] max-md:h-[18%] opacity-95 pointer-events-none"
      />

      {/* Top Row: Dietary Badge + Optional Tag + '+' Add Button */}
      <div className="relative z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-[0.6vw] max-md:gap-[2vw]">
          <span
            title={item.dietary === 'veg' ? 'Pure Veg' : 'Non-Veg'}
            className={`size-[1.4vw] max-md:size-[4.5vw] rounded-[0.25vw] max-md:rounded-[1vw] border-2 flex items-center justify-center bg-white ${
              item.dietary === 'veg' ? 'border-[#60A905]' : 'border-[#F91814]'
            }`}
          >
            <span
              className={`size-[0.65vw] max-md:size-[2.1vw] rounded-full ${
                item.dietary === 'veg' ? 'bg-[#60A905]' : 'bg-[#F91814]'
              }`}
            />
          </span>

          {item.badge && (
            <span className="text-[0.95vw] max-md:text-[3.1vw] uppercase tracking-wider px-[0.8vw] py-[0.2vw] max-md:px-[2.6vw] max-md:py-[0.7vw] rounded-full bg-[#F5E3CD] text-[#1B1B1B] border border-black/5">
              {item.badge}
            </span>
          )}
        </div>

        {/* Mustard '+' Circle Button with 115deg Spin on Hover */}
        <button
          type="button"
          onClick={() => addItem(item)}
          aria-label={`Add ${item.name} to cart`}
          className="bg-[#FFD750] hover:bg-[#1B1B1B] text-[#1B1B1B] hover:text-[#FFD750] size-[3vw] max-md:size-[10vw] rounded-full grid place-items-center ml-auto transition-all duration-400 hover:rotate-[115deg] hover:scale-110 active:scale-90 cursor-pointer shadow-sm border-2 border-white"
        >
          <Plus className="size-[1.65vw] max-md:size-[5.2vw]" strokeWidth={2.8} />
        </button>
      </div>

      {/* Center Food Cutout / Photograph */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-[0.5vw] max-md:my-[3vw] overflow-visible">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className={`product-card-img select-none ${
            item.image.endsWith('.png')
              ? 'size-[20.5vw] max-md:size-[44vw] object-contain drop-shadow-[0_1vw_1.4vw_rgba(27,27,27,0.16)]'
              : 'w-[21vw] h-[15.5vw] max-md:w-[54vw] max-md:h-[38vw] object-cover rounded-[1.4vw] max-md:rounded-[4vw] border-4 border-white shadow-md'
          }`}
        />
      </div>

      {/* Frosted Glass QUICK DETAILS Hover Card (Desktop) */}
      <div className="max-md:hidden pointer-events-none absolute inset-x-[1.4vw] bottom-[4.8vw] z-30 rounded-[1.2vw] border border-black/10 bg-white/90 backdrop-blur-md px-[1.2vw] py-[0.9vw] opacity-0 translate-y-[1vw] transition-all duration-400 ease-[cubic-bezier(0.45,0.85,0.34,1.12)] group-hover:opacity-100 group-hover:translate-y-0 shadow-lg">
        <div className="flex items-center justify-between text-[0.85vw] uppercase tracking-widest text-[#1B1B1B]/65 mb-[0.3vw]">
          <span className="font-bold text-[#F91814]">QUICK DETAILS</span>
          <span className="inline-flex items-center gap-[0.3vw]">
            <Clock className="size-[0.85vw]" /> {item.prepTime}
          </span>
        </div>
        <p className="text-[1.15vw] leading-[1.25] text-[#1B1B1B] mb-[0.5vw]">
          {item.description}
        </p>
        <div className="flex items-center justify-between text-[0.9vw] uppercase tracking-wider text-[#1B1B1B]/75 border-t border-black/10 pt-[0.4vw]">
          <span>{item.servingStyle}</span>
          <span className="inline-flex items-center gap-[0.25vw]">
            <Flame className="size-[0.9vw] text-[#F91814]" /> {item.spiceLevel}
          </span>
        </div>
      </div>

      {/* Mobile Compact Details (Visible on Touch Devices) */}
      <div className="hidden max-md:block relative z-20 mb-[3vw] bg-[#F5E3CD]/60 rounded-[3vw] p-[3vw]">
        <p className="text-[3.7vw] leading-[1.25] text-[#1B1B1B]/85 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between text-[3vw] uppercase tracking-wider text-[#1B1B1B]/65 mt-[1.5vw]">
          <span>{item.servingStyle}</span>
          <span>
            {item.spiceLevel} · {item.prepTime}
          </span>
        </div>
      </div>

      {/* Bottom Row: Dish Title (Red) & Price (Black) */}
      <div className="relative z-20 flex items-baseline justify-between gap-[1vw] pt-[0.4vw]">
        <h3 className="text60 text-[#F91814] leading-none truncate">{item.name}</h3>
        <span className="text60 text-[#1B1B1B] leading-none shrink-0">₹{item.price}</span>
      </div>
    </article>
  );
};
