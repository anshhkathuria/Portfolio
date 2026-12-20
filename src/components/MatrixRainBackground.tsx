import React, { useEffect, useRef } from 'react';

export const MatrixRainBackground: React.FC<{ opacity?: number }> = ({ opacity = 0.7 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*<>/+=-';
    const fontSize = 14;
    const colStep = 18; // Spacing between columns
    const rowStep = 20; // Spacing between rows

    let grid: { char: string; color: string; mutateRate: number }[] = [];
    let cols = 0;
    let rows = 0;

    // Darker, subdued color palette for a stealth hacker look
    const darkColors = [
      '#3D6B45', // Darkened cyber green
      '#2D5235', // Deep muted green
      '#2F5475', // Darkened slate blue
      '#3A648C', // Deep One Dark blue
      '#444B58', // Dark terminal gray
      '#25432B', // Very dark forest green
    ];

    const initGrid = () => {
      cols = Math.max(1, Math.floor(width / colStep));
      rows = Math.max(1, Math.floor(height / rowStep));
      const totalCells = cols * rows;

      grid = Array.from({ length: totalCells }, () => ({
        char: chars[Math.floor(Math.random() * chars.length)],
        color: darkColors[Math.floor(Math.random() * darkColors.length)],
        mutateRate: 0.04 + Math.random() * 0.12, // Individual mutation frequency
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.clientWidth || 340;
      height = canvas.height = parent.clientHeight || 450;
      initGrid();
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    let lastTime = 0;
    const fps = 24; // Smooth switching speed
    const interval = 1000 / fps;

    const render = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(render);

      const delta = currentTime - lastTime;
      if (delta < interval) return;
      lastTime = currentTime - (delta % interval);

      // Transparent clear — strictly no background fill
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (idx >= grid.length) break;

          const cell = grid[idx];

          // Switch character in place based on its mutation rate
          if (Math.random() < cell.mutateRate) {
            cell.char = chars[Math.floor(Math.random() * chars.length)];
            // Occasionally switch between dark green and dark blue
            if (Math.random() > 0.6) {
              cell.color = darkColors[Math.floor(Math.random() * darkColors.length)];
            }
          }

          ctx.fillStyle = cell.color;
          ctx.fillText(cell.char, c * colStep + 4, (r + 1) * rowStep - 4);
          idx++;
        }
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
    />
  );
};
