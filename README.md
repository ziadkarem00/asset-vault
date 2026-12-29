# ASSET // VAULT

**A digital asset marketplace UI and full-stack integration prototype.** A portfolio exploration of catalog browsing, designer/developer asset discovery, and checkout interaction design.

This is a demonstration storefront, not an operational marketplace or a ready-to-accept-money service. The static catalog, creators, reviews and prices are mock entries; the referenced images are external demonstration media.

## Features

- Catalog search, category and multi-tag selection, price/rating filters, free/featured filters, sorting and grid/list views.
- Keyboard command palette (`Ctrl/Cmd+K`).
- Visual and code-specification preview dialogs, animated cart/wishlist drawers and checkout form.
- React Context maintains the demonstration cart, wishlist and filter state in memory; this is not a durable customer account or database.
- API route scaffolding for Google OAuth with NextAuth, Stripe Checkout session creation and Wallhaven wallpaper search.

## Technology

| Layer | Stack |
| --- | --- |
| Application | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion, Lucide React |
| State | React Context and hooks |
| Server integrations | NextAuth Google provider, Stripe SDK, Wallhaven proxy |

## Local UI preview

Requirements: Node.js supported by Next.js 16 (20.9+), npm.

```bash
git clone https://github.com/ziadkarem00/asset-vault.git
cd asset-vault
npm ci
npm run dev
```

Open `http://localhost:3000`. The mock catalog is available without payment credentials. The project references remote fonts and images; preview availability depends on those sources.

```bash
npm run build
npm run start
npm run lint
```

## Integration configuration (development only)

The repository includes API route prototypes. Use test credentials in a local `.env.local` only, never commit secrets. A valid production integration requires additional backend work.

| Server-only variable | Purpose |
| --- | --- |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | NextAuth Google provider configuration |
| `NEXTAUTH_SECRET` | Explicit strong session secret (do not use the existing fallback for real users) |
| `NEXTAUTH_URL` | Local authentication origin when needed |
| `STRIPE_SECRET_KEY` | Stripe test-mode server key for development only |
| `WALLHAVEN_API_KEY` | Optional server-only Wallhaven API access |

Do not connect live Stripe keys or accept real payment until the checkout uses server-authoritative product/price validation, strict return-origin validation, verified webhook fulfillment, order persistence and access controls. Auth integration also requires end-to-end validation, secret management and an actual account flow. The local TypeScript type-check passed with the repository dependencies installed. No live checkout, sign-in or fulfillment was tested during this documentation review.

## Architecture

```
src/app/page.tsx          Catalog and product layout
src/app/layout.tsx        Global UI shell
src/components/         Filters, preview, drawers, command palette, checkout
src/context/StoreContext.tsx  Client demonstration state and computed filters
src/data/assets.ts      Mock catalog and example snippets
src/app/api/checkout/route.ts       Stripe Checkout route prototype
src/app/api/auth/[...nextauth]/route.ts   Google provider route scaffold
src/app/api/wallhaven/route.ts      Wallpaper search route
src/services/wallhaven.ts          External search client
src/utils/download.ts    Browser download helper
```

## Content and licensing

The demo references third-party Unsplash/Wallhaven imagery and mock creator/product details. Those references do not confer ownership, redistribution or commercial-sale rights to the underlying assets. Do not advertise or sell the demonstration catalog without verifying each asset's license and provenance. No explicit project license file is present; code and media licensing should be reviewed separately. Third-party software dependencies retain their own licenses.

Built as a portfolio prototype by **Ziad Karem**.
