'use client';

import { useEffect, useState } from 'react';

export default function ComicCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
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

  return (
    <div
      className="pointer-events-none fixed z-[9999] hidden lg:block"
      style={{ left: 0, top: 0 }}
    >
      {/* Outer circle */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 transition-[width,height,margin] duration-150 ease-out rounded-full border-2 border-comic-dark"
        style={{
          left: pos.x,
          top: pos.y,
          width: clicked ? '28px' : '36px',
          height: clicked ? '28px' : '36px',
          opacity: visible ? 1 : 0,
        }}
      />
      {/* Inner dot */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-75 ease-out rounded-full bg-comic-secondary"
        style={{
          left: pos.x,
          top: pos.y,
          width: '6px',
          height: '6px',
          opacity: visible ? 1 : 0,
        }}
      />
      {/* Halftone effect ring */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-comic-primary/50 animate-spin"
        style={{
          left: pos.x,
          top: pos.y,
          width: '48px',
          height: '48px',
          opacity: visible ? 1 : 0,
          animationDuration: '8s',
        }}
      />
    </div>
  );
}
