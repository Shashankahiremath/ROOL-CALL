import React, { useEffect, useRef } from 'react';

/**
 * CosmicPopBackground: Animated Neo-Galaxy backdrop.
 * Features drifting purple/cyan space glow, twinkling 4-point star sparkles,
 * floating orbital rings, and neon comet streaks (without background dots).
 */
export default function CosmicPopBackground() {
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

    const bgLayer = document.createElement('canvas');
    const bgCtx = bgLayer.getContext('2d');

    const buildStaticLayer = () => {
      bgLayer.width = width;
      bgLayer.height = height;
      if (!bgCtx) return;

      bgCtx.fillStyle = '#090b1a';
      bgCtx.fillRect(0, 0, width, height);

      const g1 = bgCtx.createRadialGradient(
        width * 0.16, height * 0.2, 0,
        width * 0.16, height * 0.2, Math.max(width, height) * 0.45
      );
      g1.addColorStop(0, 'rgba(168, 85, 247, 0.24)');
      g1.addColorStop(0.55, 'rgba(99, 102, 241, 0.08)');
      g1.addColorStop(1, 'transparent');
      bgCtx.fillStyle = g1;
      bgCtx.fillRect(0, 0, width, height);

      const g2 = bgCtx.createRadialGradient(
        width * 0.85, height * 0.8, 0,
        width * 0.85, height * 0.8, Math.max(width, height) * 0.42
      );
      g2.addColorStop(0, 'rgba(34, 211, 238, 0.20)');
      g2.addColorStop(0.6, 'rgba(6, 182, 212, 0.06)');
      g2.addColorStop(1, 'transparent');
      bgCtx.fillStyle = g2;
      bgCtx.fillRect(0, 0, width, height);
    };

    buildStaticLayer();

    // 4-point crisp star sparkles (no grid dots)
    const sparkleColors = ['#22d3ee', '#a855f7', '#f472b6', '#fde047', '#e0e7ff'];
    const sparkles = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 5 + 3,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.018 + 0.006,
      dir: Math.random() > 0.5 ? 1 : -1,
      driftY: -(Math.random() * 0.18 + 0.06),
      color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
    }));

    // Floating Neo-Brutal orbital rings
    const rings = [
      { x: width * 0.22, y: height * 0.72, r: 46, vx: 0.15, vy: -0.1, rot: 0, vRot: 0.004, color: 'rgba(34, 211, 238, 0.22)' },
      { x: width * 0.78, y: height * 0.24, r: 62, vx: -0.12, vy: 0.12, rot: 0.8, vRot: -0.003, color: 'rgba(168, 85, 247, 0.24)' },
      { x: width * 0.52, y: height * 0.15, r: 32, vx: 0.1, vy: 0.08, rot: 1.4, vRot: 0.005, color: 'rgba(244, 114, 182, 0.20)' }
    ];

    // Neon comet streaks
    let comets = [];
    const spawnComet = () => {
      if (document.hidden || prefersReducedMotion) return;
      const isCyan = Math.random() > 0.45;
      comets.push({
        x: Math.random() * width * 0.75,
        y: Math.random() * height * 0.35,
        length: Math.random() * 90 + 60,
        speed: Math.random() * 6 + 7,
        angle: Math.PI / 4 + (Math.random() * 0.16 - 0.08),
        alpha: 0.95,
        color: isCyan ? '34, 211, 238' : '244, 114, 182'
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
      ctx.drawImage(bgLayer, 0, 0);

      // Draw floating cosmic rings
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        if (!prefersReducedMotion) {
          ring.x += ring.vx;
          ring.y += ring.vy;
          ring.rot += ring.vRot;
          if (ring.x < -80 || ring.x > width + 80) ring.vx *= -1;
          if (ring.y < -80 || ring.y > height + 80) ring.vy *= -1;
        }
        ctx.save();
        ctx.translate(ring.x, ring.y);
        ctx.rotate(ring.rot);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.r, ring.r * 0.38, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw 4-point sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const s = sparkles[i];
        if (!prefersReducedMotion) {
          s.alpha += s.speed * s.dir;
          if (s.alpha > 0.9) {
            s.alpha = 0.9;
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

      // Draw comets
      if (!prefersReducedMotion && comets.length > 0) {
        comets = comets.filter(c => c.alpha > 0);
        for (let i = 0; i < comets.length; i++) {
          const c = comets[i];
          ctx.strokeStyle = `rgba(${c.color}, ${c.alpha})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(
            c.x - Math.cos(c.angle) * c.length,
            c.y - Math.sin(c.angle) * c.length
          );
          ctx.stroke();

          c.x += Math.cos(c.angle) * c.speed;
          c.y += Math.sin(c.angle) * c.speed;
          c.alpha -= 0.016;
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
      buildStaticLayer();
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
    const cometTimer = prefersReducedMotion ? null : setInterval(spawnComet, 4200);

    render();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      if (cometTimer !== null) clearInterval(cometTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{ background: '#090b1a' }}
    />
  );
}
