'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/types';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useCallback } from 'react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);

  // Gunakan images[] jika ada, fallback ke image tunggal
  const images: string[] = project.images && project.images.length > 0
    ? project.images
    : [project.image];
  const hasMultiple = images.length > 1;

  const nextImage = useCallback(() => {
    setCurrentImg((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentImg((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goToImage = useCallback((idx: number) => {
    setCurrentImg(idx);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
      style={{ perspective: '1000px' }}
    >
      {/* Dramatic comic shadow */}
      <div
        className="absolute inset-0 rounded-comic-lg translate-x-4 translate-y-4"
        style={{
          background: 'repeating-linear-gradient(-45deg, #FFD400, #FFD400 4px, #1A1A1A 4px, #1A1A1A 8px)',
          opacity: 0.3,
        }}
      />

      <motion.div
        className="relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg overflow-hidden"
        animate={{
          rotateY: isHovered ? 5 : 0,
          rotateX: isHovered ? -5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Project image carousel */}
        <div className="relative h-52 md:h-64 overflow-hidden border-b-3 border-comic-dark">
          <div className="absolute inset-0 bg-comic-primary/20 z-10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentImg}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <Image
                src={images[currentImg]}
                alt={`${project.title} - ${currentImg + 1}`}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatePresence>

          {/* Issue number badge */}
          <div className="absolute top-3 left-3 z-20 bg-comic-secondary text-white font-comic text-sm px-3 py-1 rounded-comic border-2 border-comic-dark shadow-comic">
            Issue #{String(index + 1).padStart(2, '0')}
          </div>

          {/* Image counter badge (hanya tampil jika > 1 gambar) */}
          {hasMultiple && (
            <div className="absolute top-3 right-3 z-20 bg-comic-dark/80 text-white font-comic text-xs px-2 py-1 rounded-comic border border-white/30">
              {currentImg + 1} / {images.length}
            </div>
          )}

          {/* Prev / Next buttons (hanya tampil jika > 1 gambar) */}
          {hasMultiple && (
            <>
              <button
                onClick={(e) => { e.preventDefault(); prevImage(); }}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 dark:bg-comic-dark/90 border-2 border-comic-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-comic-primary"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4 text-comic-dark dark:text-white" />
              </button>
              <button
                onClick={(e) => { e.preventDefault(); nextImage(); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 dark:bg-comic-dark/90 border-2 border-comic-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-comic-primary"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4 text-comic-dark dark:text-white" />
              </button>
            </>
          )}

          {/* Dot indicators (hanya tampil jika > 1 gambar) */}
          {hasMultiple && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.preventDefault(); goToImage(idx); }}
                  className={`w-2.5 h-2.5 rounded-full border-2 border-comic-dark transition-all duration-200 ${
                    idx === currentImg
                      ? 'bg-comic-secondary scale-125'
                      : 'bg-white/70 dark:bg-white/50 hover:bg-white'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 md:p-6">
          <h3 className="font-comic text-xl md:text-2xl text-comic-dark dark:text-white mb-2 tracking-wide">{project.title}</h3>
          <p className="font-body text-sm text-comic-dark/70 dark:text-white/70 mb-4 leading-relaxed">{project.description}</p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.technologies.map((tech) => (
              <span key={tech} className="font-comic text-xs px-3 py-1 rounded-comic border-2 border-comic-dark bg-comic-primary/20 text-comic-dark dark:text-white dark:bg-comic-primary/10">
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button size="sm" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live
                </a>
              </Button>
            )}
            {project.githubUrl && (
              <Button size="sm" variant="outline" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* "Read More" fold corner */}
        <div className="absolute bottom-0 right-0 w-12 h-12 overflow-hidden">
          <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-comic-primary rotate-45 border-l-2 border-t-2 border-comic-dark" />
        </div>
      </motion.div>
    </motion.div>
  );
}
