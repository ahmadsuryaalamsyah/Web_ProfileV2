'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface TimelineItemProps {
  children: ReactNode;
  index: number;
  isLast?: boolean;
}

export default function TimelineItem({ children, index, isLast = false }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative pl-10 md:pl-12 pb-10"
    >
      {/* Timeline vertical line */}
      {!isLast && (
        <div className="absolute left-[11px] md:left-[15px] top-8 bottom-0 w-1 bg-comic-dark dark:bg-comic-primary border-r border-comic-dark/20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 8px, currentColor 8px, currentColor 10px)',
            backgroundSize: '100% 10px',
            opacity: 0.3,
          }}
        />
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 md:left-0 top-1 w-6 h-6 md:w-8 md:h-8 bg-comic-primary rounded-full border-3 border-comic-dark shadow-comic z-10 flex items-center justify-center">
        <div className="w-2 h-2 md:w-3 md:h-3 bg-comic-dark rounded-full" />
      </div>

      {/* Content */}
      <div className="relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg p-5 shadow-comic">
        {children}
        {/* Panel fold corner */}
        <div className="absolute top-2 right-2 w-3 h-3 bg-comic-primary rotate-45 border-l border-t border-comic-dark opacity-50" />
      </div>
    </motion.div>
  );
}
