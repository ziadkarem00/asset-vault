'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, POPULAR_TAGS } from '@/data/assets';
import {
  Filter,
  RotateCcw,
  Star,
  Tag,
  DollarSign,
  Layers,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Sidebar() {
  const {
    assets,
    selectedCategory,
    setSelectedCategory,
    selectedTags,
    toggleTag,
    clearTags,
    priceRange,
    setPriceRange,
    freeOnly,
    setFreeOnly,
    featuredOnly,
    setFeaturedOnly,
    minRating,
    setMinRating,
    resetAllFilters,
    activeFilterCount,
  } = useStore();

  const [tagSearch, setTagSearch] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isRatingOpen, setIsRatingOpen] = useState(true);
  const [isTagsOpen, setIsTagsOpen] = useState(true);

  // Compute category asset count map
  const categoryCounts = assets.reduce((acc, asset) => {
    acc[asset.category] = (acc[asset.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const filteredPopularTags = POPULAR_TAGS.filter((t) =>
    t.toLowerCase().includes(tagSearch.toLowerCase())
  );

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-6">
      {/* Sidebar Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-bold text-white font-mono tracking-wide">
            FILTERS
          </h2>
          {activeFilterCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-500 text-zinc-950 text-[10px] font-bold font-mono">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={resetAllFilters}
            className="flex items-center gap-1 text-xs text-zinc-400 hover:text-rose-400 transition-colors font-mono"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        )}
      </div>

      {/* 1. Category Filter Section */}
      <div className="border border-zinc-800/80 rounded-xl bg-zinc-900/40 p-4 space-y-3">
        <button
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className="w-full flex items-center justify-between text-xs font-bold font-mono text-zinc-300 hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-indigo-400" /> CATEGORIES
          </span>
          {isCategoryOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <AnimatePresence>
          {isCategoryOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-1.5 pt-1 overflow-hidden"
            >
              {/* All Option */}
              <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-zinc-800/50 cursor-pointer group transition-colors">
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === 'All'}
                    onChange={() => setSelectedCategory('All')}
                    className="w-3.5 h-3.5 accent-emerald-500 bg-zinc-950 border-zinc-700"
                  />
                  <span className={`text-xs ${selectedCategory === 'All' ? 'text-emerald-400 font-bold' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                    All Categories
                  </span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">
                  {assets.length}
                </span>
              </label>

              {/* Individual Categories */}
              {CATEGORIES.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-zinc-800/50 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="w-3.5 h-3.5 accent-emerald-500 bg-zinc-950 border-zinc-700"
                    />
                    <span
                      className={`text-xs ${
                        selectedCategory === cat
                          ? 'text-emerald-400 font-bold'
                          : 'text-zinc-400 group-hover:text-zinc-200'
                      }`}
                    >
                      {cat}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {categoryCounts[cat] || 0}
                  </span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Price Filter Section */}
      <div className="border border-zinc-800/80 rounded-xl bg-zinc-900/40 p-4 space-y-3">
        <button
          onClick={() => setIsPriceOpen(!isPriceOpen)}
          className="w-full flex items-center justify-between text-xs font-bold font-mono text-zinc-300 hover:text-white"
        >
          <span className="flex items-center gap-2">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> PRICE RANGE
          </span>
          {isPriceOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <AnimatePresence>
          {isPriceOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-4 pt-1 overflow-hidden"
            >
              {/* Featured items toggle */}
              <label className="flex items-center justify-between p-2 rounded-lg bg-zinc-950/60 border border-amber-500/20 cursor-pointer">
                <span className="text-xs text-amber-300 font-medium flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" />
                  Featured Assets
                </span>
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => setFeaturedOnly(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded bg-zinc-900 border-zinc-700 cursor-pointer"
                />
              </label>

              {/* Free items toggle */}
              <label className="flex items-center justify-between p-2 rounded-lg bg-zinc-950/60 border border-zinc-800 cursor-pointer">
                <span className="text-xs text-zinc-300 font-medium flex items-center gap-1.5 font-mono">
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                  Free Assets Only
                </span>
                <input
                  type="checkbox"
                  checked={freeOnly}
                  onChange={(e) => setFreeOnly(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 rounded bg-zinc-900 border-zinc-700 cursor-pointer"
                />
              </label>

              {/* Price Slider */}
              {!freeOnly && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-zinc-500">Max Price:</span>
                    <span className="text-emerald-400 font-bold">${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={200}
                    step={5}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                    <span>$0</span>
                    <span>$100</span>
                    <span>$200</span>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Rating Filter Section */}
      <div className="border border-zinc-800/80 rounded-xl bg-zinc-900/40 p-4 space-y-3">
        <button
          onClick={() => setIsRatingOpen(!isRatingOpen)}
          className="w-full flex items-center justify-between text-xs font-bold font-mono text-zinc-300 hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> MIN RATING
          </span>
          {isRatingOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <AnimatePresence>
          {isRatingOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-1.5 pt-1 overflow-hidden"
            >
              {[
                { label: 'Any Rating', value: 0 },
                { label: '4.5 & Above ★', value: 4.5 },
                { label: '4.8 & Above ★', value: 4.8 },
              ].map((r) => (
                <button
                  key={r.value}
                  onClick={() => setMinRating(r.value)}
                  className={`w-full flex items-center justify-between p-1.5 rounded-lg text-xs transition-colors ${
                    minRating === r.value
                      ? 'bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                  }`}
                >
                  <span>{r.label}</span>
                  {minRating === r.value && <Star className="w-3 h-3 fill-amber-400" />}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Tags Filter Section */}
      <div className="border border-zinc-800/80 rounded-xl bg-zinc-900/40 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsTagsOpen(!isTagsOpen)}
            className="flex items-center gap-2 text-xs font-bold font-mono text-zinc-300 hover:text-white"
          >
            <Tag className="w-3.5 h-3.5 text-purple-400" /> TAGS
          </button>
          {selectedTags.length > 0 && (
            <button
              onClick={clearTags}
              className="text-[10px] font-mono text-zinc-500 hover:text-zinc-300"
            >
              Clear ({selectedTags.length})
            </button>
          )}
        </div>

        <AnimatePresence>
          {isTagsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2.5 pt-1 overflow-hidden"
            >
              {/* Tag search input */}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500" />
                <input
                  type="text"
                  value={tagSearch}
                  onChange={(e) => setTagSearch(e.target.value)}
                  placeholder="Filter tags..."
                  className="w-full pl-7 pr-2 py-1 bg-zinc-950 text-xs text-zinc-300 placeholder-zinc-600 border border-zinc-800 rounded-md focus:outline-none focus:border-zinc-700"
                />
              </div>

              {/* Tag Pills Grid */}
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                {filteredPopularTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all ${
                        isSelected
                          ? 'bg-emerald-500 text-zinc-950 font-bold shadow-sm'
                          : 'bg-zinc-950/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
