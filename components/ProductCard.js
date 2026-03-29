'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';

const badgeStyles = {
  Sale: 'bg-red-500 text-white',
  New: 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900',
  Popular: 'bg-amber-500 text-white',
};

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    const defaultSize = product.sizes[product.sizes.length > 2 ? 1 : 0];
    const defaultColor = product.colors[0]?.name || '';
    addToCart(product, defaultSize, defaultColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link
        href={`/products/${product.id}`}
        className="group block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image container */}
        <div className="relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 aspect-[3/4]">
          {/* Primary image */}
          <img
            src={product.image}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
              hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />
          {/* Hover image */}
          <img
            src={product.hoverImage}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
              hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          />

          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${badgeStyles[product.badge]}`}>
              {product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setWishlisted((v) => !v); }}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
              wishlisted
                ? 'bg-red-500 text-white'
                : 'bg-white/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 opacity-0 group-hover:opacity-100'
            } backdrop-blur-sm`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-white' : ''}`} />
          </button>

          {/* Quick add button */}
          <div className={`absolute bottom-0 inset-x-0 p-3 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}>
            <button
              onClick={handleQuickAdd}
              className={`w-full flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-xl transition-all duration-200 min-h-[40px] ${
                added
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-lg'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {added ? 'Added to Cart ✓' : 'Quick Add'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-3 px-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">{product.category}</p>
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug line-clamp-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                {product.name}
              </h3>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <Star
                  key={s}
                  className={`w-3 h-3 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-zinc-200 dark:text-zinc-700'}`}
                />
              ))}
            </div>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-zinc-400 line-through">${product.originalPrice}</span>
            )}
            {product.originalPrice && (
              <span className="text-xs font-medium text-red-500">
                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-1 mt-2">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-3.5 h-3.5 rounded-full border border-zinc-200 dark:border-zinc-700 flex-shrink-0"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-zinc-400">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
