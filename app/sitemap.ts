import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/env';
import { getCatalogProducts, getCategories } from '@/lib/products';
import type { Category } from '@/lib/types';

export const revalidate = 3600;

function flattenCategories(categories: Category[], acc: Category[] = []): Category[] {
  for (const category of categories) {
    acc.push(category);
    if (category.children?.length) flattenCategories(category.children, acc);
  }
  return acc;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL.replace(/\/$/, '');
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/catalogo`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/nosotros`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${base}/privacidad`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${base}/terminos`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${base}/arrepentimiento`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  try {
    const categories = flattenCategories(await getCategories());
    for (const category of categories) {
      entries.push({
        url: `${base}/catalogo?categoria=${encodeURIComponent(category.slug)}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  } catch {
    // The catalog still has a valid entry if the API is unreachable.
  }

  try {
    const products = await getCatalogProducts();
    for (const product of products) {
      entries.push({
        url: `${base}/producto/${encodeURIComponent(product.slug)}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  } catch {
    // Ignore: sitemap keeps the static entries.
  }

  return entries;
}
