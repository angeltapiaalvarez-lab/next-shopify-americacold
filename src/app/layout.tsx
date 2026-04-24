import './globals.css';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import { CartDrawer } from '@/components/CartDrawer';
import { env } from '@/lib/env';

export const metadata: Metadata = {
  title: env.NEXT_PUBLIC_SITE_NAME,
  description: 'Tienda de quesos artesanales — Headless Shopify storefront.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LanguageProvider>
          <CartProvider>
            <SiteHeader />
            <CartDrawer />
            <main>{children}</main>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
