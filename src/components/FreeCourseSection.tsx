import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe,
  Layers,
  Layout,
  Play,
  Sliders,
  Youtube,
} from 'lucide-react';
import { FREE_COURSE_BENEFITS, SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';
import { useParallaxOffset, useTilt } from '../hooks/useMotion';

interface FreeCourseSectionProps {
  onRegisterClick: (courseName?: string) => void;
}

export function FreeCourseSection({ onRegisterClick }: FreeCourseSectionProps) {
  const parallax = useParallaxOffset(0.04);
  const { ref, tiltStyle, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(5);

  return (
    <section
      id="free-course"
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-[2rem] bg-gradient-to-br from-[#061A3A] via-[#0B2D6E] to-[#075BFF] p-6 sm:p-10 lg:p-14 overflow-hidden shadow-[0_32px_70px_-24px_rgba(7,91,255,0.4)]">
          {/* Decorative layers */}
          <div className="absolute inset-0 bg-grid-dark opacity-55 pointer-events-none" />
          <div
            aria-hidden="true"
            style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FFB800]/22 blur-[100px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#00C2FF]/22 blur-[90px] pointer-events-none"
          />

          {/* Animated dotted decorative SVG path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 320"
            fill="none"
            className="hidden lg:block absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          >
            <path
              d="M -20 260 C 180 120, 340 310, 520 150 C 660 30, 740 120, 820 80"
              stroke="#FFB800"
              strokeWidth="2"
              strokeDasharray="6 10"
              className="animate-dash-flow"
            />
          </svg>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal variant="scale" delay={0}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFB800] text-[#061A3A] text-xs font-extrabold uppercase tracking-[0.12em] shadow-md">
                  <Award className="w-4 h-4" />
                  100% Scholarship
                </span>
              </Reveal>

              <Reveal variant="fade-up" delay={90}>
                <h2 className="text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold text-white leading-[1.15] tracking-tight">
                  Join now to take a completely free{' '}
                  <span className="text-[#FFB800]">
                    WordPress Theme Customization
                  </span>{' '}
                  course.
                </h2>
              </Reveal>

              <Reveal variant="fade-up" delay={160}>
                <p className="text-blue-100/90 text-base sm:text-[17px] leading-relaxed max-w-xl">
                  “We believe you are capable of doing regular classes and
                  assignments, so register now.”
                </p>
              </Reveal>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {FREE_COURSE_BENEFITS.map((benefit, idx) => (
                  <Reveal key={benefit} variant="slide-left" delay={210 + idx * 65}>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 border border-white/14 backdrop-blur-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#FFB800] shrink-0" />
                      <span className="text-sm font-semibold text-white">
                        {benefit}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Action Buttons */}
              <Reveal variant="fade-up" delay={460}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onRegisterClick(
                        'WordPress Theme Customization — 100% Scholarship (Free)'
                      )
                    }
                    className="btn-shine inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FFB800] text-[#061A3A] font-bold text-sm sm:text-[15px] hover:bg-[#ffc629] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_30px_-10px_rgba(255,184,0,0.65)] group whitespace-nowrap"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <a
                    href={SITE_CONFIG.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/18 text-white border border-white/25 font-semibold text-sm sm:text-[15px] transition-all duration-200 whitespace-nowrap"
                  >
                    <Youtube className="w-4 h-4 text-[#FF6B3D]" />
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </Reveal>

              {/* Transparent editable note — no invented deadlines */}
              <Reveal variant="fade-up" delay={520}>
                <p className="text-xs text-blue-100/75">
                  Schedule note: [Add next batch start date & class timing]
                </p>
              </Reveal>
            </div>

            {/* Right Animated Course Preview Card */}
            <div className="lg:col-span-5">
              <Reveal variant="flip" delay={200}>
                <div
                  ref={ref}
                  onMouseMove={onMouseMove}
                  onMouseLeave={onMouseLeave}
                  style={tiltStyle}
                  className="relative rounded-3xl bg-white/95 text-[#10213D] p-5 sm:p-6 shadow-2xl border border-white/40"
                >
                  {/* Mock Browser Preview Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B3D]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00C2FF]" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#5B6B82]">
                      WordPress Live Track
                    </span>
                  </div>

                  {/* Course Highlight Banner */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#061A3A] to-[#075BFF] p-5 text-white relative overflow-hidden">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                        <span className="font-display font-extrabold text-2xl text-[#FFB800]">
                          W
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#00C2FF]/20 border border-[#00C2FF]/40 text-[11px] font-bold text-[#00C2FF]">
                        Free Track
                      </span>
                    </div>
                    <h3 className="mt-4 font-display font-bold text-lg leading-snug">
                      WordPress Theme Customization
                    </h3>
                    <p className="mt-1 text-xs text-blue-100/85">
                      Setup, Customization, Page Building & Assignments
                    </p>
                    <a
                      href={SITE_CONFIG.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#FFB800] hover:text-white transition-colors"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#FFB800] text-[#061A3A] inline-flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                      <span>Preview Mentor Sessions</span>
                    </a>
                  </div>

                  {/* Structured Curriculum Progress Indicators */}
                  <div className="mt-5 space-y-3">
                    {[
                      {
                        icon: Globe,
                        label: 'WordPress Setup & Dashboard',
                        stage: 'Step 01',
                        width: 'w-full',
                      },
                      {
                        icon: Sliders,
                        label: 'Theme Customization Workflow',
                        stage: 'Step 02',
                        width: 'w-5/6',
                      },
                      {
                        icon: Layout,
                        label: 'Page Building & Responsive Design',
                        stage: 'Step 03',
                        width: 'w-4/6',
                      },
                      {
                        icon: Layers,
                        label: 'Website Management & Assignments',
                        stage: 'Step 04',
                        width: 'w-3/5',
                      },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-2 font-semibold text-[#10213D]">
                            <row.icon className="w-3.5 h-3.5 text-[#075BFF]" />
                            {row.label}
                          </span>
                          <span className="text-[#5B6B82] font-medium tabular-nums">
                            {row.stage}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#F6F9FF] overflow-hidden">
                          <div
                            className={`h-full ${row.width} rounded-full bg-gradient-to-r from-[#075BFF] to-[#00C2FF]`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-[#5B6B82]">
                    <span>Duration: [Add duration]</span>
                    <span className="font-bold text-[#075BFF]">
                      Fee: 100% Free
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* Compact floating chips below card on mobile, tucked elegantly on desktop */}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['WordPress', 'Themes', 'Page Builder', 'Assignments'].map((chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1 rounded-full bg-white/12 border border-white/18 text-xs font-medium text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
