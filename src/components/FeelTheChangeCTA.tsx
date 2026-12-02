import React from 'react';
import { StickerCTA } from './StickerCTA';
import { useRouter } from '../context/RouterContext';

export const FeelTheChangeCTA: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <section className="relative w-full bg-[#F5E3CD] pt-[8vw] pb-[4vw] max-md:pt-[14vw] max-md:pb-[8vw] px-[2.5vw] max-md:px-[4vw] overflow-hidden">
      <div className="max-w-[92vw] mx-auto flex flex-col items-center text-center">
        <div className="-rotate-7 max-md:rotate-0 font-modak text-[#F91814] text60 text-stroke-small mb-[0.8vw]">
          FEEL IT
        </div>

        <h2 className="heading300 text-[#F91814] text-stroke-180 uppercase max-w-[85vw] max-md:max-w-full">
          FEEL THE FLAVOUR
        </h2>

        <p className="text40 text-[#1B1B1B] max-w-[40vw] max-md:max-w-[88vw] mt-[2vw] max-md:mt-[5vw]">
          From flaky hand-tossed tawa rolls to steaming bamboo momos and roaring wok noodles, our
          Lucknow kitchen is fired up daily from 6 AM to 11:30 PM.
        </p>

        <div className="mt-[2.2vw] max-md:mt-[6vw] z-20">
          <StickerCTA
            label="ORDER NOW"
            variant="mustard"
            onClick={() => navigate('/menu')}
          />
        </div>

        <div className="relative mt-[3.5vw] max-md:mt-[8vw] w-[54vw] max-md:w-[92vw] rounded-[2vw] max-md:rounded-[5vw] overflow-hidden border-[0.35vw] max-md:border-[1vw] border-white shadow-[0_1.5vw_3vw_rgba(27,27,27,0.18)]">
          <img
            src="/assets/images/cta-feast-board.jpg"
            alt="BAWAAL FOOD wooden platter with kathi rolls, momos, and fresh green and red chutneys"
            loading="lazy"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};
