'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const images = [
  '/images/food 2.jpg',
  '/images/food 3.jpg',
  '/images/food 4.jpg',
  '/images/food 5.jpg',
  '/images/food 6.jpg',
  '/images/Criollo Cafe outside.jpg',
];

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section id="gallery" ref={containerRef} className="py-32 bg-cafe-bg overflow-hidden relative">
      <div className="text-center mb-24 px-6">
        <h2 className="text-cafe-gold text-sm tracking-[0.3em] uppercase mb-4">The Aesthetic</h2>
        <h3 className="text-4xl md:text-5xl font-serif text-cafe-cream">Visual Symphony</h3>
      </div>

      <div className="flex gap-4 md:gap-8 px-4 md:px-8 h-[80vh] min-h-[600px] max-w-[100vw]">
        {/* Column 1 */}
        <motion.div style={{ y: y1 }} className="flex-1 flex flex-col gap-4 md:gap-8 min-w-[200px]">
          <div className="relative h-[40%] rounded-2xl overflow-hidden group">
            <Image src={images[0]} alt="Culinary art" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
          <div className="relative h-[60%] rounded-2xl overflow-hidden group">
            <Image src={images[1]} alt="Exquisite dish" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
        </motion.div>

        {/* Column 2 */}
        <motion.div style={{ y: y2 }} className="flex-1 flex flex-col gap-4 md:gap-8 min-w-[200px] -mt-[10%]">
          <div className="relative h-[60%] rounded-2xl overflow-hidden group">
            <Image src={images[2]} alt="Coffee and treats" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
          <div className="relative h-[40%] rounded-2xl overflow-hidden group">
            <Image src={images[3]} alt="Gourmet presentation" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
        </motion.div>

        {/* Column 3 - Hidden on smaller screens */}
        <motion.div style={{ y: y1 }} className="hidden md:flex flex-1 flex-col gap-8 min-w-[200px]">
          <div className="relative h-[50%] rounded-2xl overflow-hidden group">
            <Image src={images[4]} alt="Cafe detail" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
          <div className="relative h-[50%] rounded-2xl overflow-hidden group">
            <Image src={images[5]} alt="Cafe Exterior" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
