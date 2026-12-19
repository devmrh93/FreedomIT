import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Quote,
  User,
  Youtube,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { useParallaxOffset, useTilt } from '../hooks/useMotion';

interface MentorSectionProps {
  onRegisterClick: (courseName?: string) => void;
}

export function MentorSection({ onRegisterClick }: MentorSectionProps) {
  const [imgError, setImgError] = useState(false);
  const parallax = useParallaxOffset(0.05);
  const { ref, tiltStyle, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(5);

  return (
    <section
      id="mentor"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
        className="hidden lg:block absolute -left-24 top-24 w-96 h-96 rounded-full bg-[#075BFF]/8 blur-[95px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${-parallax}px, 0)` }}
        className="hidden lg:block absolute -right-24 bottom-16 w-80 h-80 rounded-full bg-[#FFB800]/12 blur-[90px] pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Mentor Photo Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <Reveal variant="rotate" delay={60} className="relative w-full max-w-md">
              {/* Outer rotating ring */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-4 rounded-[2.5rem] border border-dashed border-[#075BFF]/30 animate-spin-reverse pointer-events-none"
              />

              <div
                ref={ref}
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
                style={tiltStyle}
                className="relative rounded-3xl p-2 bg-gradient-to-br from-[#061A3A] via-[#075BFF] to-[#00C2FF] shadow-[0_28px_60px_-22px_rgba(6,26,58,0.42)]"
              >
                <div className="relative rounded-[1.35rem] overflow-hidden bg-[#061A3A] aspect-[4/4.6]">
                  {!imgError ? (
                    <img
                      src={SITE_CONFIG.mentorPhoto}
                      alt="Rabiul Hossain — Founder & CEO of Freedom IT Institutions"
                      loading="lazy"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                      <User className="w-16 h-16 text-[#00C2FF] mb-4" />
                      <p className="font-display font-bold text-xl">
                        {SITE_CONFIG.mentorName}
                      </p>
                      <p className="text-sm text-slate-300 mt-1">
                        {SITE_CONFIG.mentorRole}
                      </p>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061A3A]/92 via-[#061A3A]/20 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="font-display font-extrabold text-2xl leading-tight">
                      {SITE_CONFIG.mentorName}
                    </p>
                    <p className="text-sm text-[#00C2FF] font-medium mt-0.5">
                      {SITE_CONFIG.mentorRole}
                    </p>
                  </div>
                </div>
              </div>

              {/* Experience Strip below card */}
              <div className="mt-5 flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#F6F9FF] border border-[#10213D]/8 text-xs sm:text-sm font-semibold text-[#10213D]">
                <Award className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>4+ Years Offering Free WordPress Courses</span>
              </div>
            </Reveal>
          </div>

          {/* Mentor Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Meet Your Mentor"
              title={SITE_CONFIG.mentorName}
              description={SITE_CONFIG.mentorRole}
              align="left"
            />

            {/* Expertise Chips */}
            <Reveal variant="fade-up" delay={180}>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.mentorExpertise.map((skill, idx) => (
                  <span
                    key={skill}
                    style={{ transitionDelay: `${idx * 40}ms` }}
                    className="px-3.5 py-1.5 rounded-full bg-[#075BFF]/8 border border-[#075BFF]/18 text-xs sm:text-sm font-semibold text-[#075BFF]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Bio Paragraph */}
            <Reveal variant="fade-up" delay={250}>
              <p className="text-[#5B6B82] text-base sm:text-[17px] leading-relaxed">
                With more than four years dedicated to offering completely free
                WordPress courses, <strong className="text-[#10213D]">{SITE_CONFIG.mentorName}</strong>{' '}
                guides students through practical, step-by-step web design and
                WordPress development — helping beginners build real confidence
                through regular classes, assignments, and supportive mentorship.
              </p>
            </Reveal>

            {/* Quote-Style Teaching Philosophy Card */}
            <Reveal variant="flip" delay={330}>
              <div className="relative rounded-2xl bg-[#F6F9FF] border border-[#10213D]/8 p-6 sm:p-7">
                <Quote
                  aria-hidden="true"
                  className="w-9 h-9 text-[#075BFF]/20 mb-3"
                />
                <p className="text-[#10213D] text-base sm:text-[17px] font-medium leading-relaxed">
                  “Our commitment to empowering students with valuable skills,
                  coupled with a user-friendly platform, reflects our dedication
                  to fostering knowledge and success in the digital realm.”
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#5B6B82]">
                  — {SITE_CONFIG.mentorName}, Founder & CEO
                </p>
              </div>
            </Reveal>

            {/* CTAs */}
            <Reveal variant="fade-up" delay={410}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onRegisterClick(
                      'WordPress Theme Customization — 100% Scholarship (Free)'
                    )
                  }
                  className="btn-shine inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FFB800] text-[#061A3A] font-bold text-sm sm:text-[15px] hover:bg-[#ffc629] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_30px_-10px_rgba(255,184,0,0.55)] group whitespace-nowrap"
                >
                  <span>Learn From Your Mentor</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#061A3A]/6 hover:bg-[#061A3A]/12 text-[#10213D] border border-[#10213D]/14 font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
                >
                  <Youtube className="w-4 h-4 text-[#FF6B3D]" />
                  <span>Watch on YouTube</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
