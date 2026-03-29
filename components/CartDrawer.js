'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white dark:bg-zinc-950 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Your Cart
                  {items.length > 0 && (
                    <span className="ml-2 text-sm font-normal text-zinc-400">
                      ({items.reduce((s, i) => s + i.quantity, 0)} items)
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">Your cart is empty</p>
                    <p className="text-xs text-zinc-500">Add something you love</p>
                  </div>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="text-sm font-semibold text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 px-6 py-2.5 rounded-xl hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-zinc-100 dark:bg-zinc-800">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug">{item.product.name}</p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                              {item.size} {item.color ? `· ${item.color}` : ''}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            className="text-zinc-400 hover:text-red-500 transition-colors flex-shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-0.5 border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-medium text-zinc-900 dark:text-zinc-100">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-zinc-200 dark:border-zinc-800 px-5 py-5 space-y-4 bg-white dark:bg-zinc-950">
                {/* Free shipping progress */}
                {cartTotal < 100 && (
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                      Add <span className="font-semibold text-zinc-900 dark:text-zinc-100">${(100 - cartTotal).toFixed(2)}</span> more for free shipping
                    </p>
                    <div className="h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-900 dark:bg-white rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((cartTotal / 100) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                )}
                {cartTotal >= 100 && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">✓ You've unlocked free shipping!</p>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">Subtotal</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-zinc-400">Taxes and shipping calculated at checkout</p>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold py-3.5 rounded-xl hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors min-h-[44px]"
                >
                  Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
