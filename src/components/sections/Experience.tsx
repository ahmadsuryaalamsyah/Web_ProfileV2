'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperiencesApi } from '@/hooks/useSectionData';
import { Calendar, CheckCircle2, ChevronRight, Building2 } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Experience() {
  const { data: experiences } = useExperiencesApi();
  const [selectedId, setSelectedId] = useState<string>(experiences[0].id);

  const activeExp = experiences.find((e) => e.id === selectedId) || experiences[0];

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0D0D11] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Career Journey
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Work Experience
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              5 professional internships across quality assurance &amp; front-end engineering, enterprise IT infrastructure, and full-stack web development.
            </p>
          </div>
        </ScrollReveal>

        {/* Tabbed Experience Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Company List (Horizontal swipeable on mobile/tablet, vertical stack on desktop) */}
          <div className="lg:col-span-5 flex lg:flex-col gap-2.5 overflow-x-auto pb-3 lg:pb-0 scrollbar-none snap-x -mx-4 px-4 sm:mx-0 sm:px-0">
            {experiences.map((exp, index) => {
              const isSelected = exp.id === selectedId;

              return (
                <div
                  key={exp.id}
                  className="min-w-[250px] sm:min-w-[290px] lg:min-w-0 flex-shrink-0 lg:flex-shrink lg:w-full snap-start"
                >
                  <button
                    onClick={() => setSelectedId(exp.id)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-150 flex items-center justify-between group ${
                      isSelected
                        ? 'bg-white dark:bg-zinc-900 border-neutral-900 dark:border-white shadow-sm lg:translate-x-1 ring-1 ring-neutral-900 dark:ring-white'
                        : 'bg-white/60 dark:bg-zinc-900/40 border-neutral-200/80 dark:border-zinc-800 hover:border-neutral-400 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-900'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-neutral-400 dark:text-neutral-500">
                          0{index + 1}
                        </span>
                        <h4 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-white truncate">
                          {exp.company}
                        </h4>
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate pl-6">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 hidden sm:inline">
                        {exp.period.split('–')[0].trim()}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected
                            ? 'text-neutral-900 dark:text-white translate-x-0.5'
                            : 'text-neutral-300 dark:text-zinc-700 group-hover:text-neutral-500'
                        }`}
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Active Detail Panel (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-neutral-200/80 dark:border-zinc-800 shadow-sm"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-6 border-b border-neutral-200 dark:border-zinc-800">
                  <div>
                    <span className="text-xs font-semibold text-purple-700 dark:text-purple-400 uppercase tracking-wider">
                      Internship Role
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mt-0.5">
                      {activeExp.role}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 mt-1">
                      <Building2 className="w-4 h-4 text-neutral-400" />
                      <span>{activeExp.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-100 dark:bg-zinc-800 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{activeExp.period}</span>
                  </div>
                </div>

                {/* Bullet Points directly from CV */}
                <div className="mt-6">
                  <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
                    Key Responsibilities &amp; Achievements
                  </h4>

                  <ul className="space-y-3.5">
                    {activeExp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
