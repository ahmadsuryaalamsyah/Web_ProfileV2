'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useProjectsApi } from '@/hooks/useSectionData';
import { Project } from '@/types';
import { ExternalLink, Images, X, ChevronLeft, ChevronRight, Eye, ShieldCheck } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Projects() {
  const { data: projects } = useProjectsApi();
  const [selectedGalleryProject, setSelectedGalleryProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openGallery = (project: Project, index: number = 0) => {
    setSelectedGalleryProject(project);
    setCurrentImageIndex(index);
  };

  const closeGallery = useCallback(() => {
    setSelectedGalleryProject(null);
    setCurrentImageIndex(0);
  }, []);

  const nextImage = useCallback(() => {
    if (!selectedGalleryProject?.images) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedGalleryProject.images!.length);
  }, [selectedGalleryProject]);

  const prevImage = useCallback(() => {
    if (!selectedGalleryProject?.images) return;
    setCurrentImageIndex((prev) =>
      prev === 0 ? selectedGalleryProject.images!.length - 1 : prev - 1
    );
  }, [selectedGalleryProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedGalleryProject) return;
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGalleryProject, closeGallery, nextImage, prevImage]);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#0E0E12] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Selected Work
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Featured Project Experience
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Key production web portals, conference management systems, and enterprise industrial solutions from real-world deployments.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.06}>
              <div className="h-full bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
                <div>
                  {/* Thumbnail */}
                  <div className="relative h-48 sm:h-52 w-full bg-neutral-100 dark:bg-zinc-800 border-b border-neutral-200/80 dark:border-zinc-800 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Status Pill on Thumbnail */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-600/90 backdrop-blur-sm text-white rounded-md text-[11px] font-semibold">
                          Live Site
                        </span>
                      )}
                    </div>

                    {/* Gallery Button if multi-image */}
                    {project.images && project.images.length > 1 && (
                      <button
                        onClick={() => openGallery(project, 0)}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 dark:bg-zinc-900/95 text-neutral-800 dark:text-neutral-200 rounded-lg text-xs font-semibold shadow-sm hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <Images className="w-3.5 h-3.5 text-purple-600" />
                        <span>{project.images.length} photos</span>
                      </button>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-bold text-base sm:text-lg text-neutral-900 dark:text-white leading-snug group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Tech Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 bg-white dark:bg-zinc-800 text-neutral-700 dark:text-neutral-300 text-[11px] font-medium rounded-md border border-neutral-200/80 dark:border-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-5 sm:p-6 pt-0 flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl text-xs font-semibold shadow-sm hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
                    >
                      <span>Visit Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.proofUrl && (
                    <a
                      href={project.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-zinc-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-zinc-700 rounded-xl text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-zinc-750 transition-colors"
                    >
                      <span>HAKI Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5 text-purple-600" />
                    </a>
                  )}

                  {project.images && project.images.length > 1 && (
                    <button
                      onClick={() => openGallery(project, 0)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-950/60 text-purple-700 dark:text-purple-300 rounded-xl text-xs font-semibold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Screenshots</span>
                    </button>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedGalleryProject && selectedGalleryProject.images && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={closeGallery}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-zinc-800 mb-4">
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                    {selectedGalleryProject.title}
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Screenshot {currentImageIndex + 1} of {selectedGalleryProject.images.length}
                  </p>
                </div>
                <button
                  onClick={closeGallery}
                  className="w-8 h-8 rounded-lg border border-neutral-200 dark:border-zinc-700 flex items-center justify-center bg-neutral-100 dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative h-72 sm:h-[440px] w-full rounded-xl overflow-hidden bg-neutral-950">
                <Image
                  src={selectedGalleryProject.images[currentImageIndex]}
                  alt="Project screenshot"
                  fill
                  className="object-contain"
                />

                <button
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-neutral-200 flex items-center justify-center shadow-md text-neutral-900 hover:scale-105 transition-transform"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-neutral-200 flex items-center justify-center shadow-md text-neutral-900 hover:scale-105 transition-transform"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {selectedGalleryProject.images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                      i === currentImageIndex
                        ? 'border-purple-600 scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt="Thumbnail" fill className="object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
