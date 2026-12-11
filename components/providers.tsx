'use client';

import type { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';
import { CartProvider } from './cart-provider';

/**
 * Client-side providers for the storefront shell. Keeping them in a dedicated
 * client component lets the root layout stay static.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>{children}</CartProvider>
    </SessionProvider>
  );
}
