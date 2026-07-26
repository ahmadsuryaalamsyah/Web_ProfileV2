'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SpeechBubbleProps {
  children: ReactNode;
  className?: string;
  direction?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export default function SpeechBubble({
  children,
  className,
  direction = 'left',
  size = 'md',
  animate = true,
}: SpeechBubbleProps) {
  const sizeClasses = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-4',
    lg: 'text-lg px-8 py-6',
  };

  const tailPosition = direction === 'left' ? 'left-6' : 'right-6';

  return (
    <motion.div
      initial={animate ? { scale: 0, opacity: 0 } : undefined}
      whileInView={animate ? { scale: 1, opacity: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={cn(
        'relative bg-white border-3 border-comic-dark rounded-comic-lg shadow-comic-lg font-speech',
        sizeClasses[size],
        className
      )}
    >
      {children}
      {/* Speech bubble tail */}
      <div
        className={cn(
          'absolute -bottom-3 w-6 h-6 bg-white border-r-3 border-b-3 border-comic-dark rotate-45',
          tailPosition
        )}
      />
    </motion.div>
  );
}
