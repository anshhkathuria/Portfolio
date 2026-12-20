import React, { useEffect, useRef, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse/trackpad)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      // Detect interactive elements for hover expansion
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          'a, button, input, textarea, select, [role="button"], .cursor-pointer'
        );
        setIsHovering(Boolean(interactive));
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    const onMouseUp = () => {
      setIsClicking(false);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth lerp loop for the outer glowing ring
    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  return (
    <>
      {/* Click Ripple Rings */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-[#61AFEF] animate-ping"
          style={{
            left: r.x,
            top: r.y,
            width: '32px',
            height: '32px',
            transform: 'translate(-50%, -50%)',
            animationDuration: '550ms',
          }}
        />
      ))}

      {/* Outer Trailing Round Halo */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-[width,height,background-color,border-color,opacity,box-shadow] duration-200 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: isHovering ? '46px' : isClicking ? '26px' : '34px',
          height: isHovering ? '46px' : isClicking ? '26px' : '34px',
          border: isHovering
            ? '1.5px solid #5eead4'
            : '1.5px solid rgba(97, 175, 239, 0.75)',
          backgroundColor: isHovering
            ? 'rgba(97, 175, 239, 0.14)'
            : 'rgba(97, 175, 239, 0.04)',
          boxShadow: isHovering
            ? '0 0 22px rgba(94, 234, 212, 0.45), inset 0 0 10px rgba(97, 175, 239, 0.25)'
            : '0 0 14px rgba(97, 175, 239, 0.3)',
        }}
      />

      {/* Inner Precision Round Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[10000] rounded-full transition-[width,height,background-color,opacity] duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: isClicking ? '10px' : isHovering ? '6px' : '8px',
          height: isClicking ? '10px' : isHovering ? '6px' : '8px',
          backgroundColor: isHovering ? '#5eead4' : '#61AFEF',
          boxShadow: '0 0 10px rgba(97, 175, 239, 0.9)',
        }}
      />
    </>
  );
};
