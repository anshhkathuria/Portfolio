import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { EducationTimeline, ExperienceTimeline } from '../components/Timeline';
import { SkillsMeters } from '../components/SkillsMeters';

export const ResumeView: React.FC = () => {
  return (
    <div className="flex flex-col gap-20 pt-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] sm:text-[36px] font-semibold text-white flex items-center">
            <span className="text-[#61AFEF]">/</span>
            <span>resume</span>
          </h1>
          <p className="text-[#ABB2BF] text-[16px]">
            Academic background, professional internships & core competencies
          </p>
        </div>

        <a
          href={portfolioData.personal.resumeFile}
          download="Ansh_Kathuria_Resume.pdf"
          className="border border-[#61AFEF] text-white bg-[#61AFEF]/20 hover:bg-[#61AFEF]/30 px-5 py-2.5 font-mono text-[14px] transition-colors self-start sm:self-auto flex items-center gap-2"
        >
          <span>Download CV (PDF)</span>
          <span className="text-[#61AFEF]">&darr;</span>
        </a>
      </div>

      {/* Top Skills Overview (Circular Meters) */}
      <section className="flex flex-col gap-8">
        <SectionHeading title="top-skills" lineWidth="max-w-[300px]" />
        <SkillsMeters />
      </section>

      {/* Side-by-Side Education & Experience Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Education Column */}
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span className="text-[#61AFEF] text-[24px] font-bold font-mono">01.</span>
            <h2 className="text-[26px] font-semibold text-white">Education.</h2>
          </div>
          <EducationTimeline items={portfolioData.education} />
        </section>

        {/* Experience Column */}
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span className="text-[#61AFEF] text-[24px] font-bold font-mono">02.</span>
            <h2 className="text-[26px] font-semibold text-white">Experience.</h2>
          </div>
          <ExperienceTimeline items={portfolioData.experience} />
        </section>
      </div>

      {/* Comprehensive Tech Stack Breakdown */}
      <section className="flex flex-col gap-8">
        <SectionHeading title="tech-stack-breakdown" lineWidth="max-w-[350px]" />

        <div className="border border-[#ABB2BF] bg-[#282C33] p-6 flex flex-col gap-4 text-[15px]">
          <div>
            <strong className="text-white font-mono">Programming Languages: </strong>
            <span className="text-[#ABB2BF]">Python, SQL, JavaScript, React.js, C, Java, HTML5 / CSS3, Bash, Microsoft Excel.</span>
          </div>
          <div className="border-t border-[#ABB2BF]/20 pt-3">
            <strong className="text-white font-mono">Libraries & Frameworks: </strong>
            <span className="text-[#ABB2BF]">Pandas, NumPy, OpenCV, TensorFlow / Keras, Scikit-Learn, Flask, Node.js, Express.js, WebRTC, Socket.io, Bootstrap, Firebase.</span>
          </div>
          <div className="border-t border-[#ABB2BF]/20 pt-3">
            <strong className="text-white font-mono">DevOps & Cloud: </strong>
            <span className="text-[#ABB2BF]">Docker, Linux (Ubuntu, Arch), Git / GitHub, CI/CD, Containerization, ITIL.</span>
          </div>
          <div className="border-t border-[#ABB2BF]/20 pt-3">
            <strong className="text-white font-mono">Soft Skills: </strong>
            <span className="text-[#ABB2BF]">Leadership, Teamwork, Problem-Solving, Time Management, Adaptability, Crisis Management, Technical Writing.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
