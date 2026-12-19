import React, { useEffect, useRef } from 'react';

/**
 * SupernovaBackground: Animated Pastel Nebula backdrop.
 * Features drifting pink/lavender/cyan aurora clouds, twinkling 4-point pastel sparkles,
 * and gentle pastel stardust streaks (without background dots).
 */
export default function SupernovaBackground() {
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

    const clouds = [
      { x: width * 0.18, y: height * 0.22, vx: 0.24, vy: 0.15, r: 300, color: 'rgba(244, 114, 182, 0.20)' },
      { x: width * 0.82, y: height * 0.28, vx: -0.2, vy: 0.22, r: 280, color: 'rgba(168, 85, 247, 0.16)' },
      { x: width * 0.72, y: height * 0.82, vx: -0.22, vy: -0.18, r: 310, color: 'rgba(34, 211, 238, 0.18)' },
      { x: width * 0.28, y: height * 0.78, vx: 0.18, vy: -0.16, r: 260, color: 'rgba(251, 191, 36, 0.12)' }
    ];

    const sparkleColors = ['#ec4899', '#a855f7', '#06b6d4', '#f59e0b'];
    const sparkles = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 5 + 3.5,
      alpha: Math.random() * 0.55 + 0.2,
      speed: Math.random() * 0.015 + 0.005,
      dir: Math.random() > 0.5 ? 1 : -1,
      driftY: -(Math.random() * 0.16 + 0.05),
      color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
    }));

    let ribbons = [];
    const spawnRibbon = () => {
      if (document.hidden || prefersReducedMotion) return;
      const palette = ['236, 72, 153', '168, 85, 247', '6, 182, 212'];
      ribbons.push({
        x: Math.random() * width * 0.75,
        y: Math.random() * height * 0.35,
        length: Math.random() * 80 + 55,
        speed: Math.random() * 5 + 5.5,
        angle: Math.PI / 4 + (Math.random() * 0.16 - 0.08),
        alpha: 0.75,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    };

    const drawSparkle = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - size);
      ctx.quadraticCurveTo(x, y, x + size, y);
      ctx.quadraticCurveTo(x, y, x, y + size);
      ctx.quadraticCurveTo(x, y, x - size, y);
      ctx.quadraticCurveTo(x, y, x, y - size);
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = () => {
      ctx.fillStyle = '#fdf2fa';
      ctx.fillRect(0, 0, width, height);

      // Drifting pastel nebula clouds
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        if (!prefersReducedMotion) {
          c.x += c.vx;
          c.y += c.vy;
          if (c.x < -120 || c.x > width + 120) c.vx *= -1;
          if (c.y < -120 || c.y > height + 120) c.vy *= -1;
        }
        const grad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
        grad.addColorStop(0, c.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Twinkling 4-point pastel sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const s = sparkles[i];
        if (!prefersReducedMotion) {
          s.alpha += s.speed * s.dir;
          if (s.alpha > 0.75) {
            s.alpha = 0.75;
            s.dir = -1;
          } else if (s.alpha < 0.15) {
            s.alpha = 0.15;
            s.dir = 1;
          }
          s.y += s.driftY;
          if (s.y < -12) {
            s.y = height + 12;
            s.x = Math.random() * width;
          }
        }
        drawSparkle(s.x, s.y, s.size, s.color, s.alpha);
      }

      // Pastel shooting stardust ribbons
      if (!prefersReducedMotion && ribbons.length > 0) {
        ribbons = ribbons.filter(r => r.alpha > 0);
        for (let i = 0; i < ribbons.length; i++) {
          const r = ribbons[i];
          ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(
            r.x - Math.cos(r.angle) * r.length,
            r.y - Math.sin(r.angle) * r.length
          );
          ctx.stroke();

          r.x += Math.cos(r.angle) * r.speed;
          r.y += Math.sin(r.angle) * r.speed;
          r.alpha -= 0.014;
        }
      }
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
    const ribbonTimer = prefersReducedMotion ? null : setInterval(spawnRibbon, 4600);

    render();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      if (ribbonTimer !== null) clearInterval(ribbonTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{ background: '#fdf2fa' }}
    />
  );
}
