'use client';

import { motion } from 'framer-motion';

const reviews = [
  {
    name: 'Ubaid Sheikh',
    text: 'This is the best cafe in Hazratganj in the heart of Lucknow. Service, Food taste, quantity and Ambience all are top notch. You must give it a try and Criollo is on my top cafe list.',
    rating: 5,
  },
  {
    name: 'Shreshtha Sharma',
    text: 'Lovely experience. Super cozy environment and amazing service. Would absolutely recommend for a cozy wind down session.',
    rating: 5,
  },
  {
    name: 'Aakash Asthana',
    text: 'Good one! You can visit for a british style architecture and great coffee.',
    rating: 5,
  },
  {
    name: 'Janhavi Shukla',
    text: 'The experience was great, food was great and the ambience was amazing. Had a good staff treat us very well.',
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-32 px-6 bg-cafe-charcoal border-y border-cafe-gold/10 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-cafe-gold/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-cafe-gold text-sm tracking-[0.3em] uppercase mb-4">Guest Book</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-cafe-cream">Words of Appreciation</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="p-10 bg-cafe-bg/50 border border-cafe-gold/10 rounded-2xl hover:border-cafe-gold/30 transition-colors duration-500 group"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-cafe-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-cafe-beige font-serif text-xl leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cafe-gold/10 flex items-center justify-center border border-cafe-gold/20">
                  <span className="text-cafe-gold font-serif text-lg">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <h4 className="text-cafe-cream uppercase tracking-widest text-xs">{review.name}</h4>
                  <span className="text-cafe-beige/40 text-xs">Local Guide</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
