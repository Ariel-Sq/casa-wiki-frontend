import { BACKEND_URL } from './env';

export function frontendKeyHeaders(): Record<string, string> {
  const key = process.env.FRONTEND_SHARED_SECRET;
  return key ? { 'x-frontend-key': key } : {};
}

export function backendImageUrl(
  image: { url?: string; path?: string } | undefined,
): string {
  if (!image) return '';
  if (image.url && /^https?:\/\//.test(image.url) && !image.url.startsWith('{{')) {
    return image.url;
  }
  if (image.path) {
    return `${BACKEND_URL}/api/images?path=${encodeURIComponent(image.path)}`;
  }
  return '';
}

export interface BackendFetchInit extends RequestInit {
  headers?: Record<string, string>;
  /** Opt into Next's data cache instead of the default `no-store`. */
  next?: { revalidate?: number | false; tags?: string[] };
}

/**
 * Server-side fetch against the casa-wiki backend API. Never import from a
 * client component: it would expose the internal backend URL.
 *
 * Read-only catalogue data opts into the data cache with
 * `{ next: { revalidate, tags } }`. Everything else stays `no-store` so
 * carts, orders and account data are never served stale.
 */
export async function backendFetch<T>(
  path: string,
  init: BackendFetchInit = {},
): Promise<T> {
  const { next, cache, ...rest } = init;
  const res = await fetch(`${BACKEND_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...frontendKeyHeaders(),
      ...(init.headers ?? {}),
    },
    ...(next ? { next } : { cache: cache ?? 'no-store' }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(
      `Backend ${init.method ?? 'GET'} ${path} failed (${res.status}): ${body}`,
    );
  }

  return (await res.json()) as T;
}
