'use client';

import { motion } from 'framer-motion';
import { Certificate } from '@/types';
import { cn } from '@/lib/utils';
import { FileText, ExternalLink } from 'lucide-react';

interface PortraitCertCardProps {
  certificate: Certificate;
  index: number;
}

export default function PortraitCertCard({ certificate, index }: PortraitCertCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 200, damping: 18 }}
      className="group relative"
    >
      {/* Shadow */}
      <div
        className="absolute inset-0 rounded-comic translate-x-2 translate-y-3"
        style={{
          background: 'repeating-linear-gradient(-45deg, #FFD400, #FFD400 3px, #1A1A1A 3px, #1A1A1A 6px)',
          opacity: 0.25,
        }}
      />

      {/* Card */}
      <motion.div
        whileHover={{ y: -6, rotate: 1 }}
        className={cn(
          'relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic overflow-hidden',
          'shadow-comic transition-shadow duration-300',
          'hover:shadow-comic-lg'
        )}
      >
        {/* Pin / Tack at top */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <div className="w-5 h-5 rounded-full bg-comic-secondary border-2 border-comic-dark shadow-comic" />
          <div className="w-0.5 h-2 bg-comic-dark/40" />
        </div>

        {/* Content area — no image, text only */}
        <div className="p-5 pt-7 flex flex-col gap-3 min-h-[180px]">
          {/* Decorative lines (mimic paper/notepad) */}
          <div className="flex flex-col gap-1.5 mb-1">
            <div className="w-full h-0.5 bg-comic-dark/10 dark:bg-white/10 rounded" />
            <div className="w-3/4 h-0.5 bg-comic-dark/10 dark:bg-white/10 rounded" />
          </div>

          <h4 className="font-comic text-sm text-comic-dark dark:text-white leading-snug line-clamp-2">
            {certificate.title}
          </h4>

          <p className="font-body text-xs text-comic-dark/50 dark:text-white/50 line-clamp-1">
            {certificate.issuer}
          </p>

          {/* Year tag */}
          <div className="inline-flex">
            <span className="bg-comic-primary/20 text-comic-dark dark:text-white font-comic text-xs px-3 py-1 rounded-comic border-2 border-comic-dark">
              {certificate.year}
            </span>
          </div>

          {/* PDF Button */}
          {certificate.pdfUrl && (
            <a
              href={certificate.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'inline-flex items-center justify-center gap-2 mt-auto',
                'font-comic text-xs px-4 py-2 rounded-comic',
                'border-2 border-comic-dark',
                'bg-comic-secondary text-white',
                'hover:bg-comic-secondary/80 active:translate-y-0.5',
                'transition-all duration-200'
              )}
            >
              <FileText className="w-3.5 h-3.5" />
              Lihat PDF
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        {/* Tape effect — top corners */}
        <div className="absolute -top-1.5 -left-3 w-8 h-4 bg-comic-primary/30 border border-comic-dark/30 rotate-[-20deg] rounded-sm pointer-events-none" />
        <div className="absolute -top-1.5 -right-3 w-8 h-4 bg-comic-primary/30 border border-comic-dark/30 rotate-[20deg] rounded-sm pointer-events-none" />

        {/* Hover shine */}
        <div
          className="absolute inset-0 rounded-comic opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, transparent 40%, rgba(255,212,0,0.1) 60%, transparent 80%)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
