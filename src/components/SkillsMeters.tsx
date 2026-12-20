import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

interface SkillMeterItem {
  label: string;
  percentage: number;
  color: string;
  subtext?: string;
}

const skillDetails: Record<string, string[]> = {
  Python: ['NumPy', 'Pandas', 'OpenCV', 'Flask', 'Scikit-Learn'],
  'Web Dev (MERN)': ['React 18', 'Vite', 'Node.js', 'Express', 'Tailwind'],
  'SQL / Mongo': ['MongoDB', 'Mongoose', 'PostgreSQL', 'SQLite'],
  'Data Analysis': ['Cleaning', 'Dashboards', 'Metrics', 'Excel'],
  'ML / CV': ['CNNs', 'TensorFlow', 'SVM', 'Gesture Tracking'],
  'C & Systems': ['Heap Memory', 'File I/O', 'Algorithms', 'Pointers']
};

export const SkillsMeters: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  // Trigger animation when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {portfolioData.topSkillsProgress.map((item, idx) => {
          const targetOffset = circumference - (item.percentage / 100) * circumference;
          const strokeOffset = isVisible ? targetOffset : circumference;
          const isHovered = hoveredSkill === item.label;

          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredSkill(item.label)}
              onMouseLeave={() => setHoveredSkill(null)}
              className={`rounded-xl border border-white/10 bg-[#0d121d]/82 backdrop-blur-xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 cursor-pointer relative group ${
                isHovered
                  ? 'border-[#61AFEF] bg-[#1e2125] -translate-y-1 shadow-lg shadow-[#61AFEF]/10'
                  : 'hover:border-[#ABB2BF]'
              }`}
            >
              {/* Radial Meter with Dynamic Rotate & Fill Animation */}
              <div className="relative w-[100px] h-[100px] flex items-center justify-center">
                <svg
                  className={`w-full h-full transform -rotate-90 transition-transform duration-700 ${
                    isHovered ? 'scale-110 rotate-[-45deg]' : ''
                  }`}
                  viewBox="0 0 96 96"
                >
                  {/* Background Track */}
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke="#1e2125"
                    strokeWidth="7"
                    fill="transparent"
                  />
                  {/* Outer Pulsing Guideline Ring */}
                  <circle
                    cx="48"
                    cy="48"
                    r={radius + 5}
                    stroke={item.color}
                    strokeWidth="1"
                    strokeDasharray="4 6"
                    fill="transparent"
                    className={`opacity-30 ${isHovered ? 'animate-spin' : ''}`}
                    style={{ animationDuration: '8s' }}
                  />
                  {/* Animated Progress Ring */}
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke={item.color}
                    strokeWidth="7"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    strokeLinecap="round"
                    fill="transparent"
                    style={{
                      transition: 'stroke-dashoffset 1.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                  />
                </svg>

                {/* Percentage Counter in Center */}
                <div className="absolute flex flex-col items-center justify-center">
                  <AnimatedCounter
                    target={item.percentage}
                    start={isVisible}
                    className="font-mono font-bold text-white text-[19px]"
                  />
                </div>
              </div>

              {/* Label */}
              <span className="text-[14px] font-medium text-[#ABB2BF] group-hover:text-white transition-colors text-center whitespace-nowrap">
                {item.label}
              </span>

              {/* Interactive Tooltip showing skills tags on hover */}
              {isHovered && skillDetails[item.label] && (
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 bg-[#1e2125] border border-[#61AFEF] p-2 z-30 shadow-xl flex flex-wrap gap-1 justify-center min-w-[140px] pointer-events-none animate-fade-in">
                  {skillDetails[item.label].map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono text-[#61AFEF] bg-[#61AFEF]/10 px-1.5 py-0.5 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center text-[13px] text-[#ABB2BF]/60 font-mono">
        [ Hover over any proficiency ring to view associated tools and frameworks ]
      </div>
    </div>
  );
};

// Animated Number Counter Hook & Component
const AnimatedCounter: React.FC<{ target: number; start: boolean; className?: string }> = ({
  target,
  start,
  className = ''
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    const duration = 1200; // ms

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [start, target]);

  return <span className={className}>{count}%</span>;
};
