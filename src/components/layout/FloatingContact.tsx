'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Mail, Linkedin, X } from 'lucide-react';
import { useProfileApi } from '@/hooks/useSectionData';

const iconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-4 h-4" />,
  Linkedin: <Linkedin className="w-4 h-4" />,
  MessageCircle: <MessageCircle className="w-4 h-4" />,
};

export default function FloatingContact() {
  const {
    data: { socialLinks },
  } = useProfileApi();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Social links popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col gap-2 mb-1"
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-neutral-200/90 dark:border-zinc-800 rounded-xl px-4 py-2.5 shadow-md hover:bg-neutral-50 dark:hover:bg-zinc-850 hover:translate-x-[-2px] transition-all text-neutral-800 dark:text-neutral-200"
              >
                <span className="text-purple-600 dark:text-purple-400">
                  {iconMap[link.icon]}
                </span>
                <span className="text-xs font-semibold tracking-tight">
                  {link.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 rounded-full shadow-lg border border-neutral-800 dark:border-neutral-200 flex items-center justify-center transition-colors"
        aria-label="Contact options"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border border-neutral-900 dark:border-white" />
          </div>
        )}
      </motion.button>
    </div>
  );
}
