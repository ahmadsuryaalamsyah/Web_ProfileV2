'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';
import { randomSoundEffect } from '@/lib/utils';

export default function SoundEffect() {
  const [effects, setEffects] = useState<Array<{ id: number; text: string; x: number; y: number }>>([]);
  const [nextId, setNextId] = useState(0);

  const spawnEffect = useCallback(
    (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Only spawn on interactive elements
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        const id = nextId;
        setNextId((n) => n + 1);
        setEffects((prev) => [
          ...prev.slice(-4),
          { id, text: randomSoundEffect(), x: e.clientX, y: e.clientY },
        ]);
        setTimeout(() => {
          setEffects((prev) => prev.filter((ef) => ef.id !== id));
        }, 1000);
      }
    },
    [nextId]
  );

  useEffect(() => {
    document.addEventListener('click', spawnEffect);
    return () => document.removeEventListener('click', spawnEffect);
  }, [spawnEffect]);

  return (
    <AnimatePresence>
      {effects.map((ef) => (
        <motion.div
          key={ef.id}
          initial={{ scale: 0, opacity: 1, x: ef.x - 40, y: ef.y - 40 }}
          animate={{ scale: 1.5, opacity: 0, y: ef.y - 120 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="fixed pointer-events-none z-[9998] font-comic text-4xl font-extrabold text-comic-secondary"
          style={{ left: 0, top: 0 }}
        >
          {ef.text}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
