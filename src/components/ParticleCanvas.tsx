import { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  baseOpacity: number;
  hue: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

/**
 * Full-screen animated particle canvas with:
 * - Interactive mouse attraction/repulsion
 * - Click-to-burst particle spawning
 * - Subtle twinkling opacity pulses
 * - Brighter constellation lines near cursor
 */
const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);
  const burstParticlesRef = useRef<Particle[]>([]);

  const createParticle = useCallback(
    (x: number, y: number, isBurst = false): Particle => ({
      x,
      y,
      size: isBurst ? Math.random() * 2.5 + 1 : Math.random() * 1.8 + 0.3,
      speedX: isBurst
        ? (Math.random() - 0.5) * 4
        : (Math.random() - 0.5) * 0.3,
      speedY: isBurst
        ? (Math.random() - 0.5) * 4
        : (Math.random() - 0.5) * 0.3,
      opacity: isBurst ? 0.9 : Math.random() * 0.6 + 0.1,
      baseOpacity: isBurst ? 0.9 : Math.random() * 0.6 + 0.1,
      hue: Math.random() * 40 + 160, // teal-cyan range
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
    }),
    []
  );

  const initParticles = useCallback(
    (width: number, height: number) => {
      const count = Math.min(Math.floor((width * height) / 12000), 120);
      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        particles.push(
          createParticle(Math.random() * width, Math.random() * height)
        );
      }
      particlesRef.current = particles;
    },
    [createParticle]
  );

  const animate = useCallback(function animateCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    timeRef.current += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const particles = particlesRef.current;
    const burstParticles = burstParticlesRef.current;
    const mouse = mouseRef.current;

    // Process main particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Update position
      p.x += p.speedX;
      p.y += p.speedY;

      // Wrap around edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Twinkling — subtle opacity oscillation
      p.opacity =
        p.baseOpacity +
        Math.sin(timeRef.current * p.twinkleSpeed + p.twinklePhase) *
          p.baseOpacity *
          0.4;

      // Mouse interaction — gentle attraction within 250px, repulsion within 80px
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80) {
        // Repulsion close to cursor
        const force = (80 - dist) / 80;
        p.x += dx * force * 0.03;
        p.y += dy * force * 0.03;
      } else if (dist < 250) {
        // Gentle attraction at medium distance
        const force = (250 - dist) / 250;
        p.x -= dx * force * 0.003;
        p.y -= dy * force * 0.003;
      }

      // Draw particle with glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
      ctx.fill();

      // Draw connections — brighter near cursor
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const ddx = p.x - p2.x;
        const ddy = p.y - p2.y;
        const d = Math.sqrt(ddx * ddx + ddy * ddy);
        if (d < 100) {
          // Check if connection is near cursor
          const midX = (p.x + p2.x) / 2;
          const midY = (p.y + p2.y) / 2;
          const cursorDist = Math.sqrt(
            (midX - mouse.x) ** 2 + (midY - mouse.y) ** 2
          );
          const cursorBoost = cursorDist < 200 ? 0.12 * (1 - cursorDist / 200) : 0;
          const baseAlpha = 0.06 * (1 - d / 100);

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `hsla(175, 70%, 60%, ${baseAlpha + cursorBoost})`;
          ctx.lineWidth = 0.4 + cursorBoost * 2;
          ctx.stroke();
        }
      }
    }

    // Process burst particles (temporary, fade out and shrink)
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const bp = burstParticles[i];
      bp.x += bp.speedX;
      bp.y += bp.speedY;
      bp.speedX *= 0.96;
      bp.speedY *= 0.96;
      bp.opacity -= 0.015;
      bp.size *= 0.98;

      if (bp.opacity <= 0 || bp.size < 0.1) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(bp.x, bp.y, bp.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${bp.hue}, 90%, 75%, ${bp.opacity})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = 'rgba(100, 255, 218, 0.5)';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    animationRef.current = requestAnimationFrame(animateCanvas);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    // Click to spawn burst particles
    const handleClick = (e: MouseEvent) => {
      const burstCount = 12;
      for (let i = 0; i < burstCount; i++) {
        burstParticlesRef.current.push(
          createParticle(e.clientX, e.clientY, true)
        );
      }
    };

    resize();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [initParticles, animate, createParticle]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default ParticleCanvas;
