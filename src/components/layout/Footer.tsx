'use client';

import { motion } from 'framer-motion';
import { socialLinks } from '@/data/profile';
import { Linkedin, Mail, MessageCircle } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-5 h-5" />,
  Linkedin: <Linkedin className="w-5 h-5" />,
  MessageCircle: <MessageCircle className="w-5 h-5" />,
};

export default function Footer() {
  return (
    <footer className="relative bg-comic-dark text-white overflow-hidden">
      {/* Comic panel background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle, #FFD400 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center">
          {/* "The End" title */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <h2 className="font-comic text-5xl md:text-7xl text-comic-primary tracking-widest">
                THE END
              </h2>
              <div className="absolute -top-3 -right-6 w-8 h-8 bg-comic-secondary rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white text-xs">!</span>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-speech text-lg md:text-xl text-white/70 mb-8"
          >
            ...but every great story has another chapter.
          </motion.p>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-4 mb-10"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white text-comic-dark rounded-comic border-3 border-comic-dark flex items-center justify-center hover:bg-comic-primary hover:-translate-y-1 transition-all duration-200 shadow-comic"
                aria-label={link.label}
              >
                {iconMap[link.icon] || <Mail className="w-5 h-5" />}
              </a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="border-t-2 border-white/20 pt-6"
          >
            <p className="font-comic text-sm text-white/50 tracking-wide">
              © {new Date().getFullYear()} Ahmad Surya Alam Syah. All rights reserved.
            </p>
            <p className="font-comic text-xs text-white/30 mt-1 tracking-wider">
              Built with Next.js · TypeScript · Tailwind CSS · Framer Motion · GSAP
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
