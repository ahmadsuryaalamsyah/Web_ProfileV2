'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PanelWrapperProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'secondary' | 'accent';
  delay?: number;
}

const variantStyles = {
  default: 'bg-white border-comic-dark shadow-comic-lg',
  primary: 'bg-comic-primary/10 border-comic-primary shadow-comic-lg',
  secondary: 'bg-comic-secondary/5 border-comic-secondary shadow-comic-red',
  accent: 'bg-comic-accent/5 border-comic-accent shadow-comic-blue',
};

export default function PanelWrapper({
  children,
  className,
  variant = 'default',
  delay = 0,
}: PanelWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }}
      className={cn(
        'relative rounded-comic-lg border-3 p-6 md:p-8',
        variantStyles[variant],
        className
      )}
    >
      {/* Halftone corner accent */}
      <div
        className="absolute top-3 right-3 w-8 h-8 opacity-20 dark:opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '4px 4px',
        }}
      />
      {children}
    </motion.div>
  );
}
