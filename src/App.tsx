import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import InterestsStrengthsSection from './components/InterestsStrengthsSection';
import JourneySection from './components/JourneySection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#650D16] text-[#FFF2BD]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#D9C66A] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#35070D]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection onOpenProject={setSelectedProject} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <JourneySection />
          <InterestsStrengthsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
