import { Quote } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface TestimonialCardProps {
  item: TestimonialItem;
  className?: string;
}

export function TestimonialCard({ item, className = '' }: TestimonialCardProps) {
  return (
    <article
      className={`rounded-3xl bg-white border border-[#10213D]/8 p-6 sm:p-7 shadow-[0_18px_40px_-24px_rgba(6,26,58,0.16)] flex flex-col justify-between hover:border-[#075BFF]/30 hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      <div>
        <Quote aria-hidden="true" className="w-8 h-8 text-[#075BFF]/20 mb-3" />
        <p
          className={`text-[#10213D] text-[15px] leading-relaxed ${
            item.isBengali ? 'font-bengali text-[16px] leading-[1.75]' : ''
          }`}
        >
          “{item.quote}”
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className={`w-11 h-11 rounded-full bg-gradient-to-br ${item.avatarTone} text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-bold text-sm sm:text-[15px] text-[#10213D] truncate">
            {item.studentName}
          </h3>
          <p className="text-xs text-[#5B6B82] line-clamp-2 leading-snug">
            {item.courseName}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const featured = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const others = TESTIMONIALS.filter((t) => t.id !== featured.id);
  const marqueeItems = [...others, ...others];

  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Students’ Testimonials"
          title="Students Are Saying About Freedom IT Institutions"
          description="Authentic feedback from students in both our Master-Class and 100% Scholarship WordPress courses."
        />

        {/* Featured Testimonial Spotlight */}
        <Reveal variant="flip" delay={140} className="mt-12">
          <div className="relative rounded-[2rem] bg-gradient-to-br from-[#061A3A] via-[#0B2D6E] to-[#075BFF] p-7 sm:p-10 lg:p-12 text-white overflow-hidden shadow-[0_28px_60px_-24px_rgba(7,91,255,0.38)]">
            <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#FFB800]/20 blur-[90px] pointer-events-none"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-9 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FFB800]">
                  <Quote className="w-4 h-4" />
                  <span>Featured Student Story</span>
                </div>
                <blockquote className="text-lg sm:text-2xl font-display font-semibold leading-snug text-white">
                  “{featured.quote}”
                </blockquote>
              </div>
              <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-end lg:text-right gap-4">
                <div
                  aria-hidden="true"
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${featured.avatarTone} text-white font-display font-extrabold text-xl flex items-center justify-center shrink-0 ring-4 ring-white/15`}
                >
                  {featured.initials}
                </div>
                <div>
                  <p className="font-display font-bold text-lg text-white">
                    {featured.studentName}
                  </p>
                  <p className="text-xs text-blue-100/85 mt-1 leading-snug max-w-[220px]">
                    {featured.courseName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Smooth Infinite Marquee Wall (Desktop & Tablet) — Pause on Hover */}
      <Reveal variant="fade-up" delay={220} className="mt-8 hidden md:block marquee-wrap overflow-hidden">
        <div className="relative py-2">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"
          />
          <div className="animate-marquee flex items-stretch gap-6 px-4">
            {marqueeItems.map((item, idx) => (
              <TestimonialCard
                key={`${item.id}-${idx}`}
                item={item}
                className="w-[370px] shrink-0"
              />
            ))}
          </div>
        </div>
      </Reveal>

      {/* Clean Stacked Grid for Mobile */}
      <div className="md:hidden max-w-[1280px] mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 gap-4">
        {others.map((item, idx) => (
          <Reveal key={item.id} variant="fade-up" delay={idx * 70}>
            <TestimonialCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
