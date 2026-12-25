import React, { useId, useMemo } from 'react';
import { History, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

export interface RecentlyViewedProps {
  /** Product currently on screen so it is not repeated in the rail. */
  excludeId?: string;
  limit?: number;
  title?: string;
  className?: string;
}

/**
 * Horizontal rail of the shopper's most recently opened products. Backed by
 * `recentlyViewed` in ShopContext (localStorage) and resolved against the live
 * catalog so removed items disappear and prices/stock stay current.
 */
export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({
  excludeId,
  limit = 4,
  title = 'Pick Up Where You Left Off',
  className = '',
}) => {
  const { products, recentlyViewed, clearRecentlyViewed } = useShop();
  const headingId = useId();

  const recentProducts = useMemo(() => {
    const byId = new Map(products.map((product) => [product.id, product]));
    const list = [];
    for (const id of recentlyViewed) {
      if (id === excludeId) continue;
      const product = byId.get(id);
      if (product) list.push(product);
      if (list.length >= limit) break;
    }
    return list;
  }, [products, recentlyViewed, excludeId, limit]);

  if (recentProducts.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className={className}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
            <History className="h-3.5 w-3.5" /> Your Browsing History
          </span>
          <h2 id={headingId} className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={clearRecentlyViewed}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold text-stone-500 hover:text-rose-600 transition-colors rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <Trash2 className="h-3.5 w-3.5" /> Clear history
        </button>
      </div>

      <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:thin]">
        {recentProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.06, 0.24) }}
            className="snap-start shrink-0 w-[270px] sm:w-[300px] flex"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
