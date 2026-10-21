'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './Navbar';
import SectionNavPill from './SectionNavPill';
import SocialSidebar from './SocialSidebar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TechStackSection from './sections/TechStackSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';

export default function SectionController() {
  const [currentSection, setCurrentSection] = useState(0);
  const sectionIds = ['intro', 'about', 'tech-stack', 'projects', 'experience', 'contact'];
  const sectionNames = ['INTRO', 'ABOUT', 'STACK', 'PROJECTS', 'TIMELINE', 'CONTACT'];
  const totalSections = sectionIds.length;
  const isNavigatingRef = useRef(false);

  // Smoothly scroll to a section by index
  const scrollToSection = useCallback((index: number) => {
    if (index < 0 || index >= totalSections) return;
    const targetId = sectionIds[index];
    const el = document.getElementById(targetId);
    if (el) {
      isNavigatingRef.current = true;
      setCurrentSection(index);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 800);
    }
  }, [sectionIds, totalSections]);

  // Update current section as user scrolls through the page
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -40% 0px',
      threshold: [0.1, 0.5],
    };

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      if (isNavigatingRef.current) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sectionIds.indexOf(entry.target.id);
          if (index !== -1) {
            setCurrentSection(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  // Enhanced Wheel Navigation: Allows seamless scroll wheel down/up between sections
  useEffect(() => {
    let lastWheelTime = 0;

    const handleWheel = (e: WheelEvent) => {
      // If user is inside an expanded modal or actively dragging, don't hijack
      if (document.querySelector('[role="dialog"]') || isNavigatingRef.current) return;

      const now = performance.now();
      // Detect decisive wheel roll
      if (Math.abs(e.deltaY) > 60 && now - lastWheelTime > 900) {
        lastWheelTime = now;
        if (e.deltaY > 0) {
          // Scroll Wheel Down ➔ Next Section
          if (currentSection < totalSections - 1) {
            scrollToSection(currentSection + 1);
          }
        } else {
          // Scroll Wheel Up ➔ Previous Section
          if (currentSection > 0) {
            scrollToSection(currentSection - 1);
          }
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [currentSection, totalSections, scrollToSection]);

  return (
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
    </div>
  );
}
