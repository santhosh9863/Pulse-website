'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Features', onClick: () => scrollToSection('features') },
    { label: 'Experience', onClick: () => scrollToSection('experience') },
    { label: 'Installation', onClick: () => scrollToSection('safety') },
    { label: 'Privacy', onClick: () => scrollToSection('safety') },
  ];

  return (
    <footer className="bg-surface border-t border-divider">
      {/* Closing Statement */}
      <div className="max-w-6xl mx-auto px-6 pt-16 sm:pt-20 pb-10 sm:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-60px' }}
          className="text-center max-w-lg mx-auto"
        >
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Built for students who want clarity, safety, and smarter attendance tracking.
          </p>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-divider"></div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16">
          {/* Brand Block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="mb-3">
              <span className="text-xl font-medium tracking-[0.2em] text-[#1E293B]">
                PULSE
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-2">
              Attendance Intelligence
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Built for students who want clarity and smarter academic tracking.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true, margin: '-60px' }}
            className="sm:text-right"
          >
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={link.onClick}
                    className="text-sm text-slate-500 hover:text-pulse-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Transparency Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 sm:mt-12 pt-6 border-t border-divider/50"
        >
          <p className="text-xs text-slate-400 leading-relaxed max-w-lg sm:max-w-xl">
            Android may display a standard APK installation warning for independently distributed apps.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Play Store release in progress.
          </p>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-divider"></div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400"
        >
          <span>&copy; 2026 PULSE</span>
          <span>Designed for students.</span>
        </motion.div>
      </div>

      {/* Developer Credit */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-divider/50"></div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-5">
        <p className="text-center text-xs text-slate-400">
          Built by{' '}
          <a
            href="https://portfolio-nine-ebon-19.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pulse-accent font-medium hover:text-pulse-accent-hover hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            Santhosh Krishna R
          </a>
        </p>
      </div>
    </footer>
  );
}
