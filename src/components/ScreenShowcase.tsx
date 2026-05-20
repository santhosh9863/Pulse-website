'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const tabs = [
  {
    id: 'd',
    label: 'Dashboard',
    title: 'Instant attendance clarity',
    description:
      'See your attendance health, safe leaves, and risk level immediately after opening the app.',
    bullets: [
      'Real-time attendance health',
      'Smart safe leave calculation',
      'Risk alerts before shortage',
      'Clean academic dashboard',
    ],
    path: '/screenshots/d.png',
  },
  {
    id: 's',
    label: 'Subjects',
    title: 'Track every subject separately',
    description:
      'Monitor individual subject performance and identify risky areas before they become critical.',
    bullets: [
      'Subject-wise tracking',
      'Attendance percentages',
      'Safe / warning indicators',
      'Required attendance insights',
    ],
    path: '/screenshots/s.png',
  },
  {
    id: 'a',
    label: 'Analytics',
    title: 'Understand patterns with analytics',
    description:
      'Visualize attendance trends and identify where improvement is needed.',
    bullets: [
      'Attendance comparison charts',
      'Highest & lowest subjects',
      'Trend visibility',
      'Academic performance overview',
    ],
    path: '/screenshots/a.png',
  },
];

export default function ScreenShowcase() {
  const [active, setActive] = useState('d');
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const phoneRef = useRef<HTMLDivElement>(null);
  const tab = tabs.find((t) => t.id === active) || tabs[0];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!phoneRef.current) return;
    const rect = phoneRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    setRotate({ x: -dy * 8, y: dx * 8 });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
      {/* Feature Content */}
      <div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              {tab.title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">
              {tab.description}
            </p>
            <ul className="space-y-2.5">
              {tab.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-slate-700 group">
                  <span className="w-1.5 h-1.5 bg-pulse-accent rounded-full mt-2 shrink-0 group-hover:scale-150 transition-transform duration-300"></span>
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Tabs + Phone Preview */}
      <div className="flex flex-col items-center gap-5">
        {/* Segmented Control */}
        <div className="flex gap-1 p-1 bg-pulse-soft rounded-lg">
          {tabs.map((t) => (
            <motion.button
              key={t.id}
              onClick={() => setActive(t.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-4 py-2 rounded-md text-sm font-medium transition-all ${
                active === t.id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {active === t.id && (
                <motion.div
                  layoutId="tabPill"
                  className="absolute inset-0 bg-white rounded-md shadow-sm"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Phone Mockup */}
        <motion.div
          ref={phoneRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="w-full max-w-[240px] sm:max-w-[280px]"
          style={{
            transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
        >
          <div className="rounded-[16px] overflow-hidden shadow-sm border border-slate-300/40">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Image
                  src={tab.path}
                  alt={tab.label}
                  width={1440}
                  height={2920}
                  className="w-full h-auto block"
                  priority
                  quality={100}
                  sizes="(max-width: 640px) 240px, 280px"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
