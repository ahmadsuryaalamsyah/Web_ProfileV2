'use client';

import { skillCategories } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import SkillCard from '@/components/shared/SkillCard';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = activeCategory
    ? skillCategories.filter((c) => c.id === activeCategory)
    : skillCategories;

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 bg-comic-bg dark:bg-comic-dark/50"
    >
      <HalftoneBackground opacity={0.04} variant="dots" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-primary tracking-widest uppercase">
              Skills
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Power-Ups
            </h2>
            <div className="w-24 h-1.5 bg-comic-primary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Category filter tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(null)}
              className={`font-comic text-sm px-4 py-2 rounded-comic border-3 border-comic-dark transition-all tracking-wide ${
                activeCategory === null
                  ? 'bg-comic-primary text-comic-dark shadow-comic'
                  : 'bg-white dark:bg-comic-dark text-comic-dark dark:text-white hover:shadow-comic'
              }`}
            >
              All
            </motion.button>
            {skillCategories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setActiveCategory(activeCategory === cat.id ? null : cat.id)
                }
                className={`font-comic text-sm px-4 py-2 rounded-comic border-3 border-comic-dark transition-all tracking-wide ${
                  activeCategory === cat.id
                    ? 'bg-comic-primary text-comic-dark shadow-comic'
                    : 'bg-white dark:bg-comic-dark text-comic-dark dark:text-white hover:shadow-comic'
                }`}
              >
                {cat.icon} {cat.title}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skill cards grid */}
        <div className="space-y-8">
          {filteredCategories.map((category) => (
            <div key={category.id}>
              <ScrollReveal>
                <h3 className="font-comic text-xl md:text-2xl text-comic-dark dark:text-white mb-4 tracking-wide flex items-center gap-2">
                  <span>{category.icon}</span>
                  {category.title}
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.skills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
