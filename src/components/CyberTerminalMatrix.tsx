import React, { useEffect, useRef, useState } from 'react';

export const CyberTerminalMatrix: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Decryption lines that cycle with decoding scrambled text
  const cipherMessages = [
    { prefix: '[INIT]', text: 'KERNEL_TELEMETRY_LOADED :: 0x7FFE90', color: 'text-[#98C379]' },
    { prefix: '[TARGET]', text: 'EDGE_EMBEDDED_DEVICE // ML_ANOMALY', color: 'text-[#61AFEF]' },
    { prefix: '[CIPHER]', text: 'AES-256-GCM / SHA-512 KEY_EXCHANGE', color: 'text-[#E5C07B]' },
    { prefix: '[STATUS]', text: 'OPERATING_DRIFT: MONITORED [PASS]', color: 'text-[#98C379]' },
    { prefix: '[DEGREE]', text: 'UPES_BCA -> CHRIST_UNIV_MCA [VERIFIED]', color: 'text-[#61AFEF]' },
    { prefix: '[STACK]', text: 'MERN + PYTHON + C + DOCKER_K8S', color: 'text-[#ABB2BF]' },
    { prefix: '[SECURITY]', text: 'HARDWARE_ANOMALY_DETECTOR [ACTIVE]', color: 'text-[#98C379]' },
    { prefix: '[OUTPUT]', text: '"Resilient systems require secure foundations."', color: 'text-[#E5C07B]' },
  ];

  const [activeLines, setActiveLines] = useState<string[]>([]);
  const [currentDecodingLine, setCurrentDecodingLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);

  // Background Matrix Rain Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 340);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const chars = '0123456789ABCDEF<>/*&%$#@!?~{}[]';
    const fontSize = 13;
    const columns = Math.floor(width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const render = () => {
      ctx.fillStyle = 'rgba(10, 14, 20, 0.15)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#98C379';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Alternate some characters in Cyan/Blue for One Dark harmony
        if (Math.random() > 0.85) {
          ctx.fillStyle = '#61AFEF';
        } else {
          ctx.fillStyle = '#98C379';
        }

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Text Decoding / Scrambling effect loop
  useEffect(() => {
    const target = cipherMessages[lineIndex];
    const fullText = `${target.prefix} ${target.text}`;
    const chars = '!@#$%^&*()_+~`|}{[]:;?><,./-=0123456789';
    let iteration = 0;

    const interval = setInterval(() => {
      const scrambled = fullText
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration) {
            return fullText[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      setCurrentDecodingLine(scrambled);

      if (iteration >= fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          setActiveLines((prev) => {
            const next = [...prev, fullText];
            return next.length > 7 ? next.slice(1) : next;
          });
          setCurrentDecodingLine('');
          setLineIndex((prev) => (prev + 1) % cipherMessages.length);
        }, 600);
      }

      iteration += 1 / 2;
    }, 35);

    return () => clearInterval(interval);
  }, [lineIndex]);

  return (
    <div className="relative w-full rounded-sm border-2 border-[#61AFEF]/40 bg-[#0d1117] shadow-2xl overflow-hidden font-mono group hover:border-[#61AFEF] transition-all duration-300">
      {/* Terminal Title Bar */}
      <div className="bg-[#161b22] border-b border-[#ABB2BF]/20 px-3.5 py-2.5 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#98C379]" />
          </div>
          <span className="text-[#ABB2BF] text-[12px] font-semibold ml-2">
            ansh@sec-matrix:~# cipher-stream
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          <span className="w-2 h-2 rounded-full bg-[#98C379] animate-ping" />
          <span className="text-[#98C379] font-bold tracking-wider">[ LIVE DECODING ]</span>
        </div>
      </div>

      {/* Terminal Display with Matrix Background */}
      <div className="relative h-[320px] p-4 overflow-hidden flex flex-col justify-between">
        {/* Falling Matrix Rain in Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        />

        {/* Scanline CRT overlay */}
        <div 
          className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-40"
        />

        {/* Decrypted Foreground Stream */}
        <div className="relative z-10 flex flex-col gap-1.5 text-[12px] leading-relaxed select-none">
          {activeLines.map((line, idx) => {
            const isBlue = line.includes('CHRIST') || line.includes('TARGET');
            const isYellow = line.includes('CIPHER') || line.includes('"Resilient');
            return (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-[#98C379]/70">&gt;</span>
                <span
                  className={
                    isBlue
                      ? 'text-[#61AFEF]'
                      : isYellow
                      ? 'text-[#E5C07B]'
                      : 'text-[#98C379]'
                  }
                >
                  {line}
                </span>
              </div>
            );
          })}

          {currentDecodingLine && (
            <div className="flex items-center gap-2">
              <span className="text-[#61AFEF]">&gt;</span>
              <span className="text-white bg-[#61AFEF]/20 px-1 font-bold">
                {currentDecodingLine}
              </span>
              <span className="inline-block w-2 h-3.5 bg-[#98C379] animate-pulse" />
            </div>
          )}
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="relative z-10 pt-2 border-t border-[#ABB2BF]/20 flex items-center justify-between text-[11px] text-[#ABB2BF]/70 select-none">
          <div className="flex items-center gap-3">
            <span>MEM: 0x7FFE</span>
            <span>SEC: ENCRYPTED</span>
            <span className="text-[#98C379]">SYS: NORMAL</span>
          </div>
          <span className="text-[#61AFEF] font-bold">SHA-256</span>
        </div>
      </div>
    </div>
  );
};
