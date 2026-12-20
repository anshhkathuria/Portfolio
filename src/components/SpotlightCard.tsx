import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'blue' | 'green' | 'violet';
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accent = 'blue',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pos, setPos] = useState({ x: 50, y: 50, px: 0, py: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const nx = px / rect.width;
    const ny = py / rect.height;

    setTilt({
      rx: Number((-(ny - 0.5) * 10).toFixed(2)),
      ry: Number(((nx - 0.5) * 10).toFixed(2)),
    });
    setPos({
      x: Math.round(nx * 100),
      y: Math.round(ny * 100),
      px,
      py,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setPos((prev) => ({ ...prev, opacity: 0 }));
  };

  const topBarGradient =
    accent === 'green'
      ? 'from-[#98C379]/85 via-[#5eead4]/60 to-transparent'
      : accent === 'violet'
      ? 'from-[#a78bfa]/85 via-[#61AFEF]/60 to-transparent'
      : 'from-[#61AFEF]/85 via-[#5eead4]/60 to-transparent';

  const glowColor =
    accent === 'green'
      ? 'rgba(152, 195, 121, 0.16)'
      : accent === 'violet'
      ? 'rgba(167, 139, 250, 0.16)'
      : 'rgba(97, 175, 239, 0.16)';

  const borderHover =
    accent === 'green'
      ? 'hover:border-[#98C379]/55'
      : accent === 'violet'
      ? 'hover:border-[#a78bfa]/55'
      : 'hover:border-[#61AFEF]/55';

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full overflow-hidden rounded-xl border border-white/12 bg-gradient-to-br from-[#121826]/90 via-[#0d121d]/88 to-[#080b12]/95 backdrop-blur-xl shadow-[0_18px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_26px_60px_rgba(0,0,0,0.75),0_0_28px_rgba(97,175,239,0.14)] ${borderHover} transition-all duration-200 ease-out ${className}`}
      >
        {/* Top 3D Bevel Edge Highlight */}
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${topBarGradient} pointer-events-none`}
        />

        {/* Cursor-Following 3D Specular Light Sheen */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: pos.opacity,
            background: `radial-gradient(380px circle at ${pos.px}px ${pos.py}px, ${glowColor}, transparent 62%)`,
          }}
        />

        {/* Subtle Gloss Reflection */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pos.opacity * 0.45,
            background: `linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent ${Math.max(
              25,
              pos.x * 0.6
            )}%)`,
          }}
        />

        {/* Elevated Inner Content Layer */}
        <div
          className="relative z-10 h-full flex flex-col"
          style={{ transform: 'translateZ(18px)' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
