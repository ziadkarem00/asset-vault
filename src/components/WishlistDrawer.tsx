'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { X, Heart, Trash2, ShoppingBag, Eye, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function WishlistDrawer() {
  const {
    assets,
    wishlist,
    toggleWishlist,
    addToCart,
    isWishlistOpen,
    setIsWishlistOpen,
    setQuickPreviewAsset,
  } = useStore();

  if (!isWishlistOpen) return null;

  const favoriteAssets = assets.filter((a) => wishlist.includes(a.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsWishlistOpen(false)}
          className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-zinc-900 border-l border-zinc-800 shadow-2xl flex flex-col justify-between z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Heart className="w-5 h-5 fill-rose-500" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white font-mono">SAVED WISHLIST</h2>
                  <p className="text-xs text-zinc-400">
                    {favoriteAssets.length} {favoriteAssets.length === 1 ? 'saved asset' : 'saved assets'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {favoriteAssets.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-zinc-800/60 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-500">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">No Saved Items</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                      Click the heart icon on any asset to save it to your personal vault wishlist.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="px-4 py-2 rounded-xl bg-zinc-100 text-zinc-950 font-bold text-xs shadow-md"
                  >
                    Discover Assets
                  </button>
                </div>
              ) : (
                favoriteAssets.map((asset) => (
                  <motion.div
                    key={asset.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="p-3.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 flex gap-3.5 group"
                  >
                    <img
                      src={asset.image}
                      alt={asset.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-800"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-white truncate">
                          {asset.title}
                        </h4>
                        <button
                          onClick={() => toggleWishlist(asset.id)}
                          className="text-zinc-500 hover:text-rose-400 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                        <span>{asset.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5 text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" /> {asset.rating}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-bold font-mono text-emerald-400">
                          {asset.price === 0 ? 'FREE' : `$${asset.price}`}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setIsWishlistOpen(false);
                              setQuickPreviewAsset(asset);
                            }}
                            className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-xs"
                            title="Preview"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => addToCart(asset)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-[11px] flex items-center gap-1 hover:bg-emerald-400 transition-colors"
                          >
                            <ShoppingBag className="w-3 h-3" /> Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-zinc-800 bg-zinc-950/80 text-center">
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="w-full py-2.5 rounded-xl bg-zinc-800 text-white font-bold text-xs hover:bg-zinc-700 transition-colors"
              >
                Close Wishlist
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
