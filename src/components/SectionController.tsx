'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './Navbar';
import SectionNavPill from './SectionNavPill';
import SocialSidebar from './SocialSidebar';
import SmoothScroll from './SmoothScroll';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TechStackSection from './sections/TechStackSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import RecruiterCopilot from './RecruiterCopilot';

export default function SectionController() {
  const [currentSection, setCurrentSection] = useState(0);
  const sectionIds = ['intro', 'about', 'tech-stack', 'projects', 'experience', 'contact'];
  const sectionNames = ['INTRO', 'ABOUT', 'STACK', 'PROJECTS', 'TIMELINE', 'CONTACT'];
  const totalSections = sectionIds.length;
  const isNavigatingRef = useRef(false);

  // Smoothly scroll to a section by index (using Lenis when active, falling back to scrollIntoView)
  const scrollToSection = useCallback((index: number) => {
    if (index < 0 || index >= totalSections) return;
    const targetId = sectionIds[index];
    const el = document.getElementById(targetId);
    if (el) {
      isNavigatingRef.current = true;
      setCurrentSection(index);

      if (typeof window !== 'undefined' && (window as any).lenis) {
        (window as any).lenis.scrollTo(el, { offset: 0, duration: 1.15 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 800);
    }
  }, [sectionIds, totalSections]);

  // Natural scroll listener: tracks current focal section smoothly as user scrolls freely
  useEffect(() => {
    const handleScroll = () => {
      if (isNavigatingRef.current) return;
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setCurrentSection(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return (
    <SmoothScroll>
      <div className="relative w-full min-h-screen">
        {/* Fixed Header Navbar */}
        <Navbar currentSection={currentSection} onNavigate={scrollToSection} />

        {/* Fixed Socials (Left) */}
        <SocialSidebar />

        {/* Fixed Chapter Rail (Right) */}
        <SectionNavPill
          currentSection={currentSection}
          totalSections={totalSections}
          onNavigate={scrollToSection}
          sectionNames={sectionNames}
        />

        {/* All Sections in Continuous Sequential Flow */}
        <div className="relative z-10 w-full flex flex-col">
          <HeroSection onNavigate={scrollToSection} />
          <AboutSection />
          <TechStackSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </div>

        {/* Floating AI Recruiter Copilot */}
        <RecruiterCopilot />
      </div>
    </SmoothScroll>
  );
}
