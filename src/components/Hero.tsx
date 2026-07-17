'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-cafe-bg">
      <motion.div style={{ y, scale }} className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-cafe-bg/60 via-cafe-bg/20 to-cafe-bg z-10" />
        <Image
          src="/images/inside 1.jpg"
          alt="Criollo Cafe Interior"
          fill
          className="object-cover"
          priority
        />
      </motion.div>

      <motion.div 
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center mt-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <span className="block text-cafe-gold text-sm tracking-[0.3em] uppercase mb-6">
            Lucknow's Finest
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-cafe-cream mb-6 tracking-tight text-balance"
        >
          CRIOLLO
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-cafe-beige max-w-xl text-lg md:text-xl font-light tracking-wide text-balance mb-12"
        >
          Continental • Coffee • Asian
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a
            href="#reserve"
            className="px-8 py-4 bg-cafe-gold text-cafe-bg uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300 rounded-full w-full sm:w-auto text-center font-medium"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="px-8 py-4 bg-transparent border border-cafe-gold/30 text-cafe-cream uppercase tracking-widest text-sm hover:bg-white/5 transition-colors duration-300 rounded-full w-full sm:w-auto text-center font-medium"
          >
            Explore Menu
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-cafe-beige/50 uppercase tracking-[0.2em] text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-cafe-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
