'use client';

import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { Sidebar } from '@/components/Sidebar';
import { ProductHeader } from '@/components/ProductHeader';
import { ProductCard } from '@/components/ProductCard';
import { LaunchPromoModal } from '@/components/LaunchPromoModal';
import { useStore } from '@/context/StoreContext';
import { SearchX, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MarketplacePage() {
  const { filteredAssets, viewMode, resetAllFilters } = useStore();

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Opening Launch Promo Popup Modal */}
      <LaunchPromoModal />

      {/* Hero Banner Section */}
      <HeroSection />

      {/* Main Container with Sticky Sidebar and Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sticky Left Sidebar */}
          <div className="w-full lg:w-64 lg:sticky lg:top-24 z-20">
            <Sidebar />
          </div>

          {/* Right Product Workspace */}
          <div className="flex-1 w-full min-w-0">
            {/* Header & Controls Toolbar */}
            <ProductHeader />

            {/* Product Grid / Empty State */}
            <AnimatePresence mode="wait">
              {filteredAssets.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="p-12 text-center rounded-3xl bg-zinc-900/40 border border-zinc-800 space-y-4 my-8"
                >
                  <div className="w-16 h-16 rounded-full bg-zinc-800/80 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-400">
                    <SearchX className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white font-mono">
                      No Digital Assets Found
                    </h3>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                      We couldn't find any assets matching your current search query or active filter combination.
                    </p>
                  </div>
                  <button
                    onClick={resetAllFilters}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs inline-flex items-center gap-2 hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/10"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  layout
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {filteredAssets.map((asset) => (
                    <ProductCard key={asset.id} asset={asset} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
