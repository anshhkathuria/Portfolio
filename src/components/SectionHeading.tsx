import React from 'react';

interface SectionHeadingProps {
  title: string;
  lineWidth?: string;
  rightAction?: React.ReactNode;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  lineWidth = 'max-w-[500px]',
  rightAction,
  className = ''
}) => {
  return (
    <div className={`flex items-center justify-between gap-4 flex-wrap ${className}`}>
      <div className="flex items-center gap-4 flex-1">
        <h2 className="text-[32px] font-medium text-white flex items-center whitespace-nowrap">
          <span className="text-[#61AFEF]">#</span>
          <span>{title}</span>
        </h2>
        <div className={`h-px bg-[#61AFEF] flex-1 ${lineWidth}`} />
      </div>
      {rightAction && (
        <div className="text-white hover:text-[#61AFEF] text-[16px] font-medium transition-colors">
          {rightAction}
        </div>
      )}
    </div>
  );
};
