import React, { useEffect, useRef } from 'react';

/**
 * ModernBackground: Sleek, high-contrast, modern tech studio ambient background
 * Features interactive ambient glowing orbs, subtle geometric tech grid, and clean mesh gradient.
 */
export default function ModernBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Ambient floating light spheres
    const orbs = [
      { x: width * 0.2, y: height * 0.25, vx: 0.3, vy: 0.2, r: 280, color: 'rgba(59, 130, 246, 0.12)' }, // Blue
      { x: width * 0.8, y: height * 0.35, vx: -0.25, vy: 0.35, r: 320, color: 'rgba(99, 102, 241, 0.10)' }, // Indigo
      { x: width * 0.5, y: height * 0.8, vx: 0.2, vy: -0.25, r: 260, color: 'rgba(16, 185, 129, 0.08)' }, // Emerald
      { x: width * 0.85, y: height * 0.85, vx: -0.3, vy: -0.2, r: 240, color: 'rgba(14, 165, 233, 0.09)' }, // Cyan
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep clean studio base gradient
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#070a13');
      baseGrad.addColorStop(0.5, '#0b0f19');
      baseGrad.addColorStop(1, '#080c14');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw floating ambient glow orbs
      orbs.forEach(orb => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
        if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

        const radGrad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        radGrad.addColorStop(0, orb.color);
        radGrad.addColorStop(1, 'transparent');

        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw subtle modern geometric grid pattern
      const gridSize = 48;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Subtle modern tech dot matrix accents at grid intersections
      ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
      const dotSpacing = gridSize * 2;
      for (let x = 0; x < width; x += dotSpacing) {
        for (let y = 0; y < height; y += dotSpacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Top subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#070a13]/70 pointer-events-none" />
    </div>
  );
}
