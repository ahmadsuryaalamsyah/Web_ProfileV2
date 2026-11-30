'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useCertificatesApi } from '@/hooks/useSectionData';
import { Certificate } from '@/types';
import { Award, ExternalLink, X, Eye, FileCheck, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Certificates() {
  const { data: certificates } = useCertificatesApi();
  // Separated into two distinct categories without "All"
  const [activeTab, setActiveTab] = useState<'previews' | 'verifications'>('previews');
  const [activeModalCert, setActiveModalCert] = useState<Certificate | null>(null);

  const documentPreviews = certificates.filter((c) => Boolean(c.image));
  const officialVerifications = certificates.filter((c) => Boolean(c.pdfUrl));

  const displayedCerts = activeTab === 'previews' ? documentPreviews : officialVerifications;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0D0D11] border-b border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Credentials
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Certifications &amp; Training
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Accredited professional certifications across database programming, cloud platforms, cybersecurity, and web development.
            </p>
          </div>
        </ScrollReveal>

        {/* 2-Category Segmented Switcher (Separating Document Previews and Official Verifications) */}
        <ScrollReveal delay={0.08}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-2">
            <div className="inline-flex p-1 bg-white dark:bg-zinc-900 border border-neutral-200/90 dark:border-zinc-800 rounded-xl shadow-xs self-start">
              <button
                onClick={() => setActiveTab('previews')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'previews'
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Document Previews</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-medium ${
                    activeTab === 'previews'
                      ? 'bg-neutral-700 text-white dark:bg-neutral-200 dark:text-neutral-900'
                      : 'bg-neutral-100 dark:bg-zinc-800 text-neutral-500'
                  }`}
                >
                  {documentPreviews.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('verifications')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'verifications'
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <FileCheck className="w-4 h-4" />
                <span>Official Verifications</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-medium ${
                    activeTab === 'verifications'
                      ? 'bg-neutral-700 text-white dark:bg-neutral-200 dark:text-neutral-900'
                      : 'bg-neutral-100 dark:bg-zinc-800 text-neutral-500'
                  }`}
                >
                  {officialVerifications.length}
                </span>
              </button>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
              {activeTab === 'previews'
                ? 'High-resolution certificate image scans with click-to-preview.'
                : 'Accredited institutional credentials with direct document verification links.'}
            </p>
          </div>
        </ScrollReveal>

        {/* Certificate Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayedCerts.map((cert) => (
              <div
                key={cert.id}
                className="h-full bg-white dark:bg-zinc-900 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {cert.image ? (
                    <div
                      onClick={() => setActiveModalCert(cert)}
                      className="relative h-48 w-full bg-neutral-100 dark:bg-zinc-800 border-b border-neutral-200/80 dark:border-zinc-800 overflow-hidden cursor-pointer group/img"
                    >
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        className="object-cover group-hover/img:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-neutral-900/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-semibold">
                        <Eye className="w-4 h-4" />
                        <span>Inspect Certificate</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 pb-0 flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/40 flex items-center justify-center text-purple-700 dark:text-purple-300">
                        <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40 px-2.5 py-0.5 rounded-full border border-purple-200/60 dark:border-purple-800/40">
                        Verified Credential
                      </span>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-purple-700 dark:text-purple-400 uppercase tracking-wider truncate">
                        {cert.issuer}
                      </span>
                      <span className="text-xs font-medium text-neutral-400 flex-shrink-0">
                        {cert.year}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-neutral-900 dark:text-white leading-snug">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center gap-2">
                  {cert.image && (
                    <button
                      onClick={() => setActiveModalCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-neutral-700 dark:text-neutral-300 rounded-lg text-xs font-medium transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview Image</span>
                    </button>
                  )}

                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg text-xs font-medium transition-colors shadow-xs"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {activeModalCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveModalCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-zinc-800 mb-4">
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                    {activeModalCert.title}
                  </h4>
                  <p className="text-xs text-neutral-500">
                    {activeModalCert.issuer} • {activeModalCert.year}
                  </p>
                </div>
                <button
                  onClick={() => setActiveModalCert(null)}
                  className="w-8 h-8 rounded-lg border border-neutral-200 dark:border-zinc-700 flex items-center justify-center bg-neutral-100 dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeModalCert.image && (
                <div className="relative h-72 sm:h-[440px] w-full rounded-xl overflow-hidden bg-neutral-950">
                  <Image
                    src={activeModalCert.image}
                    alt={activeModalCert.title}
                    fill
                    className="object-contain"
                  />
                </div>
              )}

              <div className="mt-4 flex justify-end gap-3">
                {activeModalCert.pdfUrl && (
                  <a
                    href={activeModalCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl text-xs font-semibold shadow-sm"
                  >
                    <span>Open Official Document</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
