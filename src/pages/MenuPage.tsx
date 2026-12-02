import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, MessageCircle } from 'lucide-react';
import { MENU_ITEMS, MENU_CATEGORIES, type DietaryType } from '../data/menu';
import { BUSINESS_INFO } from '../data/business';
import { useRouter } from '../context/RouterContext';
import { FoodCard } from '../components/FoodCard';
import { FeelTheChangeCTA } from '../components/FeelTheChangeCTA';

export const MenuPage: React.FC = () => {
  const { menuFilter, setMenuFilter } = useRouter();
  const [dietFilter, setDietFilter] = useState<'all' | DietaryType>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catOk = menuFilter === 'all' || item.category === menuFilter;
      const dietOk = dietFilter === 'all' || item.dietary === dietFilter;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return catOk && dietOk && qOk;
    });
  }, [menuFilter, dietFilter, query]);

  return (
    <main className="bg-[#F5E3CD]">
      {/* Menu Hero */}
      <section className="relative w-full h-[66vh] max-md:h-[52vh] min-h-[420px] flex flex-col items-center justify-center overflow-hidden bg-[#1B1B1B] px-[2.5vw] max-md:px-[4vw]">
        <img
          src="/assets/images/fullbleed-wok-sizzle.jpg"
          alt="Sizzling wok noodles and crispy momos at BAWAAL FOOD"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#F5E3CD]" />

        <div className="relative z-10 flex flex-col items-center text-center mt-[3vw] max-md:mt-[10vw]">
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="sticker-peel mb-[1vw] max-md:mb-[3vw] bg-[#FFD750] size-[7vw] max-md:size-[19vw] rounded-full border-[0.35vw] max-md:border-[1vw] border-white shadow-xl grid place-items-center"
          >
            <svg viewBox="0 0 100 100" className="w-[75%] h-[75%]" aria-hidden="true">
              <path d="M 32 38 L 44 30 A 14 14 0 1 0 44 46 Z" fill="#FFFFFF" />
              <path d="M 68 38 L 80 30 A 14 14 0 1 0 80 46 Z" fill="#FFFFFF" />
              <path
                d="M 28 62 Q 50 82 72 62"
                fill="none"
                stroke="#F91814"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          <h1 className="heading300 text-[#F4A804] text-stroke-180 uppercase text-center">
            EAT LIKE YOU MEAN IT
          </h1>
        </div>
      </section>

      {/* Filter Controls & Product Grid */}
      <section className="max-w-[95vw] mx-auto px-[2.5vw] max-md:px-[4vw] py-[4vw] max-md:py-[8vw]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[2vw] max-md:gap-[5vw] mb-[3vw] max-md:mb-[7vw]">
          <div>
            <p className="font-modak text-[#F91814] text60 text-stroke-small mb-[0.4vw]">
              OUR FINEST PICKS
            </p>
            <h2 className="heading180 text-[#1B1B1B] uppercase">ROLLS, MOMOS &amp; WOK</h2>
          </div>

          <div className="relative w-[24vw] max-md:w-full">
            <Search className="absolute left-[1.2vw] max-md:left-[4vw] top-1/2 -translate-y-1/2 size-[1.3vw] max-md:size-[4.5vw] text-[#1B1B1B]/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search momos, kathi roll, hakka..."
              aria-label="Search menu items"
              className="w-full bg-white rounded-full pl-[3.2vw] pr-[1.5vw] py-[0.8vw] max-md:pl-[11vw] max-md:pr-[4vw] max-md:py-[3vw] text-[1.35vw] max-md:text-[4.4vw] border border-black/10 focus:outline-none focus:border-[#F91814] shadow-sm"
            />
          </div>
        </div>

        {/* Category Pills + Veg/Non-Veg Filter */}
        <div className="flex flex-wrap items-center justify-between gap-[1.5vw] max-md:gap-[3.5vw] mb-[3.5vw] max-md:mb-[7vw]">
          <div className="flex flex-wrap gap-[0.8vw] max-md:gap-[2.2vw]">
            {MENU_CATEGORIES.map((cat) => {
              const active = menuFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setMenuFilter(cat.id)}
                  className={`rounded-full px-[1.6vw] py-[0.55vw] max-md:px-[4.5vw] max-md:py-[2vw] text-[1.3vw] max-md:text-[4vw] uppercase tracking-wider transition-all duration-300 cursor-pointer border-2 ${
                    active
                      ? 'bg-[#F91814] text-[#F5E3CD] border-[#F91814] scale-105 shadow-md'
                      : 'bg-white text-[#1B1B1B] border-white hover:border-[#F91814]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-[0.6vw] max-md:gap-[2vw]">
            {[
              { id: 'all' as const, label: 'ALL' },
              { id: 'veg' as const, label: 'PURE VEG' },
              { id: 'non-veg' as const, label: 'NON-VEG' },
            ].map((diet) => (
              <button
                key={diet.id}
                type="button"
                onClick={() => setDietFilter(diet.id)}
                className={`rounded-full px-[1.2vw] py-[0.45vw] max-md:px-[3.8vw] max-md:py-[1.6vw] text-[1.15vw] max-md:text-[3.6vw] uppercase tracking-wider transition-colors cursor-pointer ${
                  dietFilter === diet.id
                    ? 'bg-[#1B1B1B] text-[#FFD750]'
                    : 'bg-white/70 text-[#1B1B1B] hover:bg-white'
                }`}
              >
                {diet.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-[2vw] max-md:rounded-[5vw] p-[5vw] max-md:p-[10vw] text-center space-y-[1.5vw]">
            <p className="text60 text-[#F91814]">NO DISHES MATCH THAT FILTER</p>
            <p className="text40 text-[#1B1B1B]/75">
              Try clearing your search or switching back to all corridors.
            </p>
            <button
              type="button"
              onClick={() => {
                setMenuFilter('all');
                setDietFilter('all');
                setQuery('');
              }}
              className="bg-[#FFD750] text-[#1B1B1B] rounded-full px-[2vw] py-[0.7vw] max-md:px-[6vw] max-md:py-[2.5vw] text40 cursor-pointer hover:bg-[#1B1B1B] hover:text-[#FFD750] transition-colors"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <motion.div
            key={`${menuFilter}-${dietFilter}-${query}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-[1.8vw] max-md:gap-[5vw]"
          >
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </motion.div>
        )}

        {/* Full 57-Dish Kitchen Note */}
        <div className="mt-[4vw] max-md:mt-[9vw] bg-white rounded-[2vw] max-md:rounded-[5vw] p-[2.5vw] max-md:p-[6vw] flex flex-col md:flex-row items-center justify-between gap-[2vw] shadow-sm">
          <div>
            <p className="text-[1.1vw] max-md:text-[3.4vw] uppercase tracking-widest text-[#F91814]">
              FULL 57-RECIPE KITCHEN CATALOG · {BUSINESS_INFO.shortAddress}
            </p>
            <p className="text40 text-[#1B1B1B] mt-[0.3vw]">
              Need custom spice levels, bulk party platters, or today&apos;s full kitchen specials?
            </p>
          </div>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-[0.7vw] max-md:gap-[2.2vw] bg-[#F91814] hover:bg-[#1B1B1B] text-[#F5E3CD] rounded-full px-[2vw] py-[0.8vw] max-md:px-[6vw] max-md:py-[2.5vw] text-[1.35vw] max-md:text-[4.2vw] uppercase tracking-wider transition-colors"
          >
            <MessageCircle className="size-[1.4vw] max-md:size-[4.5vw]" />
            <span>ASK KITCHEN ON WHATSAPP</span>
          </a>
        </div>
      </section>

      <FeelTheChangeCTA />
    </main>
  );
};
