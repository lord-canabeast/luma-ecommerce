'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'clothing',
    label: 'Clothing',
    desc: '42 pieces',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80',
    tall: true,
  },
  {
    id: 'accessories',
    label: 'Accessories',
    desc: '28 pieces',
    image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&h=500&fit=crop&q=80',
    tall: false,
  },
  {
    id: 'footwear',
    label: 'Footwear',
    desc: '16 pieces',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&h=500&fit=crop&q=80',
    tall: false,
  },
  {
    id: 'home',
    label: 'Home & Living',
    desc: '19 pieces',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&h=500&fit=crop&q=80',
    tall: false,
  },
];

function CategoryCard({ cat, i, className = '', height = 'h-48 sm:h-64' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.07 }}
      className={className}
    >
      <Link
        href={`/products?category=${cat.id}`}
        className={`group relative flex overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 ${height} w-full`}
      >
        <img
          src={cat.image}
          alt={cat.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* content */}
        <div className="relative mt-auto w-full p-4 sm:p-5 flex items-end justify-between">
          <div>
            <p className="text-white font-bold text-base sm:text-lg leading-tight">{cat.label}</p>
            <p className="text-white/60 text-xs sm:text-sm mt-0.5">{cat.desc}</p>
          </div>
          <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0">
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function CategoryGrid() {
  return (
    <section className="py-16 sm:py-20 px-5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-8 sm:mb-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2 block">
              Browse by
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* Asymmetric grid — large clothing card left, 3 smaller right */}
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
          {/* Big left card — clothing */}
          <CategoryCard
            cat={categories[0]}
            i={0}
            className="lg:w-[42%] flex-shrink-0"
            height="h-56 sm:h-72 lg:h-[480px]"
          />

          {/* Right side — 3 stacked */}
          <div className="flex-1 flex flex-col gap-3 sm:gap-4">
            {/* top row — 2 side by side */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <CategoryCard cat={categories[1]} i={1} height="h-40 sm:h-52 lg:h-56" />
              <CategoryCard cat={categories[2]} i={2} height="h-40 sm:h-52 lg:h-56" />
            </div>
            {/* bottom — full width */}
            <CategoryCard cat={categories[3]} i={3} height="h-40 sm:h-52 lg:h-[200px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
