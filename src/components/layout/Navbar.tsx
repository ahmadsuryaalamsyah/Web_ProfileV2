'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProfileApi } from '@/hooks/useSectionData';
import { Menu, X, Sun, Moon } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function Navbar() {
  const {
    data: { navItems },
  } = useProfileApi();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (
      stored === 'dark' ||
      (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      setDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  };

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'py-2.5 bg-white/85 dark:bg-[#0D0D11]/85 backdrop-blur-md border-b border-neutral-200/70 dark:border-zinc-800/80 shadow-xs'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="inline-flex items-center cursor-pointer group"
          >
            <Logo size="sm" />
          </a>

          {/* Desktop Nav Links (shown on >= 1280px so tablets never overflow) */}
          <nav className="hidden xl:flex items-center gap-0.5 px-2.5 py-1.5 bg-white/90 dark:bg-zinc-900/90 rounded-full border border-neutral-200/80 dark:border-zinc-800 shadow-sm">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="px-2.5 py-1 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden xl:flex items-center gap-2.5 flex-shrink-0">
            <button
              onClick={toggleDark}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-lg border border-neutral-200 dark:border-zinc-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-zinc-850 transition-colors"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-600" />}
            </button>

            <button
              onClick={() => handleNavClick('#contact')}
              className="px-3.5 py-1.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-semibold rounded-lg shadow-sm transition-colors whitespace-nowrap"
            >
              Contact Me
            </button>
          </div>

          {/* Mobile & Tablet Menu & Theme Toggle */}
          <div className="flex xl:hidden items-center gap-2 flex-shrink-0">
            <button
              onClick={toggleDark}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-lg border border-neutral-200 dark:border-zinc-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300"
            >
              {dark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-neutral-600" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="w-8 h-8 rounded-lg border border-neutral-200 dark:border-zinc-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="xl:hidden border-b border-neutral-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D11] px-5 py-4 shadow-lg overflow-hidden"
          >
            <div className="max-w-7xl mx-auto flex flex-col gap-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left font-medium text-sm py-2 px-3 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-zinc-800/70 hover:text-purple-600 transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-neutral-100 dark:border-zinc-800 mt-1">
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="w-full text-center py-2.5 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold text-xs rounded-lg"
                >
                  Contact Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
