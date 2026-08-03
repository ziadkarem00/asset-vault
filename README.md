# ASSET // VAULT

> **Curated Digital Asset Marketplace for Engineers & Designers**

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-purple?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-latest-orange?style=for-the-badge)](https://lucide.dev/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

---

## 🌟 Overview

**ASSET // VAULT** is a high-density, production-ready digital infrastructure marketplace designed for modern developers and creators. Built with Next.js 15, Framer Motion, and Tailwind CSS, it offers a seamless, ultra-fast browsing experience with keyboard-first navigation, live filtering, interactive previews, and simulated e-commerce checkout.

Developed by **Ziad Karem** using advanced **Vibe Coding** techniques to deliver a state-of-the-art UI/UX experience.

---

## ✨ Key Features Showcase

- ⚡ **Raycast-Style Command Palette (`⌘K` / `Ctrl+K`)**:
  - Global spotlight overlay modal with keyboard arrow navigation (`↑` `↓`), `Enter` to select, and `Esc` to exit.
  - Filter by asset categories, jump directly to Cart or Wishlist, toggle free-only mode, or trigger search query filtering instantly.

- 🔍 **Real-Time Multi-Tag Filtering & Instant Search**:
  - Live filtering by search query across titles, tags, descriptions, and authors.
  - Multi-select category tabs and trending tag filters (`#UI`, `#Figma`, `#3D`, `#WebGL`, `#Next.js`).
  - Dynamic price range slider and minimum rating thresholds.

- 💻 **Interactive Asset Preview Modal & Code Snippet Copy**:
  - Dual preview tabs: **Visual Gallery Showcase** with thumbnail navigation vs. **Code Snippet Viewer**.
  - One-click **"Copy Code"** button with a slick 2-second checkmark animation state (`Copied!`) and visual feedback.

- 🛒 **Cart & Wishlist Drawers with State Management**:
  - Glassmorphic side drawers with quantity controls, subtotal calculations, and item removal notifications.
  - Reactive badge counters across the Navbar and Footer.

- 🎉 **Simulated Checkout Engine & Coupon System**:
  - Full checkout modal with multi-step validation, order summary calculations, and live discount coupon application (`LAUNCH20` for 20% off, `VAULT50` for VIP 50% off).
  - Canvas confetti particle celebration upon successful checkout completion.

- 📊 **Hero Analytics & Marketplace Metrics Counter**:
  - Live counter chips showing active marketplace analytics: **"$12.4k Saved by Devs"**, **"99.9% Uptime"**, and **"10 Instant Assets"**.

---

## 🏗️ Technical Architecture & State Design

```
src/
├── app/                  # Next.js App Router (layout.tsx, page.tsx, globals.css)
├── components/           # Reusable Modular UI Components
│   ├── CommandPalette.tsx    # Raycast-style ⌘K Command Palette Overlay
│   ├── Navbar.tsx            # Sticky header with search, cart/wishlist triggers & ⌘K badge
│   ├── HeroSection.tsx       # Hero banner, analytics metric chips & trending tags
│   ├── Sidebar.tsx           # Multi-filter sidebar (Category, Tags, Price, Rating)
│   ├── ProductHeader.tsx     # View mode toggles (Grid/List) & sorting dropdowns
│   ├── ProductCard.tsx       # Asset cards with hover glow, wishlist & quick preview
│   ├── QuickPreviewModal.tsx # Interactive modal with Visual & Code Copy tabs
│   ├── CartDrawer.tsx        # Slide-over shopping cart drawer
│   ├── WishlistDrawer.tsx    # Saved assets wishlist drawer
│   ├── CheckoutModal.tsx     # Checkout modal with live coupon code engine & confetti
│   └── Footer.tsx            # Personal portfolio badge, status ping & social links
├── context/              # Centralized State Management
│   └── StoreContext.tsx      # React Context API for Cart, Wishlist, Filters & Modals
└── data/                 # Curated Mock Asset Infrastructure & Tags
```

### State Design Highlights
- **React Context API (`StoreContext`)**: Clean, single-source-of-truth state management handling shopping cart items, wishlist arrays, active filters, coupon discounts, toast notifications, and modal visibilities.
- **Framer Motion Micro-Interactions**: Page transitions, modal drop-ins, drawer slide-overs, tag badge toggles, and command palette key selection animations.

---

## ⚡ Engineered via Vibe Coding Workflow

This project was engineered using **Vibe Coding** principles—leveraging AI-assisted development (Antigravity IDE + Next.js 15) to rapidly architect, prototype, and refine production-grade UI/UX micro-interactions.

- **Rapid Prototyping**: Iterative component composition with Next.js App Router and Tailwind CSS v4.
- **Design System Consistency**: Curated dark-mode color palette (`zinc-950`/`zinc-900` background, `emerald-400` accent, indigo & purple highlights).
- **Polished UX**: Smooth animations, zero layout shifts, and accessibility-minded keyboard navigation.

---

## 🚀 Local Installation & Development

### Prerequisites
- Node.js 18.x or higher
- npm, pnpm, or yarn

### Setup Commands

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/ziadkarem00/asset-vault.git
   cd asset-vault
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

5. **Start Production Server**:
   ```bash
   npm run start
   ```

---

## 👤 Portfolio & Developer

**Built with passion by Ziad Karem**
- 🐙 **GitHub**: [@ziadkarem00](https://github.com/ziadkarem00)
- 💼 **LinkedIn**: [Ziad Karem](https://www.linkedin.com/in/ziad-karem-33175a31b/)
- ⚡ Developed with **Vibe Coding & Next.js 15**
