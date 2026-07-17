'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const links = [
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Reviews', href: '#reviews' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 transition-all duration-500 ${
          scrolled ? 'bg-cafe-bg/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <Link href="/" className="text-2xl font-serif tracking-widest text-cafe-cream hover:text-cafe-gold transition-colors duration-300">
          CRIOLLO
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest text-cafe-beige hover:text-cafe-gold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#reserve"
            className="px-6 py-3 border border-cafe-gold/30 text-cafe-gold uppercase tracking-widest text-xs hover:bg-cafe-gold hover:text-cafe-bg transition-all duration-300 rounded-full"
          >
            Reserve Table
          </Link>
        </div>

        <button
          className="md:hidden text-cafe-cream"
          onClick={() => setIsOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-cafe-bg/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-8 right-6 text-cafe-cream"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center space-y-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-serif text-cafe-cream hover:text-cafe-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.1 }}
                className="pt-8"
              >
                <Link
                  href="#reserve"
                  onClick={() => setIsOpen(false)}
                  className="px-8 py-4 bg-cafe-gold text-cafe-bg uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300 rounded-full"
                >
                  Reserve Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
