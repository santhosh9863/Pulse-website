'use client';

import { motion } from 'framer-motion';
import { Shield, Eye, GraduationCap, Zap, Download, Smartphone, ShieldCheck, ArrowRight } from 'lucide-react';

const trustCards = [
  {
    title: 'Minimal Permissions',
    description: 'Only essential permissions required for core functionality.',
    icon: Shield,
  },
  {
    title: 'No Hidden Tracking',
    description: 'PULSE is focused on attendance management — not invasive analytics.',
    icon: Eye,
  },
  {
    title: 'Student-Focused Experience',
    description: 'Designed specifically for clarity, simplicity, and academic safety.',
    icon: GraduationCap,
  },
  {
    title: 'Lightweight Performance',
    description: 'Optimized for smooth performance and clean usability.',
    icon: Zap,
  },
];

const installSteps = [
  {
    step: 1,
    title: 'Download the APK',
    description: 'Tap the Download APK button to get the latest build.',
    icon: Download,
  },
  {
    step: 2,
    title: 'Open the downloaded file',
    description: 'Locate the file in your notifications or Downloads folder.',
    icon: Smartphone,
  },
  {
    step: 3,
    title: 'Standard warning may appear',
    description:
      'Android may display a standard installation warning. This is normal for independently distributed apps.',
    icon: ShieldCheck,
  },
  {
    step: 4,
    title: 'Continue installation',
    description: 'Confirm installation and open PULSE. You\'re all set.',
    icon: ArrowRight,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function SafetyTrustSection() {
  return (
    <section id="safety" className="relative py-16 sm:py-24 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-pulse-soft rounded-full border border-pulse-accent/10 mb-5">
            <div className="w-1.5 h-1.5 bg-pulse-green rounded-full"></div>
            <span className="text-xs font-medium text-pulse-accent tracking-wide">
              Independent Distribution
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Built with transparency.
          </h2>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
            PULSE is designed for students who want a cleaner and smarter way to manage attendance.
          </p>
        </motion.div>

        {/* Main Trust Card - APK Warning Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: '-80px' }}
          className="p-8 sm:p-10 bg-white border border-slate-200 rounded-3xl shadow-sm mb-8 sm:mb-10"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-4">
            Why does Android show a warning?
          </h3>
          <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              PULSE is currently distributed independently while verification and public store
              publishing are in progress.
            </p>
            <p>
              Because the app is not yet distributed through Google Play, Android may show a
              standard installation warning before installation.
            </p>
            <p>
              This does not mean the application is harmful. The warning appears for most
              independently distributed Android applications.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-sm text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
              Play Store release is in progress.
            </p>
          </div>
        </motion.div>

        {/* Trust Pill Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-12 sm:mb-16"
        >
          {trustCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={itemVariants}
                className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-pulse-soft rounded-xl flex items-center justify-center shrink-0 mt-0.5 group-hover:shadow-sm transition-shadow duration-300">
                    <Icon className="w-[18px] h-[18px] text-pulse-accent group-hover:-translate-y-[1px] transition-transform duration-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm mb-1">
                      {card.title}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Install Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              How to Install PULSE
            </h3>
            <p className="text-sm text-slate-500">
              A simple guide to get started in under a minute.
            </p>
          </div>

          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-divider hidden sm:block"></div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
              className="space-y-5"
            >
              {installSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
                    }}
                    className="relative flex items-start gap-5 p-5 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm group"
                  >
                    {/* Step number */}
                    <div className="relative z-10 w-12 h-12 bg-pulse-soft rounded-xl flex items-center justify-center shrink-0 group-hover:bg-pulse-accent/10 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-pulse-accent" />
                    </div>
                    <div className="pt-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-pulse-accent uppercase tracking-wider">
                          Step {step.step}
                        </span>
                      </div>
                      <h4 className="font-semibold text-slate-900 text-sm sm:text-base mb-1">
                        {step.title}
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
