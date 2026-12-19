import React, { useEffect, useRef } from 'react';

export default function GalaxyBackground() {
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

    // Drifting cosmic nebula clouds
    const nebulae = [
      { x: width * 0.2, y: height * 0.25, vx: 0.22, vy: 0.14, r: 340, color: 'rgba(124, 58, 237, 0.22)' },
      { x: width * 0.8, y: height * 0.72, vx: -0.2, vy: -0.15, r: 320, color: 'rgba(6, 182, 212, 0.18)' },
      { x: width * 0.5, y: height * 0.52, vx: 0.14, vy: -0.18, r: 280, color: 'rgba(236, 72, 153, 0.12)' }
    ];

    // Parallax drifting stars
    const starCount = Math.floor((width * height) / 7000);
    const stars = Array.from({ length: Math.max(130, Math.min(260, starCount)) }, () => {
      const depth = Math.random() * 0.8 + 0.2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.5,
        alpha: Math.random() * 0.7 + 0.25,
        speed: Math.random() * 0.02 + 0.008,
        vx: -(0.12 + depth * 0.28),
        vy: 0.04 + depth * 0.1,
        direction: Math.random() > 0.5 ? 1 : -1,
        isSparkle: Math.random() > 0.88,
        color: ['#ffffff', '#e0e7ff', '#c7d2fe', '#a5f3fc', '#fbcfe8'][Math.floor(Math.random() * 5)]
      };
    });

    // Shooting meteors
    let meteors = [];
    const spawnMeteor = () => {
      if (document.hidden || prefersReducedMotion) return;
      meteors.push({
        x: Math.random() * width * 0.85,
        y: Math.random() * height * 0.45,
        length: Math.random() * 100 + 70,
        speed: Math.random() * 6 + 7.5,
        angle: Math.PI / 4 + (Math.random() * 0.18 - 0.09),
        alpha: 1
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
      // Deep space base
      ctx.fillStyle = '#05060f';
      ctx.fillRect(0, 0, width, height);

      // Drifting nebula clouds
      for (let i = 0; i < nebulae.length; i++) {
        const n = nebulae[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -150 || n.x > width + 150) n.vx *= -1;
          if (n.y < -150 || n.y > height + 150) n.vy *= -1;
        }
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        grad.addColorStop(0, n.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting & twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.x < -10) star.x = width + 10;
          if (star.y > height + 10) star.y = -10;

          star.alpha += star.speed * star.direction;
          if (star.alpha > 0.98) {
            star.alpha = 0.98;
            star.direction = -1;
          } else if (star.alpha < 0.2) {
            star.alpha = 0.2;
            star.direction = 1;
          }
        }

        if (star.isSparkle) {
          drawSparkle(star.x, star.y, star.radius * 2.8, star.color, star.alpha);
        } else {
          ctx.fillStyle = star.color;
          ctx.globalAlpha = star.alpha;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Glowing shooting meteors
      if (!prefersReducedMotion && meteors.length > 0) {
        meteors = meteors.filter(m => m.alpha > 0);
        for (let i = 0; i < meteors.length; i++) {
          const m = meteors[i];
          const tailX = m.x - Math.cos(m.angle) * m.length;
          const tailY = m.y - Math.sin(m.angle) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
          grad.addColorStop(0.3, `rgba(103, 232, 249, ${m.alpha * 0.85})`);
          grad.addColorStop(1, 'rgba(168, 85, 247, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          // Bright meteor head
          ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 2, 0, Math.PI * 2);
          ctx.fill();

          m.x += Math.cos(m.angle) * m.speed;
          m.y += Math.sin(m.angle) * m.speed;
          m.alpha -= 0.014;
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
    // Spawn an initial shooting star shortly after load, then every 2.8s
    const initialMeteorTimer = prefersReducedMotion ? null : setTimeout(spawnMeteor, 600);
    const meteorTimer = prefersReducedMotion ? null : setInterval(spawnMeteor, 2800);

    render();

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      if (initialMeteorTimer !== null) clearTimeout(initialMeteorTimer);
      if (meteorTimer !== null) clearInterval(meteorTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{ background: '#05060f' }}
    />
  );
}
