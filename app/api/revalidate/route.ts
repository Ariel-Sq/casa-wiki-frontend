import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';

/**
 * On-demand cache purge for catalogue data. The admin panel lives in another
 * deployment, so after saving a product it can call:
 *
 *   POST /api/revalidate?tag=catalog
 *   header: x-revalidate-secret: <REVALIDATE_SECRET>
 *
 * Without the secret set, the endpoint is disabled.
 */
async function handle(request: Request) {
  const url = new URL(request.url);
  const secret =
    request.headers.get('x-revalidate-secret') ?? url.searchParams.get('secret');
  const expected = process.env.REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const tag = url.searchParams.get('tag') ?? 'catalog';
  revalidateTag(tag);
  return NextResponse.json({ ok: true, revalidated: tag });
}

export async function POST(request: Request) {
  return handle(request);
}

export async function GET(request: Request) {
  return handle(request);
}
