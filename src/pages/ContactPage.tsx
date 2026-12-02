import React, { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { FeelTheChangeCTA } from '../components/FeelTheChangeCTA';

export const ContactPage: React.FC = () => {
  const [contactEmail, setContactEmail] = useState('');
  const [cravingNote, setCravingNote] = useState('');
  const [sentModalOpen, setSentModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cravingNote.trim()) return;
    setSentModalOpen(true);
  };

  const whatsappDirect = `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello BAWAAL FOOD!\nFrom: ${contactEmail || 'Customer'}\nCraving / Inquiry: ${cravingNote}`
  )}`;

  return (
    <main className="bg-[#F5E3CD]">
      {/* Bold Crimson Contact Hero Section matching Crav /contact */}
      <section className="w-full bg-[#F91814] text-[#F5E3CD] pt-[10vw] pb-[8vw] max-md:pt-[24vw] max-md:pb-[14vw] px-[2.5vw] max-md:px-[4vw]">
        <div className="max-w-[82vw] max-md:max-w-full mx-auto">
          <p className="font-modak text-[#FFD750] text60 mb-[0.8vw] max-md:mb-[3vw]">
            SAY HELLO
          </p>
          <h1 className="heading180 text-[#F5E3CD] uppercase max-w-[72vw] max-md:max-w-full">
            GOT A CRAVING? LET&apos;S TALK
          </h1>

          {/* Contact Form (Bottom-bordered Crav aesthetic) */}
          <form onSubmit={handleSubmit} className="mt-[4vw] max-md:mt-[8vw] space-y-[2.5vw] max-md:space-y-[6vw]">
            <div>
              <input
                type="text"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="YOUR NAME OR BEST EMAIL"
                className="w-full bg-transparent border-b-2 border-[#F5E3CD]/40 focus:border-[#FFD750] py-[1vw] max-md:py-[3vw] text-[1.4vw] max-md:text-[5vw] tracking-widest uppercase placeholder:text-[#F5E3CD]/60 text-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <textarea
                required
                rows={3}
                value={cravingNote}
                onChange={(e) => setCravingNote(e.target.value)}
                placeholder="TELL US YOUR CRAVING, PARTY ORDER OR FEEDBACK..."
                className="w-full bg-transparent border-b-2 border-[#F5E3CD]/40 focus:border-[#FFD750] py-[1vw] max-md:py-[3vw] text-[1.4vw] max-md:text-[5vw] tracking-widest uppercase placeholder:text-[#F5E3CD]/60 text-white focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#FFD750] hover:bg-[#1B1B1B] text-[#1B1B1B] hover:text-[#FFD750] rounded-full py-[1.2vw] max-md:py-[3.5vw] text-[1.6vw] max-md:text-[5vw] uppercase tracking-widest transition-colors duration-300 cursor-pointer shadow-lg"
            >
              SEND CRAVING
            </button>
          </form>

          {/* Verified Lucknow Kitchen Contact Details */}
          <div className="mt-[5vw] max-md:mt-[10vw] grid grid-cols-3 max-md:grid-cols-1 gap-[2vw] max-md:gap-[5vw] pt-[3vw] border-t border-white/20">
            <div className="flex items-start gap-[1vw] max-md:gap-[3vw]">
              <MapPin className="size-[1.8vw] max-md:size-[5.5vw] text-[#FFD750] shrink-0 mt-1" />
              <div>
                <p className="text-[1vw] max-md:text-[3.2vw] uppercase tracking-widest text-[#FFD750]">
                  ADDRESS
                </p>
                <p className="text40 text-white">{BUSINESS_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-[1vw] max-md:gap-[3vw]">
              <Phone className="size-[1.8vw] max-md:size-[5.5vw] text-[#FFD750] shrink-0 mt-1" />
              <div>
                <p className="text-[1vw] max-md:text-[3.2vw] uppercase tracking-widest text-[#FFD750]">
                  CALL OR WHATSAPP
                </p>
                <a href={BUSINESS_INFO.phoneHref} className="text40 text-white hover:text-[#FFD750]">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-[1vw] max-md:gap-[3vw]">
              <Clock className="size-[1.8vw] max-md:size-[5.5vw] text-[#FFD750] shrink-0 mt-1" />
              <div>
                <p className="text-[1vw] max-md:text-[3.2vw] uppercase tracking-widest text-[#FFD750]">
                  KITCHEN HOURS
                </p>
                <p className="text40 text-white">{BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Send Craving Confirmation Modal */}
      {sentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[1500] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#F5E3CD] text-[#1B1B1B] rounded-[2vw] max-md:rounded-[5vw] max-w-[34vw] max-md:max-w-[92vw] w-full p-[2.5vw] max-md:p-[6vw] shadow-2xl space-y-[1.4vw] max-md:space-y-[4vw]">
            <div className="flex items-center justify-between">
              <span className="font-modak text-[#F91814] text-[2vw] max-md:text-[6vw]">
                READY TO SEND!
              </span>
              <button
                type="button"
                onClick={() => setSentModalOpen(false)}
                aria-label="Close modal"
                className="size-[2.4vw] max-md:size-[8vw] rounded-full bg-white grid place-items-center cursor-pointer"
              >
                <X className="size-[1.2vw] max-md:size-[4vw]" />
              </button>
            </div>
            <p className="text40">
              Send your craving straight to our LDA Colony kitchen on WhatsApp for the fastest
              response.
            </p>
            <div className="flex flex-col gap-[0.8vw] max-md:gap-[2.5vw]">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSentModalOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#F91814] hover:bg-[#1B1B1B] text-[#F5E3CD] rounded-full py-[0.9vw] max-md:py-[3vw] text-[1.4vw] max-md:text-[4.5vw] uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="size-[1.3vw] max-md:size-[4.5vw]" />
                <span>OPEN WHATSAPP MESSAGE</span>
              </a>
              <button
                type="button"
                onClick={() => setSentModalOpen(false)}
                className="w-full bg-white text-[#1B1B1B] rounded-full py-[0.8vw] max-md:py-[2.5vw] text-[1.2vw] max-md:text-[4vw] uppercase tracking-wider cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      <FeelTheChangeCTA />
    </main>
  );
};
