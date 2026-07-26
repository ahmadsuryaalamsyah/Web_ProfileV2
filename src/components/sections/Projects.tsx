'use client';

import { projects } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import ProjectCard from '@/components/shared/ProjectCard';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 bg-white dark:bg-comic-dark"
    >
      <HalftoneBackground opacity={0.03} variant="stripes" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-secondary tracking-widest uppercase">
              Projects
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Comic Issues
            </h2>
            <p className="font-speech text-base text-comic-dark/50 dark:text-white/50 mt-3 max-w-lg mx-auto">
              Each project is a special edition — crafted with care, powered
              by code.
            </p>
            <div className="w-24 h-1.5 bg-comic-secondary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Future issues teaser */}
        <ScrollReveal delay={0.4}>
          <div className="mt-16 text-center">
            <div className="inline-block bg-comic-dark dark:bg-white border-3 border-comic-primary rounded-comic-lg p-6 shadow-comic-lg">
              <p className="font-comic text-comic-primary dark:text-comic-dark text-lg tracking-wider">
                🚀 MORE ISSUES COMING SOON...
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
