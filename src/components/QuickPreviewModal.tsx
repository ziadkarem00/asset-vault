'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { downloadAsset } from '@/utils/download';
import {
  X,
  Code2,
  Image as ImageIcon,
  Check,
  ShoppingBag,
  Star,
  Copy,
  Download,
  ShieldCheck,
  FileCode,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function QuickPreviewModal() {
  const { quickPreviewAsset, setQuickPreviewAsset, cart, addToCart, showToast } =
    useStore();

  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'specs'>('preview');
  const [copied, setCopied] = useState(false);
  const [copiedInstallCmd, setCopiedInstallCmd] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  if (!quickPreviewAsset) return null;

  const isInCart = cart.some((item) => item.asset.id === quickPreviewAsset.id);
  const installCmd =
    quickPreviewAsset.installCommand || `npx asset-vault add ${quickPreviewAsset.id}`;

  const displaySnippet =
    quickPreviewAsset.codeSnippet ||
    `// Import & Use ${quickPreviewAsset.title}
import { ${quickPreviewAsset.title.replace(/[^a-zA-Z0-9]/g, '')} } from '@asset-vault/core';

export default function InfrastructureComponent() {
  return (
    <${quickPreviewAsset.title.replace(/[^a-zA-Z0-9]/g, '')} 
      version="${quickPreviewAsset.version}"
      license="commercial"
      category="${quickPreviewAsset.category}"
    />
  );
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(displaySnippet);
    setCopied(true);
    showToast('Code snippet copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyInstallCmd = () => {
    navigator.clipboard.writeText(installCmd);
    setCopiedInstallCmd(true);
    showToast(`Copied install command: "${installCmd}"`, 'success');
    setTimeout(() => setCopiedInstallCmd(false), 2000);
  };

  const handleDirectDownload = async () => {
    setDownloading(true);
    const targetUrl = quickPreviewAsset.downloadUrl || quickPreviewAsset.image;
    const fileName = `${quickPreviewAsset.title.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
    showToast(`Downloading "${quickPreviewAsset.title}" (${quickPreviewAsset.fileSize})... 🚀`, 'success');
    await downloadAsset(targetUrl, fileName);
    setTimeout(() => setDownloading(false), 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickPreviewAsset(null)}
          className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-zinc-800 bg-zinc-950/50">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                {quickPreviewAsset.category}
              </span>
              <h2 className="text-lg font-bold text-white truncate max-w-md">
                {quickPreviewAsset.title}
              </h2>
            </div>
            <button
              onClick={() => setQuickPreviewAsset(null)}
              className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* CLI Copy Command Top Banner Bar */}
          <div className="px-6 py-2.5 bg-zinc-950/90 border-b border-zinc-800/80 flex items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-zinc-300 min-w-0">
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-zinc-500 hidden sm:inline">CLI Install:</span>
              <code className="text-emerald-300 font-bold truncate bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                {installCmd}
              </code>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyInstallCmd}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                copiedInstallCmd
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
              }`}
            >
              {copiedInstallCmd ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Copy CLI</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center justify-between px-6 py-2 bg-zinc-950/30 border-b border-zinc-800/60 text-xs font-mono">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all ${
                  activeTab === 'preview'
                    ? 'bg-zinc-800 text-white font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />
                Visual Preview
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all ${
                  activeTab === 'code'
                    ? 'bg-zinc-800 text-white font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                Code Snippet
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all ${
                  activeTab === 'specs'
                    ? 'bg-zinc-800 text-white font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <FileCode className="w-3.5 h-3.5 text-purple-400" /> Specs & Features
              </button>
            </div>

            <div className="flex items-center gap-3 text-zinc-400 text-[11px] hidden sm:flex">
              <span>Format: <strong className="text-zinc-200">{quickPreviewAsset.fileFormat}</strong></span>
              <span>Size: <strong className="text-zinc-200">{quickPreviewAsset.fileSize}</strong></span>
            </div>
          </div>

          {/* Modal Main Body Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTab === 'preview' ? (
              /* Visual Gallery Preview Mode */
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                    <img
                      src={
                        quickPreviewAsset.screenshotGallery[activeGalleryIndex] ||
                        quickPreviewAsset.image
                      }
                      alt={quickPreviewAsset.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Gallery Thumbnails */}
                  {quickPreviewAsset.screenshotGallery.length > 1 && (
                    <div className="flex gap-2">
                      {quickPreviewAsset.screenshotGallery.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveGalleryIndex(idx)}
                          className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                            activeGalleryIndex === idx
                              ? 'border-emerald-400 scale-105'
                              : 'border-zinc-800 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Short Overview */}
                <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80 space-y-2">
                  <h4 className="text-xs font-mono font-bold text-zinc-400">OVERVIEW</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {quickPreviewAsset.longDescription}
                  </p>
                </div>

                {/* Interactive Rating Breakdown Distribution Bar Graph */}
                <div className="p-5 rounded-2xl bg-zinc-950/60 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono font-bold text-white flex items-center gap-2">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      RATING & REVIEWS BREAKDOWN
                    </h4>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {quickPreviewAsset.rating} out of 5.0 ({quickPreviewAsset.reviewsCount} reviews)
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1 font-mono text-xs">
                    {[
                      { stars: 5, pct: 88, count: Math.round(quickPreviewAsset.reviewsCount * 0.88) },
                      { stars: 4, pct: 9, count: Math.round(quickPreviewAsset.reviewsCount * 0.09) },
                      { stars: 3, pct: 2, count: Math.round(quickPreviewAsset.reviewsCount * 0.02) },
                      { stars: 2, pct: 1, count: Math.round(quickPreviewAsset.reviewsCount * 0.01) },
                      { stars: 1, pct: 0, count: 0 },
                    ].map((row) => (
                      <div key={row.stars} className="flex items-center gap-3">
                        <span className="w-12 text-zinc-400 text-right">{row.stars} ★</span>
                        <div className="flex-1 h-2 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                        <span className="w-12 text-zinc-500 text-right text-[11px]">{row.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : activeTab === 'code' ? (
              /* Code Tab Mode */
              <div className="space-y-4">
                <div className="relative rounded-2xl bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs text-zinc-300 overflow-x-auto shadow-inner">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800 text-[11px] text-zinc-500">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                      <span className="ml-2 text-zinc-400">
                        {quickPreviewAsset.id}-implementation.tsx
                      </span>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCopyCode}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all shadow-md ${
                        copied
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-emerald-500/20'
                          : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-400" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </motion.button>
                  </div>

                  <pre className="leading-relaxed text-emerald-300">
                    <code>{displaySnippet}</code>
                  </pre>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-xs text-zinc-400 flex items-center justify-between font-mono">
                  <span>Usage: Production ready TypeScript / React component</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Verified
                  </span>
                </div>
              </div>
            ) : (
              /* Specs & Features Tab */
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono font-bold text-emerald-400 mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> INCLUDED FEATURES
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {quickPreviewAsset.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800/80 text-xs text-zinc-200"
                      >
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specs Table Grid */}
                <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="text-zinc-500 font-mono block">Format</span>
                    <span className="text-white font-bold">{quickPreviewAsset.fileFormat}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-mono block">File Size</span>
                    <span className="text-white font-bold">{quickPreviewAsset.fileSize}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-mono block">Version</span>
                    <span className="text-white font-bold">{quickPreviewAsset.version}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-mono block">Updated</span>
                    <span className="text-white font-bold">{quickPreviewAsset.updatedAt}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Action Bar */}
          <div className="p-4 sm:p-6 border-t border-zinc-800 bg-zinc-950/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={quickPreviewAsset.author.avatar}
                alt={quickPreviewAsset.author.name}
                className="w-8 h-8 rounded-full object-cover border border-zinc-700"
              />
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  {quickPreviewAsset.author.name}
                  {quickPreviewAsset.author.badge && (
                    <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] border border-emerald-500/30">
                      {quickPreviewAsset.author.badge}
                    </span>
                  )}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
                  <span className="flex items-center text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" /> {quickPreviewAsset.rating}
                  </span>
                  <span>•</span>
                  <span>{quickPreviewAsset.salesCount} sales</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] font-mono text-zinc-500 block">Total</span>
                {quickPreviewAsset.price === 0 ? (
                  <span className="text-base font-bold font-mono text-violet-400">FREE</span>
                ) : (
                  <span className="text-xl font-bold font-mono text-emerald-400">
                    ${quickPreviewAsset.price}
                  </span>
                )}
              </div>

              {quickPreviewAsset.price === 0 ? (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDirectDownload}
                  className="px-5 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/20 border border-violet-400/30 cursor-pointer transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloading ? 'Downloading...' : 'Instant Free Download ⚡'}</span>
                </motion.button>
              ) : (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    addToCart(quickPreviewAsset);
                  }}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                    isInCart
                      ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/40'
                      : 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'
                  }`}
                >
                  {isInCart ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Add to Cart
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
