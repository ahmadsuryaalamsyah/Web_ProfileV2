'use client';

import { motion } from 'framer-motion';
import { Achievement } from '@/types';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
}

export default function AchievementCard({ achievement, index }: AchievementCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.05, rotate: 2 }}
      className={cn('relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic p-5', 'shadow-comic', 'hover:shadow-comic-lg hover:-translate-y-1 transition-all duration-300')}
    >
      {/* Lock/unlock indicator */}
      <div className="absolute -top-3 -right-3 w-8 h-8 bg-comic-primary rounded-full border-2 border-comic-dark flex items-center justify-center shadow-comic">
        <span className="text-xs">🔓</span>
      </div>

      {/* Icon */}
      <div className="text-4xl mb-3">{achievement.icon}</div>

      {/* Content */}
      <h4 className="font-comic text-base text-comic-dark dark:text-white mb-1 tracking-wide">{achievement.title}</h4>
      <p className="font-body text-xs text-comic-dark/60 dark:text-white/60 leading-relaxed mb-3">{achievement.description}</p>

      {/* Proof link */}
      {achievement.proofUrl && (
        <a
          href={achievement.proofUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-comic text-xs px-3 py-1.5 rounded-comic border-2 border-comic-dark bg-comic-secondary text-white hover:bg-comic-secondary/80 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Lihat Sertifikat
        </a>
      )}

      {/* Halftone pattern bottom */}
      <div
        className="absolute bottom-2 left-2 right-2 h-3 rounded-full opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '4px 4px',
        }}
      />
    </motion.div>
  );
}
