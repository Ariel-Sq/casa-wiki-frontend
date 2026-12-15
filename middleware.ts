import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE } from '@/lib/constants';

/**
 * Storefront access control + anonymous shopper id.
 *
 *  1. While the store is not public, a site-wide HTTP Basic Auth gate runs
 *     first (SITE_BASIC_AUTH_USER / SITE_BASIC_AUTH_PASS). Both unset = gate
 *     off, which is how local development and the public launch behave.
 *  2. After the gate, mint the anonymous shopper id before any server
 *     component reads it, so the cart is stable from the first page view.
 */

const REALM = 'Casa Wiki';

function unauthorized(): NextResponse {
  return new NextResponse('Autenticación requerida', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
    },
  });
}

/** Length-checked comparison that does not short-circuit on the first byte. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1)
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** True when the request carries valid Basic Auth credentials (or the gate is off). */
function passesGate(request: NextRequest): boolean {
  const user = process.env.SITE_BASIC_AUTH_USER;
  const pass = process.env.SITE_BASIC_AUTH_PASS;

  // No credentials configured: the gate is disabled (local development).
  if (!user && !pass) return true;
  if (!user || !pass) return false;

  const header = request.headers.get('authorization') ?? '';
  if (!header.startsWith('Basic ')) return false;

  let decoded = '';
  try {
    decoded = atob(header.slice(6));
  } catch {
    return false;
  }

  const separator = decoded.indexOf(':');
  if (separator < 0) return false;

  return (
    safeEqual(decoded.slice(0, separator), user) &&
    safeEqual(decoded.slice(separator + 1), pass)
  );
}

export function middleware(request: NextRequest) {
  if (!passesGate(request)) return unauthorized();

  if (request.cookies.get(SESSION_COOKIE)?.value) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.cookies.set(SESSION_COOKIE, crypto.randomUUID(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
  });
  return response;
}

export const config = {
  // `/comprobante/<id>?t=<token>` is the signed receipt link the admin shares
  // with buyers on WhatsApp/email: it must work without the site password.
  // The page itself only renders when the backend accepts the signed token.
  // The icon files stay public too, so any open tab (including the receipt
  // link) shows the favicon instead of falling back to a 401.
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|api/auth|comprobante).*)',
  ],
};
