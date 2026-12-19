import { Building2 } from 'lucide-react';
import { PARTNERS } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function PartnersSection() {
  const marqueeList = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="partners"
      className="relative py-16 lg:py-20 bg-[#F6F9FF] border-y border-[#10213D]/6 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Trusted Partners"
          title="We Have More Than 8+ Global Partners"
          description="Replaceable partner logo slots ready for your official partner assets — hover to pause."
        />
      </div>

      {/* Smooth Infinite Marquee with Pause on Hover */}
      <Reveal variant="fade-up" delay={140} className="mt-10 marquee-wrap overflow-hidden">
        <div className="relative">
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F6F9FF] to-transparent z-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F6F9FF] to-transparent z-10 pointer-events-none"
          />

          <div className="animate-marquee-fast flex items-center gap-5 px-4">
            {marqueeList.map((partner, idx) => (
              <div
                key={`${partner.id}-${idx}`}
                className="w-52 h-24 rounded-2xl bg-white border border-dashed border-[#10213D]/18 hover:border-[#075BFF]/50 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center gap-1.5 px-4 shrink-0"
              >
                <Building2 className="w-5 h-5 text-[#5B6B82]/70" />
                <span className="font-display font-bold text-xs text-[#10213D]/75 tracking-wide">
                  {partner.label}
                </span>
                <span className="text-[11px] text-[#5B6B82]">{partner.slot}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
