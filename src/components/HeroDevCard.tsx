import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export const HeroDevCard: React.FC = () => {
  const [tab, setTab] = useState<'json' | 'cli'>('json');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="w-full lg:w-[450px] border border-[#61AFEF]/45 bg-[#0b0e14]/92 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.65)] font-mono text-[12px] sm:text-[13px] select-none hover:border-[#61AFEF] transition-colors">
      {/* Terminal Window Header */}
      <div className="bg-[#121722] border-b border-[#ABB2BF]/20 px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#98C379]" />
          <span className="text-[#ABB2BF] text-[11px] ml-1.5">
            {tab === 'json' ? 'ansh_profile.json' : 'ansh@dev:~'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[10px]">
          <button
            type="button"
            onClick={() => setTab('json')}
            className={`px-2 py-0.5 border transition-colors cursor-pointer ${
              tab === 'json'
                ? 'border-[#61AFEF] bg-[#61AFEF]/15 text-white'
                : 'border-transparent text-[#ABB2BF] hover:text-white'
            }`}
          >
            profile.json
          </button>
          <button
            type="button"
            onClick={() => setTab('cli')}
            className={`px-2 py-0.5 border transition-colors cursor-pointer ${
              tab === 'cli'
                ? 'border-[#5eead4] bg-[#5eead4]/15 text-[#5eead4]'
                : 'border-transparent text-[#ABB2BF] hover:text-white'
            }`}
          >
            stack.sh
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 leading-relaxed min-h-[258px] flex flex-col justify-between">
        {tab === 'json' ? (
          <pre className="text-[12px] sm:text-[13px] overflow-x-auto whitespace-pre-wrap">
            <code>
              <span className="text-[#ABB2BF]">{'{'}</span>
              {'\n'}
              {'  '}
              <span className="text-[#61AFEF]">"name"</span>
              <span className="text-[#ABB2BF]">: </span>
              <span className="text-[#98C379]">"Ansh Kathuria"</span>
              <span className="text-[#ABB2BF]">,</span>
              {'\n'}
              {'  '}
              <span className="text-[#61AFEF]">"education"</span>
              <span className="text-[#ABB2BF]">: </span>
              <span className="text-[#98C379]">"MCA @ Christ Univ (2026–28)"</span>
              <span className="text-[#ABB2BF]">,</span>
              {'\n'}
              {'  '}
              <span className="text-[#61AFEF]">"undergrad"</span>
              <span className="text-[#ABB2BF]">: </span>
              <span className="text-[#98C379]">"BCA Cybersecurity (UPES)"</span>
              <span className="text-[#ABB2BF]">,</span>
              {'\n'}
              {'  '}
              <span className="text-[#61AFEF]">"research"</span>
              <span className="text-[#ABB2BF]">: </span>
              <span className="text-[#E5C07B]">"IoT Hardware Security Review"</span>
              <span className="text-[#ABB2BF]">,</span>
              {'\n'}
              {'  '}
              <span className="text-[#61AFEF]">"stack"</span>
              <span className="text-[#ABB2BF]">: [</span>
              <span className="text-[#98C379]">"MERN"</span>
              <span className="text-[#ABB2BF]">, </span>
              <span className="text-[#98C379]">"Python"</span>
              <span className="text-[#ABB2BF]">, </span>
              <span className="text-[#98C379]">"C"</span>
              <span className="text-[#ABB2BF]">, </span>
              <span className="text-[#98C379]">"Docker"</span>
              <span className="text-[#ABB2BF]">],</span>
              {'\n'}
              {'  '}
              <span className="text-[#61AFEF]">"status"</span>
              <span className="text-[#ABB2BF]">: </span>
              <span className="text-[#5eead4]">"Open to Work &amp; Internships"</span>
              {'\n'}
              <span className="text-[#ABB2BF]">{'}'}</span>
            </code>
          </pre>
        ) : (
          <div className="flex flex-col gap-3 text-[12px] sm:text-[13px]">
            <div>
              <p className="text-[#5eead4]">$ cat ./focus_areas.txt</p>
              <p className="text-[#ABB2BF] pl-3 mt-1">
                &gt; Full-Stack Web (React, Node, Express, MongoDB)
              </p>
              <p className="text-[#ABB2BF] pl-3">
                &gt; AI/ML &amp; Computer Vision (TensorFlow, OpenCV)
              </p>
              <p className="text-[#ABB2BF] pl-3">
                &gt; Hardware Security, C Systems &amp; DevOps
              </p>
            </div>

            <div>
              <p className="text-[#5eead4]">$ echo $EXPERIENCE</p>
              <p className="text-[#98C379] pl-3 mt-1">
                Sociopixels (Data Analyst) • IBM Phemesoft (Web Dev)
              </p>
            </div>

            <div>
              <p className="text-[#5eead4]">$ echo $LOCATION</p>
              <p className="text-white pl-3 mt-1">
                {portfolioData.personal.location}
              </p>
            </div>
          </div>
        )}

        {/* Footer Action Bar */}
        <div className="pt-3 mt-3 border-t border-[#ABB2BF]/20 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2 text-[#98C379]">
            <span className="w-2 h-2 rounded-full bg-[#98C379] animate-pulse" />
            <span>READY FOR HIRE</span>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-2.5 py-1 border border-[#61AFEF]/50 text-[#61AFEF] hover:bg-[#61AFEF] hover:text-[#0b0e14] transition-colors cursor-pointer"
          >
            {copied ? '✓ Email Copied' : 'Copy Email'}
          </button>
        </div>
      </div>
    </div>
  );
};
