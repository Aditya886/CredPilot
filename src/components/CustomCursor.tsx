import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const trailerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let trailerX = -100;
    let trailerY = -100;
    let isVisible = false;
    let isHovered = false;
    let isClicking = false;
    let animId: number;

    const updateTrailerStyles = () => {
      if (!trailerRef.current) return;
      const scale = isClicking ? 2.2 : isHovered ? 1.85 : 1;
      trailerRef.current.style.transform = `translate3d(${trailerX}px, ${trailerY}px, 0) translate(-50%, -50%) scale(${scale})`;
      if (isClicking) {
        trailerRef.current.style.boxShadow =
          '0 0 28px #CCFF00, 0 0 50px rgba(204, 255, 0, 0.6)';
      } else if (isHovered) {
        trailerRef.current.style.boxShadow =
          '0 0 22px #CCFF00, inset 0 0 10px rgba(204, 255, 0, 0.4)';
      } else {
        trailerRef.current.style.boxShadow = '0 0 14px rgba(204, 255, 0, 0.7)';
      }
    };

    const updateDotStyles = () => {
      if (!dotRef.current) return;
      const scale = isClicking ? 0.6 : isHovered ? 1.2 : 1;
      dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (trailerRef.current) trailerRef.current.style.opacity = '1';
      }

      updateDotStyles();

      // Check hover state on interactive targets
      const target = e.target as HTMLElement | null;
      const interactive = !!(
        target &&
        target.closest &&
        target.closest(
          'button, a, input, select, textarea, [role="button"], label, .cursor-pointer, [data-interactive="true"]'
        )
      );

      if (interactive !== isHovered) {
        isHovered = interactive;
        updateDotStyles();
        updateTrailerStyles();
      }
    };

    const handleMouseDown = () => {
      isClicking = true;
      updateDotStyles();
      updateTrailerStyles();
    };

    const handleMouseUp = () => {
      isClicking = false;
      updateDotStyles();
      updateTrailerStyles();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (trailerRef.current) trailerRef.current.style.opacity = '0';
    };

    const handleMouseEnter = () => {
      isVisible = true;
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (trailerRef.current) trailerRef.current.style.opacity = '1';
    };

    // Smooth physics lerp on RAF outside React render cycle
    const follow = () => {
      trailerX += (mouseX - trailerX) * 0.22;
      trailerY += (mouseY - trailerY) * 0.22;

      if (trailerRef.current && isVisible) {
        const scale = isClicking ? 2.2 : isHovered ? 1.85 : 1;
        trailerRef.current.style.transform = `translate3d(${trailerX}px, ${trailerY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      animId = requestAnimationFrame(follow);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });

    animId = requestAnimationFrame(follow);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <>
      {/* Outer Glow Trailer Ring - GPU accelerated translate3d, no backdrop blur thrashing */}
      <div
        ref={trailerRef}
        className="fixed top-0 left-0 pointer-events-none rounded-full border-2 border-[#CCFF00] bg-[#CCFF00]/15 hidden md:block will-change-transform"
        style={{
          width: '32px',
          height: '32px',
          zIndex: 999999,
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(1)',
          boxShadow: '0 0 14px rgba(204, 255, 0, 0.7)',
          transition: 'opacity 0.2s ease-out',
        }}
      />
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none rounded-full hidden md:block will-change-transform"
        style={{
          width: '6px',
          height: '6px',
          backgroundColor: '#CCFF00',
          boxShadow: '0 0 8px #CCFF00',
          zIndex: 999999,
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(1)',
          transition: 'opacity 0.15s ease-out',
        }}
      />
    </>
  );
};
