import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO, KITCHEN_METRICS } from '../data/business';
import { StickerCTA } from '../components/StickerCTA';
import { FeelTheChangeCTA } from '../components/FeelTheChangeCTA';
import { useRouter } from '../context/RouterContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <main className="bg-[#F5E3CD] pt-[10vw] max-md:pt-[22vw]">
      <section className="max-w-[92vw] mx-auto px-[2.5vw] max-md:px-[4vw] pb-[6vw] max-md:pb-[10vw]">
        <div className="text-center mb-[5vw] max-md:mb-[9vw]">
          <span className="-rotate-4 inline-block font-modak text-[#F4A804] text60 text-stroke-small mb-[1vw]">
            OUR KITCHEN PHILOSOPHY
          </span>
          <h1 className="heading300 text-[#F91814] text-stroke-180 uppercase">
            {BUSINESS_INFO.tagline}
          </h1>
          <p className="text60 text-[#1B1B1B] mt-[1.5vw] max-md:mt-[4vw]">
            {BUSINESS_INFO.editorialSubtitle}
          </p>
        </div>

        {/* Story & Kitchen Metrics Grid */}
        <div className="grid grid-cols-12 max-md:grid-cols-1 gap-[4vw] max-md:gap-[8vw] items-start">
          <div className="col-span-7 space-y-[1.8vw] max-md:space-y-[4.5vw]">
            {BUSINESS_INFO.storyParagraphs.map((para, i) => (
              <p key={i} className="text40 text-[#1B1B1B]">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-2 max-md:grid-cols-1 gap-[1.5vw] max-md:gap-[3.5vw] pt-[1vw]">
              <div className="bg-white rounded-[1.5vw] max-md:rounded-[4vw] p-[1.8vw] max-md:p-[5vw] shadow-sm flex items-start gap-[1vw] max-md:gap-[3vw]">
                <MapPin className="size-[2vw] max-md:size-[6vw] text-[#F91814] shrink-0 mt-1" />
                <div>
                  <p className="text-[1vw] max-md:text-[3.2vw] uppercase tracking-widest text-[#1B1B1B]/60">
                    LOCATION
                  </p>
                  <p className="text40 text-[#1B1B1B]">{BUSINESS_INFO.shortAddress}</p>
                </div>
              </div>

              <div className="bg-white rounded-[1.5vw] max-md:rounded-[4vw] p-[1.8vw] max-md:p-[5vw] shadow-sm flex items-start gap-[1vw] max-md:gap-[3vw]">
                <Clock className="size-[2vw] max-md:size-[6vw] text-[#F91814] shrink-0 mt-1" />
                <div>
                  <p className="text-[1vw] max-md:text-[3.2vw] uppercase tracking-widest text-[#1B1B1B]/60">
                    COOKING HOURS
                  </p>
                  <p className="text40 text-[#1B1B1B]">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="pt-[1vw]">
              <StickerCTA
                label="EXPLORE THE MENU"
                variant="red"
                onClick={() => navigate('/menu')}
              />
            </div>
          </div>

          {/* Genuine Kitchen Metrics Card */}
          <div className="col-span-5 bg-[#F91814] text-[#F5E3CD] rounded-[2.2vw] max-md:rounded-[5vw] p-[2.8vw] max-md:p-[6vw] shadow-xl space-y-[2vw] max-md:space-y-[5vw]">
            <div>
              <p className="text-[1vw] max-md:text-[3.4vw] uppercase tracking-[0.2em] text-[#FFD750]">
                GENUINE KITCHEN METRICS
              </p>
              <h2 className="font-modak text-[3.5vw] max-md:text-[9vw] leading-none text-white mt-[0.4vw]">
                {BUSINESS_INFO.shortBrand} CRAFT
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-[1.2vw] max-md:gap-[3vw]">
              {KITCHEN_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-black/15 rounded-[1.2vw] max-md:rounded-[3.5vw] p-[1.4vw] max-md:p-[4vw] border border-white/15"
                >
                  <div className="font-modak text-[#FFD750] text-[2.6vw] max-md:text-[7vw] leading-none">
                    {metric.value}
                  </div>
                  <div className="text40 text-white mt-[0.2vw]">{metric.label}</div>
                  <div className="text-[1.1vw] max-md:text-[3.4vw] text-[#F5E3CD]/80">
                    {metric.sublabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeelTheChangeCTA />
    </main>
  );
};
