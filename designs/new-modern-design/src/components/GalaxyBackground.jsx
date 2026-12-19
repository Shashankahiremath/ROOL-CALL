import React, { useEffect, useRef } from 'react';

export default function GalaxyBackground() {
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

    // Create 180 stars
    const starCount = Math.floor((width * height) / 8000);
    const stars = Array.from({ length: Math.max(120, Math.min(260, starCount)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.02 + 0.005,
      direction: Math.random() > 0.5 ? 1 : -1,
      color: ['#ffffff', '#e0e7ff', '#c7d2fe', '#a5f3fc', '#fbcfe8'][Math.floor(Math.random() * 5)]
    }));

    // Shooting stars / meteors
    let meteors = [];
    const spawnMeteor = () => {
      meteors.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.4,
        length: Math.random() * 80 + 50,
        speed: Math.random() * 6 + 7,
        angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
        alpha: 1
      });
    };

    let meteorTimer = setInterval(spawnMeteor, 5000);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep space base gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.5, height * 0.3, 50,
        width * 0.5, height * 0.5, Math.max(width, height)
      );
      bgGrad.addColorStop(0, '#0b0d1e');
      bgGrad.addColorStop(0.5, '#060713');
      bgGrad.addColorStop(1, '#030409');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Nebula 1 (Violet-Purple glow)
      const neb1 = ctx.createRadialGradient(
        width * 0.2, height * 0.25, 0,
        width * 0.2, height * 0.25, width * 0.45
      );
      neb1.addColorStop(0, 'rgba(124, 58, 237, 0.16)');
      neb1.addColorStop(0.5, 'rgba(99, 102, 241, 0.08)');
      neb1.addColorStop(1, 'transparent');
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, width, height);

      // Nebula 2 (Cyan-Blue glow)
      const neb2 = ctx.createRadialGradient(
        width * 0.8, height * 0.75, 0,
        width * 0.8, height * 0.75, width * 0.4
      );
      neb2.addColorStop(0, 'rgba(6, 182, 212, 0.14)');
      neb2.addColorStop(0.6, 'rgba(14, 165, 233, 0.05)');
      neb2.addColorStop(1, 'transparent');
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, width, height);

      // Nebula 3 (Magenta-Pink heart)
      const neb3 = ctx.createRadialGradient(
        width * 0.5, height * 0.6, 0,
        width * 0.5, height * 0.6, width * 0.35
      );
      neb3.addColorStop(0, 'rgba(236, 72, 153, 0.09)');
      neb3.addColorStop(1, 'transparent');
      ctx.fillStyle = neb3;
      ctx.fillRect(0, 0, width, height);

      // Draw and pulse stars
      stars.forEach(star => {
        star.alpha += star.speed * star.direction;
        if (star.alpha > 0.95) {
          star.alpha = 0.95;
          star.direction = -1;
        } else if (star.alpha < 0.15) {
          star.alpha = 0.15;
          star.direction = 1;
        }

        ctx.save();
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.shadowBlur = star.radius > 1 ? 6 : 0;
        ctx.shadowColor = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw and update meteors
      meteors = meteors.filter(m => m.alpha > 0);
      meteors.forEach(m => {
        ctx.save();
        ctx.strokeStyle = `rgba(165, 243, 252, ${m.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(
          m.x - Math.cos(m.angle) * m.length,
          m.y - Math.sin(m.angle) * m.length
        );
        ctx.stroke();
        ctx.restore();

        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.alpha -= 0.015;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(meteorTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-10 w-full h-full"
      style={{ background: '#05060f' }}
    />
  );
}
