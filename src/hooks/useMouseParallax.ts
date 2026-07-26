'use client';

import { useState, useEffect, useCallback } from 'react';

interface ParallaxValues {
  x: number;
  y: number;
}

export function useMouseParallax(intensity: number = 0.02): ParallaxValues {
  const [values, setValues] = useState<ParallaxValues>({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * intensity * 100;
      const y = (e.clientY / window.innerHeight - 0.5) * intensity * 100;
      setValues({ x, y });
    },
    [intensity]
  );

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return values;
}
