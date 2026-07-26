'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ComicExplosionProps {
  className?: string;
  size?: number;
  color?: string;
  children?: React.ReactNode;
}

export default function ComicExplosion({
  className,
  size = 80,
  color = '#FFD400',
  children,
}: ComicExplosionProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      {/* Starburst shape using CSS */}
      <div
        className="absolute inset-0 animate-[spin_20s_linear_infinite]"
        style={{
          background: `conic-gradient(from 0deg, ${color} 0deg, transparent 30deg, ${color} 60deg, transparent 90deg, ${color} 120deg, transparent 150deg, ${color} 180deg, transparent 210deg, ${color} 240deg, transparent 270deg, ${color} 300deg, transparent 330deg, ${color} 360deg)`,
          clipPath:
            'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
          opacity: 0.3,
        }}
      />
      {children}
    </motion.div>
  );
}
