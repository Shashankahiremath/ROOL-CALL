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
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let animationFrameId = null;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Offscreen canvas caches static base gradient, grid lines, and dot matrix
    const staticGridLayer = document.createElement('canvas');
    const gridCtx = staticGridLayer.getContext('2d');

    const buildGridLayer = () => {
      staticGridLayer.width = width;
      staticGridLayer.height = height;
      if (!gridCtx) return;

      const gridSize = 48;
      gridCtx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      gridCtx.lineWidth = 1;
      gridCtx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        gridCtx.moveTo(x, 0);
        gridCtx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        gridCtx.moveTo(0, y);
        gridCtx.lineTo(width, y);
      }
      gridCtx.stroke();

      gridCtx.fillStyle = 'rgba(148, 163, 184, 0.08)';
      const dotSpacing = gridSize * 2;
      for (let x = 0; x < width; x += dotSpacing) {
        for (let y = 0; y < height; y += dotSpacing) {
          gridCtx.beginPath();
          gridCtx.arc(x, y, 1.2, 0, Math.PI * 2);
          gridCtx.fill();
        }
      }
    };

    // Cache base gradient
    const baseLayer = document.createElement('canvas');
    const baseCtx = baseLayer.getContext('2d');
    const buildBaseLayer = () => {
      baseLayer.width = width;
      baseLayer.height = height;
      if (!baseCtx) return;
      const baseGrad = baseCtx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#070a13');
      baseGrad.addColorStop(0.5, '#0b0f19');
      baseGrad.addColorStop(1, '#080c14');
      baseCtx.fillStyle = baseGrad;
      baseCtx.fillRect(0, 0, width, height);
    };

    buildBaseLayer();
    buildGridLayer();

    const orbs = [
      { x: width * 0.2, y: height * 0.25, vx: 0.3, vy: 0.2, r: 280, color: 'rgba(59, 130, 246, 0.12)' },
      { x: width * 0.8, y: height * 0.35, vx: -0.25, vy: 0.35, r: 320, color: 'rgba(99, 102, 241, 0.10)' },
      { x: width * 0.5, y: height * 0.8, vx: 0.2, vy: -0.25, r: 260, color: 'rgba(16, 185, 129, 0.08)' },
      { x: width * 0.85, y: height * 0.85, vx: -0.3, vy: -0.2, r: 240, color: 'rgba(14, 165, 233, 0.09)' },
    ];

    const drawFrame = () => {
      ctx.drawImage(baseLayer, 0, 0);

      for (let i = 0; i < orbs.length; i++) {
        const orb = orbs[i];
        if (!prefersReducedMotion) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
          if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;
        }

        const radGrad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        radGrad.addColorStop(0, orb.color);
        radGrad.addColorStop(1, 'transparent');

        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.drawImage(staticGridLayer, 0, 0);
    };

    const render = () => {
      if (document.hidden) {
        animationFrameId = null;
        return;
      }
      drawFrame();
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildBaseLayer();
      buildGridLayer();
      if (prefersReducedMotion || document.hidden) {
        drawFrame();
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && !prefersReducedMotion && animationFrameId === null) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    render();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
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
