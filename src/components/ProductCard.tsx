'use client';

import React, { useState } from 'react';
import { DigitalAsset } from '@/data/assets';
import { useStore } from '@/context/StoreContext';
import { downloadAsset } from '@/utils/download';
import {
  Heart,
  Eye,
  Star,
  ShoppingBag,
  Check,
  Code2,
  Image as ImageIcon,
  Sparkles,
  Download,
  Terminal,
  Copy,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProductCardProps {
  asset: DigitalAsset;
}

export function ProductCard({ asset }: ProductCardProps) {
  const {
    cart,
    addToCart,
    wishlist,
    toggleWishlist,
    setQuickPreviewAsset,
    viewMode,
    showToast,
  } = useStore();

  const [copiedCmd, setCopiedCmd] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const isFavorite = wishlist.includes(asset.id);
  const isInCart = cart.some((item) => item.asset.id === asset.id);
  const installCmd = asset.installCommand || `npx asset-vault add ${asset.id}`;

  const handleCopyInstall = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(installCmd);
    setCopiedCmd(true);
    showToast(`Copied install command: "${installCmd}"`, 'success');
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const handleDirectDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloading(true);
    const targetUrl = asset.downloadUrl || asset.image;
    const fileName = `${asset.title.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
    showToast(`Downloading "${asset.title}" (${asset.fileSize})... 🚀`, 'success');
    await downloadAsset(targetUrl, fileName);
    setTimeout(() => setDownloading(false), 1500);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="glass-panel glass-panel-hover rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 group"
      >
        {/* Image Thumbnail */}
        <div className="relative w-full sm:w-48 h-36 rounded-xl overflow-hidden shrink-0 bg-zinc-950">
          <Image
            src={asset.image}
            alt={asset.title}
            fill
            sizes="(max-width: 640px) 100vw, 200px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Quick Preview Hover Trigger */}
          <button
            onClick={() => setQuickPreviewAsset(asset)}
            className="absolute inset-0 bg-zinc-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs"
          >
            <Eye className="w-4 h-4" /> Quick Preview
          </button>
          {/* Category Badge */}
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-zinc-950/80 border border-zinc-800 text-[10px] font-mono text-zinc-300 backdrop-blur-md">
            {asset.category}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3
              onClick={() => setQuickPreviewAsset(asset)}
              className="text-base font-bold text-white hover:text-emerald-400 cursor-pointer transition-colors truncate"
            >
              {asset.title}
            </h3>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleWishlist(asset.id)}
              className="p-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-rose-400 transition-colors shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorite ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </motion.button>
          </div>

          <p className="text-xs text-zinc-400 line-clamp-2">{asset.description}</p>

          {/* CLI Install Button Bar */}
          <div className="pt-1">
            <button
              onClick={handleCopyInstall}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center gap-2 border transition-all ${
                copiedCmd
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-zinc-950/90 text-zinc-300 hover:text-white border-zinc-800 hover:border-zinc-700'
              }`}
              title="Click to copy CLI install command"
            >
              <Terminal className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate max-w-[240px] sm:max-w-xs">{installCmd}</span>
              {copiedCmd ? (
                <Check className="w-3 h-3 text-emerald-400 shrink-0 ml-auto" />
              ) : (
                <Copy className="w-3 h-3 text-zinc-500 shrink-0 ml-auto" />
              )}
            </button>
          </div>

          {/* Author & Stats */}
          <div className="flex items-center gap-4 text-xs text-zinc-400 pt-1">
            <div className="flex items-center gap-1.5">
              <img
                src={asset.author.avatar}
                alt={asset.author.name}
                className="w-4 h-4 rounded-full object-cover"
              />
              <span className="text-zinc-300 font-medium text-[11px]">
                {asset.author.name}
              </span>
              {asset.author.badge && (
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] border border-emerald-500/30 font-semibold hidden sm:inline">
                  {asset.author.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-amber-400 font-mono text-[11px]">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{asset.rating}</span>
              <span className="text-zinc-500">({asset.reviewsCount})</span>
            </div>
            <div className="flex items-center gap-1 text-zinc-500 font-mono text-[11px] hidden sm:flex">
              <Download className="w-3 h-3" />
              <span>{asset.salesCount} sales</span>
            </div>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-3 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
          <div className="text-left sm:text-right">
            {asset.price === 0 ? (
              <span className="px-2.5 py-1 rounded-lg bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs font-bold font-mono">
                FREE
              </span>
            ) : (
              <span className="text-lg font-bold font-mono text-emerald-400">
                ${asset.price}
              </span>
            )}
          </div>

          {asset.price === 0 ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleDirectDownload}
              className="px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/20 border border-violet-400/30 cursor-pointer transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Downloading...' : 'Instant Download ⚡'}</span>
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(asset)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                isInCart
                  ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/40'
                  : 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/10'
              }`}
            >
              {isInCart ? (
                <>
                  <Check className="w-3.5 h-3.5" /> In Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" /> Add
                </>
              )}
            </motion.button>
          )}
        </div>
      </motion.div>
    );
  }

  // Default Grid View Card
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between group"
    >
      {/* Top Media Preview Container */}
      <div className="relative w-full h-48 bg-zinc-950 overflow-hidden">
        <Image
          src={asset.image}
          alt={asset.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[10px] font-mono font-semibold text-zinc-200 backdrop-blur-md shadow-lg pointer-events-auto">
            {asset.category}
          </span>
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <span className="px-2 py-0.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[10px] font-mono text-zinc-400 backdrop-blur-md flex items-center gap-1">
              {asset.previewType === 'code' ? (
                <Code2 className="w-3 h-3 text-indigo-400" />
              ) : (
                <ImageIcon className="w-3 h-3 text-emerald-400" />
              )}
              {asset.previewType}
            </span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleWishlist(asset.id)}
              className="p-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-rose-400 backdrop-blur-md transition-colors"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  isFavorite ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </motion.button>
          </div>
        </div>

        {/* Hover Quick Preview Button */}
        <div className="absolute inset-0 bg-zinc-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-all duration-300 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setQuickPreviewAsset(asset)}
            className="px-4 py-2 rounded-xl bg-zinc-100 text-zinc-950 font-bold text-xs flex items-center gap-2 shadow-2xl"
          >
            <Eye className="w-3.5 h-3.5" /> Quick Preview
          </motion.button>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Author info */}
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <div className="flex items-center gap-1.5 min-w-0">
              <img
                src={asset.author.avatar}
                alt={asset.author.name}
                className="w-4 h-4 rounded-full object-cover shrink-0"
              />
              <span className="text-zinc-300 font-medium text-[11px] truncate">
                {asset.author.name}
              </span>
              {asset.author.badge && (
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] border border-emerald-500/30 font-semibold shrink-0">
                  {asset.author.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-amber-400 font-mono text-[11px] shrink-0">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{asset.rating}</span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => setQuickPreviewAsset(asset)}
            className="text-base font-bold text-white hover:text-emerald-400 cursor-pointer transition-colors line-clamp-1"
          >
            {asset.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
            {asset.description}
          </p>

          {/* CLI Install Copy Command Chip */}
          <div className="pt-1">
            <button
              onClick={handleCopyInstall}
              className={`w-full px-2.5 py-1.5 rounded-xl text-[10px] font-mono flex items-center justify-between border transition-all ${
                copiedCmd
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                  : 'bg-zinc-950/80 text-zinc-400 hover:text-zinc-200 border-zinc-800 hover:border-zinc-700'
              }`}
              title="Copy CLI install command"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <Terminal className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">{installCmd}</span>
              </div>
              {copiedCmd ? (
                <Check className="w-3 h-3 text-emerald-400 shrink-0 ml-1" />
              ) : (
                <Copy className="w-3 h-3 text-zinc-500 shrink-0 ml-1" />
              )}
            </button>
          </div>
        </div>

        {/* Footer Price & Add Button */}
        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-zinc-500 font-mono block">Price</span>
            {asset.price === 0 ? (
              <span className="text-xs font-bold font-mono text-violet-400">
                FREE DOWNLOAD
              </span>
            ) : (
              <span className="text-lg font-bold font-mono text-emerald-400">
                ${asset.price}
              </span>
            )}
          </div>

          {asset.price === 0 ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleDirectDownload}
              className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/20 border border-violet-400/30 cursor-pointer transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Downloading...' : 'Instant Download ⚡'}</span>
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(asset)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isInCart
                  ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/40'
                  : 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/10'
              }`}
            >
              {isInCart ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                </>
              )}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
