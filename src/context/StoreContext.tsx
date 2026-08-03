'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import { DigitalAsset, MOCK_ASSETS } from '@/data/assets';

export interface CartItem {
  asset: DigitalAsset;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

interface StoreContextType {
  // Items
  assets: DigitalAsset[];
  filteredAssets: DigitalAsset[];
  
  // Cart State
  cart: CartItem[];
  addToCart: (asset: DigitalAsset) => void;
  removeFromCart: (assetId: string) => void;
  updateQuantity: (assetId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  
  // Wishlist State
  wishlist: string[];
  toggleWishlist: (assetId: string) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  
  // Quick Preview State
  quickPreviewAsset: DigitalAsset | null;
  setQuickPreviewAsset: (asset: DigitalAsset | null) => void;
  
  // Checkout Modal
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  
  // Filters & Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  clearTags: () => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  freeOnly: boolean;
  setFreeOnly: (freeOnly: boolean) => void;
  featuredOnly: boolean;
  setFeaturedOnly: (featuredOnly: boolean) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  resetAllFilters: () => void;
  activeFilterCount: number;

  // Coupon State
  couponCode: string;
  setCouponCode: (code: string) => void;
  appliedDiscount: number; // Percentage (e.g., 20 for 20%)
  applyCoupon: (code: string) => boolean;
  
  // Command Palette State
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;

  // Calculations
  cartSubtotal: number;
  cartDiscount: number;
  cartTotal: number;

  // Toast
  toast: ToastMessage | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [assets] = useState<DigitalAsset[]>(MOCK_ASSETS);
  const [cart, setCart] = useState<CartItem[]>([
    { asset: MOCK_ASSETS[0], quantity: 1 }, // Default item in cart for preview
  ]);
  const [wishlist, setWishlist] = useState<string[]>(['asset-2', 'asset-3']);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [quickPreviewAsset, setQuickPreviewAsset] = useState<DigitalAsset | null>(null);

  // Global ⌘K / Ctrl+K keyboard shortcut for Command Palette
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [freeOnly, setFreeOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);

  // Toast State
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (
    message: string,
    type: 'success' | 'info' | 'warning' | 'error' = 'success'
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3500);
  };

  // Cart Functions
  const addToCart = (asset: DigitalAsset) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.asset.id === asset.id);
      if (existing) {
        return prev.map((item) =>
          item.asset.id === asset.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { asset, quantity: 1 }];
    });
    showToast(`"${asset.title}" added to cart!`, 'success');
  };

  const removeFromCart = (assetId: string) => {
    setCart((prev) => prev.filter((item) => item.asset.id !== assetId));
    showToast('Item removed from cart', 'info');
  };

  const updateQuantity = (assetId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(assetId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.asset.id === assetId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Functions
  const toggleWishlist = (assetId: string) => {
    setWishlist((prev) => {
      const isFav = prev.includes(assetId);
      const targetAsset = assets.find((a) => a.id === assetId);
      if (isFav) {
        showToast(`Removed "${targetAsset?.title || 'Asset'}" from wishlist`, 'info');
        return prev.filter((id) => id !== assetId);
      } else {
        showToast(`Saved "${targetAsset?.title || 'Asset'}" to wishlist!`, 'success');
        return [...prev, assetId];
      }
    });
  };

  // Tag Toggling
  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearTags = () => setSelectedTags([]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedTags([]);
    setPriceRange([0, 200]);
    setFreeOnly(false);
    setFeaturedOnly(false);
    setMinRating(0);
    setSortBy('featured');
  };

  // Active filter counter
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (selectedCategory !== 'All') count++;
    if (selectedTags.length > 0) count += selectedTags.length;
    if (priceRange[0] > 0 || priceRange[1] < 200) count++;
    if (freeOnly) count++;
    if (featuredOnly) count++;
    if (minRating > 0) count++;
    return count;
  }, [searchQuery, selectedCategory, selectedTags, priceRange, freeOnly, featuredOnly, minRating]);

  // Coupon application
  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'LAUNCH20') {
      setAppliedDiscount(20);
      showToast('Coupon LAUNCH20 applied! 20% OFF', 'success');
      return true;
    } else if (cleanCode === 'VAULT50') {
      setAppliedDiscount(50);
      showToast('VIP Coupon VAULT50 applied! 50% OFF', 'success');
      return true;
    } else {
      showToast('Invalid coupon code. Try "LAUNCH20"', 'warning');
      return false;
    }
  };

  // Cart Calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.asset.price * item.quantity, 0);
  }, [cart]);

  const cartDiscount = useMemo(() => {
    return (cartSubtotal * appliedDiscount) / 100;
  }, [cartSubtotal, appliedDiscount]);

  const cartTotal = useMemo(() => {
    return Math.max(0, cartSubtotal - cartDiscount);
  }, [cartSubtotal, cartDiscount]);

  // Filtered & Sorted Assets
  const filteredAssets = useMemo(() => {
    return assets
      .filter((asset) => {
        // Search query filter (matches title, description, tags, author)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = asset.title.toLowerCase().includes(q);
          const matchDesc = asset.description.toLowerCase().includes(q);
          const matchAuthor = asset.author.name.toLowerCase().includes(q);
          const matchTag = asset.tags.some((t) => t.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchAuthor && !matchTag) return false;
        }

        // Category filter
        if (selectedCategory !== 'All' && asset.category !== selectedCategory) {
          return false;
        }

        // Tag multi-select filter
        if (selectedTags.length > 0) {
          const hasMatchingTag = selectedTags.some((tag) => asset.tags.includes(tag));
          if (!hasMatchingTag) return false;
        }

        // Free only filter
        if (freeOnly && asset.price !== 0) {
          return false;
        }

        // Featured only filter
        if (featuredOnly && !asset.featured) {
          return false;
        }

        // Price range filter
        if (asset.price < priceRange[0] || asset.price > priceRange[1]) {
          return false;
        }

        // Rating filter
        if (minRating > 0 && asset.rating < minRating) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'popular') return b.salesCount - a.salesCount;
        if (sortBy === 'newest') return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        // Default 'featured'
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [assets, searchQuery, selectedCategory, selectedTags, priceRange, freeOnly, featuredOnly, minRating, sortBy]);

  return (
    <StoreContext.Provider
      value={{
        assets,
        filteredAssets,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        quickPreviewAsset,
        setQuickPreviewAsset,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        searchQuery,
        setSearchQuery,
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
        sortBy,
        setSortBy,
        viewMode,
        setViewMode,
        resetAllFilters,
        activeFilterCount,
        couponCode,
        setCouponCode,
        appliedDiscount,
        applyCoupon,
        cartSubtotal,
        cartDiscount,
        cartTotal,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
