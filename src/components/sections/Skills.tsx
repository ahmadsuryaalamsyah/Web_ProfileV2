'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSkillsApi } from '@/hooks/useSectionData';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Skills() {
  const { data: skillCategories } = useSkillsApi();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const displayedCategories = activeCategory
    ? skillCategories.filter((c) => c.id === activeCategory)
    : skillCategories;

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0D0D11] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Technical Skills &amp; Competencies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Hands-on tools and technologies utilized across production web applications and enterprise IT administration.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Pills */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === null
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                  : 'bg-white dark:bg-zinc-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200/80 dark:border-zinc-800 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              All Domains
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'bg-white dark:bg-zinc-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200/80 dark:border-zinc-800 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid of Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-neutral-200/80 dark:border-zinc-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 pb-4 border-b border-neutral-100 dark:border-zinc-800/80 mb-5">
                    <span className="text-xl">{category.icon}</span>
                    <h3 className="font-bold text-base text-neutral-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {category.skills.map((skill) => (
                      <li key={skill.name} className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                          <span className="text-sm">{skill.icon}</span>
                          <span>{skill.name}</span>
                        </span>
                        <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 rounded-md">
                          Proficient
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-zinc-800 text-[11px] text-neutral-400 dark:text-neutral-500 font-medium">
                  {category.skills.length} core competencies
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
