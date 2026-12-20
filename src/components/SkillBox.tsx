import React from 'react';
import { SkillCategory } from '../data/portfolioData';

interface SkillBoxProps {
  category: SkillCategory;
  className?: string;
}

export const SkillBox: React.FC<SkillBoxProps> = ({ category, className = '' }) => {
  return (
    <div className={`rounded-xl border border-white/10 bg-[#0d121d]/82 backdrop-blur-xl flex flex-col hover:border-[#61AFEF]/45 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.4)] ${className}`}>
      {/* Category Header */}
      <div className="border-b border-[#ABB2BF] p-2 text-[16px] font-semibold text-white">
        {category.title}
      </div>
      {/* Skills tags */}
      <div className="p-2 text-[15px] text-[#ABB2BF] flex flex-wrap gap-2">
        {category.skills.map((skill, index) => (
          <span key={index} className="whitespace-nowrap">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};
