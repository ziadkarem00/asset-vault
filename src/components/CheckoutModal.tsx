'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import {
  X,
  ShieldCheck,
  CreditCard,
  Lock,
  CheckCircle2,
  Download,
  Key,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export function CheckoutModal() {
  const {
    cart,
    clearCart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartTotal,
    cartSubtotal,
    appliedDiscount,
    showToast,
  } = useStore();

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [email, setEmail] = useState('creator@antigravity.io');
  const [name, setName] = useState('Alex Rivera');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isCheckoutOpen) return null;

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');

    // Trigger celebration confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#6366f1', '#a855f7', '#f59e0b'],
    });

    showToast('Payment successful! Assets ready for download.', 'success');
  };

  const handleCopyLicense = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    showToast('License key copied!', 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleClose = () => {
    if (step === 'success') {
      clearCart();
    }
    setStep('form');
    setIsCheckoutOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10"
        >
          {/* Modal Header */}
          <div className="p-5 border-b border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white font-mono">
                  {step === 'form' ? 'SECURE STRIPE CHECKOUT' : 'PURCHASE CONFIRMED'}
                </h2>
                <p className="text-xs text-zinc-400">
                  {step === 'form' ? '256-bit SSL encrypted vault transaction' : 'Order #AV-984201'}
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Step */}
          {step === 'form' ? (
            <form onSubmit={handleCompleteOrder} className="p-6 space-y-5">
              {/* Order Items Preview */}
              <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                  <span>Vault Package ({cart.length} items)</span>
                  <span className="text-emerald-400 font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {cart.map(({ asset }) => (
                    <img
                      key={asset.id}
                      src={asset.image}
                      alt={asset.title}
                      className="w-10 h-10 rounded-lg object-cover border border-zinc-800 shrink-0"
                      title={asset.title}
                    />
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-zinc-400">CUSTOMER INFO</h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-[11px] text-zinc-400 font-mono block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2 bg-zinc-950 text-xs text-white border border-zinc-800 rounded-xl focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-zinc-400 font-mono block mb-1">
                      Email for License Delivery
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2 bg-zinc-950 text-xs text-white border border-zinc-800 rounded-xl focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Mock Card Payment Details */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-zinc-400 flex items-center justify-between">
                  <span>PAYMENT METHOD</span>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                    <Lock className="w-3 h-3" /> Test Card Loaded
                  </span>
                </h3>
                <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-white font-mono">{cardNumber}</span>
                    </div>
                    <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                      VISA
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-zinc-400">
                    <div>Exp: 08/28</div>
                    <div>CVC: 888</div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-zinc-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-emerald-300 transition-all"
              >
                <span>Pay ${cartTotal.toFixed(2)} & Download</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          ) : (
            /* Success Order Step */
            <div className="p-6 space-y-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-white">Payment Successful!</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Confirmation sent to <strong className="text-emerald-400">{email}</strong>
                </p>
              </div>

              {/* License Keys & Downloads List */}
              <div className="space-y-3 text-left">
                <h4 className="text-xs font-mono font-bold text-zinc-400">
                  INSTANT FILE DOWNLOADS & LICENSES
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {cart.map(({ asset }) => {
                    const licenseKey = `AV-${asset.id.toUpperCase()}-LIC-${Math.floor(
                      1000 + Math.random() * 9000
                    )}`;
                    return (
                      <div
                        key={asset.id}
                        className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white truncate max-w-[200px]">
                            {asset.title}
                          </span>
                          <button
                            onClick={() =>
                              showToast(`Downloading ${asset.title} (${asset.fileSize})...`, 'success')
                            }
                            className="px-2.5 py-1 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-[11px] flex items-center gap-1 hover:bg-emerald-400 transition-colors"
                          >
                            <Download className="w-3 h-3" /> Download ZIP
                          </button>
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-1 border-t border-zinc-900">
                          <span className="flex items-center gap-1">
                            <Key className="w-3 h-3 text-amber-400" /> {licenseKey}
                          </span>
                          <button
                            onClick={() => handleCopyLicense(licenseKey)}
                            className="hover:text-white"
                          >
                            {copiedKey === licenseKey ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-zinc-800 text-white font-bold text-xs hover:bg-zinc-700 transition-colors"
              >
                Return to Marketplace
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
