import React, { useEffect, useRef } from 'react';

interface LiquidGlassBackgroundProps {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  isDarkMode?: boolean;
}

export const LiquidGlassBackground: React.FC<LiquidGlassBackgroundProps> = ({
  primaryColor = '#06b6d4',
  secondaryColor = '#9333ea',
  accentColor = '#22d3ee',
  isDarkMode = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates
    let mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Liquid Blobs
    const blobs = [
      { x: width * 0.2, y: height * 0.3, radius: 280, vx: 0.8, vy: 0.5, color: primaryColor },
      { x: width * 0.8, y: height * 0.6, radius: 340, vx: -0.6, vy: -0.7, color: secondaryColor },
      { x: width * 0.5, y: height * 0.8, radius: 220, vx: 0.5, vy: -0.8, color: accentColor }
    ];

    const render = () => {
      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Background base
      if (isDarkMode) {
        ctx.fillStyle = '#050505';
      } else {
        ctx.fillStyle = '#f8fafc';
      }
      ctx.fillRect(0, 0, width, height);

      // Draw Blobs
      blobs.forEach((blob, index) => {
        blob.x += blob.vx;
        blob.y += blob.vy;

        // Bounce off edges
        if (blob.x < -100 || blob.x > width + 100) blob.vx *= -1;
        if (blob.y < -100 || blob.y > height + 100) blob.vy *= -1;

        // Attraction toward mouse slightly
        const dx = mouse.x - blob.x;
        const dy = mouse.y - blob.y;
        blob.x += dx * 0.003 * (index + 1);
        blob.y += dy * 0.003 * (index + 1);

        const gradient = ctx.createRadialGradient(
          blob.x, blob.y, 0,
          blob.x, blob.y, blob.radius
        );

        if (isDarkMode) {
          gradient.addColorStop(0, blob.color + '40'); // 25% opacity
          gradient.addColorStop(0.5, blob.color + '15');
          gradient.addColorStop(1, 'transparent');
        } else {
          gradient.addColorStop(0, blob.color + '25');
          gradient.addColorStop(0.6, blob.color + '08');
          gradient.addColorStop(1, 'transparent');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Mouse Aura Spotlight
      const mouseGrad = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, 250
      );
      if (isDarkMode) {
        mouseGrad.addColorStop(0, primaryColor + '20');
        mouseGrad.addColorStop(1, 'transparent');
      } else {
        mouseGrad.addColorStop(0, primaryColor + '15');
        mouseGrad.addColorStop(1, 'transparent');
      }

      ctx.fillStyle = mouseGrad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 250, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [primaryColor, secondaryColor, accentColor, isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      style={{ opacity: 0.85 }}
    />
  );
};
