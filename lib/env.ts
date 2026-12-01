export const BACKEND_URL =
  process.env.BACKEND_URL ?? 'http://localhost:8080';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3001';

export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
export const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET;

export const WHATSAPP_PHONE =
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? '5491145892000';

/**
 * Search engines only index the site once this is explicitly enabled.
 * Set SITE_INDEXABLE=true in Vercel when the store goes live for real.
 */
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === 'true';
