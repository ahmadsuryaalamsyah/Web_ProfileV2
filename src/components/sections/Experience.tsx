'use client';

import { experiences } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import ExperienceCard from '@/components/shared/ExperienceCard';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 bg-white dark:bg-comic-dark"
    >
      <HalftoneBackground opacity={0.03} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-secondary tracking-widest uppercase">
              Experience
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Battle History
            </h2>
            <div className="w-24 h-1.5 bg-comic-secondary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:gap-10">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
