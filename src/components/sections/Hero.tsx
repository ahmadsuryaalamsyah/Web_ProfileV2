'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useProfileApi } from '@/hooks/useSectionData';
import { ArrowDown, FileDown, Briefcase, Mail, Linkedin, MessageCircle, MapPin } from 'lucide-react';
import InteractiveLanyard from '@/components/3d/InteractiveLanyard';

const socialIconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-4 h-4" />,
  Linkedin: <Linkedin className="w-4 h-4" />,
  MessageCircle: <MessageCircle className="w-4 h-4" />,
};

export default function Hero() {
  const {
    data: { profile, socialLinks },
  } = useProfileApi();
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative lg:min-h-[90vh] flex items-center justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-x-clip bg-[#FAFAFA] dark:bg-[#0D0D11]"
    >
      {/* Lightweight radial ambient glow (zero heavy blur filter) */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(circle at 60% 35%, rgba(167, 139, 250, 0.12), rgba(244, 114, 182, 0.06) 45%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Intro & Info (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left min-w-0">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-1.5 max-w-full bg-white dark:bg-zinc-900 border border-neutral-200/90 dark:border-zinc-800 rounded-full shadow-sm mb-5"
            >
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                  Available for Full-time &amp; Projects
                </span>
              </span>
              <span className="hidden sm:inline text-[11px] font-medium text-neutral-400 dark:text-neutral-500 border-l border-neutral-200 dark:border-zinc-800 pl-2">
                Cerme, Gresik / Malang
              </span>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.35 }}
            >
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.14]">
                Ahmad Surya <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 dark:from-purple-400 dark:via-pink-400 dark:to-indigo-400">
                  Alam Syah
                </span>
              </h1>
            </motion.div>

            {/* Role Tags */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.35 }}
              className="mt-4 flex flex-wrap justify-center lg:justify-start gap-2"
            >
              <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-semibold rounded-lg border border-purple-200/60 dark:border-purple-800/40">
                Quality Assurance
              </span>
              <span className="px-3 py-1 bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 text-xs font-semibold rounded-lg border border-pink-200/60 dark:border-pink-800/40">
                Front-End Web Developer
              </span>
              <span className="px-3 py-1 bg-neutral-100 dark:bg-zinc-800 text-neutral-700 dark:text-neutral-300 text-xs font-semibold rounded-lg border border-neutral-200 dark:border-zinc-700">
                IT Staff &amp; Support
              </span>
            </motion.div>

            {/* Intro Summary from CV */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="mt-5 text-sm sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Information Technology graduate from{' '}
              <strong className="font-semibold text-neutral-900 dark:text-white">
                Universitas Brawijaya
              </strong>{' '}
              (GPA 3.90, Cum Laude) with hands-on experience in Quality Assurance (Katalon, Playwright, Postman) and Front-End Web Development (Next.js, React, Laravel).
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="mt-7 flex flex-wrap gap-3 justify-center lg:justify-start items-center"
            >
              <button
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-semibold rounded-xl shadow-sm transition-colors"
              >
                <Briefcase className="w-4 h-4" />
                <span>View Projects</span>
                <ArrowDown className="w-3.5 h-3.5 ml-0.5" />
              </button>

              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-neutral-50 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-neutral-800 dark:text-neutral-200 text-sm font-semibold rounded-xl border border-neutral-200 dark:border-zinc-700 shadow-sm transition-colors"
              >
                <FileDown className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.35 }}
              className="mt-7 pt-5 border-t border-neutral-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 mr-1">
                Connect:
              </span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors shadow-sm"
                >
                  {socialIconMap[social.icon]}
                  <span>{social.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: 3D Interactive Lanyard (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center w-full min-w-0">
            {/* Clean refined badges - visible on wide desktop screens */}
            <div className="absolute top-3 left-4 hidden xl:inline-flex items-center gap-1.5 px-3 py-1 bg-white/95 dark:bg-zinc-900/95 rounded-full border border-neutral-200/80 dark:border-zinc-800 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 shadow-sm z-20">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
              <span>Interactive 3D Badge</span>
            </div>

            <div className="absolute bottom-3 right-4 hidden xl:inline-flex items-center gap-1.5 px-3 py-1 bg-white/95 dark:bg-zinc-900/95 rounded-full border border-neutral-200/80 dark:border-zinc-800 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 shadow-sm z-20">
              <span>Universitas Brawijaya</span>
              <span className="text-amber-600 font-bold">• Cum Laude</span>
            </div>

            {/* 3D Component */}
            <div className="w-full max-w-[440px] lg:max-w-none mx-auto">
              <InteractiveLanyard photoSrc={profile.photo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
