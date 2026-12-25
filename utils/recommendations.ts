import { Product } from '../types';
import { getPricing } from './pricing';

/** Categories that pair naturally with each other in a harvest basket. */
const COMPLEMENTARY_CATEGORIES: Record<string, string[]> = {
  Fresh: ['Pantry', 'Dried', 'Kits', 'Health'],
  Dried: ['Fresh', 'Pantry', 'Kits'],
  Kits: ['Fresh', 'Pantry', 'Health'],
  Pantry: ['Fresh', 'Dried', 'Kits'],
  Health: ['Fresh', 'Pantry', 'Kits'],
};

export interface RecommendationOptions {
  /** Product currently being viewed; recommendations will complement it. */
  seed?: Product | null;
  limit?: number;
  /** Product ids to hide (e.g. items already in the cart). */
  excludeIds?: string[];
}

/**
 * Lightweight recommendation scoring that needs no backend: pairs products by
 * category, nudges in-stock + on-sale + well-reviewed items up, and excludes
 * anything the shopper already has. Falls back to top-rated items with no seed.
 */
export function getRecommendedProducts(
  products: Product[],
  { seed = null, limit = 3, excludeIds = [] }: RecommendationOptions = {}
): Product[] {
  const excluded = new Set(excludeIds);
  if (seed) excluded.add(seed.id);

  const complements = seed ? COMPLEMENTARY_CATEGORIES[seed.category] ?? [] : [];

  const scored = products
    .filter((product) => !excluded.has(product.id))
    .map((product) => {
      const pricing = getPricing(product);
      let score = product.rating * 2 + Math.min(product.reviews, 300) / 100;

      if (seed) {
        const complementIndex = complements.indexOf(product.category);
        if (complementIndex >= 0) score += 12 - complementIndex * 2;
        if (product.stock > 0) score += 3;
        else score -= 8;
        if (pricing.hasDiscount) score += 1.5;
      } else {
        if (product.stock > 0) score += 4;
        if (pricing.hasDiscount) score += 3;
      }

      return { product, score };
    });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, Math.max(0, limit)).map((entry) => entry.product);
}
