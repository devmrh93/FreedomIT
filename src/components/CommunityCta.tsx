import { ArrowRight, Youtube } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { Reveal } from './Reveal';
import { useParallaxOffset } from '../hooks/useMotion';

interface CommunityCtaProps {
  onJoinClick: () => void;
}

export function CommunityCta({ onJoinClick }: CommunityCtaProps) {
  const parallax = useParallaxOffset(0.05);

  return (
    <section className="relative bg-[#061A3A] text-white py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
        className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#075BFF]/30 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${-parallax}px, 0)` }}
        className="absolute -bottom-24 right-1/4 w-[360px] h-[360px] rounded-full bg-[#FFB800]/16 blur-[110px] pointer-events-none"
      />

      {/* Animated glowing dotted path */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 260"
        fill="none"
        className="hidden md:block absolute inset-0 w-full h-full opacity-25 pointer-events-none"
      >
        <path
          d="M -40 200 C 260 60, 520 260, 780 110 C 980 10, 1100 130, 1240 60"
          stroke="url(#ctaPathGrad)"
          strokeWidth="2.5"
          strokeDasharray="8 10"
          className="animate-dash-flow"
        />
        <defs>
          <linearGradient id="ctaPathGrad" x1="0" y1="0" x2="1200" y2="0">
            <stop stopColor="#00C2FF" />
            <stop offset="0.55" stopColor="#FFB800" />
            <stop offset="1" stopColor="#00C2FF" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative max-w-[920px] mx-auto px-4 sm:px-6 text-center space-y-6">
        <Reveal variant="scale" delay={0}>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/18 text-xs font-bold uppercase tracking-[0.14em] text-[#FFB800]">
            Are You Ready for This Offer?
          </span>
        </Reveal>

        <Reveal variant="fade-up" delay={90}>
          <h2 className="text-[clamp(1.85rem,3.8vw,3rem)] font-extrabold leading-[1.14] tracking-tight text-white">
            Become part of a supportive community dedicated to helping you grow
            and succeed.
          </h2>
        </Reveal>

        <Reveal variant="fade-up" delay={170}>
          <p className="text-slate-300 text-base sm:text-[18px] leading-relaxed max-w-2xl mx-auto">
            “Get access to Freedom IT Institutions’ top courses and improve your
            skills across freelancing, technology, design, and more.”
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={250}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={onJoinClick}
              className="btn-shine inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#FFB800] text-[#061A3A] font-bold text-sm sm:text-base hover:bg-[#ffc629] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_-10px_rgba(255,184,0,0.65)] group whitespace-nowrap"
            >
              <span>Join With Us</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href={SITE_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/16 text-white border border-white/22 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              <Youtube className="w-4 h-4 text-[#FF6B3D]" />
              <span>Watch on YouTube</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
