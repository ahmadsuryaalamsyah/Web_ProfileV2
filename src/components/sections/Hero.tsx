'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import SpeechBubble from '@/components/effects/SpeechBubble';
import ComicExplosion from '@/components/effects/ComicExplosion';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import { profile } from '@/data/profile';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import Image from 'next/image';
import { ArrowDown, FileDown, Briefcase } from 'lucide-react';

export default function Hero() {
  const parallax = useMouseParallax(0.02);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-comic-bg dark:bg-comic-dark">
      {/* Halftone background */}
      <HalftoneBackground opacity={0.04} />
      <HalftoneBackground variant="stripes" opacity={0.02} />

      {/* Comic panel borders */}
      <div className="absolute inset-4 md:inset-8 border-3 border-comic-dark/20 dark:border-white/10 rounded-comic-lg pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Photo + Name */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, type: 'spring' }} className="text-center lg:text-left">
            {/* Photo */}
            <motion.div
              className="relative inline-block"
              style={{
                x: parallax.x * 0.5,
                y: parallax.y * 0.5,
              }}
            >
              <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto lg:mx-0">
                {/* Comic frame */}
                <div className="absolute inset-0 bg-comic-dark rounded-comic-lg translate-x-3 translate-y-3" />
                <div className="absolute inset-0 border-4 border-comic-dark rounded-comic-lg overflow-hidden bg-white">
                  <Image src={profile.photo} alt={profile.name} fill className="object-cover" priority sizes="(max-width: 768px) 224px, 288px" />
                </div>
                {/* POW! explosion */}
                <div className="absolute -top-6 -right-6">
                  <ComicExplosion size={70} color="#FF4D4D">
                    <span className="font-comic text-white text-xl z-10 relative">!</span>
                  </ComicExplosion>
                </div>
              </div>
            </motion.div>

            {/* Name */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="mt-8">
              <h1 className="font-comic text-4xl md:text-6xl lg:text-7xl text-comic-dark dark:text-white leading-tight tracking-wider">
                {profile.name.split(' ').map((word, i) => (
                  <span key={i} className="block">
                    {i === 0 && <span className="text-comic-secondary">AHMAD </span>}
                    {i === 1 && <span className="text-comic-dark dark:text-white">SURYA </span>}
                    {i === 2 && <span className="text-comic-accent">ALAM </span>}
                    {i === 3 && <span className="text-comic-primary">SYAH</span>}
                  </span>
                ))}
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }} className="mt-6 flex flex-wrap justify-center lg:justify-start gap-3">
              {profile.subtitle.map((sub, i) => (
                <span
                  key={sub}
                  className="font-comic text-sm md:text-base px-4 py-2 bg-white dark:bg-comic-dark/50 border-3 border-comic-dark rounded-comic shadow-comic text-comic-dark dark:text-white tracking-wider"
                  style={{
                    transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)`,
                  }}
                >
                  {sub}
                </span>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }} className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button size="lg" onClick={() => scrollTo('#projects')}>
                <Briefcase className="w-5 h-5 mr-2" />
                View Projects
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href={profile.cvUrl} download>
                  <FileDown className="w-5 h-5 mr-2" />
                  Download CV
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
            className="flex flex-col items-center lg:items-end gap-6"
            style={{
              x: parallax.x * -0.3,
              y: parallax.y * -0.3,
            }}
          >
            <SpeechBubble direction="left" size="lg" className="max-w-md">
              <p className="font-speech text-lg md:text-xl text-comic-dark leading-relaxed">
                Hi! I&apos;m Alam <span className="inline-block animate-comic-bounce">👋</span>
              </p>
              <p className="font-speech text-base md:text-lg text-comic-dark/70 mt-3 leading-relaxed">I build scalable web applications, solve IT problems, and love creating useful software.</p>
            </SpeechBubble>

            {/* Floating elements */}
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} className="hidden lg:block">
              <div className="font-comic text-6xl rotate-12 opacity-20 select-none">💥</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-comic text-xs text-comic-dark/40 dark:text-white/40 tracking-widest">SCROLL</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown className="w-5 h-5 text-comic-dark/30 dark:text-white/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
