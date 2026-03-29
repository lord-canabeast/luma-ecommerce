'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-zinc-950 min-h-[90vh] flex items-center">

      {/* Full-bleed image — right side */}
      <div className="absolute inset-0 lg:left-[48%] z-0">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=1400&fit=crop&q=85"
            alt="LUMA Spring Collection"
            className="w-full h-full object-cover object-center"
          />
          {/* blend into bg on the left */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent dark:from-zinc-950 dark:via-zinc-950/20 dark:to-transparent" />
          {/* subtle bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent dark:from-zinc-950/10" />
        </motion.div>

        {/* floating cards — positioned inside the image area */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-10 left-6 lg:left-10 bg-white dark:bg-zinc-900 rounded-2xl px-4 py-3.5 shadow-2xl border border-zinc-200 dark:border-zinc-800 min-w-[200px]"
        >
          <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2.5">Trending Now</p>
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop&q=80"
              alt="Minimal Watch"
              className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
            />
            <div>
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Minimal Watch</p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">$189</span>
                <span className="text-zinc-200 dark:text-zinc-700">·</span>
                <div className="flex">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          className="absolute top-10 right-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold px-4 py-2.5 rounded-full shadow-lg"
        >
          Up to 30% Off
        </motion.div>
      </div>

      {/* Text content — left, with container-aligned padding */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="max-w-lg">

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              New Collection — Spring 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-[-0.04em] leading-[1.0] text-zinc-900 dark:text-white"
          >
            Minimal.
            <br />
            <span className="text-zinc-300 dark:text-zinc-700">Timeless.</span>
            <br />
            Yours.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-7 text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-sm"
          >
            Curated essentials built to last. For people who choose quality over everything else.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="flex flex-col sm:flex-row gap-3 mt-9"
          >
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold px-8 py-3.5 rounded-xl hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-all duration-200 shadow-lg shadow-zinc-900/20 hover:-translate-y-0.5 hover:shadow-xl min-h-[44px]"
            >
              Shop New Arrivals <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products?category=clothing"
              className="flex items-center justify-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 px-8 py-3.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all duration-200 min-h-[44px]"
            >
              View Lookbook
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="flex items-center gap-7 mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800"
          >
            <div>
              <p className="text-xl font-bold text-zinc-900 dark:text-white tabular-nums">12k+</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Customers</p>
            </div>
            <div className="w-px h-7 bg-zinc-200 dark:bg-zinc-800" />
            <div>
              <p className="text-xl font-bold text-zinc-900 dark:text-white">4.9</p>
              <div className="flex gap-0.5 mt-0.5">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              </div>
            </div>
            <div className="w-px h-7 bg-zinc-200 dark:bg-zinc-800" />
            <div>
              <p className="text-xl font-bold text-zinc-900 dark:text-white">Free</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Returns</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
