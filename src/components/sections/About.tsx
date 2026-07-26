'use client';

import { motion } from 'framer-motion';
import { aboutSteps } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import { ArrowDown } from 'lucide-react';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-white dark:bg-comic-dark"
    >
      <HalftoneBackground opacity={0.03} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-secondary tracking-widest uppercase">
              Chapter 01
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Origin Story
            </h2>
            <div className="w-24 h-1.5 bg-comic-primary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Comic story panels */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-comic-dark/20 dark:bg-white/10 -translate-x-1/2 hidden md:block"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, #FFD400, #FFD400 4px, transparent 4px, transparent 12px)',
            }}
          />

          <div className="space-y-8 md:space-y-12">
            {aboutSteps.map((step, i) => (
              <ScrollReveal
                key={step.title}
                delay={i * 0.1}
                direction={i % 2 === 0 ? 'left' : 'right'}
              >
                <div
                  className={`flex items-center gap-6 md:gap-10 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:flex-row`}
                >
                  {/* Step card */}
                  <div className="flex-1 w-full">
                    <motion.div
                      whileHover={{ scale: 1.02, rotate: -1 }}
                      className="relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg p-6 shadow-comic"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl md:text-5xl flex-shrink-0">
                          {step.icon}
                        </div>
                        <div>
                          <h3 className="font-comic text-xl md:text-2xl text-comic-dark dark:text-white tracking-wide">
                            {step.title}
                          </h3>
                          <p className="font-body text-sm md:text-base text-comic-dark/60 dark:text-white/60 mt-2 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                      {/* Panel fold */}
                      <div className="absolute top-3 right-3 w-4 h-4 bg-comic-primary/30 rotate-45 border-l border-t border-comic-dark opacity-40" />
                    </motion.div>
                  </div>

                  {/* Arrow connector (desktop) */}
                  {i < aboutSteps.length - 1 && (
                    <div className="hidden md:flex items-center justify-center flex-shrink-0">
                      <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <ArrowDown className="w-8 h-8 text-comic-primary" strokeWidth={3} />
                      </motion.div>
                    </div>
                  )}

                  {/* Arrow for odd rows */}
                  {i < aboutSteps.length - 1 && i % 2 === 1 && (
                    <div className="hidden md:block flex-1" />
                  )}
                  {i < aboutSteps.length - 1 && i % 2 === 0 && (
                    <div className="hidden md:block flex-1" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
