# ⚡ ASSET // VAULT — Digital Asset Marketplace

> A production-ready, dark-mode-first digital asset marketplace designed for modern developers and creators. Built with Next.js 15, Framer Motion, Tailwind CSS, NextAuth, and Stripe.

![ASSET // VAULT Banner](https://raw.githubusercontent.com/ziadkarem00/asset-vault/main/public/preview-banner.png) <!-- Optional: Add a screenshot link here -->

## 🌟 Overview

**ASSET // VAULT** was built to explore high-end UI/UX design, complex client-side state management, and full-stack integration patterns. Inspired by **Raycast** and **Vercel** aesthetics, it features instant multi-tag filtering, interactive visual & code preview modals, pre-checkout form validation, and full Stripe payment processing.

---

## 🔥 Key Features

- **🎨 Modern Raycast/Vercel UI:** Glassmorphism panels, dark-mode priority, radial background glows, and crisp `#18181b` borders.
- **⚡ Real-Time Multi-Tag Filtering:** Filter digital assets dynamically by category, price slider ($0–$200), minimum rating, and instant live search.
- **🔍 Tabbed Quick Preview Modal:** Seamless switching between high-resolution visual previews and dark-mode syntax-highlighted code/asset specs.
- **🛒 Persistent Cart & Wishlist Drawers:** State stored in `localStorage` with smooth side-panel transitions powered by Framer Motion.
- **🔐 Google OAuth (NextAuth):** Secure single-click sign-in flow.
- **💳 Multi-Step Checkout Flow:**
  - Client & server-side form validation (Email regex, required field checks).
  - Customer data pre-filling and Stripe metadata mapping.
  - Interactive payment completion with celebration confetti (`canvas-confetti`).

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Auth:** NextAuth.js (Google OAuth 2.0)
- **Payments:** Stripe API
- **Deployment:** Vercel

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/ziadkarem00/asset-vault.git](https://github.com/ziadkarem00/asset-vault.git)
   cd asset-vault
