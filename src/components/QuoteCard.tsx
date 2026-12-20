import React, { useState } from 'react';

interface QuoteItem {
  text: string;
  author: string;
  category: string;
}

export const QuoteCard: React.FC = () => {
  const quotes: QuoteItem[] = [
    {
      text: "Simplicity is prerequisite for reliability.",
      author: "- Edsger W. Dijkstra",
      category: "Systems & Architecture"
    },
    {
      text: "In God we trust. All others must bring data.",
      author: "- W. Edwards Deming",
      category: "Data & ML Science"
    },
    {
      text: "Talk is cheap. Show me the code.",
      author: "- Linus Torvalds",
      category: "Hacker Philosophy"
    },
    {
      text: "The question of whether machines can think is about as relevant as whether submarines can swim.",
      author: "- Edsger W. Dijkstra",
      category: "AI & Cognition"
    },
    {
      text: "The only truly secure system is one that is powered off, cast in concrete, and sealed in a lead-lined room.",
      author: "- Gene Spafford",
      category: "Cybersecurity"
    },
    {
      text: "Hardware eventually fails. Software eventually works.",
      author: "- Michael Hart",
      category: "Embedded & Systems"
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "- Martin Fowler",
      category: "Clean Code"
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "- John Johnson",
      category: "Engineering Methodology"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const current = quotes[currentIndex];

  return (
    <div className="flex flex-col items-center max-w-[800px] mx-auto w-full px-4 font-mono">
      <div className="relative border border-[#ABB2BF]/60 p-6 sm:p-8 w-full bg-[#0b0e14]/92 backdrop-blur-md transition-all duration-300">
        {/* Top quotation mark */}
        <div className="absolute -top-3.5 left-4 bg-[#0d1017] px-2 flex items-center gap-2">
          <img src="/assets/543dd.svg" alt="quote" className="w-[28px] h-[20px]" />
          <span className="text-[11px] text-[#61AFEF] uppercase tracking-wider">
            [{current.category}]
          </span>
        </div>

        {/* Quote text */}
        <p className="text-[18px] sm:text-[22px] md:text-[24px] font-medium text-white text-center leading-relaxed py-2">
          &ldquo;{current.text}&rdquo;
        </p>

        {/* Bottom quotation mark */}
        <div className="absolute -bottom-3.5 right-4 bg-[#0d1017] px-2">
          <img src="/assets/543dd.svg" alt="quote" className="w-[28px] h-[20px]" />
        </div>
      </div>

      {/* Author Bar with Cycle Action */}
      <div className="w-full flex items-center justify-between border-x border-b border-[#ABB2BF] p-3 sm:p-4 bg-[#181a1f]">
        <button
          onClick={nextQuote}
          className="text-[#61AFEF] hover:text-white text-[12px] flex items-center gap-1.5 transition-colors cursor-pointer border border-[#61AFEF]/40 px-2.5 py-1 hover:bg-[#61AFEF]/20"
          title="Cycle to next philosophical quote"
        >
          <span>↻</span>
          <span>Cycle Quote ({currentIndex + 1}/{quotes.length})</span>
        </button>

        <span className="text-[14px] sm:text-[16px] font-normal text-white">
          {current.author}
        </span>
      </div>
    </div>
  );
};
