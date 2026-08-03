import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { QuickPreviewModal } from '@/components/QuickPreviewModal';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CommandPalette } from '@/components/CommandPalette';
import { Toast } from '@/components/Toast';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ASSET // VAULT - Digital Asset Marketplace',
  description:
    'Curated digital assets for creators & engineers: React UI Kits, Next.js Boilerplates, Fonts, 3D Icon Packs & WebGL Shaders.',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-100 min-h-screen flex flex-col`}
      >
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          
          {/* Global Drawers & Modals */}
          <CartDrawer />
          <WishlistDrawer />
          <QuickPreviewModal />
          <CheckoutModal />
          <CommandPalette />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
