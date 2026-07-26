'use client';

import { achievements } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import AchievementCard from '@/components/shared/AchievementCard';

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-24 md:py-32 bg-comic-bg dark:bg-comic-dark/50"
    >
      <HalftoneBackground opacity={0.04} variant="dots" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-secondary tracking-widest uppercase">
              Achievements
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Trophies Unlocked
            </h2>
            <p className="font-speech text-base text-comic-dark/50 dark:text-white/50 mt-3 max-w-lg mx-auto">
              Milestones and recognition along the journey.
            </p>
            <div className="w-24 h-1.5 bg-comic-secondary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Achievement cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {achievements.map((achievement, i) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
