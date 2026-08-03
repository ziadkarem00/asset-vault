'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '@/context/StoreContext';
import { Sparkles, X, Copy, Check, Zap, Clock, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function LaunchPromoModal() {
  const { applyCoupon, showToast } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{ hours: string; minutes: string; seconds: string }>({
    hours: '24',
    minutes: '00',
    seconds: '00',
  });

  // Open automatically on mount if not previously dismissed in session
  useEffect(() => {
    const dismissed = sessionStorage.getItem('vault_launch_promo_dismissed');
    if (!dismissed) {
      // Small delay for smooth entry after page render
      const timer = setTimeout(() => setIsOpen(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  // 24-Hour Countdown Timer with LocalStorage Persistence
  useEffect(() => {
    const DURATION_MS = 24 * 60 * 60 * 1000; // 24 Hours
    let startTimeStr = localStorage.getItem('vault_launch_timer_start');

    if (!startTimeStr) {
      startTimeStr = Date.now().toString();
      localStorage.setItem('vault_launch_timer_start', startTimeStr);
    }

    const startTime = parseInt(startTimeStr, 10);

    const updateTimer = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const remaining = Math.max(0, DURATION_MS - elapsed);

      if (remaining <= 0) {
        setTimeLeft({ hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const totalSec = Math.floor(remaining / 1000);
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;

      setTimeLeft({
        hours: h.toString().padStart(2, '0'),
        minutes: m.toString().padStart(2, '0'),
        seconds: s.toString().padStart(2, '0'),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem('vault_launch_promo_dismissed', 'true');
  };

  const handleClaimCode = () => {
    navigator.clipboard.writeText('LAUNCH20');
    applyCoupon('LAUNCH20');
    setCopied(true);
    showToast('Code LAUNCH20 copied & 20% OFF applied! 🚀', 'success');
    setTimeout(() => {
      setCopied(false);
      handleDismiss();
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleDismiss}
          className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', duration: 0.45 }}
          className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 sm:p-8 space-y-6 text-center"
        >
          {/* Glowing Ambient Background Effect */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-white transition-colors z-20"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            <Zap className="w-3.5 h-3.5 fill-emerald-400" />
            LIMITED TIME LAUNCH DEAL ⚡
          </div>

          {/* Title & Subhead */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
              Get <span className="text-emerald-400">20% OFF</span> Everything!
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm mx-auto">
              Unlock instant savings on all UI Kits, 3D Icon Packs, Next.js Boilerplates & Shaders in ASSET // VAULT.
            </p>
          </div>

          {/* 24-Hour Live Countdown Timer */}
          <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-center gap-1.5 text-zinc-400 text-xs font-mono">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>OFFER EXPIRES IN:</span>
            </div>
            <div className="flex items-center justify-center gap-2 font-mono text-2xl sm:text-3xl font-extrabold text-white">
              <div className="flex flex-col items-center">
                <span className="bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-xl text-emerald-400 shadow-inner">
                  {timeLeft.hours}
                </span>
                <span className="text-[10px] text-zinc-500 font-normal mt-1">HRS</span>
              </div>
              <span className="text-emerald-400 pb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-xl text-emerald-400 shadow-inner">
                  {timeLeft.minutes}
                </span>
                <span className="text-[10px] text-zinc-500 font-normal mt-1">MIN</span>
              </div>
              <span className="text-emerald-400 pb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-xl text-emerald-400 shadow-inner">
                  {timeLeft.seconds}
                </span>
                <span className="text-[10px] text-zinc-500 font-normal mt-1">SEC</span>
              </div>
            </div>
          </div>

          {/* Interactive Code Box */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
              Click box to copy & apply promo code
            </span>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleClaimCode}
              className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between font-mono transition-all ${
                copied
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-lg shadow-emerald-500/20'
                  : 'bg-zinc-950 border-zinc-800 hover:border-emerald-500/40 text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-emerald-400" />
                <span className="text-lg font-bold tracking-wider">LAUNCH20</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Applied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400" />
                    <span>Copy Code</span>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-2">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleClaimCode}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-zinc-950 font-bold text-sm shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-emerald-300 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-zinc-950" />
              Claim 20% Discount Now
            </motion.button>
            <button
              onClick={handleDismiss}
              className="text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              No thanks, I'll pay full price
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
