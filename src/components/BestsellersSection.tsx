import React from 'react';
import { MENU_ITEMS } from '../data/menu';
import { FoodCard } from './FoodCard';
import { StickerCTA } from './StickerCTA';
import { useRouter } from '../context/RouterContext';

export const BestsellersSection: React.FC = () => {
  const { navigate } = useRouter();
  const featured = MENU_ITEMS.filter((item) => item.featured);

  return (
    <section className="w-full bg-[#F5E3CD] py-[6vw] max-md:py-[12vw] px-[2.5vw] max-md:px-[4vw]">
      <div className="max-w-[94vw] mx-auto">
        <div className="flex items-end justify-between max-md:flex-col max-md:items-start gap-[2vw] mb-[3.5vw] max-md:mb-[7vw]">
          <div>
            <p className="font-modak text-[#F4A804] text60 text-stroke-small mb-[0.5vw]">
              VERIFIED BESTSELLERS
            </p>
            <h2 className="heading180 text-[#F91814] text-stroke-180 uppercase">
              BUILT FOR BIG CRAVINGS
            </h2>
          </div>

          <StickerCTA
            label="VIEW FULL MENU"
            variant="dark"
            onClick={() => navigate('/menu')}
          />
        </div>

        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-[2vw] max-md:gap-[5vw]">
          {featured.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
