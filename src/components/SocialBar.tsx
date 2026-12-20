import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const SocialBar: React.FC = () => {
  return (
    <div className="hidden xl:flex fixed left-[17px] top-0 flex-col items-center gap-[8px] z-40">
      {/* Top vertical line */}
      <div className="w-px h-[191px] bg-[#ABB2BF]" />
      
      {/* Icons */}
      <div className="flex flex-col items-center gap-[12px]">
        {/* GitHub */}
        <a
          href={portfolioData.socials.github}
          target="_blank"
          rel="noreferrer"
          className="w-[28px] h-[28px] opacity-80 hover:opacity-100 hover:scale-110 transition-all"
          title="GitHub"
        >
          <img src="/assets/e96d3.svg" alt="GitHub" className="w-full h-full" />
        </a>

        {/* LinkedIn */}
        <a
          href={portfolioData.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="w-[28px] h-[28px] text-[#ABB2BF] hover:text-[#61AFEF] hover:scale-110 transition-all flex items-center justify-center font-bold text-[18px]"
          title="LinkedIn"
        >
          <span className="font-mono text-center">in</span>
        </a>

        {/* Email */}
        <a
          href={portfolioData.socials.email}
          className="w-[24px] h-[24px] opacity-80 hover:opacity-100 hover:scale-110 transition-all"
          title="Email"
        >
          <img src="/assets/054aa.svg" alt="Email" className="w-full h-full" />
        </a>
      </div>
    </div>
  );
};
