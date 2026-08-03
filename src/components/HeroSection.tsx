'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { POPULAR_TAGS } from '@/data/assets';
import {
  Search,
  Sparkles,
  ShieldCheck,
  Zap,
  Download,
  Flame,
  DollarSign,
  TrendingUp,
  Activity,
  Box,
  Command,
} from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroSection() {
  const { searchQuery, setSearchQuery, selectedTags, toggleTag, setIsCommandPaletteOpen } = useStore();

  return (
    <div className="relative overflow-hidden bg-zinc-950 border-b border-zinc-800/80 py-12 md:py-16 bg-grid-pattern">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-600/10 via-purple-600/10 to-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Subtitle pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 shadow-inner mb-6"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Curated Infrastructure for Engineers & Designers</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </motion.div>

        {/* Live Marketplace Metric Counter Chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-6"
        >
          {/* Chip 1: Money Saved */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 shadow-sm">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span><strong className="text-white font-bold">$12.4k</strong> Saved by Devs</span>
          </div>

          {/* Chip 2: Uptime */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-indigo-300 shadow-sm">
            <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span><strong className="text-white font-bold">99.9%</strong> Uptime</span>
          </div>

          {/* Chip 3: Instant Assets */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-300 shadow-sm">
            <Box className="w-3.5 h-3.5 text-purple-400" />
            <span><strong className="text-white font-bold">10</strong> Instant Assets</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight"
        >
          Premium Digital Assets for <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-emerald-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Modern Tech Creators
          </span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto"
        >
          Discover production-ready React UI kits, Next.js boilerplates, display fonts, 3D icon sets, and WebGL shaders carefully vetted for quality.
        </motion.p>

        {/* Search Bar Mobile/Hero */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-xl mx-auto"
        >
          <div
            className="relative flex items-center group cursor-pointer"
            onClick={() => setIsCommandPaletteOpen(true)}
          >
            <Search className="absolute left-4 w-5 h-5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            <input
              type="text"
              readOnly
              value={searchQuery}
              placeholder="Search assets by keyword or press ⌘K..."
              className="w-full pl-12 pr-20 py-3.5 bg-zinc-900/90 text-white placeholder-zinc-500 border border-zinc-800 rounded-2xl text-sm cursor-pointer hover:border-zinc-700 focus:outline-none shadow-2xl transition-all"
            />
            <div className="absolute right-4 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 border border-zinc-700 text-xs font-mono text-emerald-400 font-bold pointer-events-none group-hover:border-emerald-500/40 transition-colors">
              <Command className="w-3.5 h-3.5" /> K
            </div>
          </div>
        </motion.div>

        {/* Trending Tags */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs"
        >
          <span className="inline-flex items-center gap-1 text-zinc-500 font-mono mr-1">
            <Flame className="w-3.5 h-3.5 text-amber-500" /> Trending:
          </span>
          {POPULAR_TAGS.slice(0, 7).map((tag) => {
            const isSelected = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-2.5 py-1 rounded-md transition-all font-mono text-[11px] ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </motion.div>

        {/* Metrics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10 pt-8 border-t border-zinc-900 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left"
        >
          <div className="flex items-center gap-3 p-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white text-sm font-bold font-mono">100% Instant</p>
              <p className="text-zinc-500 text-xs">Direct file downloads</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white text-sm font-bold font-mono">Commercial</p>
              <p className="text-zinc-500 text-xs">Royalty-free license</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white text-sm font-bold font-mono">25,000+</p>
              <p className="text-zinc-500 text-xs">Total downloads</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white text-sm font-bold font-mono">4.9 / 5.0</p>
              <p className="text-zinc-500 text-xs">Average rating</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
