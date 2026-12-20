import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#ABB2BF]/40 mt-28 py-10 bg-[#0d1017]/80 backdrop-blur-md relative z-10">
      <div className="max-w-[1080px] mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          {/* Left Block */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <img src="/assets/48112.svg" alt="Logo" className="w-[18px] h-[18px]" />
                <span className="font-semibold text-white text-[18px]">
                  {portfolioData.personal.name}
                </span>
              </div>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-[#ABB2BF] hover:text-[#61AFEF] text-[15px] font-mono transition-colors"
              >
                {portfolioData.personal.email}
              </a>
            </div>
            <p className="text-white/80 text-[15px]">
              {portfolioData.personal.role}
            </p>
          </div>

          {/* Right Block: Media & Connect */}
          <div className="flex flex-col gap-3">
            <h4 className="text-white text-[20px] font-medium font-mono">Connect</h4>
            <div className="flex items-center gap-4">
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#ABB2BF] hover:text-[#61AFEF] font-mono text-[15px] transition-colors"
              >
                [ LinkedIn ]
              </a>
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#ABB2BF] hover:text-[#61AFEF] font-mono text-[15px] transition-colors"
              >
                [ GitHub ]
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-[#ABB2BF] hover:text-[#61AFEF] font-mono text-[15px] transition-colors"
              >
                [ Email ]
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Tagline & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[#ABB2BF] text-[13px] pt-6 border-t border-[#ABB2BF]/15 gap-4">
          <span>{portfolioData.personal.location}</span>
          <span>© 2026 {portfolioData.personal.name}. Built with React, Vite & Tailwind CSS.</span>
        </div>
      </div>
    </footer>
  );
};
