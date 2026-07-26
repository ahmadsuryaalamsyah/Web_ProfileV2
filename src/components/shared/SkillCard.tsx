'use client';

import { motion } from 'framer-motion';
import { Skill } from '@/types';
import { cn } from '@/lib/utils';

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateY: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{
        scale: 1.08,
        rotateY: 10,
        rotateX: -5,
        boxShadow: '0 15px 30px rgba(255, 212, 0, 0.3)',
      }}
      className={cn(
        'relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic p-4',
        'shadow-comic cursor-pointer select-none',
        'transition-colors duration-200'
      )}
      style={{ transformStyle: 'preserve-3d', perspective: '500px' }}
    >
      {/* Skill icon */}
      <div className="text-3xl mb-2">{skill.icon}</div>

      {/* Skill name */}
      <h4 className="font-comic text-sm md:text-base text-comic-dark dark:text-white tracking-wide">
        {skill.name}
      </h4>

      {/* Level bar */}
      <div className="mt-2 h-2 bg-comic-dark/10 dark:bg-white/10 rounded-full overflow-hidden border border-comic-dark/20">
        <motion.div
          className="h-full bg-comic-primary rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level * 10}%` }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 + 0.3, duration: 0.8, ease: 'easeOut' }}
          style={{
            boxShadow: '0 0 8px rgba(255, 212, 0, 0.5)',
          }}
        />
      </div>

      {/* Level number */}
      <p className="mt-1 text-xs font-comic text-comic-dark/50 dark:text-white/50 text-right">
        {skill.level}/10
      </p>

      {/* Halftone corner */}
      <div
        className="absolute top-2 right-2 w-4 h-4 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '3px 3px',
        }}
      />
    </motion.div>
  );
}
