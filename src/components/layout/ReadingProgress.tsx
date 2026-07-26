'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';
import { motion } from 'framer-motion';

export default function ReadingProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1.5 bg-transparent">
      <motion.div
        className="h-full"
        style={{
          background:
            'repeating-linear-gradient(90deg, #FFD400 0px, #FF4D4D 4px, #FFD400 8px)',
          scaleX: progress,
          transformOrigin: 'left',
          boxShadow: '0 0 10px rgba(255, 212, 0, 0.5)',
        }}
      />
      {/* Comic page number */}
      <div
        className="absolute top-2 right-4 font-comic text-xs text-comic-dark/50 dark:text-white/50 bg-white/80 dark:bg-comic-dark/80 px-2 py-0.5 rounded-comic border border-comic-dark/20"
        aria-hidden="true"
      >
        Page {Math.floor(progress * 100)}%
      </div>
    </div>
  );
}
