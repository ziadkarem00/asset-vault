'use client';

import React, { useRef, useEffect } from 'react';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES } from '@/data/assets';
import {
  Search,
  Heart,
  ShoppingBag,
  Sparkles,
  Command,
  X,
  SlidersHorizontal,
  Box,
} from 'lucide-react';
import { motion } from 'framer-motion';

export function Navbar() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    wishlist,
    cart,
    cartSubtotal,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsCommandPaletteOpen,
    activeFilterCount,
  } = useStore();

  const searchInputRef = useRef<HTMLInputElement>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-emerald-900/40 border-b border-zinc-800/50 py-1.5 px-4 text-center text-xs text-zinc-300 flex items-center justify-center gap-2">
        <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
          LAUNCH SALE
        </span>
        <span>Use code <strong className="font-mono text-emerald-400">LAUNCH20</strong> for 20% off all digital assets!</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-emerald-500 p-0.5 shadow-lg shadow-indigo-500/20 cursor-pointer"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                <Box className="w-5 h-5 text-white" />
              </div>
            </motion.div>
            
            <div
              className="cursor-pointer select-none"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-wider text-white text-lg font-mono">
                  ASSET <span className="text-emerald-400">//</span> VAULT
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-mono bg-zinc-800 text-zinc-400 border border-zinc-700">
                  v2.4
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 tracking-tight hidden sm:block">
                High-density digital infrastructure
              </p>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="flex-1 max-w-xl mx-2 hidden md:block">
            <div
              className="relative group cursor-pointer"
              onClick={() => setIsCommandPaletteOpen(true)}
            >
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
              <input
                ref={searchInputRef}
                type="text"
                readOnly
                value={searchQuery}
                placeholder="Search assets, categories, or type ⌘K..."
                className="w-full pl-10 pr-20 py-2 text-sm bg-zinc-900/90 text-zinc-100 placeholder-zinc-500 border border-zinc-800 rounded-xl cursor-pointer hover:border-zinc-700 focus:outline-none transition-all shadow-inner"
              />
              {searchQuery ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery('');
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white rounded-md transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800/90 border border-zinc-700 text-[10px] font-mono text-emerald-400 font-bold pointer-events-none group-hover:border-emerald-500/40 transition-colors">
                  <Command className="w-3 h-3" /> K
                </div>
              )}
            </div>
          </div>

          {/* Action Triggers */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Wishlist Trigger */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all group"
              title="Saved Items Wishlist"
            >
              <Heart className="w-4 h-4 group-hover:text-rose-400 transition-colors" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold font-mono flex items-center justify-center shadow-lg shadow-rose-500/30">
                  {wishlist.length}
                </span>
              )}
            </motion.button>

            {/* Cart Trigger */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white text-xs font-medium shadow-lg shadow-emerald-500/20 hover:from-emerald-500 hover:to-emerald-400 transition-all border border-emerald-400/30"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="font-semibold hidden sm:inline">Cart</span>
              {totalCartCount > 0 && (
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-zinc-950 text-emerald-400 text-[11px] font-mono font-bold flex items-center justify-center">
                    {totalCartCount}
                  </span>
                  <span className="font-mono text-emerald-100 hidden md:inline">
                    ${cartSubtotal}
                  </span>
                </div>
              )}
            </motion.button>
          </div>

        </div>

        {/* Category Bar Quick Links */}
        <div className="flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar border-t border-zinc-800/40">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === 'All'
                ? 'bg-zinc-100 text-zinc-950 shadow-md font-semibold'
                : 'bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-zinc-800/60'
            }`}
          >
            All Assets
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20 font-bold'
                  : 'bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-zinc-800/60'
              }`}
            >
              {cat}
            </button>
          ))}
          {activeFilterCount > 0 && (
            <span className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-800 text-emerald-400 text-[11px] font-mono border border-zinc-700">
              <SlidersHorizontal className="w-3 h-3" /> {activeFilterCount} active filter{activeFilterCount > 1 ? 's' : ''}
            </span>
          )}
        </div>

      </div>
    </header>
  );
}
