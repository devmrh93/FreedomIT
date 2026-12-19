import { GraduationCap, PlaySquare, ThumbsUp, Users } from 'lucide-react';
import { STATS, type StatItem } from '../data/siteData';
import { useCounter, useScrollReveal } from '../hooks/useMotion';

interface StatCardProps {
  stat: StatItem;
  index: number;
}

const iconMap = [GraduationCap, PlaySquare, ThumbsUp, Users];

const accentMap = [
  'bg-[#075BFF]/10 text-[#075BFF]',
  'bg-[#00C2FF]/12 text-[#0088b5]',
  'bg-[#FFB800]/16 text-[#a66d00]',
  'bg-[#061A3A]/8 text-[#061A3A]',
];

export function StatCard({ stat, index }: StatCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.15 });
  const countText = useCounter(stat.value, stat.decimals, isVisible, 1500);
  const Icon = iconMap[index % iconMap.length];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 95}ms` }}
      className={`reveal-item reveal-fade-up ${isVisible ? 'is-visible' : ''} bg-white rounded-2xl p-5 sm:p-6 border border-[#10213D]/8 shadow-[0_18px_40px_-20px_rgba(6,26,58,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(7,91,255,0.22)] hover:-translate-y-1 transition-all duration-300`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display font-extrabold text-[1.9rem] sm:text-[2.25rem] leading-none text-[#061A3A] tabular-nums tracking-tight">
            {countText}
            <span className="text-[#075BFF]">{stat.suffix}</span>
          </p>
          <p className="mt-2 text-sm sm:text-[15px] font-bold text-[#10213D]">
            {stat.label}
          </p>
          <p className="mt-0.5 text-xs text-[#5B6B82]">{stat.sublabel}</p>
        </div>
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accentMap[index % accentMap.length]}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

export function StatsStrip() {
  return (
    <section
      aria-label="Institute Statistics"
      className="relative z-20 -mt-10 lg:-mt-16 pb-10 lg:pb-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
