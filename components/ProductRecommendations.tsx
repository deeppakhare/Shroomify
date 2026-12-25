import React, { useId, useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { getRecommendedProducts } from '../utils/recommendations';

export interface ProductRecommendationsProps {
  seed?: Product | null;
  excludeIds?: string[];
  limit?: number;
  eyebrow?: string;
  title?: string;
  description?: string;
}

/**
 * Reusable recommendation rail rendered on product details and in the cart.
 * Uses live catalog data so stock / sale badges stay accurate.
 */
export const ProductRecommendations: React.FC<ProductRecommendationsProps> = ({
  seed = null,
  excludeIds,
  limit = 3,
  eyebrow = 'Complete the Harvest',
  title = 'You Might Also Like',
  description = 'Hand-picked pairings from our Pune farm to round out your order.',
}) => {
  const { products } = useShop();
  const headingId = useId();

  const excludeKey = (excludeIds ?? []).join(',');
  const recommendations = useMemo(
    () =>
      getRecommendedProducts(products, {
        seed,
        limit,
        excludeIds: excludeKey ? excludeKey.split(',') : [],
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [products, seed, limit, excludeKey]
  );

  if (recommendations.length === 0) return null;

  return (
    <section aria-labelledby={headingId}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
          </span>
          <h2 id={headingId} className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            {title}
          </h2>
        </div>
        <p className="text-sm text-stone-500 max-w-md sm:text-right">{description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(index * 0.07, 0.2) }}
            className="h-full"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
