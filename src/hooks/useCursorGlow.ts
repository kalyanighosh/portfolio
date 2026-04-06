import { useEffect, useRef, useCallback } from 'react';

/**
 * Hook that creates a cursor-following glow effect.
 * - Smooth lerp-based following
 * - Intensity changes based on proximity to interactive elements
 * - Enhanced ease-out for fluid feel
 */
const useCursorGlow = () => {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const intensityRef = useRef(0.04);

  const animate = useCallback(function animateGlow() {
    const glow = glowRef.current;
    if (!glow) return;

    // Smooth lerp with enhanced ease-out
    const lerpFactor = 0.06;
    currentRef.current.x += (posRef.current.x - currentRef.current.x) * lerpFactor;
    currentRef.current.y += (posRef.current.y - currentRef.current.y) * lerpFactor;

    glow.style.left = `${currentRef.current.x}px`;
    glow.style.top = `${currentRef.current.y}px`;

    // Dynamic opacity based on intensity
    glow.style.background = `radial-gradient(circle, rgba(100, 255, 218, ${intensityRef.current}) 0%, transparent 70%)`;

    rafRef.current = requestAnimationFrame(animateGlow);
  }, []);

  useEffect(() => {
    // Create glow element
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    glowRef.current = glow;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      // Check proximity to interactive elements (buttons, cards, links)
      const target = e.target as HTMLElement;
      const isInteractive =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('.MuiChip-root') ||
        target.closest('.magnetic-btn');

      // Smoothly transition intensity
      const targetIntensity = isInteractive ? 0.08 : 0.04;
      intensityRef.current += (targetIntensity - intensityRef.current) * 0.1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    // Hide on mobile
    if (window.innerWidth < 768) {
      glow.style.display = 'none';
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeChild(glow);
    };
  }, [animate]);
};

export default useCursorGlow;
