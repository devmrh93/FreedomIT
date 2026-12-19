import {
  BookOpen,
  CheckSquare,
  Compass,
  Laptop,
  Users,
  Video,
} from 'lucide-react';
import { WHY_CHOOSE_US, type FeatureItem } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { useTilt } from '../hooks/useMotion';

const iconMap: Record<FeatureItem['iconKey'], typeof BookOpen> = {
  book: BookOpen,
  laptop: Laptop,
  video: Video,
  check: CheckSquare,
  users: Users,
  compass: Compass,
};

const accentStyles: Record<FeatureItem['accent'], string> = {
  blue: 'bg-[#075BFF]/10 text-[#075BFF] group-hover:bg-[#075BFF] group-hover:text-white',
  cyan: 'bg-[#00C2FF]/12 text-[#007ea8] group-hover:bg-[#00A3E0] group-hover:text-white',
  amber: 'bg-[#FFB800]/16 text-[#9e6800] group-hover:bg-[#FFB800] group-hover:text-[#061A3A]',
};

interface FeatureCardProps {
  item: FeatureItem;
  index: number;
}

export function FeatureCard({ item, index }: FeatureCardProps) {
  const Icon = iconMap[item.iconKey];
  const { ref, tiltStyle, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(4);

  return (
    <Reveal
      variant={index % 3 === 0 ? 'slide-left' : index % 3 === 2 ? 'slide-right' : 'fade-up'}
      delay={index * 75}
      className="h-full"
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={tiltStyle}
        className="gradient-border-card h-full group"
      >
        <div className="card-shine-surface h-full rounded-[calc(1.5rem-1.5px)] bg-white p-6 sm:p-7 flex flex-col">
          <div
            className={`w-13 h-13 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${accentStyles[item.accent]}`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="mt-5 font-display font-bold text-xl text-[#10213D] leading-snug group-hover:text-[#075BFF] transition-colors">
            {item.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#5B6B82] leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="relative py-20 lg:py-28 bg-[#F6F9FF] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Thousands of experts around the world are ready to help."
          description="Freedom IT Institutions helps aspiring learners through quality teaching, free WordPress courses, practical guidance, and a community where knowledge meets innovation."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <FeatureCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
