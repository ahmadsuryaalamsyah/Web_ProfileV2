'use client';

import { education } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import { GraduationCap, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 bg-comic-bg dark:bg-comic-dark/50">
      <HalftoneBackground opacity={0.04} variant="grid" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-accent tracking-widest uppercase">Education</span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">Training Arc</h2>
            <div className="w-24 h-1.5 bg-comic-accent mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Main timeline vertical */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1.5 bg-comic-dark dark:bg-white -translate-x-1/2 rounded-full" />

          {education.map((edu, i) => (
            <ScrollReveal key={edu.id} delay={i * 0.2}>
              <div className="relative pb-16 last:pb-0">
                {/* Year marker */}
                <div className="flex items-center justify-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="relative z-10 bg-comic-primary border-3 border-comic-dark rounded-comic-lg px-6 py-2 shadow-comic"
                  >
                    <span className="font-comic text-xl md:text-2xl text-comic-dark tracking-wider">{edu.period}</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex justify-center">
                  <div className="relative w-full max-w-lg bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg p-6 md:p-8 shadow-comic-lg">
                    {/* Graduation cap */}
                    <div className="absolute -top-5 -left-5 w-10 h-10 bg-comic-accent border-3 border-comic-dark rounded-full flex items-center justify-center shadow-comic">
                      <GraduationCap className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="font-comic text-2xl md:text-3xl text-comic-dark dark:text-white tracking-wide">{edu.institution}</h3>
                    <p className="font-body text-base md:text-lg text-comic-dark/70 dark:text-white/70 mt-1">{edu.degree}</p>

                    {/* GPA + Honors */}
                    <div className="mt-6 flex flex-wrap gap-4">
                      <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 bg-comic-primary/20 border-2 border-comic-dark rounded-comic px-4 py-2">
                        <Star className="w-5 h-5 text-comic-dark dark:text-white" />
                        <span className="font-comic text-comic-dark dark:text-white tracking-wide">GPA {edu.gpa}</span>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 bg-comic-secondary/10 border-2 border-comic-dark rounded-comic px-4 py-2">
                        <span className="text-lg">🏅</span>
                        <span className="font-comic text-comic-dark dark:text-white tracking-wide">{edu.honors}</span>
                      </motion.div>
                    </div>

                    {edu.description && <p className="font-body text-sm text-comic-dark/50 dark:text-white/50 mt-4 leading-relaxed">{edu.description}</p>}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
