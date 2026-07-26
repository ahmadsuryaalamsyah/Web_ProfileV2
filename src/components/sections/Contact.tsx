'use client';

import { profile, socialLinks } from '@/data/profile';
import ScrollReveal from '@/components/effects/ScrollReveal';
import HalftoneBackground from '@/components/effects/HalftoneBackground';
import SpeechBubble from '@/components/effects/SpeechBubble';
import { motion } from 'framer-motion';
import { Linkedin, Mail, MessageCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const iconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-5 h-5" />,
  Linkedin: <Linkedin className="w-5 h-5" />,
  MessageCircle: <MessageCircle className="w-5 h-5" />,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for non-HTTPS
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-comic-bg dark:bg-comic-dark/50"
    >
      <HalftoneBackground opacity={0.04} variant="dots" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal>
          <div className="mb-12">
            <span className="font-comic text-sm text-comic-primary tracking-widest uppercase">
              Contact
            </span>
            <h2 className="font-comic text-4xl md:text-6xl text-comic-dark dark:text-white mt-2 tracking-wider">
              Final Page
            </h2>
            <div className="w-24 h-1.5 bg-comic-primary mx-auto mt-4 rounded-full border-2 border-comic-dark" />
          </div>
        </ScrollReveal>

        {/* Speech bubble */}
        <ScrollReveal delay={0.2}>
          <div className="flex justify-center mb-12">
            <SpeechBubble size="lg" animate>
              <p className="font-speech text-xl md:text-2xl text-comic-dark leading-relaxed">
                Ready for the next adventure?
              </p>
              <p className="font-speech text-base text-comic-dark/60 mt-2">
                Let&apos;s build something together!
              </p>
            </SpeechBubble>
          </div>
        </ScrollReveal>

        {/* Contact cards */}
        <ScrollReveal delay={0.4}>
          <div className="grid grid-cols-3 gap-4 mb-12 max-w-md mx-auto">
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: [-2, 2, 0] }}
                className="flex flex-col items-center gap-2 bg-white dark:bg-comic-dark border-3 border-comic-dark rounded-comic-lg p-5 shadow-comic hover:shadow-comic-lg hover:bg-comic-primary/10 transition-all"
              >
                <div className="w-12 h-12 bg-comic-primary/10 border-2 border-comic-dark rounded-full flex items-center justify-center text-comic-dark dark:text-white">
                  {iconMap[link.icon]}
                </div>
                <span className="font-comic text-sm text-comic-dark dark:text-white tracking-wide">
                  {link.label}
                </span>
              </motion.a>
            ))}
          </div>
        </ScrollReveal>

        {/* Copy email */}
        <ScrollReveal delay={0.6}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={copyEmail}
            className="inline-flex items-center gap-2 font-comic text-base bg-comic-primary border-3 border-comic-dark rounded-comic px-6 py-3 shadow-comic hover:shadow-comic-lg transition-all text-comic-dark tracking-wide"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                Copy Email
              </>
            )}
          </motion.button>
        </ScrollReveal>
      </div>
    </section>
  );
}
