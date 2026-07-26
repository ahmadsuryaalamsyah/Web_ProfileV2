'use client';

import { motion } from 'framer-motion';
import { Certificate } from '@/types';
import { cn } from '@/lib/utils';
import { FileText, Calendar, Building2 } from 'lucide-react';
import Image from 'next/image';

interface BadgeCardProps {
  certificate: Certificate;
  index: number;
}

export default function BadgeCard({ certificate, index }: BadgeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      className="group relative"
    >
      {/* Shadow */}
      <div
        className="absolute inset-0 rounded-comic translate-x-2 translate-y-2"
        style={{
          background: 'repeating-linear-gradient(-45deg, #FFD400, #FFD400 3px, #1A1A1A 3px, #1A1A1A 6px)',
          opacity: 0.25,
        }}
      />

      {/* Card */}
      <motion.div
        whileHover={{ y: -4 }}
        className={cn(
          'relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic overflow-hidden',
          'shadow-comic transition-shadow duration-300',
          'hover:shadow-comic-lg'
        )}
      >
        <div className="flex flex-col sm:flex-row">
          {/* Left: Certificate image */}
          <div className="relative sm:w-[45%] h-40 sm:h-auto sm:min-h-[180px] border-b-2 sm:border-b-0 sm:border-r-2 border-comic-dark bg-gray-100 dark:bg-comic-dark/60 flex-shrink-0 overflow-hidden">
            {certificate.image ? (
              <Image
                src={certificate.image}
                alt={certificate.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, 22vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="w-12 h-12 text-comic-dark/20 dark:text-white/20" />
              </div>
            )}
            {/* Year badge */}
            <div className="absolute top-2 left-2 z-10 bg-comic-primary text-comic-dark font-comic text-xs px-2 py-0.5 rounded-comic border-2 border-comic-dark shadow-comic">
              {certificate.year}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div>
              <h4 className="font-comic text-sm sm:text-base text-comic-dark dark:text-white mb-1.5 leading-snug line-clamp-2">
                {certificate.title}
              </h4>
              <div className="flex items-center gap-1.5 text-comic-dark/50 dark:text-white/50 mb-0.5">
                <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                <p className="font-body text-xs leading-relaxed line-clamp-1">{certificate.issuer}</p>
              </div>
              <div className="flex items-center gap-1.5 text-comic-dark/40 dark:text-white/40">
                <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                <p className="font-body text-xs">{certificate.year}</p>
              </div>
            </div>

          </div>
        </div>

        {/* Hover shine */}
        <div
          className="absolute inset-0 rounded-comic opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, transparent 30%, rgba(255,212,0,0.1) 50%, transparent 70%)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
