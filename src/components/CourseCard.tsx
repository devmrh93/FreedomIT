import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  Layers,
  Layout,
  Sliders,
  User,
} from 'lucide-react';
import type { CourseItem } from '../data/siteData';
import { useTilt } from '../hooks/useMotion';

interface CourseCardProps {
  course: CourseItem;
  index: number;
  onSelectCourse: (courseTitle: string) => void;
}

function CourseThumbnail({ theme }: { theme: CourseItem['thumbnailTheme'] }) {
  switch (theme) {
    case 'masterclass':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#061A3A] via-[#0B2E70] to-[#075BFF] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-45" />
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#FFB800]/25 blur-2xl" />
          <div className="relative flex items-center justify-between text-[11px] font-mono text-[#00C2FF]">
            <span>index.html</span>
            <span className="text-[#FFB800]">Master-Class</span>
          </div>
          <div className="relative rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm p-3 space-y-1.5 font-mono text-[11px] text-slate-100">
            <div className="text-[#00C2FF]">&lt;section class="hero"&gt;</div>
            <div className="pl-3 text-white">HTML · CSS · JS · BS</div>
            <div className="pl-3 text-[#FFB800]">WordPress + Freelancing</div>
            <div className="text-[#00C2FF]">&lt;/section&gt;</div>
          </div>
          <div className="relative flex items-center gap-2 text-white">
            <Code2 className="w-4 h-4 text-[#FFB800]" />
            <span className="text-xs font-semibold">Complete Certificate Path</span>
          </div>
        </div>
      );
    case 'wp-free':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#054569] via-[#075BFF] to-[#00A8E8] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-35" />
          <div className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-[#FFB800]/30 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div className="w-11 h-11 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center font-display font-extrabold text-xl text-white">
              W
            </div>
            <span className="text-xs font-bold text-[#061A3A] bg-[#FFB800] px-2.5 py-1 rounded-md">
              100% Free
            </span>
          </div>
          <div className="relative space-y-2">
            <div className="h-2.5 w-3/4 rounded-full bg-white/30" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-9 rounded-lg bg-white/20 border border-white/25" />
              <div className="h-9 rounded-lg bg-white/20 border border-white/25" />
              <div className="h-9 rounded-lg bg-[#FFB800]/80" />
            </div>
          </div>
          <div className="relative flex items-center gap-2 text-white text-xs font-semibold">
            <Sliders className="w-4 h-4 text-[#FFB800]" />
            <span>Theme Customization Track</span>
          </div>
        </div>
      );
    case 'web-roadmap':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#061A3A] via-[#0E2F60] to-[#1A4B8C] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-45" />
          <div className="relative flex items-center gap-2 text-xs font-semibold text-[#00C2FF]">
            <Compass className="w-4 h-4" />
            <span>Beginner Roadmap</span>
          </div>
          <div className="relative flex items-center justify-between px-1">
            {['01', '02', '03', '04'].map((step, i) => (
              <div key={step} className="flex flex-col items-center gap-1.5">
                <span
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border ${
                    i === 3
                      ? 'bg-[#FFB800] text-[#061A3A] border-[#FFB800]'
                      : 'bg-white/10 text-white border-white/25'
                  }`}
                >
                  {step}
                </span>
                <span className="text-[10px] text-slate-200">
                  {['Plan', 'HTML', 'CSS', 'Build'][i]}
                </span>
              </div>
            ))}
          </div>
          <div className="relative h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-[#00C2FF] to-[#FFB800]" />
          </div>
        </div>
      );
    case 'wp-pro':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#10213D] via-[#075BFF] to-[#0B3C91] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-35" />
          <div className="relative flex items-center justify-between text-xs text-slate-200">
            <span className="font-semibold text-white">Client Project</span>
            <span className="text-[#FFB800] font-semibold">Pro Workflow</span>
          </div>
          <div className="relative rounded-xl bg-white/12 border border-white/20 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-20 rounded-full bg-white/60" />
              <div className="h-2.5 w-10 rounded-full bg-[#FFB800]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg bg-[#00C2FF]/25 border border-[#00C2FF]/35" />
              <div className="h-10 rounded-lg bg-white/15 border border-white/20" />
            </div>
          </div>
          <div className="relative flex items-center gap-2 text-xs text-white font-semibold">
            <Layers className="w-4 h-4 text-[#00C2FF]" />
            <span>Client-Ready Delivery</span>
          </div>
        </div>
      );
    case 'elementor':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#061A3A] via-[#0A3D7A] to-[#0096D6] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-40" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
              <Layout className="w-4 h-4 text-[#FFB800]" />
              Elementor Builder
            </span>
            <span className="text-[11px] font-semibold text-[#00C2FF]">
              Responsive
            </span>
          </div>
          <div className="relative grid grid-cols-12 gap-2 items-stretch">
            <div className="col-span-4 rounded-lg bg-white/14 border border-white/20 p-2 space-y-1.5">
              <div className="h-2 rounded bg-white/50" />
              <div className="h-2 rounded bg-white/30" />
              <div className="h-2 rounded bg-[#FFB800]/80" />
            </div>
            <div className="col-span-8 rounded-lg bg-white/18 border border-white/25 p-2 flex flex-col justify-between gap-2">
              <div className="h-6 rounded bg-gradient-to-r from-[#FFB800]/70 to-[#FF6B3D]/70" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-5 rounded bg-white/30" />
                <div className="h-5 rounded bg-white/30" />
              </div>
            </div>
          </div>
          <div className="relative text-xs text-blue-100 font-medium">
            Visual Sections & Theme Workflow
          </div>
        </div>
      );
    case 'wp-atoz':
    default:
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#061A3A] via-[#0B2D6E] to-[#134E9B] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-45" />
          <div className="relative flex items-center justify-between text-xs">
            <span className="font-display font-extrabold text-white text-base">
              A → Z
            </span>
            <span className="text-[#00C2FF] font-semibold">WordPress</span>
          </div>
          <div className="relative grid grid-cols-2 gap-2 text-[11px] font-semibold text-white">
            <div className="rounded-lg bg-white/12 border border-white/18 px-2.5 py-2">
              Setup & Core
            </div>
            <div className="rounded-lg bg-white/12 border border-white/18 px-2.5 py-2">
              Plugins
            </div>
            <div className="rounded-lg bg-white/12 border border-white/18 px-2.5 py-2">
              Themes
            </div>
            <div className="rounded-lg bg-[#FFB800]/25 border border-[#FFB800]/45 px-2.5 py-2 text-[#FFB800]">
              Launch
            </div>
          </div>
          <div className="relative flex items-center gap-2 text-xs text-slate-200 font-medium">
            <BookOpen className="w-4 h-4 text-[#FFB800]" />
            <span>Fundamentals to Live Website</span>
          </div>
        </div>
      );
  }
}

export function CourseCard({ course, index, onSelectCourse }: CourseCardProps) {
  const { ref, tiltStyle, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(5);

  const badgeStyles: Record<CourseItem['badgeTone'], string> = {
    amber: 'bg-[#FFB800]/18 text-[#8f5e00] border border-[#FFB800]/35',
    cyan: 'bg-[#00C2FF]/14 text-[#006e96] border border-[#00C2FF]/35',
    navy: 'bg-[#061A3A]/8 text-[#061A3A] border border-[#061A3A]/15',
  };

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-filter-enter h-full"
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={tiltStyle}
        className="gradient-border-card h-full group"
      >
        <div className="card-shine-surface h-full flex flex-col rounded-[calc(1.5rem-1.5px)] bg-white overflow-hidden">
          {/* Visual Thumbnail */}
          <div className="relative h-44 sm:h-48 overflow-hidden">
            <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
              <CourseThumbnail theme={course.thumbnailTheme} />
            </div>
          </div>

          {/* Card Body */}
          <div className="flex-1 p-5 sm:p-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-[#5B6B82]">
                {course.categories.join(' / ')}
              </span>
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${badgeStyles[course.badgeTone]}`}
              >
                {course.badge}
              </span>
            </div>

            <h3 className="font-display font-bold text-lg text-[#10213D] leading-snug group-hover:text-[#075BFF] transition-colors">
              {course.title}
            </h3>

            <p className="mt-2.5 text-sm text-[#5B6B82] leading-relaxed">
              {course.shortDescription}
            </p>

            {/* Skills list — clean subtle text tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {course.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[11px] font-semibold text-[#10213D]/80 bg-[#F6F9FF] px-2.5 py-1 rounded-md border border-[#10213D]/6"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Editable Metadata Table Row */}
            <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-[#5B6B82] block">Level</span>
                <span className="font-semibold text-[#10213D]">
                  {course.level}
                </span>
              </div>
              <div>
                <span className="text-[#5B6B82] block">Duration / Lessons</span>
                <span className="font-semibold text-[#10213D]">
                  {course.duration} · {course.lessons}
                </span>
              </div>
              <div>
                <span className="text-[#5B6B82] block">Instructor</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#10213D]">
                  <User className="w-3 h-3 text-[#075BFF]" />
                  {course.instructor}
                </span>
              </div>
              <div>
                <span className="text-[#5B6B82] block">Course Fee</span>
                <span
                  className={`font-bold ${
                    course.pricePlaceholder.toLowerCase().includes('free')
                      ? 'text-[#007a9e]'
                      : 'text-[#10213D]'
                  }`}
                >
                  {course.pricePlaceholder}
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-5 pt-2">
              <button
                type="button"
                onClick={() => onSelectCourse(course.title)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#061A3A] text-white text-sm font-bold hover:bg-[#075BFF] transition-colors duration-200 group/btn"
              >
                <span>Apply for This Course</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
