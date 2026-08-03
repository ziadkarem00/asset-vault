'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Toast() {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border text-white shadow-2xl backdrop-blur-xl max-w-sm ${
            toast.type === 'error'
              ? 'bg-rose-950/90 border-rose-800/80 shadow-rose-900/20'
              : toast.type === 'warning'
              ? 'bg-amber-950/90 border-amber-800/80 shadow-amber-900/20'
              : 'bg-zinc-900/95 border-zinc-800 shadow-2xl'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          ) : toast.type === 'warning' ? (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          ) : toast.type === 'info' ? (
            <Info className="w-5 h-5 text-indigo-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}

          <p className="text-xs font-medium text-zinc-200">{toast.message}</p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
