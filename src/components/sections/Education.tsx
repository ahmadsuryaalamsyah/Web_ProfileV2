'use client';

import React from 'react';
import { useEducationApi } from '@/hooks/useSectionData';
import { GraduationCap, Award, BookOpen, Users, Calendar } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Education() {
  const {
    data: { education, organizations },
  } = useEducationApi();
  const edu = education[0];
  const org = organizations[0];

  return (
    <section
      id="education"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#0E0E12] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Academics
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Education &amp; Community
            </h2>
          </div>
        </ScrollReveal>

        {/* Grid: Main Degree + Community */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Main Degree Card (8 cols) */}
          <div className="lg:col-span-8">
            <ScrollReveal delay={0.1}>
              <div className="h-full bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-md text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{edu.period}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 rounded-full border border-amber-200/80 dark:border-amber-800/40 text-xs font-semibold">
                      <Award className="w-3.5 h-3.5 text-amber-600" />
                      <span>{edu.honors}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                    {edu.institution}
                  </h3>
                  <p className="text-base font-semibold text-purple-700 dark:text-purple-400 mt-1">
                    {edu.degree}
                  </p>

                  <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed mt-4 font-normal">
                    {edu.description}
                  </p>

                  {/* Coursework list */}
                  <div className="mt-6">
                    <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-2.5">
                      Relevant Coursework
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework?.map((c) => (
                        <span
                          key={c}
                          className="px-3 py-1 bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom GPA Banner */}
                <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-zinc-800 flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                    Cumulative GPA:
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white">
                    {edu.gpa}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Student Organization Card (4 cols) */}
          <div className="lg:col-span-4">
            <ScrollReveal delay={0.15}>
              <div className="h-full bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/40 flex items-center justify-center text-purple-700 dark:text-purple-300 mb-4">
                    <Users className="w-5 h-5" />
                  </div>

                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block">
                    Student Organization
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mt-1">
                    {org.name}
                  </h3>
                  <p className="text-xs font-semibold text-purple-700 dark:text-purple-400 mt-0.5">
                    {org.role}
                  </p>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mt-4 font-normal">
                    {org.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-zinc-800 text-xs text-neutral-500 font-medium">
                  Active collaborative web development and community faculty project contributions.
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
