import React, { useEffect, useRef } from 'react';

export default function RainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COUNT = window.innerWidth < 768 ? 200 : 450;
    
    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const drops = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      speed: 15 + Math.random() * 12,
      len: 20 + Math.random() * 15,
      opacity: 0.1 + Math.random() * 0.2,
      width: 0.6 + Math.random() * 1.0
    }));

    let animationFrameId: number;

    function drawRain() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drops.forEach(d => {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.speed * 0.14, d.y + d.len);
        ctx.strokeStyle = `rgba(180,225,240,${d.opacity})`;
        ctx.lineWidth = d.width;
        ctx.stroke();
        
        d.y += d.speed;
        d.x += d.speed * 0.14;
        
        if (d.y > canvas.height) {
          d.y = -d.len;
          d.x = Math.random() * canvas.width;
        }
        if (d.x > canvas.width) {
          d.x = 0;
          d.y = Math.random() * canvas.height;
        }
      });
      animationFrameId = requestAnimationFrame(drawRain);
    }

    const timeoutId = setTimeout(() => {
      if (canvas) canvas.style.opacity = '1';
    }, 800);

    drawRain();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-[3000ms] ease-in-out z-[6]"
    />
  );
}
