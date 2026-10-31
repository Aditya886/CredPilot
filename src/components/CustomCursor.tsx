import React, { useState, useEffect } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailer, setTrailer] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = !!target.closest(
          'button, a, input, select, textarea, [role="button"], label, .cursor-pointer, [data-interactive="true"]'
        );
        setIsHovered(isInteractive);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  useEffect(() => {
    let animId: number;
    const follow = () => {
      setTrailer((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.22,
        y: prev.y + (position.y - prev.y) * 0.22,
      }));
      animId = requestAnimationFrame(follow);
    };
    animId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animId);
  }, [position]);

  return (
    <>
      {/* Outer Glow Trailer Ring - Placed on the highest z-index so it never hides behind modals or headers */}
      <div
        className="fixed pointer-events-none rounded-full transition-transform duration-150 ease-out border-2 border-[#CCFF00] bg-[#CCFF00]/10 backdrop-blur-[2px] hidden md:block"
        style={{
          left: `${trailer.x}px`,
          top: `${trailer.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 2.2 : isHovered ? 1.85 : 1})`,
          width: '32px',
          height: '32px',
          zIndex: 999999,
          opacity: isVisible ? 1 : 0,
          boxShadow: isClicking
            ? '0 0 28px #CCFF00, 0 0 50px rgba(204, 255, 0, 0.6)'
            : isHovered
            ? '0 0 22px #CCFF00, inset 0 0 10px rgba(204, 255, 0, 0.4)'
            : '0 0 14px rgba(204, 255, 0, 0.7)',
        }}
      />
      {/* Inner Dot */}
      <div
        className="fixed pointer-events-none rounded-full transition-all duration-75 hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.6 : isHovered ? 1.2 : 1})`,
          width: '6px',
          height: '6px',
          backgroundColor: '#CCFF00',
          boxShadow: '0 0 8px #CCFF00',
          zIndex: 999999,
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
};
