'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ReadingProgress from '@/components/layout/ReadingProgress';
import FloatingContact from '@/components/layout/FloatingContact';
import ComicCursor from '@/components/effects/ComicCursor';
import SoundEffect from '@/components/effects/SoundEffect';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <ReadingProgress />
      <Navbar />
      <ComicCursor />
      <SoundEffect />
      <main>{children}</main>
      <Footer />
      <FloatingContact />
    </>
  );
}
