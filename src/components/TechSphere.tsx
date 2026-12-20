import React, { useEffect, useRef, useState } from 'react';

const TAGS = [
  { label: 'Python', color: '#98C379' },
  { label: 'React 18', color: '#61AFEF' },
  { label: 'Node.js', color: '#98C379' },
  { label: 'C Systems', color: '#5eead4' },
  { label: 'MongoDB', color: '#98C379' },
  { label: 'IoT Security', color: '#61AFEF' },
  { label: 'Docker', color: '#61AFEF' },
  { label: 'TensorFlow', color: '#E5C07B' },
  { label: 'OpenCV', color: '#5eead4' },
  { label: 'Express', color: '#ABB2BF' },
  { label: 'WebRTC', color: '#a78bfa' },
  { label: 'Linux', color: '#E5C07B' },
  { label: 'SQL', color: '#5eead4' },
  { label: 'Pandas', color: '#E5C07B' },
  { label: 'JWT Auth', color: '#a78bfa' },
  { label: 'RTOS', color: '#61AFEF' },
  { label: 'Tailwind', color: '#5eead4' },
  { label: 'Git', color: '#E06C75' },
];

interface Point3D {
  x: number;
  y: number;
  z: number;
  label: string;
  color: string;
}

export const TechSphere: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const velRef = useRef({ vx: 0.004, vy: 0.007 });
  const pointsRef = useRef<Point3D[]>([]);
  const [, setTick] = useState(0);

  // Initialize Fibonacci sphere coordinates once
  if (pointsRef.current.length === 0) {
    const n = TAGS.length;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const radius = 138;

    pointsRef.current = TAGS.map((tag, i) => {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        label: tag.label,
        color: tag.color,
      };
    });
  }

  useEffect(() => {
    let animId = 0;

    const rotatePoints = () => {
      const { vx, vy } = velRef.current;
      const cosX = Math.cos(vx);
      const sinX = Math.sin(vx);
      const cosY = Math.cos(vy);
      const sinY = Math.sin(vy);

      for (const p of pointsRef.current) {
        // Rotate around Y axis
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate around X axis
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        p.x = x1;
        p.y = y2;
        p.z = z2;
      }

      setTick((t) => (t + 1) % 10000);
      animId = requestAnimationFrame(rotatePoints);
    };

    animId = requestAnimationFrame(rotatePoints);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    velRef.current = {
      vx: -ny * 0.025,
      vy: nx * 0.025,
    };
  };

  const handleMouseLeave = () => {
    velRef.current = { vx: 0.004, vy: 0.007 };
  };

  const radius = 138;
  const sorted = [...pointsRef.current].sort((a, b) => a.z - b.z);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Ambient Sphere Glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#61AFEF]/15 via-[#5eead4]/10 to-[#a78bfa]/15 blur-2xl pointer-events-none" />
      <div className="absolute w-[276px] h-[276px] rounded-full border border-[#61AFEF]/15 pointer-events-none" />

      {sorted.map((p) => {
        const depth = (p.z + radius) / (2 * radius); // 0 (back) -> 1 (front)
        const scale = 0.68 + depth * 0.48;
        const opacity = 0.2 + depth * 0.8;

        return (
          <span
            key={p.label}
            className="absolute font-mono font-semibold whitespace-nowrap transition-colors duration-150 hover:!text-white hover:!opacity-100"
            style={{
              transform: `translate3d(${p.x}px, ${p.y}px, 0) scale(${scale.toFixed(3)})`,
              opacity: Number(opacity.toFixed(2)),
              color: p.color,
              fontSize: '14px',
              textShadow:
                depth > 0.65 ? `0 0 12px ${p.color}55` : 'none',
              zIndex: Math.round(depth * 100),
            }}
          >
            {p.label}
          </span>
        );
      })}
    </div>
  );
};
