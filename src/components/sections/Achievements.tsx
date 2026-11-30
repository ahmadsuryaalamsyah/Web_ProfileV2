'use client';

import React from 'react';
import { useAchievementsApi } from '@/hooks/useSectionData';
import { ExternalLink, Trophy, ShieldCheck, Gamepad2, Flag, FileCheck, GraduationCap } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const iconMap: Record<string, React.ReactNode> = {
  'mage-finalist': <Gamepad2 className="w-5 h-5 text-purple-600" />,
  'cyber-security-finalist': <ShieldCheck className="w-5 h-5 text-blue-600" />,
  'ctf-finalist': <Flag className="w-5 h-5 text-red-600" />,
  copyright: <FileCheck className="w-5 h-5 text-emerald-600" />,
  'cum-laude': <GraduationCap className="w-5 h-5 text-amber-600" />,
};

export default function Achievements() {
  const { data: achievements } = useAchievementsApi();
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#0E0E12] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Honors
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Competitions &amp; Achievements
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              National competition finalist recognitions, intellectual property copyright, and graduation distinction.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.06}>
              <div className="h-full p-6 rounded-2xl bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 flex items-center justify-center mb-4 shadow-sm">
                    {iconMap[item.id] || <Trophy className="w-5 h-5 text-amber-600" />}
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-neutral-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {item.proofUrl && (
                  <div className="mt-6 pt-4 border-t border-neutral-200/70 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-neutral-400">
                      Official Document
                    </span>
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    >
                      <span>View Proof</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
