import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  type CourseCategory,
} from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { CourseCard } from './CourseCard';
import { Reveal } from './Reveal';

interface CoursesSectionProps {
  onSelectCourse: (courseTitle: string) => void;
}

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('All');
  const [query, setQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCategory =
        activeCategory === 'All' || course.categories.includes(activeCategory);
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.skills.some((s) => s.toLowerCase().includes(q)) ||
        course.categories.some((c) => c.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section
      id="courses"
      className="relative py-20 lg:py-28 bg-[#F6F9FF] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Popular Courses"
          title="Our Popular Courses"
          description="Explore practical web design, WordPress, and freelancing-focused courses built to guide beginners toward real website creation."
        />

        {/* Search & Filter Controls */}
        <Reveal variant="fade-up" delay={140}>
          <div className="mt-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white rounded-2xl p-3 sm:p-4 border border-[#10213D]/8 shadow-sm">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter courses by category"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
            >
              {COURSE_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                      active
                        ? 'bg-[#075BFF] text-white shadow-[0_8px_20px_-8px_rgba(7,91,255,0.65)]'
                        : 'bg-[#F6F9FF] text-[#5B6B82] hover:text-[#10213D] hover:bg-[#e9f0ff]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses or skills..."
                aria-label="Search courses or skills"
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#F6F9FF] border border-[#10213D]/10 text-sm text-[#10213D] placeholder:text-[#5B6B82]/80 focus:bg-white focus:border-[#075BFF] focus:ring-2 focus:ring-[#075BFF]/15 outline-none transition-all"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#5B6B82] hover:bg-slate-200/70 hover:text-[#10213D]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Result Count */}
        <div className="mt-5 flex items-center justify-between text-xs sm:text-sm text-[#5B6B82]">
          <span className="tabular-nums">
            Showing <strong className="text-[#10213D]">{filteredCourses.length}</strong>{' '}
            {filteredCourses.length === 1 ? 'course' : 'courses'}
          </span>
          {(activeCategory !== 'All' || query) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="text-[#075BFF] font-semibold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div
            key={`${activeCategory}-${query}`}
            className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 min-h-[380px]"
          >
            {filteredCourses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                index={idx}
                onSelectCourse={onSelectCourse}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl bg-white border border-[#10213D]/8 p-12 text-center">
            <p className="font-display font-bold text-lg text-[#10213D]">
              No courses matched your search
            </p>
            <p className="mt-2 text-sm text-[#5B6B82]">
              Try searching for WordPress, Elementor, HTML, or reset your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#075BFF] text-white text-sm font-semibold hover:bg-[#054ad1] transition-colors"
            >
              Show All Courses
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
