import { backendFetch, backendImageUrl } from './backend';
import type { Category, ProductTemplate, ProductVariation } from './types';

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  price: number;
  material: string;
  category: string;
  categorySlug: string;
  categorySort: number;
  image: string;
  images: string[];
  featured: boolean;
  variationCount: number;
  variationId: string;
}

function activeVariations(template: ProductTemplate): ProductVariation[] {
  // Visibility is owned by the admin panel (`is_active`). This store does not
  // track inventory and has no material filter: whatever the owner publishes
  // is what the storefront shows.
  return (template.variations ?? []).filter((v) => v.is_active);
}

export function toCatalogProduct(
  template: ProductTemplate,
): CatalogProduct | null {
  const variations = activeVariations(template);
  if (!variations.length) return null;

  const cheapest = variations.reduce((min, v) =>
    Number(v.price) < Number(min.price) ? v : min,
  );

  // Some variants may be missing photos: borrow the first one that has them.
  const withImages = variations.find((v) => v.images?.length);
  const images = (withImages?.images ?? [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((img) => backendImageUrl(img))
    .filter(Boolean);

  const price = Number(cheapest.price);
  const category = template.categories?.[0];

  return {
    id: template.id,
    slug: template.slug,
    name: template.name,
    price,
    material: cheapest.attributes?.material ?? '',
    category: category?.name ?? 'Muebles',
    categorySlug: category?.slug ?? 'muebles',
    categorySort: category?.sort_order ?? 999,
    image: images[0] ?? '',
    images,
    featured: template.is_featured,
    variationCount: variations.length,
    variationId: cheapest.id,
  };
}

/**
 * Catalogue reads are cached for a minute and tagged so the deploy can be
 * revalidated on demand. Without this every navigation rendered fresh and
 * hit the backend + Neon, which made the store feel slow.
 */
const CATALOG_CACHE = { next: { revalidate: 60, tags: ['catalog'] } };

export async function getCatalogProducts(): Promise<CatalogProduct[]> {
  const templates = await backendFetch<ProductTemplate[]>(
    '/api/product-templates',
    CATALOG_CACHE,
  );
  return templates
    .filter((t) => t.is_active)
    .map(toCatalogProduct)
    .filter((p): p is CatalogProduct => p !== null);
}

export async function getFeaturedProducts(limit = 8): Promise<CatalogProduct[]> {
  const products = await getCatalogProducts();
  const featured = products.filter((p) => p.featured);
  return (featured.length ? featured : products).slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  return backendFetch<Category[]>('/api/categories/tree', CATALOG_CACHE);
}

export async function getTemplate(
  slugOrId: string,
): Promise<ProductTemplate | null> {
  try {
    const template = await backendFetch<ProductTemplate>(
      `/api/product-templates/by-slug/${encodeURIComponent(slugOrId)}`,
      CATALOG_CACHE,
    );
    // Hidden templates (is_active = false, set from the admin) must not be
    // reachable through a direct product URL either.
    return template.is_active ? template : null;
  } catch {
    return null;
  }
}
