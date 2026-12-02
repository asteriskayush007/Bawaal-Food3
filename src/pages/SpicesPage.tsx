import React from 'react';
import { SPICE_LAYERS } from '../data/business';
import { StickerCTA } from '../components/StickerCTA';
import { FeelTheChangeCTA } from '../components/FeelTheChangeCTA';
import { useRouter } from '../context/RouterContext';

export const SpicesPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <main className="bg-[#F5E3CD]">
      {/* Full-bleed Spices Hero */}
      <section className="relative min-h-[82vh] max-md:min-h-[65vh] w-full flex flex-col items-center justify-center px-[2.5vw] max-md:px-[4vw] py-[10vw] max-md:py-[24vw] overflow-hidden bg-[#1B1B1B]">
        <img
          src="/assets/images/spices-hero.jpg"
          alt="Whole Kashmiri chillies, star anise, roasted cumin, and fresh coriander leaves"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-[88vw] max-md:max-w-full">
          <span className="rotate-5 max-md:rotate-0 font-modak text-[#F4A804] text60 text-stroke-small mb-[1vw]">
            WHAT&apos;S INSIDE
          </span>
          <h1 className="heading300 text-[#F91814] text-stroke-180 uppercase">
            SIMPLE THINGS DONE RIGHT
          </h1>
          <p className="text40 uppercase text-white max-w-[44vw] max-md:max-w-[90vw] mt-[2.5vw] max-md:mt-[6vw]">
            EVERY SPICE BLEND IS ROASTED AND STONE-GROUND IN-HOUSE AT LDA COLONY. NO SHORTCUTS. NO
            SYNTHETIC ADDITIVES.
          </p>
        </div>
      </section>

      {/* From Farm to Bite Section */}
      <section className="w-full bg-[#F91814] py-[8vw] max-md:py-[14vw] px-[2.5vw] max-md:px-[4vw] text-[#F5E3CD]">
        <div className="max-w-[90vw] mx-auto grid grid-cols-12 max-md:grid-cols-1 items-center gap-[4vw] max-md:gap-[8vw]">
          <div className="col-span-6 space-y-[2vw] max-md:space-y-[5vw]">
            <h2 className="heading300 text-[#F5E3CD] uppercase">
              FROM FARM TO BITE
            </h2>
            <p className="text40 text-[#F5E3CD]">
              Crisp market greens, fresh ginger-garlic, whole Kashmiri chillies, and flaky tawa
              parathas come together daily before doors open at 6 AM.
            </p>
            <div>
              <StickerCTA
                label="ORDER NOW"
                variant="mustard"
                onClick={() => navigate('/menu')}
              />
            </div>
          </div>

          <div className="col-span-6 flex justify-center">
            <div className="w-[32vw] max-md:w-[82vw] aspect-[3/4] rounded-[2vw] max-md:rounded-[5vw] overflow-hidden border-[0.4vw] max-md:border-[1vw] border-[#F5E3CD] rotate-3 max-md:rotate-0 shadow-2xl">
              <img
                src="/assets/images/about-roll.jpg"
                alt="Hand-rolled tawa paratha kathi roll with fresh mint chutney"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A Story In Every Bite */}
      <section className="w-full bg-[#F5E3CD] py-[9vw] max-md:py-[14vw] px-[2.5vw] max-md:px-[4vw]">
        <div className="max-w-[86vw] mx-auto">
          <h2 className="heading300 text-white text-stroke-180-mustard text-center uppercase mb-[6vw] max-md:mb-[10vw]">
            A STORY IN EVERY BITE.
          </h2>

          <div className="space-y-[5vw] max-md:space-y-[9vw]">
            {SPICE_LAYERS.map((layer, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={layer.id}
                  className={`flex items-center justify-between gap-[4vw] max-md:flex-col max-md:gap-[5vw] ${
                    reversed ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div className="flex-1 space-y-[1.2vw] max-md:space-y-[3.5vw]">
                    <span
                      style={{
                        backgroundColor: layer.color,
                        transform: `rotate(${layer.rotation}deg)`,
                      }}
                      className="inline-block font-modak text-white text-[2.2vw] max-md:text-[5.5vw] px-[1.8vw] py-[0.5vw] max-md:px-[5vw] max-md:py-[1.5vw] rounded-[1vw] max-md:rounded-[3vw] border-[0.25vw] max-md:border-[0.6vw] border-white shadow-md"
                    >
                      {layer.label}
                    </span>
                    <h3 className="heading180 text-[#1B1B1B]">{layer.title}</h3>
                    <p className="text40 text-[#1B1B1B]/85 max-w-[38vw] max-md:max-w-full">
                      {layer.description}
                    </p>
                  </div>

                  <div className="w-[26vw] h-[18vw] max-md:w-full max-md:h-[58vw] rounded-[1.8vw] max-md:rounded-[4.5vw] overflow-hidden border-[0.35vw] max-md:border-[0.9vw] border-white shadow-lg bg-white flex items-center justify-center">
                    <img
                      src={layer.image}
                      alt={layer.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FeelTheChangeCTA />
    </main>
  );
};
