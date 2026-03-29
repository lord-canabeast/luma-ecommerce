'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.includes('@')) setSubmitted(true);
  };

  return (
    <section className="py-16 sm:py-20 px-5 bg-zinc-50 dark:bg-zinc-900/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-zinc-900 dark:bg-white overflow-hidden"
        >
          {/* background image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&h=600&fit=crop&q=80"
              alt=""
              className="w-full h-full object-cover opacity-20 dark:opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/90 via-zinc-900/70 to-zinc-900/40 dark:from-white/90 dark:via-white/70 dark:to-white/40" />
          </div>

          <div className="relative z-10 px-6 sm:px-12 py-12 sm:py-16">
            <div className="max-w-xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-4">
                Stay in the loop
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white dark:text-zinc-900 mb-3 leading-tight">
                10% off your first order —<br className="hidden sm:block" /> just for showing up.
              </h2>
              <p className="text-zinc-400 dark:text-zinc-500 text-sm sm:text-base mb-8 leading-relaxed max-w-sm">
                New drops, styling tips, and exclusive offers. Straight to your inbox, never to your spam folder.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                  </div>
                  <p className="text-white dark:text-zinc-900 font-medium text-sm">
                    You're in. Check your inbox for your discount code.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 text-sm bg-white/10 dark:bg-zinc-100 text-white dark:text-zinc-900 placeholder-zinc-500 border border-white/20 dark:border-zinc-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-white/30 dark:focus:ring-zinc-400 min-h-[44px]"
                  />
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-sm font-semibold px-5 py-3.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors min-h-[44px] flex-shrink-0"
                  >
                    Subscribe <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-4">
                12,000+ subscribers · No spam · Unsubscribe anytime
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
