import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { SkillBox } from '../components/SkillBox';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { SkillsMeters } from '../components/SkillsMeters';

export const AboutView: React.FC = () => {
  return (
    <div className="flex flex-col gap-24 pt-8">
      {/* Page Title */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px] sm:text-[36px] font-semibold text-white flex items-center">
          <span className="text-[#61AFEF]">/</span>
          <span>about-me</span>
        </h1>
        <p className="text-[#ABB2BF] text-[16px]">
          Background, technical journey & research philosophy
        </p>
      </div>

      {/* Main Bio Section with Profile Avatar */}
      <section className="flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 max-w-[580px] flex flex-col gap-6">
          {portfolioData.personal.bio.map((para, i) => (
            <p key={i} className="text-[16px] text-[#ABB2BF] leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {/* Profile Avatar (Single Image Slot) */}
        <div className="flex justify-center">
          <ProfileAvatar />
        </div>
      </section>

      {/* Skills Meters */}
      <section className="flex flex-col gap-10">
        <SectionHeading title="technical-proficiency" lineWidth="max-w-[320px]" />
        <SkillsMeters />
      </section>

      {/* Skills Category Matrix */}
      <section className="flex flex-col gap-10">
        <SectionHeading title="skills-categories" lineWidth="max-w-[280px]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.skills.map((cat, idx) => (
            <SkillBox key={idx} category={cat} />
          ))}
        </div>
      </section>

      {/* Fun Facts Section */}
      <section className="flex flex-col gap-10">
        <SectionHeading title="my-facts-&-highlights" lineWidth="max-w-[350px]" />

        <div className="flex flex-wrap gap-4">
          {portfolioData.funFacts.map((fact, index) => (
            <div
              key={index}
              className="border border-[#ABB2BF]/50 px-4 py-2.5 text-[15px] text-[#ABB2BF] hover:text-white hover:border-[#61AFEF] transition-colors bg-[#282C33]"
            >
              <span className="text-[#61AFEF] font-mono font-bold mr-2">&gt;</span>
              <span>{fact}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
