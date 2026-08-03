'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  Check,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    couponCode,
    setCouponCode,
    appliedDiscount,
    applyCoupon,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    setIsCheckoutOpen,
  } = useStore();

  const [inputCoupon, setInputCoupon] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon) {
      applyCoupon(inputCoupon);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-zinc-900 border-l border-zinc-800 shadow-2xl flex flex-col justify-between z-10"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white font-mono">YOUR VAULT CART</h2>
                  <p className="text-xs text-zinc-400">
                    {cart.length} {cart.length === 1 ? 'item' : 'items'} ready for instant delivery
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-zinc-800/60 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-500">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Your Cart is Empty</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                      Explore our marketplace to discover UI kits, boilerplates, 3D icons, and fonts.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs shadow-md"
                  >
                    Browse Marketplace
                  </button>
                </div>
              ) : (
                cart.map(({ asset, quantity }) => (
                  <motion.div
                    key={asset.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 flex gap-3.5 group"
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={asset.image}
                      alt={asset.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-800"
                    />

                    {/* Item Info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-white truncate">
                          {asset.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(asset.id)}
                          className="text-zinc-500 hover:text-rose-400 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[10px] font-mono text-zinc-400 block">
                        {asset.category} • {asset.fileFormat}
                      </span>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(asset.id, quantity - 1)}
                            className="p-1 text-zinc-400 hover:text-white rounded"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono text-white font-bold">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(asset.id, quantity + 1)}
                            className="p-1 text-zinc-400 hover:text-white rounded"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-bold font-mono text-emerald-400">
                          ${asset.price * quantity}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Cart Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-800 bg-zinc-950/80 space-y-4">
                {/* Coupon Code Input */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                    <input
                      type="text"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      placeholder="Promo code (e.g. LAUNCH20)"
                      className="w-full pl-9 pr-3 py-2 bg-zinc-900 text-xs text-white uppercase placeholder-zinc-500 border border-zinc-800 rounded-xl focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-200 hover:text-white hover:bg-zinc-700 transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {appliedDiscount > 0 && (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" /> Discount ({appliedDiscount}%)
                    </span>
                    <span>-${cartDiscount.toFixed(2)}</span>
                  </div>
                )}

                {/* Totals Breakdown */}
                <div className="space-y-1.5 text-xs text-zinc-400 font-mono pt-1">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-zinc-200">${cartSubtotal.toFixed(2)}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({appliedDiscount}%)</span>
                      <span>-${cartDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-zinc-800">
                    <span>Total Due</span>
                    <span className="text-emerald-400">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger Button */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-zinc-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-emerald-300 transition-all"
                >
                  <span>Proceed to Instant Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <p className="text-[10px] text-zinc-500 text-center flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" />
                  Encrypted Stripe checkout & instant license key delivery
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
