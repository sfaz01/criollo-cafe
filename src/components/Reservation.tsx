'use client';

import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  guests: z.string().min(1, 'Number of guests is required'),
  occasion: z.string().optional(),
  preference: z.string().optional(),
  requests: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function Reservation() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <section id="reserve" className="py-32 px-6 bg-cafe-bg relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-cafe-gold text-sm tracking-[0.3em] uppercase mb-4">Reservations</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-cafe-cream">Secure Your Table</h3>
          <p className="mt-6 text-cafe-beige/60 font-light max-w-lg mx-auto">
            Experience culinary excellence. Reserve your table for an unforgettable evening at Criollo.
          </p>
        </div>

        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 border border-cafe-gold/30 bg-cafe-gold/5 rounded-2xl text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-cafe-gold/20 flex items-center justify-center text-cafe-gold">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl font-serif text-cafe-cream mb-4">Reservation Confirmed</h4>
            <p className="text-cafe-beige/80">
              We look forward to welcoming you. A confirmation email has been sent.
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="mt-8 px-8 py-3 border border-cafe-gold/30 text-cafe-gold uppercase tracking-widest text-xs hover:bg-cafe-gold hover:text-cafe-bg transition-colors rounded-full"
            >
              Make Another Reservation
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Name</label>
                <input 
                  {...register('name')}
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors" 
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500/80 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Email</label>
                <input 
                  {...register('email')}
                  type="email"
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors" 
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500/80 text-xs mt-1">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Phone</label>
                <input 
                  {...register('phone')}
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors" 
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="text-red-500/80 text-xs mt-1">{errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Guests</label>
                <select 
                  {...register('guests')}
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors appearance-none"
                >
                  <option value="" className="bg-cafe-bg">Select Guests</option>
                  <option value="1" className="bg-cafe-bg">1 Person</option>
                  <option value="2" className="bg-cafe-bg">2 People</option>
                  <option value="3" className="bg-cafe-bg">3 People</option>
                  <option value="4" className="bg-cafe-bg">4 People</option>
                  <option value="5+" className="bg-cafe-bg">5+ People</option>
                </select>
                {errors.guests && <p className="text-red-500/80 text-xs mt-1">{errors.guests.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Date</label>
                <input 
                  {...register('date')}
                  type="date"
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors" 
                />
                {errors.date && <p className="text-red-500/80 text-xs mt-1">{errors.date.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Time</label>
                <input 
                  {...register('time')}
                  type="time"
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors" 
                />
                {errors.time && <p className="text-red-500/80 text-xs mt-1">{errors.time.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Occasion (Optional)</label>
                <select 
                  {...register('occasion')}
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors appearance-none"
                >
                  <option value="" className="bg-cafe-bg">Select Occasion</option>
                  <option value="birthday" className="bg-cafe-bg">Birthday</option>
                  <option value="anniversary" className="bg-cafe-bg">Anniversary</option>
                  <option value="business" className="bg-cafe-bg">Business Meeting</option>
                  <option value="date" className="bg-cafe-bg">Date Night</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Seating Preference</label>
                <select 
                  {...register('preference')}
                  className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors appearance-none"
                >
                  <option value="" className="bg-cafe-bg">No Preference</option>
                  <option value="indoor" className="bg-cafe-bg">Indoor</option>
                  <option value="outdoor" className="bg-cafe-bg">Outdoor</option>
                  <option value="window" className="bg-cafe-bg">Window Seat</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-cafe-beige/70">Special Requests</label>
              <textarea 
                {...register('requests')}
                rows={3}
                className="w-full bg-transparent border-b border-cafe-gold/30 py-3 text-cafe-cream focus:border-cafe-gold focus:outline-none transition-colors resize-none" 
                placeholder="Any dietary requirements or special notes..."
              />
            </div>

            <div className="pt-8 text-center">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="px-12 py-4 bg-cafe-gold text-cafe-bg uppercase tracking-widest text-sm hover:bg-white transition-all duration-300 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Confirming...' : 'Complete Reservation'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
