'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart, Check, Truck, RotateCcw, Shield, Minus, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';

const reviews = [
  { name: 'Sarah M.', rating: 5, date: 'March 2026', text: 'Absolutely love this. The quality exceeded my expectations — feels premium and fits perfectly. Already ordered in another colour.' },
  { name: 'James O.', rating: 5, date: 'February 2026', text: 'Wore this for three weeks straight before washing. Still looks brand new. Worth every penny.' },
  { name: 'Priya K.', rating: 4, date: 'February 2026', text: 'Beautiful piece, sizing runs slightly large so go one size down. Otherwise perfect — great material and finish.' },
  { name: 'Tom W.', rating: 5, date: 'January 2026', text: 'Fast shipping and impeccable packaging. The product itself is exactly as described — minimal, clean, well made.' },
];

export default function ProductPage() {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-zinc-500 mb-4">Product not found.</p>
        <Link href="/products" className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 underline">Back to products</Link>
      </div>
    </div>
  );

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const { addToCart } = useCart();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-5 py-8 sm:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-8 flex-wrap">
          <Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Products</Link>
          <span>/</span>
          <span className="text-zinc-600 dark:text-zinc-300 capitalize">{product.category}</span>
          <span>/</span>
          <span className="text-zinc-900 dark:text-zinc-100 font-medium truncate max-w-[140px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-3">
            <motion.div
              key={activeImg}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900"
            >
              <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`flex-1 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                      activeImg === i ? 'border-zinc-900 dark:border-white' : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:py-2">
            {product.badge && (
              <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-4 ${
                product.badge === 'Sale'
                  ? 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
              }`}>
                {product.badge}
              </span>
            )}

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-zinc-200 dark:text-zinc-700'}`} />
                ))}
              </div>
              <a href="#reviews" className="text-sm text-zinc-500 dark:text-zinc-400 hover:underline">
                {product.rating} · {product.reviews} reviews
              </a>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-3xl font-bold text-zinc-900 dark:text-white">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-zinc-400 line-through">${product.originalPrice}</span>
                  <span className="text-sm font-semibold text-red-500 bg-red-50 dark:bg-red-500/10 px-2 py-0.5 rounded-full">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Color selector */}
            <div className="mb-5">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-3">
                Colour: <span className="font-normal text-zinc-500 dark:text-zinc-400">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    title={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === color.name
                        ? 'border-zinc-900 dark:border-white scale-110 shadow-md'
                        : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-400'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Size</p>
                <button className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 underline underline-offset-2 transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all min-h-[44px] ${
                      selectedSize === size
                        ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white shadow-sm'
                        : sizeError
                        ? 'border-red-400 text-zinc-700 dark:text-zinc-300'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && <p className="text-xs text-red-500 mt-2">Please select a size to continue.</p>}
            </div>

            {/* Quantity selector */}
            <div className="mb-6">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-3">Quantity</p>
              <div className="flex items-center gap-0 border border-zinc-200 dark:border-zinc-700 rounded-xl overflow-hidden w-fit">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border-r border-zinc-200 dark:border-zinc-700"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-12 text-center text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-11 h-11 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border-l border-zinc-200 dark:border-zinc-700"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 text-sm font-semibold py-3.5 rounded-xl transition-all duration-200 min-h-[44px] shadow-sm ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-100 hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                {added ? <><Check className="w-4 h-4" /> Added to Cart</> : <><ShoppingBag className="w-4 h-4" /> Add to Cart</>}
              </button>
              <button
                onClick={() => setWishlisted(v => !v)}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                  wishlisted
                    ? 'bg-red-500 border-red-500 text-white'
                    : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-red-300 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-white' : ''}`} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              {[
                { icon: Truck, label: 'Free shipping', sub: 'Orders over $100' },
                { icon: RotateCcw, label: 'Free returns', sub: 'Within 30 days' },
                { icon: Shield, label: 'Secure pay', sub: '256-bit SSL' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <div className="w-9 h-9 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center mx-auto mb-1.5">
                    <Icon className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{label}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{sub}</p>
                </div>
              ))}
            </div>

            {/* Accordion — Product Details */}
            <div className="border-b border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setDetailsOpen(v => !v)}
                className="w-full flex items-center justify-between py-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100"
              >
                Product Details
                {detailsOpen ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
              </button>
              {detailsOpen && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed pb-4">{product.description}</p>
              )}
            </div>
          </div>
        </div>

        {/* Reviews section */}
        <div id="reviews" className="mt-16 sm:mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Customer Reviews
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{avgRating}</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">based on {reviews.length} reviews</span>
              </div>
            </div>
            <button className="text-sm font-semibold border border-zinc-200 dark:border-zinc-700 px-5 py-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors text-zinc-700 dark:text-zinc-300 self-start sm:self-auto">
              Write a Review
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{r.name}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{r.date}</p>
                  </div>
                  <div className="flex">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-200 dark:text-zinc-700'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{r.text}</p>
                <div className="flex items-center gap-1.5 mt-3">
                  <Check className="w-3 h-3 text-emerald-500" />
                  <span className="text-[11px] text-zinc-400 font-medium">Verified Purchase</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16 sm:mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
