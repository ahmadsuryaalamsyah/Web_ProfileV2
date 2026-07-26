'use client';

import { motion } from 'framer-motion';
import { Experience } from '@/types';
import { cn } from '@/lib/utils';
import { Briefcase } from 'lucide-react';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6, type: 'spring' }}
      whileHover={{ y: -5 }}
      className={cn(
        'relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg p-6',
        'shadow-comic-lg hover:shadow-comic-xl transition-shadow duration-300'
      )}
    >
      {/* Panel header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-comic-primary rounded-comic border-3 border-comic-dark flex items-center justify-center shadow-comic">
          <Briefcase className="w-6 h-6 text-comic-dark" />
        </div>
        <div>
          <h3 className="font-comic text-lg md:text-xl text-comic-dark dark:text-white tracking-wide">
            {experience.company}
          </h3>
          <p className="font-body text-sm text-comic-dark/60 dark:text-white/60">
            {experience.role} · {experience.period}
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="flex flex-wrap gap-2">
        {experience.highlights.map((highlight) => (
          <motion.span
            key={highlight}
            whileHover={{ scale: 1.1, rotate: -2 }}
            className={cn(
              'font-comic text-xs px-3 py-1.5 rounded-comic border-2 border-comic-dark',
              'bg-comic-primary/10 text-comic-dark dark:text-white dark:bg-comic-primary/5',
              'hover:bg-comic-primary hover:text-comic-dark transition-colors cursor-default'
            )}
          >
            {highlight}
          </motion.span>
        ))}
      </div>

      {/* Panel number */}
      <div className="absolute -top-4 -right-4 w-10 h-10 bg-comic-secondary text-white font-comic text-lg rounded-full border-3 border-comic-dark flex items-center justify-center shadow-comic rotate-12">
        {String(index + 1).padStart(2, '0')}
      </div>
    </motion.div>
  );
}
