'use client';

import { motion } from 'framer-motion';

const messages = [
  'Free shipping on orders over $100',
  '✦',
  'Free returns on all orders',
  '✦',
  'Use code LUMA20 for 20% off your first order',
  '✦',
  'New arrivals every Thursday',
  '✦',
  'Sustainably made · Ethically sourced',
  '✦',
];

export default function PromoBanner() {
  const doubled = [...messages, ...messages];

  return (
    <div className="bg-zinc-900 dark:bg-white py-3 overflow-hidden">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
        className="flex gap-8 whitespace-nowrap w-max"
      >
        {doubled.map((msg, i) => (
          <span
            key={i}
            className={`text-xs font-medium uppercase tracking-widest flex-shrink-0 ${
              msg === '✦'
                ? 'text-white/30 dark:text-zinc-400'
                : 'text-white dark:text-zinc-900'
            }`}
          >
            {msg}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
