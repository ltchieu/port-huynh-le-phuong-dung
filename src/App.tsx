import React, { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/defaultData';
import { PortfolioData } from './types';
import { SparkleOverlay } from './components/SparkleOverlay';
import { RandomBackgroundStickers } from './components/CuteStickers';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StartupSection } from './components/StartupSection';
import { ContactSection } from './components/ContactSection';
import { ContentCustomizerModal } from './components/ContentCustomizerModal';
import { Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('fashion_portfolio_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure new project data is loaded if local storage has stale/outdated projects
        if (!parsed.projects || !parsed.projects.some((p: any) => p.id === 'qb-01')) {
          return initialPortfolioData;
        }
        return parsed;
      } catch (e) {
        return initialPortfolioData;
      }
    }
    return initialPortfolioData;
  });

  const [sparklesEnabled, setSparklesEnabled] = useState<boolean>(true);
  const [customizerOpen, setCustomizerOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Sync state to local storage when customized
  const handleUpdateData = (newData: PortfolioData) => {
    setData(newData);
    localStorage.setItem('fashion_portfolio_data', JSON.stringify(newData));
  };

  const handleResetData = () => {
    setData(initialPortfolioData);
    localStorage.removeItem('fashion_portfolio_data');
  };

  // Scroll section detector
  useEffect(() => {
    const sections = ['hero', 'about', 'experiences', 'projects', 'startups', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#2C302E] font-sans-clean selection:bg-[#FF8DA1] selection:text-white">
      {/* Random Floating Stickers Background */}
      <RandomBackgroundStickers />

      {/* Background Sparkles Particle Engine */}
      <SparkleOverlay enabled={sparklesEnabled} cursorTrail={sparklesEnabled} />

      {/* Floating Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        sparklesEnabled={sparklesEnabled}
        onToggleSparkles={() => setSparklesEnabled(!sparklesEnabled)}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection data={data.hero} />

        {/* 2. About Me Section */}
        <AboutSection data={data.about} />

        {/* 3. Experiences Section */}
        <ExperiencesSection experiences={data.experiences} />

        {/* 4. Selected Projects Section */}
        <ProjectsSection projects={data.projects} />

        {/* 5. Start Up / Initiatives Section */}
        <StartupSection startups={data.startups} />

        {/* 6. Contact Section */}
        <ContactSection data={data.contact} />
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200/60 bg-[#FAF8F5] py-8 text-center">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center justify-center gap-2 md:flex-row md:justify-between">
            <p className="font-handwritten text-xl font-bold text-stone-700">
              Designed with <Heart className="inline h-4 w-4 fill-[#F2789F] text-[#F2789F]" /> for Olivia Hoang • Professional Communication & Art Direction Portfolio
            </p>
            <p className="font-sans-clean text-xs text-stone-500">
              © {new Date().getFullYear()} Olivia Hoang Visuals. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Content Customizer Modal for Creative Team */}
      <ContentCustomizerModal
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
        onResetData={handleResetData}
      />
    </div>
  );
}
