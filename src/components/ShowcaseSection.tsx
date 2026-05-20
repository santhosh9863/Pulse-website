'use client';

import { motion } from 'framer-motion';
import ScreenShowcase from './ScreenShowcase';

export default function ShowcaseSection() {
  return (
    <section id="experience" className="relative py-14 sm:py-20 px-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ top: ['10%', '20%', '10%'], right: ['5%', '15%', '5%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-pulse-soft/60 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ bottom: ['0%', '10%', '0%'], left: ['10%', '20%', '10%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-80 h-80 bg-pulse-soft/40 rounded-full blur-3xl"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center max-w-[580px] mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-pulse-soft rounded-full border border-pulse-accent/10 mb-4">
            <span className="w-1.5 h-1.5 bg-pulse-accent rounded-full"></span>
            <span className="text-xs font-medium text-pulse-accent tracking-wide">
              Live Product Experience
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 leading-tight">
            Everything you need to stay academically safe.
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            Track attendance, monitor risky subjects, and understand your academic position in real time.
          </p>
        </motion.div>

        {/* Interactive Showcase */}
        <ScreenShowcase />
      </div>
    </section>
  );
}
