'use client';

import { useState, useEffect, useCallback } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { APK_URL } from '@/lib/constants';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Experience', href: '#experience' },
  { label: 'Safety', href: '#safety' },
  { label: 'Download APK', href: '#download', primary: true },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    if (isMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, closeMenu]);

  const handleNavClick = useCallback(
    (href: string) => {
      closeMenu();
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    [closeMenu]
  );

  const handleDownloadClick = useCallback(() => {
    closeMenu();
    window.open(APK_URL, '_blank', 'noopener,noreferrer');
  }, [closeMenu]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-pulse-soft/60'
            : 'bg-transparent'
        }`}
      >
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          {/* Hamburger Menu */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-pulse-soft rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 text-slate-700" />
          </motion.button>

          {/* Get Access Button */}
          <motion.a
            href={APK_URL}
            target="_blank"
            rel="noopener noreferrer"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 text-white text-sm font-semibold rounded-lg transition-all duration-250 shadow-sm flex items-center gap-1.5"
            style={{
              background: 'linear-gradient(135deg, #4E7AC7, #73CFE0)',
              boxShadow: '0 4px 12px rgba(78, 122, 199, 0.25), inset 0 1px 1px rgba(255,255,255,0.3)',
            }}
          >
            <span>Get Access</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </nav>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.nav
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-white shadow-2xl shadow-black/10 flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-[0.1em]">
                  Attendance Intelligence
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={closeMenu}
                  className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </motion.button>
              </div>

              {/* Nav Items */}
              <div className="flex-1 px-3 pt-4 space-y-1">
                {navItems.map((item) => {
                  const isDownload = item.primary;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        if (isDownload) {
                          handleDownloadClick();
                        } else {
                          handleNavClick(item.href);
                        }
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                        isDownload
                          ? 'bg-pulse-accent text-white hover:bg-pulse-accent-hover shadow-sm'
                          : 'text-slate-700 hover:bg-pulse-soft hover:text-pulse-accent'
                      }`}
                    >
                      {isDownload && <ExternalLink className="w-3.5 h-3.5" />}
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="px-6 py-5 border-t border-slate-100">
                <p className="text-xs text-slate-400">
                  Built for students who care about their future.
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
