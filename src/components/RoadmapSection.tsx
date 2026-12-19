import {
  Braces,
  Briefcase,
  Code2,
  FolderKanban,
  Globe,
  Layers,
  Layout,
  Sliders,
} from 'lucide-react';
import { ROADMAP_STEPS, type RoadmapStep } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

const iconMap: Record<RoadmapStep['iconKey'], typeof Code2> = {
  code: Code2,
  braces: Braces,
  layout: Layout,
  sliders: Sliders,
  layers: Layers,
  folder: FolderKanban,
  briefcase: Briefcase,
  globe: Globe,
};

export function RoadmapSection() {
  return (
    <section
      id="learning-path"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-45 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Learning Path"
          title="Your Step-by-Step Career Roadmap"
          description="Follow a clear, practical progression from writing your first line of HTML to delivering client-ready websites worldwide."
        />

        {/* Desktop 4x2 Snake Journey Grid with Animated Dotted Path */}
        <div className="mt-14 relative">
          {/* Desktop connecting dashed lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 320"
            fill="none"
            className="hidden lg:block absolute inset-x-0 top-12 w-full h-[300px] pointer-events-none opacity-60"
          >
            <path
              d="M 120 40 L 1080 40 C 1150 40, 1150 230, 1080 230 L 120 230"
              stroke="url(#roadmapGrad)"
              strokeWidth="2.5"
              strokeDasharray="8 10"
              className="animate-dash-flow"
            />
            <defs>
              <linearGradient id="roadmapGrad" x1="0" y1="0" x2="1200" y2="230">
                <stop stopColor="#075BFF" />
                <stop offset="0.5" stopColor="#00C2FF" />
                <stop offset="1" stopColor="#FFB800" />
              </linearGradient>
            </defs>
          </svg>

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-7 w-[2px] bg-gradient-to-b from-[#075BFF] via-[#00C2FF] to-[#FFB800] opacity-35"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative">
            {ROADMAP_STEPS.map((step, idx) => {
              const Icon = iconMap[step.iconKey];
              const isHighlighted = idx === 3 || idx === 7;
              return (
                <Reveal
                  key={step.id}
                  variant={idx % 2 === 0 ? 'fade-up' : 'scale'}
                  delay={idx * 70}
                  className="h-full"
                >
                  <div
                    className={`relative h-full rounded-2xl p-5 sm:p-6 border transition-all duration-300 hover:-translate-y-1.5 group pl-16 md:pl-6 ${
                      isHighlighted
                        ? 'bg-gradient-to-br from-[#061A3A] to-[#0B2D6E] text-white border-[#075BFF]/30 shadow-[0_22px_45px_-20px_rgba(7,91,255,0.4)]'
                        : 'bg-[#F6F9FF] text-[#10213D] border-[#10213D]/8 hover:bg-white hover:border-[#075BFF]/30 hover:shadow-[0_18px_36px_-18px_rgba(7,91,255,0.2)]'
                    }`}
                  >
                    {/* Mobile timeline node */}
                    <span
                      className={`md:hidden absolute left-3 top-6 w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold tabular-nums shadow-md ${
                        isHighlighted
                          ? 'bg-[#FFB800] text-[#061A3A]'
                          : 'bg-[#075BFF] text-white'
                      }`}
                    >
                      {step.order}
                    </span>

                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                          isHighlighted
                            ? 'bg-white/12 text-[#FFB800] border border-white/15'
                            : 'bg-white text-[#075BFF] border border-[#075BFF]/12 shadow-sm'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-extrabold tabular-nums ${
                          isHighlighted
                            ? 'bg-[#FFB800] text-[#061A3A] shadow-[0_0_20px_rgba(255,184,0,0.45)]'
                            : 'bg-[#075BFF]/10 text-[#075BFF]'
                        }`}
                      >
                        {step.order}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-bold text-[17px] leading-snug ${
                        isHighlighted ? 'text-white' : 'text-[#10213D]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isHighlighted ? 'text-slate-200' : 'text-[#5B6B82]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
