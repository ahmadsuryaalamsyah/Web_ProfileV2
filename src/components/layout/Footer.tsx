'use client';

import React from 'react';
import { useProfileApi } from '@/hooks/useSectionData';
import { ArrowUp, Mail, Linkedin, MessageCircle } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const socialIconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-4 h-4" />,
  Linkedin: <Linkedin className="w-4 h-4" />,
  MessageCircle: <MessageCircle className="w-4 h-4" />,
};

export default function Footer() {
  const {
    data: { socialLinks },
  } = useProfileApi();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white dark:bg-[#0D0D11] border-t border-neutral-200/80 dark:border-zinc-800 py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <Logo size="sm" />

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-xl bg-neutral-50 dark:bg-zinc-900 border border-neutral-200/80 dark:border-zinc-800 flex items-center justify-center text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors shadow-xs"
              >
                {socialIconMap[social.icon]}
              </a>
            ))}

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center shadow-xs transition-colors ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-8 border-t border-neutral-200/70 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
          <p>© {new Date().getFullYear()} Ahmad Surya Alam Syah. All rights reserved.</p>
          <div className="flex items-center gap-2 text-neutral-400 dark:text-neutral-500 text-[11px]">
            <span>Gresik &amp; Malang, Indonesia</span>
            <span>•</span>
            <span className="text-purple-600 dark:text-purple-400 font-medium">Cum Laude (GPA 3.90)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
