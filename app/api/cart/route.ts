import { NextResponse } from 'next/server';
import { backendFetch } from '@/lib/backend';
import { mapCart } from '@/lib/cart';
import { identityHeaders } from '@/lib/server-auth';
import type { BackendCart } from '@/lib/types';

export const dynamic = 'force-dynamic';

/**
 * The storefront shell is static, so the cart is hydrated from the browser
 * instead of being awaited in the root layout. This route proxies the backend
 * with the shopper's identity (session cookie or JWT) and the shared secret,
 * which never reaches the client.
 */
export async function GET() {
  try {
    const cart = await backendFetch<BackendCart>('/api/cart', {
      headers: await identityHeaders(),
    });
    return NextResponse.json(mapCart(cart));
  } catch {
    return NextResponse.json({ items: [], itemCount: 0, subtotal: 0 });
  }
}
