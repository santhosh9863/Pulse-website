'use client';

import { motion } from 'framer-motion';
import { Download, Play } from 'lucide-react';
import { APK_URL, APP_VERSION } from '@/lib/constants';

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};

export default function HeroButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="flex flex-col items-center gap-6 mb-12"
    >
      <div className="flex flex-col gap-3 w-full sm:flex-row sm:justify-center sm:gap-4">
        {/* Primary CTA - Download APK */}
        <motion.a
          href={APK_URL}
          target="_blank"
          rel="noopener noreferrer"
          download
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="relative px-6 py-3 min-h-[56px] text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-250 overflow-hidden group"
          style={{
            background: 'linear-gradient(135deg, #4E7AC7, #73CFE0)',
            border: '1px solid rgba(255,255,255,0.65)',
            boxShadow:
              '0 10px 25px rgba(78,122,199,0.22), inset 0 1px 1px rgba(255,255,255,0.55)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow =
              '0 16px 32px rgba(78,122,199,0.28), inset 0 1px 1px rgba(255,255,255,0.55)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow =
              '0 10px 25px rgba(78,122,199,0.22), inset 0 1px 1px rgba(255,255,255,0.55)';
          }}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-250"
            style={{
              background: 'linear-gradient(135deg, #3D68B3, #5CBACD)',
            }}
          />
          <span className="relative z-10">
            <Download className="w-5 h-5" />
          </span>
          <span className="relative z-10">Download APK</span>
        </motion.a>

        {/* Secondary CTA - Watch Preview */}
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => scrollTo('experience')}
          className="px-6 py-3 min-h-[56px] border border-slate-200 bg-white/80 text-slate-700 font-semibold rounded-xl flex items-center justify-center gap-2 hover:border-slate-300 hover:bg-white hover:shadow-md transition-all duration-250"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Watch Preview</span>
        </motion.button>
      </div>

      {/* Trust Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center space-y-1"
      >
        <p className="text-xs text-muted-text font-medium tracking-wide">
          Android APK &middot; Safe Download
        </p>
        <p className="text-xs text-muted-text">
          Version {APP_VERSION} &middot; Direct official build from PULSE
        </p>
      </motion.div>
    </motion.div>
  );
}
