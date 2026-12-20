import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SocialBar } from './components/SocialBar';
import { MobileMenu } from './components/MobileMenu';
import { AIChatbot } from './components/AIChatbot';
import { ResumeModal } from './components/ResumeModal';
import { TerminalCLI } from './components/TerminalCLI';
import { ThreeBackground } from './components/ThreeBackground';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressAndTop } from './components/ScrollProgressAndTop';
import { HomeView } from './views/HomeView';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('about-me');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCLIOpen, setIsCLIOpen] = useState(false);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Keyboard shortcut listener: Pressing '~' or '`' toggles the Quake-style Terminal CLI
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle CLI when pressing backtick/tilde if not actively typing in an input/textarea
      if (e.key === '`' || e.key === '~') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          e.preventDefault();
          setIsCLIOpen((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll-Spy: Track which section is in view and update the header tab in real time
  useEffect(() => {
    const sectionIds = ['hero', 'about-me', 'resume', 'skills', 'projects', 'research', 'certifications', 'contacts'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for sticky header

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id === 'hero' ? 'about-me' : id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0d1017] text-[#ABB2BF] flex flex-col relative selection:bg-[#61AFEF] selection:text-white font-mono scroll-smooth">
      {/* 3D Animated Background */}
      <ThreeBackground />

      {/* Interactive Round Cursor with Halo & Click Ripple */}
      <CustomCursor />

      {/* Top Scroll Progress Bar & Back to Top Button */}
      <ScrollProgressAndTop />

      {/* Fixed Left Social Media Bar (Desktop) */}
      <SocialBar />

      {/* Main Header with Scroll-Spy Active Tab Darkening */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenCLI={() => setIsCLIOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCLI={() => setIsCLIOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Flowing Content Area */}
      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-6 relative z-10">
        <HomeView
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Career & Recruiter Chatbot */}
      <AIChatbot />

      {/* Interactive Quake Terminal CLI (Easter Egg & Shortcut) */}
      <TerminalCLI
        isOpen={isCLIOpen}
        onClose={() => setIsCLIOpen(false)}
        onOpenResume={() => {
          setIsCLIOpen(false);
          setIsResumeOpen(true);
        }}
      />

      {/* In-Browser PDF Resume Preview Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default App;
