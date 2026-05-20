'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const slides = [
  {
    id: 'd',
    label: 'Dashboard',
    path: '/screenshots/d.png',
  },
  {
    id: 's',
    label: 'Subjects',
    path: '/screenshots/s.png',
  },
  {
    id: 'a',
    label: 'Analytics',
    path: '/screenshots/a.png',
  },
];

export default function AppCarousel() {
  const [[page, direction], setPage] = useState([0, 0]);

  const currentIndex = ((page % slides.length) + slides.length) % slides.length;

  const goNext = useCallback(() => {
    setPage(([p, d]) => [p + 1, 1]);
  }, []);

  const goPrev = useCallback(() => {
    setPage(([p, d]) => [p - 1, -1]);
  }, []);

  const goTo = useCallback((index: number) => {
    setPage(([p]) => {
      const diff = index - ((p % slides.length) + slides.length) % slides.length;
      return [p + diff, diff > 0 ? 1 : -1];
    });
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const handleDragEnd = (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
    const threshold = 60;
    if (info.offset.x < -threshold || (info.offset.x < 0 && info.velocity.x < -200)) {
      goNext();
    } else if (info.offset.x > threshold || (info.offset.x > 0 && info.velocity.x > 200)) {
      goPrev();
    }
  };

  const slide = slides[currentIndex];

  return (
    <section className="relative py-16 sm:py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            See it in action.
          </h2>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
            Swipe through the screens to explore the app experience.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="max-w-sm mx-auto">
          {/* Screenshot */}
          <div className="rounded-[16px] overflow-hidden shadow-sm border border-slate-300/40">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={slide.path}
                  alt={slide.label}
                  width={1440}
                  height={2920}
                  className="w-full h-auto block pointer-events-none select-none"
                  priority
                  quality={100}
                  sizes="(max-width: 640px) 90vw, 380px"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? 'w-6 bg-pulse-accent shadow-sm shadow-pulse-accent/30'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Label */}
          <motion.p
            key={slide.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center text-sm font-medium text-slate-500 mt-3"
          >
            {slide.label}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
