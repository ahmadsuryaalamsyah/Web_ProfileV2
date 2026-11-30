'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ReadingProgress from '@/components/layout/ReadingProgress';
import FloatingContact from '@/components/layout/FloatingContact';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ReadingProgress />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingContact />
    </>
  );
}
