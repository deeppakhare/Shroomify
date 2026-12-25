import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home, ShoppingBag, Heart, ChefHat } from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../utils/seo';

export const NotFound: React.FC = () => {
  usePageMeta({
    title: 'Page Not Found',
    description: 'This page could not be found. Explore fresh harvests and popular picks instead.',
    noIndex: true,
  });
  const { products } = useShop();

  const popular = useMemo(
    () =>
      [...products]
        .filter((product) => product.stock > 0)
        .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
        .slice(0, 3),
    [products]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
          <Compass className="h-8 w-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          404 • Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1.5">
          This path wandered off the farm
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-600">
          The page you were looking for may have been moved or never existed. Try one of
          these instead — the harvest is still fresh.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
          >
            <Home className="h-4 w-4" /> Home
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-sm font-semibold transition-colors"
          >
            <ShoppingBag className="h-4 w-4" /> Shop All
          </Link>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-sm font-semibold transition-colors"
          >
            <ChefHat className="h-4 w-4" /> Recipes
          </Link>
          <Link
            to="/wishlist"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-sm font-semibold transition-colors"
          >
            <Heart className="h-4 w-4 text-rose-500" /> Wishlist
          </Link>
        </div>
      </div>

      {popular.length > 0 && (
        <section className="mt-16 pt-12 border-t border-stone-200">
          <div className="flex items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Shopper Favourites
              </span>
              <h2 className="text-2xl font-bold text-stone-900 mt-1">Popular Right Now</h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map((product) => (
              <div key={product.id} className="h-full">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};
