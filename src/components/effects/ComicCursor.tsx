'use client';

import { useEffect, useState } from 'react';

export default function ComicCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Only enable on desktop with fine pointer
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.classList.contains('cursor-pointer') ||
          target.classList.contains('cursor-grab'))
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);
    const down = () => setClicked(true);
    const up = () => setClicked(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    document.addEventListener('mousedown', down);
    document.addEventListener('mouseup', up);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
      document.removeEventListener('mousedown', down);
      document.removeEventListener('mouseup', up);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed z-[9999] hidden lg:block" style={{ left: 0, top: 0 }}>
      {/* Outer interactive ring */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple-500/80 transition-all duration-100 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: clicked ? '32px' : isPointer ? '48px' : '36px',
          height: clicked ? '32px' : isPointer ? '48px' : '36px',
          backgroundColor: isPointer ? 'rgba(196, 181, 253, 0.15)' : 'transparent',
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Inner precise dot */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600 transition-all duration-75 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: clicked ? '8px' : isPointer ? '6px' : '6px',
          height: clicked ? '8px' : isPointer ? '6px' : '6px',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  );
}
