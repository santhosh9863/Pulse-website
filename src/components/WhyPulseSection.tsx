'use client';

import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'Attendance Prediction',
    description: 'Know risk before shortage happens.',
    icon: TrendingUp,
  },
  {
    title: 'Smart Analytics',
    description: 'Understand attendance patterns clearly.',
    icon: BarChart3,
  },
  {
    title: 'Academic Safety',
    description: 'Stay above minimum attendance requirements.',
    icon: ShieldCheck,
  },
];

export default function WhyPulseSection() {
  return (
    <section id="features" className="relative py-16 sm:py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Why PULSE?
          </h2>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
            Built to help you stay ahead of attendance requirements — simply and intelligently.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-pulse-soft rounded-xl flex items-center justify-center mb-5 group-hover:bg-pulse-accent/10 transition-all duration-300">
                  <Icon className="w-5 h-5 text-pulse-accent group-hover:scale-110 group-hover:rotate-[3deg] transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
