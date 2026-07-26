'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { profile, socialLinks } from '@/data/profile';
import { Linkedin, Mail } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-5 h-5" />,
  Linkedin: <Linkedin className="w-5 h-5" />,
  MessageCircle: <MessageCircle className="w-5 h-5" />,
};

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Social links */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.5 }}
          className="flex flex-col gap-2 mb-2"
        >
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic px-4 py-2.5 shadow-comic hover:bg-comic-primary hover:-translate-x-1 transition-all"
            >
              <span className="text-comic-dark dark:text-white">
                {iconMap[link.icon]}
              </span>
              <span className="font-comic text-sm text-comic-dark dark:text-white hidden sm:inline tracking-wide">
                {link.label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      )}

      {/* FAB button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-comic-primary border-3 border-comic-dark rounded-full shadow-comic-lg flex items-center justify-center hover:bg-comic-secondary hover:text-white transition-colors"
        aria-label="Contact options"
      >
        <MessageCircle className="w-6 h-6 text-comic-dark" />
      </motion.button>
    </div>
  );
}
