'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 bg-cafe-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="order-2 lg:order-1 relative h-[600px] w-full rounded-2xl overflow-hidden group">
            <motion.div style={{ y: y1 }} className="absolute inset-0 h-[120%] -top-[10%]">
              <Image
                src="/images/inside 2.jpg"
                alt="Criollo Cafe Atmosphere"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-1000" />
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-cafe-gold text-sm tracking-[0.3em] uppercase mb-4">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-cafe-cream leading-tight mb-8">
                A sanctuary of taste in the heart of Hazratganj.
              </h3>
              <div className="space-y-6 text-cafe-beige/80 font-light leading-relaxed">
                <p>
                  Located at Le Press on Naval Kishore Road, Criollo is more than a café—it is a destination for those who seek the extraordinary.
                </p>
                <p>
                  We blend the rich traditions of Continental and Asian cuisines with world-class coffee craft. Whether it's a casual lunch, an elegant dinner, or handcrafted cocktails in the evening, every detail is designed for perfection.
                </p>
              </div>

              <div className="mt-12 pt-12 border-t border-cafe-gold/10 grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-cafe-cream font-serif text-lg mb-4">Experience</h4>
                  <ul className="space-y-2 text-sm text-cafe-beige/60">
                    <li>Lunch & Dinner</li>
                    <li>Craft Cocktails</li>
                    <li>Premium Coffee</li>
                    <li>Indoor Seating</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-cafe-cream font-serif text-lg mb-4">Location</h4>
                  <p className="text-sm text-cafe-beige/60 mb-2">
                    Le press, 29 Naval Kishore Rd,
                    <br />
                    Hazratganj, Lucknow
                  </p>
                  <p className="text-sm text-cafe-gold">
                    Open 11:00 AM - 9:30 PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
