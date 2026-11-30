'use client';

import React from 'react';
import { useCareerApi } from '@/hooks/useSectionData';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Career() {
  const { data: careerInterests } = useCareerApi();
  return (
    <section
      id="career"
      className="relative py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0D0D11] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Focus Areas
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Target Career Interests
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Primary domains where my technical skills and enterprise internship experience align.
            </p>
          </div>
        </ScrollReveal>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {careerInterests.map((interest, idx) => (
            <ScrollReveal key={interest.id} delay={idx * 0.05}>
              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-neutral-200/80 dark:border-zinc-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{interest.icon}</span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 bg-neutral-100 dark:bg-zinc-800 text-neutral-700 dark:text-neutral-300 rounded-md">
                      {interest.level >= 10 ? 'Primary' : 'High'}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-neutral-900 dark:text-white">
                    {interest.title}
                  </h3>
                </div>

                <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-zinc-800 flex items-center justify-between text-xs text-neutral-500 font-medium">
                  <span>Alignment</span>
                  <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                    {interest.level * 10}%
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
