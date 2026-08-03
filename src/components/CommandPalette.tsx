'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, DigitalAsset } from '@/data/assets';
import {
  Search,
  Command,
  ShoppingBag,
  Heart,
  RotateCcw,
  Tag,
  Layers,
  Sparkles,
  ArrowRight,
  CornerDownLeft,
  X,
  Zap,
  Box,
  SlidersHorizontal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CommandItem {
  id: string;
  type: 'category' | 'navigation' | 'action' | 'asset';
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  badge?: string;
  onSelect: () => void;
}

export function CommandPalette() {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setSelectedCategory,
    setIsCartOpen,
    setIsWishlistOpen,
    resetAllFilters,
    setFreeOnly,
    freeOnly,
    setQuickPreviewAsset,
    assets,
    showToast,
  } = useStore();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Focus search input on open
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  // Build command items list
  const commandItems = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [];

    // Quick Actions / Navigation
    list.push(
      {
        id: 'nav-cart',
        type: 'navigation',
        title: 'Open Cart Drawer',
        subtitle: 'View items ready for checkout',
        icon: <ShoppingBag className="w-4 h-4 text-emerald-400" />,
        badge: 'Navigation',
        onSelect: () => {
          setIsCartOpen(true);
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'nav-wishlist',
        type: 'navigation',
        title: 'Open Wishlist',
        subtitle: 'View saved favorite assets',
        icon: <Heart className="w-4 h-4 text-rose-400" />,
        badge: 'Navigation',
        onSelect: () => {
          setIsWishlistOpen(true);
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'action-reset',
        type: 'action',
        title: 'Reset All Filters',
        subtitle: 'Clear search, category, and active tags',
        icon: <RotateCcw className="w-4 h-4 text-amber-400" />,
        badge: 'Action',
        onSelect: () => {
          resetAllFilters();
          setIsCommandPaletteOpen(false);
          showToast('All filters have been reset', 'info');
        },
      },
      {
        id: 'action-free',
        type: 'action',
        title: freeOnly ? 'Show All Paid & Free Assets' : 'Filter by Free Assets Only',
        subtitle: freeOnly ? 'Remove free-only filter' : 'Display only 100% free downloads',
        icon: <Zap className="w-4 h-4 text-violet-400" />,
        badge: 'Filter',
        onSelect: () => {
          setFreeOnly(!freeOnly);
          setIsCommandPaletteOpen(false);
          showToast(freeOnly ? 'Showing all assets' : 'Filtered to Free Assets', 'info');
        },
      }
    );

    // Categories
    CATEGORIES.forEach((cat) => {
      list.push({
        id: `cat-${cat}`,
        type: 'category',
        title: `Filter by Category: ${cat}`,
        subtitle: `Jump to ${cat} collection`,
        icon: <Layers className="w-4 h-4 text-indigo-400" />,
        badge: 'Category',
        onSelect: () => {
          setSelectedCategory(cat);
          setIsCommandPaletteOpen(false);
        },
      });
    });

    // Digital Assets
    assets.forEach((asset) => {
      list.push({
        id: `asset-${asset.id}`,
        type: 'asset',
        title: asset.title,
        subtitle: `${asset.category} • ${asset.price === 0 ? 'FREE' : `$${asset.price}`}`,
        icon: <Box className="w-4 h-4 text-emerald-400" />,
        badge: 'Asset',
        onSelect: () => {
          setQuickPreviewAsset(asset);
          setIsCommandPaletteOpen(false);
        },
      });
    });

    // Filter by query
    if (!query.trim()) return list;

    const q = query.toLowerCase();
    return list.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        (item.badge && item.badge.toLowerCase().includes(q))
    );
  }, [
    query,
    assets,
    freeOnly,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsCommandPaletteOpen,
    resetAllFilters,
    setFreeOnly,
    setSelectedCategory,
    setQuickPreviewAsset,
    showToast,
  ]);

  // Keep active index within bounds when search query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keyboard navigation within command palette
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < commandItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : commandItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (commandItems[activeIndex]) {
        commandItems[activeIndex].onSelect();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsCommandPaletteOpen(false);
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (itemRefs.current[activeIndex]) {
      itemRefs.current[activeIndex]?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
    }
  }, [activeIndex]);

  if (!isCommandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCommandPaletteOpen(false)}
          className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -12 }}
          transition={{ type: 'spring', duration: 0.35 }}
          className="relative w-full max-w-2xl bg-zinc-900/95 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh] divide-y divide-zinc-800/80"
          onKeyDown={handleKeyDown}
        >
          {/* Top Search Bar Input */}
          <div className="flex items-center px-4 py-3.5 gap-3 bg-zinc-950/60">
            <Command className="w-5 h-5 text-emerald-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search assets..."
              className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none font-sans"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-[10px] font-mono text-zinc-400 select-none">
              ESC
            </kbd>
          </div>

          {/* List of Results */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[50vh] no-scrollbar">
            {commandItems.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 text-xs">
                No commands or assets found matching "<span className="text-zinc-300">{query}</span>"
              </div>
            ) : (
              commandItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    onClick={() => item.onSelect()}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                      isActive
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-white shadow-sm'
                        : 'text-zinc-300 hover:bg-zinc-800/60 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`p-2 rounded-lg ${
                          isActive
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-zinc-800/80 text-zinc-400'
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate font-mono">
                          {item.title}
                        </p>
                        {item.subtitle && (
                          <p className="text-[11px] text-zinc-500 truncate">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.badge && (
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                            isActive
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {isActive && (
                        <CornerDownLeft className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Bar Hints */}
          <div className="px-4 py-2 bg-zinc-950/80 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">↑↓</kbd> Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">↵</kbd> Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300">esc</kbd> Exit
              </span>
            </div>
            <span className="text-emerald-400 font-bold hidden sm:inline">
              ASSET // COMMAND PALETTE
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
