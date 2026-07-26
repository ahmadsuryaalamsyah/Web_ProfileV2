'use client';

import { cn } from '@/lib/utils';

interface HalftoneBackgroundProps {
  className?: string;
  variant?: 'dots' | 'stripes' | 'grid';
  opacity?: number;
}

export default function HalftoneBackground({
  className,
  variant = 'dots',
  opacity = 0.05,
}: HalftoneBackgroundProps) {
  const patterns = {
    dots: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
    stripes: `repeating-linear-gradient(45deg, currentColor, currentColor 2px, transparent 2px, transparent 8px)`,
    grid: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
  };

  return (
    <div
      className={cn('absolute inset-0 pointer-events-none', className)}
      style={{
        backgroundImage: patterns[variant],
        backgroundSize: variant === 'dots' ? '16px 16px' : '24px 24px',
        opacity,
      }}
      aria-hidden="true"
    />
  );
}
