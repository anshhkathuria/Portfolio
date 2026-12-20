import React from 'react';
import { ResearchPaper } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface ResearchCardProps {
  paper: ResearchPaper;
}

export const ResearchCard: React.FC<ResearchCardProps> = ({ paper }) => {
  const isCompleted = paper.status.toLowerCase() === 'completed';

  return (
    <SpotlightCard accent="blue" className="p-6 sm:p-8">
      <div className="flex flex-col gap-6">
      {/* Top Meta Badges & Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] uppercase font-mono px-3 py-1 rounded-full bg-[#61AFEF]/15 text-[#61AFEF] border border-[#61AFEF]/40">
            {paper.field}
          </span>
          <span className="text-[12px] uppercase font-mono px-3 py-1 rounded-full bg-white/5 text-[#ABB2BF] border border-white/10">
            {paper.domain}
          </span>
        </div>

        {/* Status Indicator */}
        <div
          className={`flex items-center gap-2 px-3 py-1 bg-[#1e2125]/90 text-[13px] font-mono border ${
            isCompleted
              ? 'border-[#98C379]/50 text-[#98C379]'
              : 'border-[#61AFEF]/40 text-[#61AFEF]'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isCompleted ? 'bg-[#98C379]' : 'bg-[#61AFEF] animate-ping'
            }`}
          />
          <span>[ {paper.status.toUpperCase()} ]</span>
        </div>
      </div>

      {/* Paper Title */}
      <div className="flex flex-col gap-2">
        <h3 className="text-white text-[22px] sm:text-[26px] font-semibold leading-snug">
          {paper.title}
        </h3>
        <p className="text-[14px] text-[#61AFEF] font-mono">
          Focus: {paper.coDomain}
        </p>
      </div>

      {/* Summary */}
      <p className="text-[16px] text-[#ABB2BF] leading-relaxed">
        {paper.summary}
      </p>

      {/* "In Simple Words" Callout */}
      <div className="border-l-2 border-[#61AFEF] pl-4 py-2 bg-[#1e2125]/70 flex flex-col gap-1">
        <span className="text-[13px] text-[#61AFEF] font-mono uppercase font-semibold">
          💡 Key Takeaway:
        </span>
        <p className="text-[15px] text-white/90 leading-relaxed italic">
          "{paper.simpleExplanation}"
        </p>
      </div>

      {/* Research Gap Analysis Box */}
      <div className="border border-[#ABB2BF]/40 p-4 sm:p-5 bg-[#1e2125]/80 flex flex-col gap-3">
        <h4 className="text-[16px] font-semibold text-white flex items-center gap-2">
          <span className="text-[#61AFEF]">#</span>
          <span>Identified Research Gap:</span>
        </h4>
        <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
          {paper.researchGap}
        </p>
      </div>

      {/* Methodology & Proposed Extensions */}
      <div className="flex flex-col gap-3">
        <h4 className="text-[15px] font-semibold text-white uppercase tracking-wider font-mono">
          Key Contributions &amp; Proposed Extensions:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {paper.methodology.map((step, idx) => (
            <div
              key={idx}
              className="border border-[#ABB2BF]/30 p-3 bg-[#161b24]/90 flex items-start gap-2.5 text-[14px] text-[#ABB2BF]"
            >
              <span className="text-[#61AFEF] font-mono font-bold select-none">
                0{idx + 1}.
              </span>
              <span className="leading-snug">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Keywords & Paper PDF Links */}
      {(paper.keywords?.length || paper.pdfFile) && (
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          {paper.keywords && paper.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {paper.keywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-mono bg-white/5 text-[#ABB2BF] border border-white/10 rounded-full px-2.5 py-0.5"
                >
                  {kw}
                </span>
              ))}
            </div>
          )}

          {paper.pdfFile && (
            <div className="flex items-center gap-3">
              <a
                href={paper.pdfFile}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[#61AFEF]/60 bg-[#61AFEF]/15 text-white hover:bg-[#61AFEF] hover:text-[#0d1017] px-3.5 py-1.5 text-[13px] font-mono transition-colors"
              >
                [ Read Full Paper PDF ]
              </a>
              <a
                href={paper.pdfFile}
                download="Ansh_Kathuria_IoT_Hardware_Security_Review.pdf"
                className="rounded-lg border border-white/15 text-[#ABB2BF] hover:border-white/50 hover:text-white px-3.5 py-1.5 text-[13px] font-mono transition-colors"
              >
                Download &darr;
              </a>
            </div>
          )}
        </div>
      )}
      </div>
    </SpotlightCard>
  );
};
