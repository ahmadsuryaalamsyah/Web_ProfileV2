'use client';

import { careerInterests } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function Career() {
  return (
    <section
      id="career"
      className="relative py-24 md:py-32 bg-white dark:bg-comic-dark"
    >
      <HalftoneBackground opacity={0.03} variant="stripes" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-accent tracking-widest uppercase">
              Career Interests
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Super Powers
            </h2>
            <p className="font-speech text-base text-comic-dark/50 dark:text-white/50 mt-3 max-w-lg mx-auto">
              The roles where I bring maximum impact.
            </p>
            <div className="w-24 h-1.5 bg-comic-accent mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Power bars */}
        <div className="space-y-5">
          {careerInterests.map((interest, i) => (
            <ScrollReveal key={interest.id} delay={i * 0.08} direction="left">
              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="relative bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg p-5 shadow-comic"
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-comic-primary/10 border-3 border-comic-dark rounded-comic flex items-center justify-center flex-shrink-0 shadow-comic">
                    <span className="text-2xl">{interest.icon}</span>
                  </div>

                  {/* Label + Bar */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-comic text-base md:text-lg text-comic-dark dark:text-white tracking-wide">
                        {interest.title}
                      </h4>
                      <span className="font-comic text-sm text-comic-dark/50 dark:text-white/50">
                        Lv.{interest.level}
                      </span>
                    </div>

                    {/* Power bar */}
                    <div className="relative h-4 bg-comic-dark/10 dark:bg-white/10 rounded-full overflow-hidden border-2 border-comic-dark">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            'repeating-linear-gradient(90deg, #FFD400 0px, #FF4D4D 4px, #4D9FFF 8px)',
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${interest.level * 10}%` }}
                        viewport={{ once: true }}
                        transition={{
                          delay: i * 0.08 + 0.3,
                          duration: 1,
                          ease: 'easeOut',
                        }}
                      />
                      {/* Power bar shine */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full" />
                    </div>
                  </div>

                  {/* Energy icon */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex-shrink-0"
                  >
                    <Zap
                      className="w-6 h-6 text-comic-primary"
                      fill="currentColor"
                    />
                  </motion.div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
