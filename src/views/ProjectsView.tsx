import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const ProjectsView: React.FC = () => {
  return (
    <div className="flex flex-col gap-16 pt-8">
      {/* Page Title */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px] sm:text-[36px] font-semibold text-white flex items-center">
          <span className="text-[#61AFEF]">/</span>
          <span>projects</span>
        </h1>
        <p className="text-[#ABB2BF] text-[16px]">
          Engineering projects across Full-Stack MERN, C Systems Programming, WebRTC & AI/ML
        </p>
      </div>

      {/* Projects Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolioData.projects.map((project) => (
          <div
            key={project.id}
            className="border border-[#ABB2BF]/60 bg-[#0b0e14]/92 backdrop-blur-md flex flex-col justify-between hover:border-[#61AFEF] transition-all p-6 sm:p-7 gap-6 group"
          >
            <div className="flex flex-col gap-4">
              {/* Category & Status */}
              {project.category && (
                <div className="flex items-center justify-between border-b border-[#ABB2BF]/20 pb-3">
                  <span className="text-[12px] font-mono uppercase tracking-wider text-[#61AFEF] bg-[#61AFEF]/10 border border-[#61AFEF]/30 px-2 py-0.5">
                    {project.category}
                  </span>
                  <span className="text-[#ABB2BF] text-[12px] font-mono">
                    [ Featured ]
                  </span>
                </div>
              )}

              {/* Tech Stack Bar */}
              <div className="flex flex-wrap gap-1.5 text-[12px] text-[#ABB2BF] font-mono">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="bg-[#1e2125] px-2 py-0.5 border border-[#ABB2BF]/30">
                    {t}
                  </span>
                ))}
              </div>

              {/* Title & Description */}
              <h3 className="text-white text-[22px] sm:text-[24px] font-semibold group-hover:text-[#61AFEF] transition-colors leading-tight">
                {project.title}
              </h3>
              <p className="text-[#ABB2BF] text-[15px] leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              {project.highlights && (
                <ul className="flex flex-col gap-2 text-[14px] text-[#ABB2BF]/95 pt-2 border-t border-[#ABB2BF]/15">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#61AFEF] font-bold mt-0.5">&gt;</span>
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-4 pt-3 border-t border-[#ABB2BF]/20">
              {project.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#61AFEF] text-white hover:bg-[#61AFEF]/20 px-4 py-2 text-[14px] font-mono transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Small College Projects */}
      <section className="flex flex-col gap-6 pt-4">
        <h2 className="text-[20px] text-white font-mono flex items-center gap-2">
          <span className="text-[#61AFEF]">#</span>
          <span>small-college-projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.smallProjects.map((sp) => (
            <div
              key={sp.id}
              className="border border-[#ABB2BF]/50 bg-[#0b0e14]/92 backdrop-blur-md p-5 flex flex-col justify-between gap-4 hover:border-[#61AFEF] transition-all group"
            >
              <div className="flex flex-col gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#61AFEF]">
                  {sp.category}
                </span>
                <h3 className="text-white text-[18px] font-semibold group-hover:text-[#61AFEF] transition-colors leading-snug">
                  {sp.title}
                </h3>
                <p className="text-[13px] text-[#ABB2BF] leading-relaxed">
                  {sp.description}
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-2 border-t border-[#ABB2BF]/15">
                <div className="flex flex-wrap gap-1.5 text-[11px] text-[#ABB2BF] font-mono">
                  {sp.tech.map((t, i) => (
                    <span key={i} className="bg-[#1e2125] px-1.5 py-0.5 border border-[#ABB2BF]/25">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={sp.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12px] font-mono text-[#61AFEF] hover:underline self-start"
                >
                  Code &lt;~&gt;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
