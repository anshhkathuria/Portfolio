import React from 'react';
import { portfolioData } from '../data/portfolioData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onOpenCLI?: () => void;
  onOpenResume?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenCLI
}) => {
  // Ordered navigation tabs matching requested flow:
  const navItems = [
    { id: 'about-me', label: 'about-me' },
    { id: 'resume', label: 'resume' },
    { id: 'skills', label: 'skills' },
    { id: 'projects', label: 'projects' },
    { id: 'research', label: 'research' },
    { id: 'certifications', label: 'certificates' },
    { id: 'contacts', label: 'contacts' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0d1017]/80 backdrop-blur-md border-b border-[#ABB2BF]/15 py-3.5 transition-all duration-200">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand / Logo - Guaranteed single line */}
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-[10px] group text-left cursor-pointer shrink-0 whitespace-nowrap"
        >
          <img
            src="/assets/48112.svg"
            alt="Logo"
            className="w-[18px] h-[18px] group-hover:rotate-45 transition-transform duration-300 shrink-0"
          />
          <span className="font-semibold text-white tracking-wide text-[16px] sm:text-[18px] whitespace-nowrap">
            {portfolioData.personal.name}
          </span>
        </button>

        {/* Desktop Navigation Links with Scroll-Spy - Strict single line */}
        <nav className="hidden lg:flex items-center gap-[8px] xl:gap-[14px] shrink-0 flex-nowrap">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`cursor-pointer flex items-center gap-1 text-[13px] xl:text-[14px] transition-all duration-200 px-2.5 py-1.5 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#181a1f] text-white border border-[#61AFEF] font-semibold shadow-inner'
                    : 'text-[#ABB2BF] hover:text-white hover:bg-[#1e2125]/50 border border-transparent'
                }`}
              >
                <span className={isActive ? 'text-[#61AFEF]' : 'text-[#61AFEF]/70'}>#</span>
                <span className="whitespace-nowrap">{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#61AFEF] ml-1 animate-pulse" />
                )}
              </button>
            );
          })}

          {/* Interactive Quake Terminal Trigger */}
          {onOpenCLI && (
            <button
              onClick={onOpenCLI}
              className="border border-[#98C379]/50 hover:border-[#98C379] bg-[#181a1f] text-[#98C379] hover:bg-[#98C379]/20 px-2.5 py-1.5 text-[12px] font-mono transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
              title="Launch Quake-style Terminal CLI (~)"
            >
              <span>&gt;_</span>
              <span>CLI</span>
            </button>
          )}
        </nav>

        {/* Mobile Actions & Hamburger Toggle */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          {onOpenCLI && (
            <button
              onClick={onOpenCLI}
              className="border border-[#98C379]/50 text-[#98C379] px-2.5 py-1 text-[12px] font-mono whitespace-nowrap"
            >
              &gt;_ CLI
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col justify-center items-center w-[32px] h-[32px] gap-[6px] cursor-pointer ml-1"
            aria-label="Toggle Navigation"
          >
            <span
              className={`w-[24px] h-[2px] bg-[#ABB2BF] transition-transform duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-[8px]' : ''
              }`}
            />
            <span
              className={`w-[16px] self-end h-[2px] bg-[#ABB2BF] transition-opacity duration-300 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-[24px] h-[2px] bg-[#ABB2BF] transition-transform duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
