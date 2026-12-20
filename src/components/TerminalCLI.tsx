import React, { useState, useRef, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

interface TerminalCLIProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
}

interface CommandOutput {
  command: string;
  output: React.ReactNode;
}

export const TerminalCLI: React.FC<TerminalCLIProps> = ({
  isOpen,
  onClose,
  onOpenResume
}) => {
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: 'welcome',
      output: (
        <div className="text-[#ABB2BF] leading-relaxed">
          <p className="text-[#61AFEF] font-bold">
            Antigravity Shell v2.4.0 — Guest Session
          </p>
          <p>
            Welcome to <span className="text-white font-bold">Ansh Kathuria&apos;s</span> interactive terminal environment.
          </p>
          <p className="mt-1">
            Type <span className="text-[#98C379] font-bold">&apos;help&apos;</span> to view available commands, or <span className="text-[#98C379] font-bold">&apos;exit&apos;</span> to return to the GUI. Press <span className="text-white">&apos;~&apos;</span> anytime to toggle.
          </p>
        </div>
      )
    }
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  if (!isOpen) return null;

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [...prev, rawCmd]);
    setHistoryIndex(-1);

    let response: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        response = (
          <div className="text-[#ABB2BF] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 my-1">
            <div><span className="text-[#98C379] font-bold">whoami</span> — Display candidate identity & status</div>
            <div><span className="text-[#98C379] font-bold">about</span> — Read Ansh&apos;s engineering biography</div>
            <div><span className="text-[#98C379] font-bold">skills</span> — Display proficiency metrics & stack</div>
            <div><span className="text-[#98C379] font-bold">projects</span> — List flagship software projects</div>
            <div><span className="text-[#98C379] font-bold">research</span> — View hardware anomaly research abstract</div>
            <div><span className="text-[#98C379] font-bold">neevx</span> — Inspect NeevX MERN architecture</div>
            <div><span className="text-[#98C379] font-bold">lostlink</span> — Inspect LostLink C algorithms</div>
            <div><span className="text-[#98C379] font-bold">resume</span> — Open full CV preview modal</div>
            <div><span className="text-[#98C379] font-bold">contact</span> — Get direct contact links</div>
            <div><span className="text-[#98C379] font-bold">quote</span> — Print philosophical engineering quote</div>
            <div><span className="text-[#98C379] font-bold">clear</span> — Clear the terminal screen</div>
            <div><span className="text-[#98C379] font-bold">exit</span> — Close this CLI terminal</div>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="text-white space-y-1">
            <p><span className="text-[#61AFEF] font-bold">Name:</span> {portfolioData.personal.name}</p>
            <p><span className="text-[#61AFEF] font-bold">Role:</span> {portfolioData.personal.role}</p>
            <p><span className="text-[#61AFEF] font-bold">Education:</span> MCA Candidate @ Christ University Delhi NCR (2026-2028)</p>
            <p><span className="text-[#61AFEF] font-bold">Undergrad:</span> BCA Graduate @ UPES Dehradun (2022-2025)</p>
            <p><span className="text-[#61AFEF] font-bold">Certification:</span> DevOps Bootcamp Certified (Docker, K8s, CI/CD, AWS)</p>
            <p><span className="text-[#61AFEF] font-bold">Location:</span> {portfolioData.personal.location}</p>
          </div>
        );
        break;

      case 'about':
        response = (
          <div className="text-[#ABB2BF] space-y-2">
            {portfolioData.personal.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="text-[#ABB2BF] space-y-3">
            <p className="text-white font-bold">=== CORE PROFICIENCY GAUGES ===</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {portfolioData.topSkillsProgress.map((s, i) => (
                <div key={i} className="text-[13px]">
                  <span className="text-white">{s.label}: </span>
                  <span style={{ color: s.color }} className="font-bold">{s.percentage}%</span>
                </div>
              ))}
            </div>
            <p className="text-white font-bold pt-2">=== TECH STACK ===</p>
            <p><span className="text-[#61AFEF]">Languages:</span> Python, C, JavaScript, SQL, Java, Bash</p>
            <p><span className="text-[#61AFEF]">Web & DB:</span> React, Node.js, Express, MongoDB, Mongoose, WebRTC, Socket.io</p>
            <p><span className="text-[#61AFEF]">ML & CV:</span> TensorFlow, OpenCV, Scikit-Learn, Pandas, NumPy</p>
            <p><span className="text-[#61AFEF]">DevOps:</span> Docker, Linux, CI/CD, Git, JWT, bcrypt</p>
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="text-[#ABB2BF] space-y-2">
            <p className="text-white font-bold">=== FEATURED PROJECTS ===</p>
            {portfolioData.projects.map((p, i) => (
              <div key={i} className="border-l-2 border-[#61AFEF] pl-3 py-1">
                <p className="text-white font-semibold">[{i + 1}] {p.title}</p>
                <p className="text-[12px] text-[#ABB2BF]">{p.description}</p>
                <p className="text-[11px] text-[#98C379] font-mono mt-0.5">Tech: {p.tech.join(', ')}</p>
              </div>
            ))}
            <p className="text-white font-bold pt-2">=== SMALL COLLEGE PROJECTS ===</p>
            {portfolioData.smallProjects.map((sp, i) => (
              <div key={sp.id} className="border-l-2 border-[#98C379] pl-3 py-1">
                <p className="text-white font-semibold">[S{i + 1}] {sp.title}</p>
                <p className="text-[12px] text-[#ABB2BF]">{sp.description}</p>
                <p className="text-[11px] text-[#61AFEF] font-mono mt-0.5">Tech: {sp.tech.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'research':
        response = (
          <div className="text-[#ABB2BF] space-y-2">
            <p className="text-white font-bold">=== COMPLETED RESEARCH PAPER ===</p>
            <p><span className="text-[#61AFEF] font-semibold">Title:</span> {portfolioData.research.title}</p>
            <p><span className="text-[#61AFEF] font-semibold">Status:</span> {portfolioData.research.status}</p>
            <p><span className="text-[#61AFEF] font-semibold">Field:</span> {portfolioData.research.field}</p>
            <p><span className="text-[#61AFEF] font-semibold">Research Gap:</span> {portfolioData.research.researchGap}</p>
            <p className="text-[#98C379] mt-1">&gt; Core Contribution: Countermeasure Verification Loop, FPN/U-Net PCB Reconstruction, ETSI EN 303 645 Mapping &amp; Pre-Test Ethical Governance Gate.</p>
          </div>
        );
        break;

      case 'neevx':
        response = (
          <div className="text-[#ABB2BF] space-y-2">
            <p className="text-white font-bold">=== NEEVX PLATFORM ARCHITECTURE ===</p>
            <p>• Full-Stack MERN Campus Workspace engineered with 22 MongoDB collections.</p>
            <p>• 16 modular Express API routes protected via JWT verification and bcrypt hashing.</p>
            <p>• Role-based portals for Students, Faculty, and Admin with assignment submission, task delegation, and attendance analytics.</p>
            <p>• Integrated AI academic query assistant and Recharts performance dashboards.</p>
          </div>
        );
        break;

      case 'lostlink':
        response = (
          <div className="text-[#ABB2BF] space-y-2">
            <p className="text-white font-bold">=== LOSTLINK C ALGORITHM ENGINE ===</p>
            <p>• Pure C systems application featuring weighted similarity calculations:</p>
            <p className="text-[#98C379]">  - Item Type: 15% | Color: 15% | Location: 15%</p>
            <p className="text-[#98C379]">  - Identifying Marks: 25% | Time Proximity: 10% | Material: 10%</p>
            <p>• Dynamic heap allocation (malloc/calloc) with explicit memory deallocation.</p>
            <p>• File I/O persistence via lost.txt and found.txt with lifecycle status tracking.</p>
          </div>
        );
        break;

      case 'resume':
      case 'cv':
        if (onOpenResume) {
          onOpenResume();
          response = <p className="text-[#98C379]">Opening in-browser resume preview modal...</p>;
        } else {
          window.open(portfolioData.personal.resumeFile, '_blank');
          response = <p className="text-[#98C379]">Opening resume in new tab...</p>;
        }
        break;

      case 'contact':
        response = (
          <div className="text-white space-y-1">
            <p><span className="text-[#61AFEF]">Email:</span> {portfolioData.personal.email}</p>
            <p><span className="text-[#61AFEF]">Phone:</span> {portfolioData.personal.phone}</p>
            <p><span className="text-[#61AFEF]">LinkedIn:</span> {portfolioData.socials.linkedin}</p>
            <p><span className="text-[#61AFEF]">GitHub:</span> {portfolioData.socials.github}</p>
            <p><span className="text-[#61AFEF]">Location:</span> {portfolioData.personal.location}</p>
          </div>
        );
        break;

      case 'quote':
        response = (
          <div className="border border-[#61AFEF]/50 p-3 bg-[#1e2125]">
            <p className="text-white italic">&quot;Simplicity is prerequisite for reliability.&quot;</p>
            <p className="text-[#ABB2BF] text-[12px] text-right mt-1">— Edsger W. Dijkstra</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'sudo':
        response = (
          <p className="text-[#E06C75]">
            Permission denied: &quot;With great power comes great electricity bill&quot; — Dr. Who
          </p>
        );
        break;

      case 'exit':
      case 'quit':
        onClose();
        setInput('');
        return;

      default:
        response = (
          <p className="text-[#E06C75]">
            command not found: {rawCmd}. Type <span className="text-[#98C379] font-bold">&apos;help&apos;</span> for a list of available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: rawCmd, output: response }]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIndex = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < cmdHistory.length) {
          setHistoryIndex(nextIndex);
          setInput(cmdHistory[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setInput('');
        }
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in font-mono">
      <div 
        className="w-full max-w-4xl h-[80vh] bg-[#181a1f] border-2 border-[#61AFEF] shadow-2xl flex flex-col overflow-hidden"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal Header Bar */}
        <div className="bg-[#282C33] border-b border-[#ABB2BF]/30 px-4 py-2.5 flex items-center justify-between select-none shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#E06C75] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#E5C07B] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#98C379] inline-block" />
            </div>
            <span className="text-white text-[13px] font-bold ml-2">
              ansh@christ-delhincr:~ (bash)
            </span>
          </div>

          <div className="flex items-center gap-3 text-[12px] text-[#ABB2BF]">
            <span className="hidden sm:inline">Press &apos;~&apos; or ESC to exit</span>
            <button
              onClick={onClose}
              className="text-white hover:text-[#61AFEF] text-[16px] font-bold cursor-pointer leading-none"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Terminal Output Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-[13px] sm:text-[14px]">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center gap-2 text-white">
                <span className="text-[#98C379] font-bold">ansh@christ-delhincr:~$</span>
                <span className="text-[#61AFEF] font-semibold">{item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}

          {/* Active Prompt Line */}
          <div className="flex items-center gap-2 text-white pt-2">
            <span className="text-[#98C379] font-bold shrink-0">ansh@christ-delhincr:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-white font-mono caret-[#61AFEF] text-[13px] sm:text-[14px]"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          <div ref={terminalEndRef} />
        </div>

        {/* Footer shortcuts */}
        <div className="bg-[#1e2125] border-t border-[#ABB2BF]/20 px-4 py-2 flex items-center justify-between text-[11px] text-[#ABB2BF] shrink-0">
          <div className="flex items-center gap-4">
            <span>Commands: <span className="text-white">help, whoami, skills, projects, research, resume</span></span>
          </div>
          <button
            onClick={() => handleCommand('help')}
            className="text-[#61AFEF] hover:underline cursor-pointer"
          >
            [ Quick Help ]
          </button>
        </div>
      </div>
    </div>
  );
};
