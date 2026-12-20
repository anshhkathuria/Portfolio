import React from 'react';
import { portfolioData } from '../data/portfolioData';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCLI?: () => void;
  onOpenResume?: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  onOpenCLI,
  onOpenResume
}) => {
  if (!isOpen) return null;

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
    <div className="fixed inset-0 top-[60px] bg-[#282C33] z-50 flex flex-col justify-between p-6 lg:hidden animate-fade-in overflow-y-auto font-mono">
      <div className="flex flex-col gap-3 mt-1">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                onClose();
              }}
              className={`flex items-center text-[19px] font-medium text-left px-3 py-2 border transition-colors ${
                isActive
                  ? 'bg-[#181a1f] text-white border-[#61AFEF]'
                  : 'text-[#ABB2BF] border-transparent hover:text-white'
              }`}
            >
              <span className="text-[#61AFEF] mr-2">#</span>
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="pt-3 flex flex-wrap gap-2">
          {onOpenResume && (
            <button
              onClick={() => {
                onOpenResume();
                onClose();
              }}
              className="border border-[#61AFEF] text-white bg-[#61AFEF]/20 px-3 py-1.5 text-[13px]"
            >
              [ View CV Online ]
            </button>
          )}

          {onOpenCLI && (
            <button
              onClick={() => {
                onOpenCLI();
                onClose();
              }}
              className="border border-[#98C379] text-[#98C379] bg-[#98C379]/10 px-3 py-1.5 text-[13px]"
            >
              &gt;_ Launch CLI
            </button>
          )}

          <a
            href={portfolioData.personal.resumeFile}
            download="Ansh_Kathuria_Resume.pdf"
            className="border border-[#ABB2BF] text-[#ABB2BF] px-3 py-1.5 text-[13px]"
          >
            Download CV &darr;
          </a>
        </div>
      </div>

      {/* Social Links at Bottom of Mobile Menu */}
      <div className="flex items-center justify-center gap-6 py-4 border-t border-[#ABB2BF]/20 mt-4">
        <a
          href={portfolioData.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-[#ABB2BF] hover:text-white text-[13px]"
        >
          LinkedIn
        </a>
        <a
          href={portfolioData.socials.github}
          target="_blank"
          rel="noreferrer"
          className="text-[#ABB2BF] hover:text-white text-[13px]"
        >
          GitHub
        </a>
        <a
          href={`mailto:${portfolioData.personal.email}`}
          className="text-[#ABB2BF] hover:text-white text-[13px]"
        >
          Email
        </a>
      </div>
    </div>
  );
};
