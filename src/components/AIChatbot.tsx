import React, { useState, useRef, useEffect } from 'react';
import { generateAIResponse, ChatMessage } from '../utils/aiKnowledge';

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'ai',
      text: `👋 **Hi! I am CIPHER, Ansh Kathuria's AI Technical & Career Advisor.**\n\nI can analyze Ansh's credentials, **generate tailored Job Descriptions (JDs)** for specific roles, evaluate what positions match his profile, and break down his technical projects or anomaly detection research.\n\nClick any quick action button below or ask me anything directly!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: '👋 Introduce Ansh', query: 'Please introduce Ansh Kathuria and his background.' },
    { label: '📋 Generate General JD', query: 'Generate a general Job Description matching Ansh Kathuria\'s profile.' },
    { label: '🎯 What Roles Can Ansh Apply For?', query: 'What roles and job opportunities can Ansh apply for with his profile?' },
    { label: '🤖 ML Engineer JD', query: 'Generate a Job Description for a Junior Machine Learning Engineer role for Ansh.' },
    { label: '💻 MERN Developer JD', query: 'Generate a Job Description for a Full-Stack MERN Developer role for Ansh.' },
    { label: '🔬 Research Paper Summary', query: 'Tell me about Ansh\'s research paper on hardware anomaly detection in embedded devices.' },
    { label: '⚡ Systems & C JD', query: 'Generate a Job Description for a C Systems Programmer role for Ansh.' },
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await generateAIResponse(text, messages);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response.text,
        isJD: response.isJD,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: '⚠️ An error occurred while generating a response. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="border-2 border-[#61AFEF] bg-[#181a1f] hover:bg-[#61AFEF] text-white hover:text-[#181a1f] px-4 py-3 shadow-2xl flex items-center gap-3 transition-all duration-300 group cursor-pointer font-mono"
            title="Chat with CIPHER (AI Recruiter & Advisor)"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#98C379] animate-ping" />
            <span className="font-semibold text-[14px] tracking-wider">
              [ CIPHER AI ]
            </span>
            <span className="text-[12px] bg-[#61AFEF]/20 group-hover:bg-[#181a1f]/20 px-2 py-0.5 border border-[#61AFEF]">
              Ask me &gt;
            </span>
          </button>
        ) : null}
      </div>

      {/* Expandable Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-[94vw] sm:w-[480px] md:w-[520px] h-[620px] max-h-[85vh] bg-[#282C33] border-2 border-[#61AFEF] shadow-2xl z-50 flex flex-col font-mono text-[14px] animate-fade-in">
          {/* Terminal Title Bar */}
          <div className="bg-[#181a1f] border-b border-[#ABB2BF]/30 px-3 py-2.5 h-[46px] shrink-0 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#98C379]" />
              <span className="text-white font-bold text-[13px] tracking-wider">
                CIPHER // AI RECRUITER & ADVISOR
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMessages([messages[0]])}
                className="text-[#ABB2BF] hover:text-white text-[11px] px-2 py-0.5 border border-[#ABB2BF]/30 hover:border-white transition-colors cursor-pointer"
                title="Clear conversation"
              >
                Clear
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-[#61AFEF] text-[16px] font-bold px-1.5 cursor-pointer leading-none"
                title="Close Assistant"
              >
                ✕
              </button>
            </div>
          </div>



          {/* Quick Prompt Action Chips */}
          <div 
            className="bg-[#181a1f] border-b border-[#ABB2BF]/20 px-3 py-2 shrink-0 flex items-center gap-2 overflow-x-auto no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(p.query)}
                className="shrink-0 px-2.5 py-1 text-[11px] font-mono border border-[#61AFEF]/40 hover:border-[#61AFEF] text-[#ABB2BF] hover:text-white bg-[#282C33] hover:bg-[#61AFEF]/20 transition-all cursor-pointer whitespace-nowrap"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[#282C33]/95">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div className="flex items-center gap-2 mb-1 text-[11px] text-[#ABB2BF]/60 font-mono">
                  <span>{msg.sender === 'user' ? 'You' : 'CIPHER AI'}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                <div
                  className={`p-3.5 max-w-[94%] leading-relaxed break-words border ${
                    msg.sender === 'user'
                      ? 'bg-[#61AFEF]/15 text-white border-[#61AFEF]'
                      : 'bg-[#181a1f] text-[#ABB2BF] border-[#ABB2BF]/40'
                  }`}
                >
                  <FormatChatMessage text={msg.text} />

                  {/* Copy JD Button if the message is a Job Description */}
                  {msg.isJD && (
                    <div className="mt-3 pt-2 border-t border-[#ABB2BF]/20 flex justify-end">
                      <button
                        onClick={() => handleCopy(msg.text, msg.id)}
                        className="text-[12px] border border-[#61AFEF] text-[#61AFEF] hover:bg-[#61AFEF] hover:text-white px-2.5 py-1 transition-colors flex items-center gap-1.5 cursor-pointer font-mono"
                      >
                        <span>{copiedId === msg.id ? '✓ Copied to Clipboard!' : '📋 Copy Job Description'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-[#61AFEF] text-[12px] p-2 bg-[#181a1f] w-max border border-[#61AFEF]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#61AFEF] animate-ping" />
                <span>Analyzing profile & crafting response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-[#181a1f] border-t border-[#ABB2BF]/30 flex items-center gap-2"
          >
            <span className="text-[#61AFEF] font-bold">&gt;</span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. Make a JD for a DevOps Engineer, or what can Ansh apply for..."
              className="flex-1 bg-transparent text-white placeholder-[#ABB2BF]/50 text-[13px] focus:outline-none font-mono"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="border border-[#61AFEF] text-white hover:bg-[#61AFEF] hover:text-[#181a1f] px-3 py-1 text-[12px] font-bold transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer font-mono"
            >
              SEND &rarr;
            </button>
          </form>
        </div>
      )}
    </>
  );
};

// Formatter to render Markdown-style bold, headings, and bullet points inside chat bubbles
const FormatChatMessage: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');

  return (
    <div className="flex flex-col gap-1.5 text-[13px]">
      {lines.map((line, idx) => {
        // Heading level 3 (###)
        if (line.startsWith('### ')) {
          return (
            <h4 key={idx} className="text-white font-bold text-[15px] pt-1 text-[#61AFEF]">
              {line.replace('### ', '')}
            </h4>
          );
        }
        // Heading level 4 (####)
        if (line.startsWith('#### ')) {
          return (
            <h5 key={idx} className="text-white font-semibold text-[14px] pt-1">
              {line.replace('#### ', '')}
            </h5>
          );
        }
        // Bullet points (* or -)
        if (line.startsWith('* ') || line.startsWith('- ')) {
          const content = line.substring(2);
          return (
            <div key={idx} className="flex items-start gap-2 pl-2">
              <span className="text-[#61AFEF] font-bold mt-0.5 select-none">&gt;</span>
              <span>{parseBold(content)}</span>
            </div>
          );
        }
        // Numbered list (e.g. "1. ")
        if (/^\d+\.\s/.test(line)) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2">
              <span className="text-[#61AFEF] font-bold font-mono mt-0.5 select-none">
                {line.match(/^\d+\./)?.[0]}
              </span>
              <span>{parseBold(line.replace(/^\d+\.\s/, ''))}</span>
            </div>
          );
        }
        // Horizontal rule (---)
        if (line.trim() === '---') {
          return <div key={idx} className="h-px bg-[#ABB2BF]/20 my-1" />;
        }
        // Empty lines
        if (!line.trim()) {
          return <div key={idx} className="h-1" />;
        }

        return <p key={idx}>{parseBold(line)}</p>;
      })}
    </div>
  );
};

// Simple bold parser for **text**
function parseBold(str: string): React.ReactNode[] {
  const parts = str.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="text-white font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
