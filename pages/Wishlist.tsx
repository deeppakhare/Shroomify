import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingBag, Sparkles, Tag, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { formatINR, getPricing } from '../utils/pricing';
import { usePageMeta } from '../utils/seo';

export const Wishlist: React.FC = () => {
  usePageMeta({
    title: 'Your Wishlist',
    description: 'Your saved Shroomify mushrooms, grow kits and pantry favourites.',
    noIndex: true,
  });
  const { products, wishlist, cart, addToCart, clearWishlist, openCart, showToast } = useShop();

  const savedProducts = useMemo(() => {
    const savedIds = new Set(wishlist);
    return products.filter((product) => savedIds.has(product.id));
  }, [products, wishlist]);

  const savings = useMemo(
    () => savedProducts.reduce((sum, product) => sum + getPricing(product).savings, 0),
    [savedProducts]
  );

  const inStockCount = savedProducts.filter((product) => product.stock > 0).length;
  const addableCount = savedProducts.filter((product) => {
    if (product.stock <= 0) return false;
    const existingQty = cart.find((item) => item.id === product.id)?.quantity ?? 0;
    return existingQty < product.stock;
  }).length;

  const handleAddAll = () => {
    let added = 0;
    let skipped = 0;

    savedProducts.forEach((product) => {
      if (product.stock <= 0) {
        skipped += 1;
        return;
      }
      const existingQty = cart.find((item) => item.id === product.id)?.quantity ?? 0;
      if (existingQty >= product.stock) {
        skipped += 1;
        return;
      }
      addToCart(product, 1, { openDrawer: false, silent: true });
      added += 1;
    });

    if (added === 0) {
      showToast('All saved items are already in your cart or out of stock', 'info');
      return;
    }
    showToast(
      `Added ${added} saved ${added === 1 ? 'item' : 'items'} to your cart${
        skipped > 0 ? ` (${skipped} skipped)` : ''
      }`,
      'success'
    );
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12"
    >
      <div className="mb-8 pb-6 border-b border-stone-200 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" /> Saved for Later
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1">Your Wishlist</h1>
          <p className="text-sm text-stone-600 mt-2">
            {savedProducts.length === 0
              ? 'Tap the heart on any product to save it here for your next harvest.'
              : `${savedProducts.length} saved ${
                  savedProducts.length === 1 ? 'product' : 'products'
                } · ${inStockCount} in stock · synced on this device`}
          </p>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddAll}
              disabled={addableCount === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="h-4 w-4" />
              {inStockCount === 0
                ? 'Saved items out of stock'
                : addableCount === 0
                ? 'All saved items in cart'
                : `Add all in-stock (${addableCount})`}
            </button>
            <button
              type="button"
              onClick={clearWishlist}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 text-sm font-semibold transition-colors"
            >
              <Trash2 className="h-4 w-4" /> Clear wishlist
            </button>
          </div>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <div className="max-w-xl mx-auto text-center bg-white border border-dashed border-stone-300 rounded-3xl px-6 py-16">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center mx-auto mb-5">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Nothing saved yet</h2>
          <p className="text-sm text-stone-600 mb-7 max-w-sm mx-auto">
            Save fresh oyster mushrooms, grow kits, or pantry staples to compare prices and
            check out faster later.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Explore the Farm Catalog
          </Link>
        </div>
      ) : (
        <>
          {savings > 0 && (
            <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <Tag className="h-4 w-4 flex-shrink-0 mt-0.5 text-emerald-700" />
              <p>
                <span className="font-semibold">
                  You&apos;re saving {formatINR(savings)}
                </span>{' '}
                across the sale items in your wishlist. Sale prices apply automatically at
                checkout.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.05, 0.25) }}
                className="h-full"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <p className="mt-8 flex items-center gap-1.5 text-xs text-stone-500">
            <Heart className="h-3.5 w-3.5 text-rose-500" />
            Tap the heart on a card to remove it from your wishlist. Saved items stay on this
            device.
          </p>
        </>
      )}
    </motion.div>
  );
};
