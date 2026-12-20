import React, { useState, useEffect, useRef } from 'react';
import { EducationItem, ExperienceItem } from '../data/portfolioData';

interface EducationTimelineProps {
  items: EducationItem[];
}

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

// Interactive Education Card that unfolds on scroll and toggles on click
const InteractiveEducationCard: React.FC<{ item: EducationItem; index: number }> = ({ item, index }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolledIn, setHasScrolledIn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasScrolledIn(true);
          setIsOpen(true); // Automatically unfolds/opens when scrolled into view
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative group transition-all duration-700 ${
        hasScrolledIn ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-6'
      }`}
    >
      {/* Interactive Timeline Node */}
      <div
        className={`absolute -left-[31px] sm:-left-[39px] top-4 w-[16px] h-[16px] rounded-full bg-[#282C33] border-2 transition-all duration-500 flex items-center justify-center ${
          hasScrolledIn
            ? 'border-[#61AFEF] shadow-[0_0_10px_rgba(97,175,239,0.5)] scale-110'
            : 'border-[#ABB2BF]/50'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full block transition-colors duration-500 ${
            hasScrolledIn ? 'bg-[#61AFEF]' : 'bg-[#ABB2BF]/40'
          }`}
        />
        {hasScrolledIn && (
          <span className="absolute -inset-1 rounded-full bg-[#61AFEF]/30 animate-ping pointer-events-none" />
        )}
      </div>

      {/* Education Card Header (Clickable to Toggle) */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{ perspective: '900px' }}
      >
      <div
        className={`relative overflow-hidden rounded-xl border p-4 sm:p-5 flex flex-col gap-3 transition-all duration-300 cursor-pointer select-none backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(0,0,0,0.68),0_0_24px_rgba(97,175,239,0.14)] ${
          isOpen
            ? 'border-[#61AFEF]/50 bg-gradient-to-br from-[#121928]/92 to-[#090d16]/95'
            : 'border-white/12 bg-gradient-to-br from-[#101622]/85 to-[#090d16]/90 hover:border-[#61AFEF]/40'
        }`}
      >
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#61AFEF] to-[#5eead4]/40 pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pl-1">
          <div className="flex items-center gap-2">
            <span className="text-[#61AFEF] font-mono text-[12px]">0{index + 1}.</span>
            <h3 className="text-white text-[17px] sm:text-[19px] font-semibold group-hover:text-[#61AFEF] transition-colors leading-snug">
              {item.degree}
            </h3>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-[#61AFEF] text-[12px] sm:text-[13px] font-mono rounded-full border border-[#61AFEF]/35 px-2.5 py-0.5 bg-[#61AFEF]/10">
              {item.period} {item.status ? `(${item.status})` : ''}
            </span>
            <span className="text-[12px] font-mono text-[#ABB2BF] hover:text-[#61AFEF]">
              {isOpen ? '[ - ]' : '[ + ]'}
            </span>
          </div>
        </div>

        {/* Institution & Location */}
        <div className="text-[14px] text-[#ABB2BF] font-medium flex items-center gap-2 pl-1">
          <span className="text-white font-mono">{item.institution}</span>
          <span>•</span>
          <span>{item.location}</span>
        </div>

        {/* Unfolding Body on Scroll/Click */}
        <div
          className={`grid transition-all duration-500 ease-in-out overflow-hidden pl-1 ${
            isOpen ? 'grid-rows-[1fr] opacity-100 pt-2.5 border-t border-white/10' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 flex flex-col gap-3">
            <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
              {item.details}
            </p>

            {/* Coursework Tags */}
            {item.coursework && item.coursework.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {item.coursework.map((course, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] text-[#ABB2BF] bg-white/5 border border-white/10 rounded-full px-2.5 py-0.5 font-mono"
                  >
                    {course}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

// Interactive Experience Card that unfolds on scroll and toggles on click
const InteractiveExperienceCard: React.FC<{ item: ExperienceItem; index: number }> = ({ item, index }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolledIn, setHasScrolledIn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasScrolledIn(true);
          setIsOpen(true); // Automatically unfolds/opens on scroll
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative group transition-all duration-700 ${
        hasScrolledIn ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-6'
      }`}
    >
      {/* Interactive Timeline Node */}
      <div
        className={`absolute -left-[31px] sm:-left-[39px] top-4 w-[16px] h-[16px] rounded-full bg-[#282C33] border-2 transition-all duration-500 flex items-center justify-center ${
          hasScrolledIn
            ? 'border-[#98C379] shadow-[0_0_10px_rgba(152,195,121,0.5)] scale-110'
            : 'border-[#ABB2BF]/50'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full block transition-colors duration-500 ${
            hasScrolledIn ? 'bg-[#98C379]' : 'bg-[#ABB2BF]/40'
          }`}
        />
        {hasScrolledIn && (
          <span className="absolute -inset-1 rounded-full bg-[#98C379]/30 animate-ping pointer-events-none" />
        )}
      </div>

      {/* Experience Card Header (Clickable to Toggle) */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{ perspective: '900px' }}
      >
      <div
        className={`relative overflow-hidden rounded-xl border p-4 sm:p-5 flex flex-col gap-3 transition-all duration-300 cursor-pointer select-none backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(0,0,0,0.68),0_0_24px_rgba(152,195,121,0.14)] ${
          isOpen
            ? 'border-[#98C379]/50 bg-gradient-to-br from-[#121c22]/92 to-[#090d16]/95'
            : 'border-white/12 bg-gradient-to-br from-[#101622]/85 to-[#090d16]/90 hover:border-[#98C379]/40'
        }`}
      >
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#98C379] to-[#5eead4]/40 pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pl-1">
          <div className="flex items-center gap-2">
            <span className="text-[#98C379] font-mono text-[12px]">0{index + 1}.</span>
            <h3 className="text-white text-[17px] sm:text-[19px] font-semibold group-hover:text-[#98C379] transition-colors leading-snug">
              {item.role}
            </h3>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-[#98C379] text-[12px] sm:text-[13px] font-mono rounded-full border border-[#98C379]/35 px-2.5 py-0.5 bg-[#98C379]/10">
              {item.period}
            </span>
            <span className="text-[12px] font-mono text-[#ABB2BF] hover:text-[#98C379]">
              {isOpen ? '[ - ]' : '[ + ]'}
            </span>
          </div>
        </div>

        {/* Company & Location */}
        <div className="text-[14px] text-[#ABB2BF] font-medium flex items-center gap-2 pl-1 flex-wrap">
          <span className="text-white font-mono">{item.company}</span>
          <span>•</span>
          <span>{item.location}</span>
          <span>•</span>
          <span className="text-[#98C379] font-mono text-[11px] bg-[#98C379]/10 rounded-full px-2 py-0.5 border border-[#98C379]/25">
            {item.type}
          </span>
        </div>

        {/* Unfolding Body on Scroll/Click */}
        <div
          className={`grid transition-all duration-500 ease-in-out overflow-hidden pl-1 ${
            isOpen ? 'grid-rows-[1fr] opacity-100 pt-2.5 border-t border-white/10' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 flex flex-col gap-2">
            <ul className="text-[14px] text-[#ABB2BF] flex flex-col gap-2 list-none pt-1">
              {item.highlights.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#98C379] mt-0.5 select-none font-bold font-mono">&gt;</span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export const EducationTimeline: React.FC<EducationTimelineProps> = ({ items }) => {
  return (
    <div className="relative pl-6 sm:pl-8 border-l-2 border-[#61AFEF]/30 flex flex-col gap-7">
      {items.map((item, index) => (
        <InteractiveEducationCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
};

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ items }) => {
  return (
    <div className="relative pl-6 sm:pl-8 border-l-2 border-[#98C379]/30 flex flex-col gap-7">
      {items.map((item, index) => (
        <InteractiveExperienceCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
};
