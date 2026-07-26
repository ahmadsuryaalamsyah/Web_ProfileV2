'use client';

import { useMemo } from 'react';
import { certificates } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import BadgeCard from '@/components/shared/BadgeCard';
import PortraitCertCard from '@/components/shared/PortraitCertCard';

export default function Certificates() {
  const landscape = useMemo(
    () => certificates.filter((c) => (c.layout ?? 'landscape') === 'landscape'),
    []
  );
  const portrait = useMemo(
    () => certificates.filter((c) => c.layout === 'portrait'),
    []
  );

  return (
    <section
      id="certificates"
      className="relative py-24 md:py-32 bg-white dark:bg-comic-dark"
    >
      <HalftoneBackground opacity={0.03} variant="grid" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="font-comic text-sm text-comic-primary tracking-widest uppercase">
              Certificates
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Badge Collection
            </h2>
            <p className="font-speech text-base text-comic-dark/50 dark:text-white/50 mt-3 max-w-lg mx-auto">
              Achievements unlocked from various training grounds.
            </p>
            <div className="w-24 h-1.5 bg-comic-primary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* ── Landscape badges (2 col) ── */}
        {landscape.length > 0 && (
          <>
            <div className="mb-10">
              <h3 className="font-comic text-xl text-comic-dark dark:text-white flex items-center gap-2">
                <span className="w-3 h-3 bg-comic-primary rounded-full border-2 border-comic-dark inline-block" />
                Certificates
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-16">
              {landscape.map((cert, i) => (
                <BadgeCard key={cert.id} certificate={cert} index={i} />
              ))}
            </div>
          </>
        )}

        {/* ── Portrait pins (3 col) ── */}
        {portrait.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16">
            {portrait.map((cert, i) => (
              <PortraitCertCard key={cert.id} certificate={cert} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
