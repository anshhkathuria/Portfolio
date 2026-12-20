import React from 'react';

interface DecorativeDotsProps {
  rows?: number;
  cols?: number;
  className?: string;
}

export const DecorativeDots: React.FC<DecorativeDotsProps> = ({
  rows = 5,
  cols = 5,
  className = ''
}) => {
  return (
    <div
      className={`grid gap-[8px] pointer-events-none select-none ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, 4px)`,
        gridTemplateRows: `repeat(${rows}, 4px)`,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span key={i} className="w-[4px] h-[4px] rounded-full bg-[#ABB2BF] block" />
      ))}
    </div>
  );
};
