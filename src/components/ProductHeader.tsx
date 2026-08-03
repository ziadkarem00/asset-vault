'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { LayoutGrid, List, ArrowUpDown, X, Sparkles, RotateCcw } from 'lucide-react';

export function ProductHeader() {
  const {
    assets,
    filteredAssets,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    selectedCategory,
    setSelectedCategory,
    selectedTags,
    toggleTag,
    searchQuery,
    setSearchQuery,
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

  return (
    <div className="space-y-3 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md">
        
        {/* Results Count & Title */}
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            <span>EXPLORE VAULT</span>
            <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-emerald-400 text-xs font-semibold border border-zinc-700">
              {filteredAssets.length} {filteredAssets.length === 1 ? 'Item' : 'Items'}
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Showing {filteredAssets.length} of {assets.length} total curated digital assets
          </p>
        </div>

        {/* Sorting & Grid/List View Toggles */}
        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Sort Dropdown */}
          <div className="relative flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-zinc-500 hidden md:inline font-mono">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-zinc-200 font-medium focus:outline-none cursor-pointer pr-2"
            >
              <option value="featured" className="bg-zinc-900 text-white">Featured</option>
              <option value="popular" className="bg-zinc-900 text-white">Most Popular</option>
              <option value="rating" className="bg-zinc-900 text-white">Highest Rated</option>
              <option value="price-asc" className="bg-zinc-900 text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-zinc-900 text-white">Price: High to Low</option>
              <option value="newest" className="bg-zinc-900 text-white">Newest First</option>
            </select>
          </div>

          {/* Grid / List View Toggle */}
          <div className="flex items-center p-1 rounded-xl bg-zinc-950 border border-zinc-800">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Active Filter Chips Bar */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-zinc-400 font-mono text-[11px] flex items-center gap-1 font-bold">
            Active Filters ({activeFilterCount}):
          </span>

          {searchQuery && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-200 border border-zinc-700 font-mono shadow-sm">
              Search: "{searchQuery}"
              <button onClick={() => setSearchQuery('')} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedCategory !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono shadow-sm">
              Cat: {selectedCategory}
              <button onClick={() => setSelectedCategory('All')} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {featuredOnly && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 font-mono shadow-sm">
              <Sparkles className="w-3 h-3 text-amber-400" /> Featured Only
              <button onClick={() => setFeaturedOnly(false)} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/30 font-mono shadow-sm"
            >
              #{tag}
              <button onClick={() => toggleTag(tag)} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {freeOnly && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/30 font-mono shadow-sm">
              Free Only
              <button onClick={() => setFreeOnly(false)} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {priceRange[1] < 200 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 border border-zinc-700 font-mono shadow-sm">
              Max: ${priceRange[1]}
              <button onClick={() => setPriceRange([0, 200])} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {minRating > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 font-mono shadow-sm">
              ★ {minRating}+
              <button onClick={() => setMinRating(0)} className="hover:text-rose-400 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            onClick={resetAllFilters}
            className="ml-auto text-[11px] font-mono text-zinc-500 hover:text-rose-400 transition-colors flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Clear All
          </button>
        </div>
      )}
    </div>
  );
}
