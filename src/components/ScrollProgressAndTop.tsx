import React, { useEffect, useState } from 'react';

export const ScrollProgressAndTop: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 350);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Fixed Top Glowing Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#61AFEF] via-[#5eead4] to-[#a78bfa] shadow-[0_0_12px_rgba(97,175,239,0.85)] transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Back to Top Button (Positioned cleanly above CIPHER AI) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-[88px] right-6 z-40 px-3.5 py-2 rounded-lg border border-[#61AFEF]/50 bg-[#0d121d]/90 backdrop-blur-md text-[#61AFEF] hover:bg-[#61AFEF] hover:text-[#0d1017] font-mono text-[12px] font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
        title="Back to Top"
      >
        <span>&uarr;</span>
        <span>Top</span>
      </button>
    </>
  );
};
