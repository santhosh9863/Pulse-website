'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import HeroButtons from './HeroButtons';

const particles = [
  { size: 6, x: '15%', y: '20%', duration: 18, delay: 0, opacity: 0.06 },
  { size: 4, x: '75%', y: '30%', duration: 22, delay: 2, opacity: 0.08 },
  { size: 8, x: '50%', y: '60%', duration: 26, delay: 4, opacity: 0.05 },
  { size: 5, x: '85%', y: '70%', duration: 20, delay: 1, opacity: 0.07 },
  { size: 10, x: '25%', y: '80%', duration: 24, delay: 3, opacity: 0.04 },
  { size: 4, x: '60%', y: '15%', duration: 28, delay: 5, opacity: 0.06 },
];

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-white via-pulse-soft/20 to-white pt-24 pb-16 sm:pb-20 px-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            top: ['0%', '10%', '0%'],
            left: ['5%', '15%', '5%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-pulse-accent/6 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            bottom: ['5%', '15%', '5%'],
            right: ['10%', '0%', '10%'],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-80 h-80 bg-pulse-accent/4 rounded-full blur-3xl"
        />
        {particles.map((p, i) => (
          <motion.div
            key={i}
            animate={{
              x: ['0px', '30px', '-20px', '10px', '0px'],
              y: ['0px', '-40px', '20px', '-15px', '0px'],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
            className="absolute rounded-full bg-pulse-accent pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              left: p.x,
              top: p.y,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-6xl mx-auto">
        {/* Hero Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-8 sm:mb-12"
        >
          {/* Official Logo */}
          <motion.div variants={itemVariants} className="flex justify-center mb-4">
            <div className="max-w-[240px] sm:max-w-[320px] lg:max-w-[420px] overflow-hidden">
              <Image
                src="/screenshots/logo.png"
                alt="PULSE"
                width={1254}
                height={1254}
                className="w-full h-auto block"
                priority
                quality={100}
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 420px"
              />
            </div>
          </motion.div>

          {/* Label */}
          <motion.div variants={itemVariants} className="mb-7">
            <span className="inline-block px-5 py-2 bg-pulse-soft border border-pulse-accent/10 text-pulse-accent text-xs font-medium tracking-[0.15em] rounded-full">
              Attendance Intelligence
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-slate-900 mb-6"
          >
            <span className="block">Your attendance.</span>
            <span className="block bg-gradient-to-r from-[#4E7AC7] via-[#5FAED5] to-[#73CFE0] bg-clip-text text-transparent">
              Under your control.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Track attendance, predict risk, and stay academically safe. Built for students who care about their future.
          </motion.p>
        </motion.div>

        {/* CTA Buttons */}
        <HeroButtons />
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none"></div>
    </section>
  );
}
