import React from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl?: string;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  resumeUrl = '/resume.pdf'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="w-full max-w-5xl h-[90vh] bg-[#282C33] border-2 border-[#61AFEF] shadow-2xl flex flex-col font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Terminal Header */}
        <div className="bg-[#181a1f] border-b border-[#ABB2BF]/30 px-4 py-3 flex items-center justify-between select-none shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#98C379] inline-block" />
            <span className="text-white font-bold text-[14px] tracking-wide">
              TERMINAL // VIEW_RESUME — Ansh_Kathuria_CV.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={resumeUrl}
              download="Ansh_Kathuria_Resume.pdf"
              className="text-[#61AFEF] hover:text-white border border-[#61AFEF] hover:bg-[#61AFEF] px-3 py-1 text-[12px] transition-colors flex items-center gap-1.5"
            >
              <span>Download CV &darr;</span>
            </a>
            <button
              onClick={onClose}
              className="text-white hover:text-[#61AFEF] text-[18px] font-bold px-2 py-0.5 cursor-pointer leading-none"
              title="Close Resume"
            >
              ✕
            </button>
          </div>
        </div>

        {/* PDF Viewer Container */}
        <div className="flex-1 bg-[#1e2125] p-2 relative overflow-hidden flex flex-col">
          <iframe
            src={`${resumeUrl}#toolbar=1&navpanes=0`}
            title="Ansh Kathuria Resume"
            className="w-full h-full border border-[#ABB2BF]/20 rounded-none bg-white"
          />
        </div>

        {/* Modal Footer */}
        <div className="bg-[#181a1f] border-t border-[#ABB2BF]/20 px-4 py-2 flex items-center justify-between text-[12px] text-[#ABB2BF] shrink-0">
          <span>Candidate: Ansh Kathuria • Christ University Delhi NCR</span>
          <button
            onClick={onClose}
            className="hover:text-white underline cursor-pointer"
          >
            [ Close Viewer ]
          </button>
        </div>
      </div>
    </div>
  );
};
