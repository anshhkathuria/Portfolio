import React, { useState, useEffect } from 'react';

const TARGET = 'Hi I am Ansh';
const NAME_START = 8; // Index where "Ansh" begins
const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*<>?/';

export const TypewriterHero: React.FC = () => {
  const [revealedCount, setRevealedCount] = useState(0);
  const [scrambledChars, setScrambledChars] = useState<string[]>(() =>
    TARGET.split('').map((ch) =>
      ch === ' ' ? ' ' : CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)]
    )
  );

  useEffect(() => {
    let tick = 0;
    let pauseTimer: ReturnType<typeof setTimeout> | null = null;
    let isPaused = false;

    const interval = setInterval(() => {
      if (isPaused) return;

      tick += 1;

      // Advance one locked character every 3 ticks (~135ms per character)
      if (tick % 3 === 0) {
        setRevealedCount((prev) => {
          const next = prev + 1;
          if (next >= TARGET.length) {
            isPaused = true;
            pauseTimer = setTimeout(() => {
              tick = 0;
              setRevealedCount(0);
              isPaused = false;
            }, 2800);
          }
          return next;
        });
      }

      // Continuously scramble unrevealed characters
      setScrambledChars(
        TARGET.split('').map((ch) =>
          ch === ' '
            ? ' '
            : CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)]
        )
      );
    }, 45);

    return () => {
      clearInterval(interval);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, []);

  return (
    <h1 className="text-[34px] sm:text-[44px] md:text-[52px] font-bold leading-tight font-mono inline-block whitespace-nowrap">
      {TARGET.split('').map((char, idx) => {
        const isLocked = idx < revealedCount;
        const isName = idx >= NAME_START;
        const displayChar = isLocked ? char : scrambledChars[idx];

        return (
          <span
            key={idx}
            className={
              isLocked
                ? isName
                  ? 'text-[#61AFEF]'
                  : 'text-white'
                : isName
                ? 'text-[#5eead4]/85'
                : 'text-[#61AFEF]/55'
            }
          >
            {displayChar}
          </span>
        );
      })}
      {/* Inline Blinking Cursor on the exact same line */}
      <span className="inline-block w-[3px] sm:w-[4px] h-[0.78em] bg-[#61AFEF] animate-pulse ml-1.5 align-baseline" />
    </h1>
  );
};
