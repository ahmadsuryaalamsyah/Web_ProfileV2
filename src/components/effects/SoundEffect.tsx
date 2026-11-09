'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';

const playfulEmojis = ['✨', '✦', '💖', '🚀', '⚡', '★', '👾'];

export default function SoundEffect() {
  const [particles, setParticles] = useState<Array<{ id: number; symbol: string; x: number; y: number }>>([]);
  const [nextId, setNextId] = useState(0);

  const spawnParticle = useCallback(
    (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Only spawn on interactive clickable buttons / links
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        const id = nextId;
        setNextId((n) => n + 1);
        const symbol = playfulEmojis[Math.floor(Math.random() * playfulEmojis.length)];
        setParticles((prev) => [
          ...prev.slice(-3),
          { id, symbol, x: e.clientX, y: e.clientY },
        ]);
        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== id));
        }, 800);
      }
    },
    [nextId]
  );

  useEffect(() => {
    document.addEventListener('click', spawnParticle);
    return () => document.removeEventListener('click', spawnParticle);
  }, [spawnParticle]);

  return (
    <AnimatePresence>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ scale: 0.5, opacity: 1, x: p.x - 12, y: p.y - 12 }}
          animate={{ scale: 1.4, opacity: 0, y: p.y - 45 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="fixed pointer-events-none z-[9998] text-xl select-none"
          style={{ left: 0, top: 0 }}
        >
          {p.symbol}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
