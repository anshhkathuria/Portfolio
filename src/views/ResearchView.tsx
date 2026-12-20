import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ResearchCard } from '../components/ResearchCard';

export const ResearchView: React.FC = () => {
  return (
    <div className="flex flex-col gap-16 pt-8">
      {/* Page Title */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px] sm:text-[36px] font-semibold text-white flex items-center">
          <span className="text-[#61AFEF]">/</span>
          <span>research</span>
        </h1>
        <p className="text-[#ABB2BF] text-[16px]">
          Academic research in AI/ML for Cybersecurity & Hardware Security
        </p>
      </div>

      {/* Featured Research Paper */}
      <section className="flex flex-col gap-8">
        <SectionHeading title="active-paper" lineWidth="max-w-[300px]" />
        <ResearchCard paper={portfolioData.research} />
      </section>

      {/* Deep-Dive Research Details */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Operating Conditions Under Test */}
        <div className="border border-[#ABB2BF] p-5 bg-[#282C33] flex flex-col gap-3">
          <h4 className="text-[17px] font-semibold text-white flex items-center gap-2">
            <span className="text-[#61AFEF] font-mono">01.</span>
            <span>Operating Variables</span>
          </h4>
          <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
            Investigating model degradation across thermal shifts (-20°C to 85°C), dynamic voltage scaling (DVFS), and erratic CPU/memory workload spikes.
          </p>
        </div>

        {/* Card 2: Algorithms Benchmarked */}
        <div className="border border-[#ABB2BF] p-5 bg-[#282C33] flex flex-col gap-3">
          <h4 className="text-[17px] font-semibold text-white flex items-center gap-2">
            <span className="text-[#61AFEF] font-mono">02.</span>
            <span>Evaluated Algorithms</span>
          </h4>
          <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
            Benchmarking Lightweight CNNs, One-Class SVMs, Isolation Forests, and Autoencoders optimized for quantized edge inference on embedded devices.
          </p>
        </div>

        {/* Card 3: Target Applications */}
        <div className="border border-[#ABB2BF] p-5 bg-[#282C33] flex flex-col gap-3">
          <h4 className="text-[17px] font-semibold text-white flex items-center gap-2">
            <span className="text-[#61AFEF] font-mono">03.</span>
            <span>Edge & IoT Deployment</span>
          </h4>
          <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
            Enhancing hardware reliability in mission-critical IoT devices, automotive ECUs, and industrial sensors subject to harsh operational changes.
          </p>
        </div>
      </section>
    </div>
  );
};
