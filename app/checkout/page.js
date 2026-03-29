'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Lock, CreditCard } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const inputClass = 'w-full text-sm px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white focus:border-transparent transition-all min-h-[44px]';
const labelClass = 'block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2';

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState('');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', zip: '', country: '',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const discount = discountApplied ? cartTotal * 0.1 : 0;
  const shipping = cartTotal >= 100 ? 0 : 9.99;
  const orderTotal = cartTotal - discount + shipping;

  const applyDiscount = () => {
    if (discountApplied) return;
    if (discountCode.trim().toUpperCase() === 'LUMA10') {
      setDiscountApplied(true);
      setDiscountError('');
    } else {
      setDiscountError('Invalid code. Try LUMA10');
    }
  };

  if (placed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3 tracking-tight">Order Placed!</h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
            Thank you for your purchase. A confirmation has been sent to your email.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900/20 py-8 sm:py-12 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/products" className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <span className="text-xl font-bold tracking-[0.1em] text-zinc-900 dark:text-white uppercase">LUMA</span>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <Lock className="w-3.5 h-3.5" /> Secure Checkout
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact */}
              <div className="bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 shadow-sm">
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-5">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>First name</label>
                    <input required value={form.firstName} onChange={update('firstName')} placeholder="Alex" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Last name</label>
                    <input required value={form.lastName} onChange={update('lastName')} placeholder="Johnson" className={inputClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Email address</label>
                    <input required type="email" value={form.email} onChange={update('email')} placeholder="alex@email.com" className={inputClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Phone number</label>
                    <input type="tel" value={form.phone} onChange={update('phone')} placeholder="+1 (555) 000-0000" className={inputClass} />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 shadow-sm">
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-5">Shipping Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Street address</label>
                    <input required value={form.address} onChange={update('address')} placeholder="123 Main Street" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>City</label>
                    <input required value={form.city} onChange={update('city')} placeholder="New York" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>ZIP / Postcode</label>
                    <input required value={form.zip} onChange={update('zip')} placeholder="10001" className={inputClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Country</label>
                    <select required value={form.country} onChange={update('country')} className={inputClass}>
                      <option value="">Select country</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>Nigeria</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Payment</h2>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    <Lock className="w-3 h-3" /> SSL Secured
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className={labelClass}>Card number</label>
                    <div className="relative">
                      <input required value={form.cardNumber} onChange={update('cardNumber')} placeholder="1234 5678 9012 3456" maxLength={19} className={`${inputClass} pr-12`} />
                      <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Cardholder name</label>
                    <input required value={form.cardName} onChange={update('cardName')} placeholder="Alex Johnson" className={inputClass} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Expiry date</label>
                      <input required value={form.expiry} onChange={update('expiry')} placeholder="MM / YY" maxLength={7} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>CVV</label>
                      <input required value={form.cvv} onChange={update('cvv')} placeholder="123" maxLength={4} className={inputClass} />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold py-4 rounded-xl hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-all duration-200 min-h-[52px] shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Lock className="w-4 h-4" />
                Place Order · ${orderTotal.toFixed(2)}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 shadow-sm sticky top-24">
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-5">Order Summary</h2>
              <div className="space-y-4 mb-5 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.key} className="flex gap-3">
                    <div className="relative w-14 h-14 flex-shrink-0 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-[9px] font-bold rounded-full flex items-center justify-center w-5 h-5">{item.quantity}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{item.product.name}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.size} · {item.color}</p>
                    </div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex-shrink-0">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                {items.length === 0 && (
                  <p className="text-sm text-zinc-400 text-center py-4">No items in cart</p>
                )}
              </div>

              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400">Subtotal</span>
                  <span className="text-zinc-900 dark:text-zinc-100 font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400">Shipping</span>
                  <span className={shipping === 0 ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-zinc-900 dark:text-zinc-100 font-medium'}>
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-600 dark:text-emerald-400">Discount (LUMA10)</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">Total</span>
                  <span className="font-bold text-zinc-900 dark:text-zinc-100 text-base">${orderTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Discount code */}
              <div className="mt-4">
                {discountApplied ? (
                  <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">LUMA10 applied — 10% off</span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={discountCode}
                        onChange={(e) => { setDiscountCode(e.target.value); setDiscountError(''); }}
                        placeholder="Discount code"
                        className="flex-1 text-sm px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white focus:border-transparent transition-all min-h-[44px]"
                        onKeyDown={(e) => e.key === 'Enter' && applyDiscount()}
                      />
                      <button
                        type="button"
                        onClick={applyDiscount}
                        className="px-4 py-3 text-sm font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors flex-shrink-0 min-h-[44px]"
                      >
                        Apply
                      </button>
                    </div>
                    {discountError && (
                      <p className="text-xs text-red-500 dark:text-red-400 px-1">{discountError}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
