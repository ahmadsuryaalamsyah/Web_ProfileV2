'use client';

import React, { useState } from 'react';
import { useProfileApi } from '@/hooks/useSectionData';
import { Mail, Linkedin, MessageCircle, Copy, Check, ExternalLink, MapPin } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

export default function Contact() {
  const {
    data: { profile },
  } = useProfileApi();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#0E0E12]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight mt-1.5">
              Let&apos;s Connect
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Open for full-time opportunities in Quality Assurance, Front-End Web Development, IT Support, and collaborative projects.
            </p>
          </div>
        </ScrollReveal>

        {/* Contact Card */}
        <ScrollReveal delay={0.1}>
          <div className="bg-neutral-50/70 dark:bg-zinc-900/60 border border-neutral-200/80 dark:border-zinc-800 rounded-2xl p-5 sm:p-10 text-center max-w-2xl mx-auto shadow-sm">
            {/* Email Box */}
            <div className="p-3 bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3 pl-2 truncate">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/40 flex items-center justify-center text-purple-700 dark:text-purple-300 flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-semibold text-sm sm:text-base text-neutral-900 dark:text-white truncate">
                  {profile.email}
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={copyEmail}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-700 dark:hover:bg-zinc-650 text-neutral-800 dark:text-neutral-200 rounded-lg text-xs font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg text-xs font-medium transition-colors"
                >
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-xl shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
                <span className="text-xs opacity-90">+62 851-5691-4705</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077B5] hover:bg-[#006097] text-white font-medium text-sm rounded-xl shadow-sm transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn Profile</span>
              </a>
            </div>

            {/* Location & Portfolio URL */}
            <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span>{profile.location}</span>
              </div>
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1 transition-colors"
              >
                <span>{profile.website.replace('https://', '')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
