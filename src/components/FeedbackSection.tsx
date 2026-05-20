'use client';

import { motion } from 'framer-motion';

const feedback = [
  {
    quote:
      'The attendance prediction feature actually works. I knew exactly which subjects needed attention before the shortage hit.',
    name: 'Sanjay K',
    role: 'Computer Science, 2nd Year',
  },
  {
    quote:
      'I used to manually track attendance in a notebook. PULSE cleaned everything up and the analytics showed me patterns I completely missed.',
    name: 'Rahul',
    role: 'Computer Science, 2nd Year',
  },
  {
    quote:
      'The safe leave calculator saved me this semester. I could plan my leaves without worrying about falling below minimum attendance.',
    name: 'Infant stijo ',
    role: 'Computer Science, 2nd Year',
  },
  {
    quote:
      'Clean UI, no clutter, and the risk alerts are genuinely helpful. It just works without needing to figure anything out.',
    name: 'Surya ',
    role: 'Computer Science, 2nd Year',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeedbackSection() {
  return (
    <section className="relative py-16 sm:py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            What students say.
          </h2>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
            Real feedback from students who tested PULSE to stay on top of attendance.
          </p>
        </motion.div>

        {/* Feedback Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
        >
          {feedback.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-pulse-accent/20"
                >
                  <path
                    d="M10 11H6C5.44772 11 5 10.5523 5 10V6C5 5.44772 5.44772 5 6 5H10C10.5523 5 11 5.44772 11 6V10C11 10.5523 10.5523 11 10 11Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M10 11H6C5.44772 11 5 10.5523 5 10V6C5 5.44772 5.44772 5 6 5H10C10.5523 5 11 5.44772 11 6V10C11 10.5523 10.5523 11 10 11Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    transform="translate(8, 8)"
                  />
                </svg>
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Student Info */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-pulse-soft flex items-center justify-center text-xs font-semibold text-pulse-accent shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
