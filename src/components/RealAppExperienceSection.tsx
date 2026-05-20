'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const items = [
  { text: 'Track attendance instantly across all subjects' },
  { text: 'See subject-wise shortages at a glance' },
  { text: 'Plan safe leaves smarter' },
  { text: 'Monitor academic health clearly' },
];

export default function RealAppExperienceSection() {
  return (
    <section className="relative py-16 sm:py-24 px-6 bg-gradient-to-b from-white via-pulse-soft/20 to-white overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Built for real student life.
          </h2>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
            No fluff. No distractions. Just the tools you actually need.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          className="space-y-4 sm:space-y-5"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
              }}
              className="flex items-start gap-4 p-5 sm:p-6 bg-white border border-slate-200 rounded-xl shadow-sm group"
            >
              <CheckCircle className="w-5 h-5 text-pulse-green mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
              <p className="text-base sm:text-lg text-slate-700 font-medium">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
