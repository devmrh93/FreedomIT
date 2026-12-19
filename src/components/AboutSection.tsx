import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Target,
} from 'lucide-react';
import { ABOUT_HIGHLIGHTS, SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { useParallaxOffset } from '../hooks/useMotion';

interface AboutSectionProps {
  onStartLearning: () => void;
}

export function AboutSection({ onStartLearning }: AboutSectionProps) {
  const [badgeError, setBadgeError] = useState(false);
  const parallax = useParallaxOffset(0.05);

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
        className="hidden lg:block absolute top-16 -right-32 w-80 h-80 rounded-full bg-[#00C2FF]/10 blur-[80px] pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Layered Visual Composition */}
          <div className="lg:col-span-5 relative">
            <Reveal variant="slide-left" delay={60}>
              <div className="relative rounded-3xl bg-gradient-to-br from-[#061A3A] via-[#0a2757] to-[#075BFF] p-8 sm:p-10 text-white shadow-[0_28px_60px_-24px_rgba(6,26,58,0.45)] overflow-hidden">
                <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div
                      aria-hidden="true"
                      className="w-40 h-40 rounded-full border border-dashed border-[#00C2FF]/45 animate-spin-slow flex items-center justify-center"
                    />
                    {!badgeError ? (
                      <img
                        src={SITE_CONFIG.badgeLogo}
                        alt="Freedom IT Institutions emblem"
                        onError={() => setBadgeError(true)}
                        className="absolute inset-0 m-auto w-28 h-28 object-contain drop-shadow-[0_14px_24px_rgba(0,194,255,0.28)]"
                      />
                    ) : (
                      <div className="absolute inset-0 m-auto w-24 h-24 rounded-2xl bg-[#00C2FF]/20 flex items-center justify-center font-display font-extrabold text-2xl text-white">
                        FIT
                      </div>
                    )}
                  </div>

                  <p className="font-display font-bold text-xl tracking-tight">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="mt-1 text-sm text-[#00C2FF] font-medium">
                    {SITE_CONFIG.tagline}
                  </p>

                  <div className="mt-6 w-full grid grid-cols-2 gap-3 pt-6 border-t border-white/12 text-left">
                    <div className="rounded-xl bg-white/8 p-3.5 border border-white/10">
                      <p className="font-display font-extrabold text-2xl text-[#FFB800] tabular-nums">
                        4+
                      </p>
                      <p className="text-xs text-slate-200 mt-0.5 leading-snug">
                        Years of Free WordPress Courses
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/8 p-3.5 border border-white/10">
                      <p className="font-display font-extrabold text-2xl text-[#00C2FF]">
                        100%
                      </p>
                      <p className="text-xs text-slate-200 mt-0.5 leading-snug">
                        Online Learning Platform
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Experience Mini-Card */}
            <Reveal variant="scale" delay={240}>
              <div className="mt-4 sm:-mt-8 sm:ml-6 relative z-10 max-w-sm rounded-2xl bg-white border border-[#10213D]/10 p-5 shadow-[0_20px_45px_-20px_rgba(6,26,58,0.22)]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFB800]/16 text-[#a66d00] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-[#10213D]">
                      4+ Years of Free WordPress Courses
                    </p>
                    <p className="mt-1 text-xs text-[#5B6B82] leading-relaxed">
                      Consistent commitment to helping students build practical,
                      real-world digital skills online.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="About Our Institution"
              title="Welcome to Freedom IT Institutions"
              align="left"
            />

            <Reveal variant="fade-up" delay={180}>
              <p className="text-[#5B6B82] text-base sm:text-[17px] leading-relaxed">
                “As the founder of this IT institution, I take pride in offering
                free WordPress courses for over four years. Our commitment to
                empowering students with valuable skills, coupled with a
                user-friendly platform, reflects our dedication to fostering
                knowledge and success in the digital realm.”
              </p>
            </Reveal>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item} variant="fade-up" delay={240 + idx * 70}>
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F6F9FF] border border-[#10213D]/6 hover:border-[#075BFF]/25 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-[#075BFF] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#10213D] leading-snug">
                      {item}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Mission / Vision Mini-Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Reveal variant="slide-left" delay={420}>
                <div className="p-4 rounded-2xl bg-white border border-[#10213D]/8 shadow-sm h-full">
                  <div className="flex items-center gap-2.5 text-[#075BFF] font-bold text-sm mb-1.5">
                    <Target className="w-4 h-4" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5B6B82] leading-relaxed">
                    Empower beginners and aspiring freelancers with structured,
                    practical skills in web design and WordPress.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="slide-right" delay={480}>
                <div className="p-4 rounded-2xl bg-white border border-[#10213D]/8 shadow-sm h-full">
                  <div className="flex items-center gap-2.5 text-[#a66d00] font-bold text-sm mb-1.5">
                    <Compass className="w-4 h-4" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5B6B82] leading-relaxed">
                    Freedom to Learn. Skill to Earn. Future to Build — guided by a
                    supportive online learning community.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={520}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onStartLearning}
                  className="btn-shine inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#075BFF] text-white font-bold text-sm sm:text-[15px] hover:bg-[#054ad1] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_30px_-12px_rgba(7,91,255,0.55)] group"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
