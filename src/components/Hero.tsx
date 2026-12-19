import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Globe,
  Laptop,
  PlayCircle,
  Video,
} from 'lucide-react';
import { HERO_TECH_CHIPS, SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';
import { useParallaxOffset, useTilt } from '../hooks/useMotion';

interface HeroProps {
  onRegisterClick: (courseName?: string) => void;
  onExploreCourses: () => void;
}

export function Hero({ onRegisterClick, onExploreCourses }: HeroProps) {
  const [photoError, setPhotoError] = useState(false);
  const parallaxSlow = useParallaxOffset(0.08);
  const parallaxFast = useParallaxOffset(-0.06);
  const { ref: cardRef, tiltStyle, onMouseMove, onMouseLeave } =
    useTilt<HTMLDivElement>(6);

  return (
    <section
      id="home"
      className="relative bg-[#061A3A] text-white pt-24 sm:pt-28 lg:pt-36 pb-20 lg:pb-32 overflow-hidden"
    >
      {/* Background visual layers */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none" />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxSlow}px, 0)` }}
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#075BFF]/28 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxFast}px, 0)` }}
        className="absolute top-20 -right-24 w-[420px] h-[420px] rounded-full bg-[#00C2FF]/20 blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/3 w-[300px] h-[300px] rounded-full bg-[#FFB800]/10 blur-[100px] pointer-events-none"
      />

      {/* Subtle floating code symbols on desktop */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxFast * 1.4}px, 0)` }}
        className="hidden xl:block absolute top-36 left-[6%] text-[#00C2FF]/20 font-mono text-4xl font-bold select-none pointer-events-none animate-float-slow"
      >
        &lt;/&gt;
      </div>
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxSlow * 1.1}px, 0)` }}
        className="hidden xl:block absolute bottom-32 left-[44%] text-[#FFB800]/18 font-mono text-3xl font-bold select-none pointer-events-none animate-float-alt"
      >
        {'{ }'}
      </div>

      {/* Animated decorative dotted SVG path */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        fill="none"
        className="hidden lg:block absolute inset-0 w-full h-full opacity-25 pointer-events-none"
      >
        <path
          d="M 520 80 C 660 40, 740 200, 900 130 C 1020 80, 1100 190, 1180 150"
          stroke="url(#heroPathGrad)"
          strokeWidth="2"
          strokeDasharray="6 10"
          className="animate-dash-flow"
        />
        <defs>
          <linearGradient id="heroPathGrad" x1="520" y1="80" x2="1180" y2="150">
            <stop stopColor="#00C2FF" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#00C2FF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FFB800" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="scale" delay={40}>
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-[#00C2FF]">
                <Award className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>{SITE_CONFIG.tagline}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-[#FFB800] font-semibold">
                  100% Scholarship Open
                </span>
              </div>
            </Reveal>

            <div className="space-y-1">
              <Reveal variant="fade-up" delay={120}>
                <h1 className="text-[clamp(2.25rem,5vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                  Master Skills.
                  <span className="block bg-gradient-to-r from-[#00C2FF] via-[#6be0ff] to-[#FFB800] bg-clip-text text-transparent">
                    Build Your Future.
                  </span>
                  <span className="block">Go Global.</span>
                </h1>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={210}>
              <p className="text-slate-300 text-base sm:text-[17px] leading-relaxed max-w-xl">
                Develop in-demand skills, build a successful freelancing career,
                and turn your ambitions into achievements. At{' '}
                <strong className="text-white font-semibold">
                  Freedom IT Institutions
                </strong>
                , you’ll gain more than just practical skills and knowledge. You’ll
                become a part of a supportive community dedicated to helping you
                grow and succeed.
              </p>
            </Reveal>

            {/* Primary & Secondary CTAs */}
            <Reveal variant="fade-up" delay={290}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onRegisterClick(
                      'WordPress Theme Customization — 100% Scholarship (Free)'
                    )
                  }
                  className="btn-shine inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FFB800] text-[#061A3A] font-bold text-sm sm:text-[15px] hover:bg-[#ffc629] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_-10px_rgba(255,184,0,0.6)] group whitespace-nowrap"
                >
                  <span>Register for Free Course</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={onExploreCourses}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/8 hover:bg-white/14 text-white border border-white/20 font-semibold text-sm sm:text-[15px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 text-[#00C2FF]" />
                  <span>Explore Courses</span>
                </button>
              </div>
            </Reveal>

            {/* Trust Row */}
            <Reveal variant="fade-up" delay={370}>
              <div className="pt-3 flex flex-col sm:flex-row sm:items-center gap-4 border-t border-white/10">
                <div className="flex items-center -space-x-2.5 shrink-0">
                  {[
                    { code: 'MA', bg: 'bg-[#075BFF]' },
                    { code: 'EH', bg: 'bg-[#FFB800] text-[#061A3A]' },
                    { code: 'JM', bg: 'bg-[#00A3E0]' },
                    { code: 'SS', bg: 'bg-[#FF6B3D]' },
                  ].map((avatar) => (
                    <span
                      key={avatar.code}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold ring-2 ring-[#061A3A] ${avatar.bg}`}
                    >
                      {avatar.code}
                    </span>
                  ))}
                  <span className="inline-flex items-center justify-center h-9 px-2.5 rounded-full bg-white/12 text-white text-[11px] font-bold ring-2 ring-[#061A3A] tabular-nums">
                    53.2K+
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-snug">
                  <strong className="text-white font-semibold">
                    Join a growing student community
                  </strong>{' '}
                  learning web design, WordPress, and freelancing online.
                </p>
              </div>
            </Reveal>

            {/* Compact Proof Line */}
            <Reveal variant="fade-up" delay={440}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-[#00C2FF]" />
                  <span>Live Mentorship</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FFB800]" />
                  <span>Practical Assignments</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#00C2FF]" />
                  <span>100% Online Learning</span>
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Visual Composition Column */}
          <div className="lg:col-span-6 relative lg:px-6">
            <Reveal variant="slide-right" delay={180} className="relative">
              {/* Rotating circular ring backdrop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -inset-5 rounded-[2.5rem] border border-dashed border-[#00C2FF]/20 pointer-events-none"
              />

              {/* Rotating Circular Stamp Badge (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden xl:flex absolute -top-9 -right-5 z-20 w-28 h-28 items-center justify-center rounded-full bg-[#061A3A]/92 border border-white/15 backdrop-blur-md shadow-xl"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="w-24 h-24 animate-spin-slow"
                >
                  <defs>
                    <path
                      id="circleBadgePath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="#00C2FF"
                    fontSize="8.8"
                    fontWeight="700"
                    letterSpacing="2.2"
                  >
                    <textPath href="#circleBadgePath" startOffset="0%">
                      STRIVE FOR SELF DEVELOPMENT • FREEDOM IT •
                    </textPath>
                  </text>
                </svg>
                <img
                  src={SITE_CONFIG.badgeLogo}
                  alt=""
                  className="absolute w-10 h-10 object-contain rounded-lg"
                />
              </div>

              {/* Main 3D Tilt Instructor & Studio Card */}
              <div
                ref={cardRef}
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
                style={tiltStyle}
                className="relative rounded-3xl p-2 bg-gradient-to-br from-[#00C2FF]/35 via-white/10 to-[#FFB800]/30 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.75)]"
              >
                <div className="relative rounded-[1.35rem] overflow-hidden bg-[#0A2550]">
                  <div className="relative aspect-[4/4.2] sm:aspect-[4/3.5] lg:aspect-[4/3.7] overflow-hidden">
                    {!photoError ? (
                      <img
                        src={SITE_CONFIG.mentorPhoto}
                        alt="Rabiul Hossain, Founder and CEO of Freedom IT Institutions, speaking at a live session"
                        onError={() => setPhotoError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#061A3A] to-[#075BFF] flex flex-col items-center justify-center p-8 text-center">
                        <Laptop className="w-16 h-16 text-[#00C2FF] mb-4" />
                        <p className="font-display font-bold text-xl text-white">
                          {SITE_CONFIG.mentorName}
                        </p>
                        <p className="text-sm text-slate-300 mt-1">
                          {SITE_CONFIG.mentorRole}
                        </p>
                      </div>
                    )}

                    {/* Measured bottom scrim for crisp legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061A3A] via-[#061A3A]/35 to-transparent" />

                    {/* Instructor caption overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFB800] font-semibold">
                          Founder & Mentor
                        </p>
                        <p className="text-lg sm:text-xl font-display font-bold text-white leading-tight">
                          {SITE_CONFIG.mentorName}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-200">
                          4+ Years of Free WordPress Courses
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-md text-xs font-semibold text-white shrink-0">
                        <Code2 className="w-3.5 h-3.5 text-[#00C2FF]" />
                        <span>Live Track</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Glass Course-Progress Dashboard Card (xl absolute, cleanly stacked below on mobile/tablet/laptop) */}
              <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-10 lg:-left-6 z-20 lg:w-60 glass-dark rounded-2xl p-4 shadow-2xl animate-float-slow">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-[#00C2FF]" />
                    Course Roadmap
                  </span>
                  <span className="text-[11px] font-semibold text-[#FFB800]">
                    Online
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-200 mb-1">
                      <span>HTML, CSS & Bootstrap</span>
                      <span className="text-[#00C2FF] tabular-nums">Module 1</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/12 overflow-hidden">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#075BFF] to-[#00C2FF]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-200 mb-1">
                      <span>WordPress Customization</span>
                      <span className="text-[#FFB800] tabular-nums">Free</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/12 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-[#FFB800] to-[#FF6B3D]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Floating Badges */}
              <div className="hidden lg:flex absolute top-6 -left-4 z-20 items-center gap-2 glass-dark px-3.5 py-2 rounded-xl shadow-lg animate-float-alt">
                <Award className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span className="text-xs font-semibold text-white whitespace-nowrap">
                  100% Scholarship
                </span>
              </div>

              <div className="hidden lg:flex absolute bottom-24 -right-4 z-20 items-center gap-2 glass-dark px-3.5 py-2 rounded-xl shadow-lg animate-float-diag">
                <Briefcase className="w-4 h-4 text-[#00C2FF] shrink-0" />
                <span className="text-xs font-semibold text-white whitespace-nowrap">
                  Freelancing Career
                </span>
              </div>

              {/* Highlight Badges Row (Mobile/Tablet shows all 4; Desktop shows Certificate & Live Mentorship cleanly below) */}
              <div className="mt-4 lg:mt-16 flex flex-wrap items-center justify-start lg:justify-end gap-2">
                <span className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-dark text-xs font-semibold text-white">
                  <Award className="w-3.5 h-3.5 text-[#FFB800]" />
                  100% Scholarship
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-dark text-xs font-semibold text-white">
                  <Video className="w-3.5 h-3.5 text-[#00C2FF]" />
                  Live Mentorship
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-dark text-xs font-semibold text-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFB800]" />
                  Certificate Course
                </span>
                <span className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-dark text-xs font-semibold text-white">
                  <Briefcase className="w-3.5 h-3.5 text-[#00C2FF]" />
                  Freelancing Career
                </span>
              </div>

              {/* Tech Stack Chips Strip */}
              <div className="mt-3 flex flex-wrap items-center justify-start lg:justify-end gap-2">
                {HERO_TECH_CHIPS.map((tech, idx) => (
                  <Reveal key={tech} variant="scale" delay={320 + idx * 50}>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/8 border border-white/12 text-xs font-semibold text-slate-200 hover:border-[#00C2FF]/50 hover:text-white transition-colors">
                      {tech}
                    </span>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
