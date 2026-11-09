'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';
import { motion } from 'framer-motion';

export default function ReadingProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1.5 bg-transparent pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500"
        style={{
          scaleX: progress,
          transformOrigin: 'left',
          boxShadow: '0 0 10px rgba(167, 139, 250, 0.5)',
        }}
      />
    </div>
  );
}
