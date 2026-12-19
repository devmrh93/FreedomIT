/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { FreeCourseSection } from './components/FreeCourseSection';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { RoadmapSection } from './components/RoadmapSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { MentorSection } from './components/MentorSection';
import { PartnersSection } from './components/PartnersSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CommunityCta } from './components/CommunityCta';
import { FaqAdmissionSection } from './components/FaqAdmissionSection';
import { Footer } from './components/Footer';
import { COURSE_SELECT_OPTIONS } from './data/siteData';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<string>(
    COURSE_SELECT_OPTIONS[0]
  );

  const scrollToAdmission = useCallback((courseName?: string) => {
    if (courseName) {
      setSelectedCourse(courseName);
    }
    const target = document.getElementById('admission');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToCourses = useCallback(() => {
    const target = document.getElementById('courses');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FF] text-[#10213D]">
      <Header onRegisterClick={scrollToAdmission} />

      <main className="flex-1">
        {/* 1. Hero */}
        <Hero
          onRegisterClick={scrollToAdmission}
          onExploreCourses={scrollToCourses}
        />

        {/* 2. Statistics / Trust Strip */}
        <StatsStrip />

        {/* 3. Free Course Spotlight */}
        <FreeCourseSection onRegisterClick={scrollToAdmission} />

        {/* 4. About Freedom IT Institutions */}
        <AboutSection onStartLearning={scrollToCourses} />

        {/* 5. Popular Courses */}
        <CoursesSection onSelectCourse={scrollToAdmission} />

        {/* 6. Learning Path / Career Roadmap */}
        <RoadmapSection />

        {/* 7. Why Choose Us */}
        <WhyChooseSection />

        {/* 8. Instructor / Mentor */}
        <MentorSection onRegisterClick={scrollToAdmission} />

        {/* 9. Partners / Community Trust */}
        <PartnersSection />

        {/* 10. Student Testimonials */}
        <TestimonialsSection />

        {/* 11. Community CTA */}
        <CommunityCta onJoinClick={() => scrollToAdmission()} />

        {/* 12. FAQ and Admission Form */}
        <FaqAdmissionSection preselectedCourse={selectedCourse} />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Mobile Sticky Bottom Bar */}
      <MobileStickyBar onRegisterClick={scrollToAdmission} />
    </div>
  );
}
