'use client';

import React from 'react';
import { useProfileApi, useEducationApi } from '@/hooks/useSectionData';
import { GraduationCap, Award, MapPin, Briefcase, Code, Shield, Wrench, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function About() {
  const {
    data: { profile },
  } = useProfileApi();
  const {
    data: { education },
  } = useEducationApi();
  const edu = education[0];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#0E0E12] border-y border-neutral-200/80 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              About Me
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Background &amp; Profile Summary
            </h2>
          </div>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Main Bio Card (8 cols) */}
          <div className="lg:col-span-8 min-w-0">
            <ScrollReveal delay={0.05}>
              <div className="h-full bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl p-5 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-2xl font-bold text-neutral-900 dark:text-white break-words">
                        {profile.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-purple-700 dark:text-purple-400 mt-0.5 break-words">
                        {profile.role}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-full text-xs font-medium text-neutral-700 dark:text-neutral-300 self-start sm:self-auto max-w-full">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
                      <span className="truncate">{profile.location}</span>
                    </div>
                  </div>

                  <p className="text-neutral-700 dark:text-neutral-300 text-sm sm:text-lg leading-relaxed font-normal">
                    {profile.aboutSummary}
                  </p>

                  <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed mt-4 font-normal">
                    Across five industry internships—including QA automation (Katalon, Playwright, Postman) and Next.js front-end revamp for Smartfren at <strong className="text-neutral-900 dark:text-white font-medium">PT XLSmart Telecom Sejahtera Tbk</strong>, building industrial maintenance systems at <strong className="text-neutral-900 dark:text-white font-medium">PT Linde Indonesia</strong>, and managing IT support at <strong className="text-neutral-900 dark:text-white font-medium">PT Asuka Engineering Indonesia</strong>—I deliver reliable, tested, and scalable web products.
                  </p>
                </div>

                {/* Coursework & Foundation */}
                <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-zinc-800">
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-2.5">
                    Relevant Academic Coursework
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework?.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Quick Metrics & Highlights (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Academic Honor */}
            <ScrollReveal delay={0.15}>
              <div className="p-5 bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                    Education
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200/80 dark:border-amber-800/40">
                    {edu.honors}
                  </span>
                </div>
                <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                  3.90 <span className="text-base font-normal text-neutral-500">/ 4.00</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  Diploma III Teknologi Informasi, Universitas Brawijaya (2023 - 2026)
                </p>
              </div>
            </ScrollReveal>

            {/* Practical Track Record */}
            <ScrollReveal delay={0.2}>
              <div className="p-5 bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl">
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  Internships Completed
                </span>
                <div className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-2">
                  5 <span className="text-base font-normal text-neutral-500">Industry Roles</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  Telecom, multinational gas manufacturing, engineering &amp; university portals.
                </p>
              </div>
            </ScrollReveal>

            {/* Intellectual Property & Competitions */}
            <ScrollReveal delay={0.25}>
              <div className="p-5 bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl">
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  Intellectual Property
                </span>
                <div className="text-base font-bold text-neutral-900 dark:text-white mt-2 leading-snug">
                  Surat Pencatatan Ciptaan (HAKI)
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  Official computer program copyright from DJKI Kemenkumham RI for UMKM Web Portal.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Core Competency Pillars */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollReveal delay={0.05}>
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/80 border border-neutral-200/80 dark:border-zinc-800">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/40 flex items-center justify-center text-purple-700 dark:text-purple-300 mb-3.5">
                <Code className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-neutral-900 dark:text-white">
                Quality Assurance &amp; Testing
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                Manual and automated test execution with Katalon, Playwright, Postman API validation, Browser DevTools inspection, and Jira bug tracking.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/80 border border-neutral-200/80 dark:border-zinc-800">
              <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950/40 border border-pink-200/80 dark:border-pink-800/40 flex items-center justify-center text-pink-700 dark:text-pink-300 mb-3.5">
                <Wrench className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-neutral-900 dark:text-white">
                Front-End &amp; Web Development
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                Building responsive Next.js, React.js, Tailwind CSS, and Laravel interfaces integrated with REST APIs and analytics tags (GA, Meta Pixel, TikTok Tag).
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/80 border border-neutral-200/80 dark:border-zinc-800">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/40 flex items-center justify-center text-blue-700 dark:text-blue-300 mb-3.5">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-neutral-900 dark:text-white">
                IT Infrastructure &amp; Security
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                Microsoft 365, Active Directory, SharePoint, SD-WAN monitoring, NVR CCTV setup, and national cybersecurity finalist experience (OLIVIA IX &amp; CTF).
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
