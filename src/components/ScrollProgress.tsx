import { useEffect, useRef, useCallback } from 'react';

/**
 * Thin gradient progress bar at the very top of the viewport.
 * Uses direct DOM manipulation for zero re-renders (scroll perf).
 */
const ScrollProgress: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!barRef.current) return;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
    barRef.current.style.transform = `scaleX(${Math.min(progress, 1)})`;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return <div ref={barRef} className="scroll-progress" />;
};

export default ScrollProgress;
