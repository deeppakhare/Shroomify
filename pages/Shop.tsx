import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Filter,
  Heart,
  LayoutGrid,
  List,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { SearchBox } from '../components/SearchBox';
import { getPricing } from '../utils/pricing';
import { usePageMeta } from '../utils/seo';
import { motion, AnimatePresence } from 'motion/react';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type PriceFilter = 'all' | 'under-250' | '250-500' | 'over-500';

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Sort: Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const PRICE_OPTIONS: Array<{ key: PriceFilter; label: string }> = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-250', label: 'Under ₹250' },
  { key: '250-500', label: '₹250 – ₹500' },
  { key: 'over-500', label: 'Above ₹500' },
];

const priceLabel = (key: PriceFilter) =>
  PRICE_OPTIONS.find((option) => option.key === key)?.label ?? '';

export const Shop: React.FC = () => {
  const { products, wishlist } = useShop();
  usePageMeta({
    title: 'Shop Mushrooms, Grow Kits & Pantry Staples',
    description:
      'Browse fresh oyster mushrooms, sun-dried mushrooms, DIY grow kits, pickles, protein powder and mushroom snacks. Filter by category, price, ratings and current offers with free Pune delivery.',
  });
  const [searchParams, setSearchParams] = useSearchParams();

  /* ---------- URL-backed filter state ---------- */
  const qParam = searchParams.get('q') ?? '';
  const categoryParam = searchParams.get('category');
  const priceParam = searchParams.get('price');
  const sortParam = searchParams.get('sort');
  const viewParam = searchParams.get('view');
  const showInStockOnly = searchParams.get('stock') === '1';
  const showWishlistOnly = searchParams.get('wishlist') === '1';
  const showSaleOnly = searchParams.get('sale') === '1';

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );

  const selectedCategory =
    categoryParam && categories.includes(categoryParam) ? categoryParam : 'All';
  const priceFilter: PriceFilter = PRICE_OPTIONS.some((o) => o.key === priceParam)
    ? (priceParam as PriceFilter)
    : 'all';
  const sortBy: SortOption = SORT_OPTIONS.some((o) => o.value === sortParam)
    ? (sortParam as SortOption)
    : 'featured';
  const viewMode: 'grid' | 'list' = viewParam === 'list' ? 'list' : 'grid';

  const setParam = useCallback(
    (key: string, value: string | null) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === null || value === '') next.delete(key);
          else next.set(key, value);
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  /* ---------- Responsive search input, debounced into ?q= ---------- */
  const [searchInput, setSearchInput] = useState(qParam);
  const lastPushedQuery = useRef(qParam);

  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === lastPushedQuery.current) return;
    const timeout = window.setTimeout(() => {
      lastPushedQuery.current = trimmed;
      setParam('q', trimmed || null);
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [searchInput, setParam]);

  // Keep the input in sync when the URL changes externally (back/forward,
  // category links from other pages, "Reset filters").
  useEffect(() => {
    if (qParam !== lastPushedQuery.current) {
      lastPushedQuery.current = qParam;
      setSearchInput(qParam);
    }
  }, [qParam]);

  /* ---------- Derived catalog data ---------- */
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const saleCount = useMemo(
    () => products.filter((p) => getPricing(p).hasDiscount).length,
    [products]
  );

  const filteredProducts = useMemo(() => {
    const query = searchInput.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (showInStockOnly && product.stock === 0) return false;
      if (showWishlistOnly && !wishlist.includes(product.id)) return false;
      if (showSaleOnly && !getPricing(product).hasDiscount) return false;
      if (priceFilter === 'under-250' && product.price >= 250) return false;
      if (priceFilter === '250-500' && (product.price < 250 || product.price > 500)) return false;
      if (priceFilter === 'over-500' && product.price <= 500) return false;
      if (
        query &&
        !product.name.toLowerCase().includes(query) &&
        !product.description.toLowerCase().includes(query) &&
        !product.category.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }
    return list;
  }, [
    products,
    selectedCategory,
    priceFilter,
    showInStockOnly,
    showWishlistOnly,
    showSaleOnly,
    wishlist,
    searchInput,
    sortBy,
  ]);

  const activeQuery = searchInput.trim();
  const hasActiveFilters =
    selectedCategory !== 'All' ||
    priceFilter !== 'all' ||
    showInStockOnly ||
    showWishlistOnly ||
    showSaleOnly ||
    Boolean(activeQuery);

  const resetFilters = () => {
    setSearchInput('');
    lastPushedQuery.current = '';
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (priceFilter !== 'all' ? 1 : 0) +
    (showInStockOnly ? 1 : 0) +
    (showWishlistOnly ? 1 : 0) +
    (showSaleOnly ? 1 : 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* Promo Banner */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-stone-900 text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center flex-shrink-0">
            <Tag className="h-4 w-4" />
          </div>
          <p className="text-xs sm:text-sm text-stone-100">
            <span className="font-bold text-emerald-300">Fresh Harvest Offers:</span> Use{' '}
            <code className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-amber-300">
              FRESH10
            </code>{' '}
            for 10% off or{' '}
            <code className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-amber-300">
              GROW15
            </code>{' '}
            on orders ₹450+.
          </p>
        </div>
        <Link
          to="/grow-guide"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200 flex-shrink-0"
        >
          14-Day Grow Kit Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Header */}
      <div className="mb-8 pb-7 border-b border-stone-200 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" /> Farm Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
            Shop Mushrooms &amp; Kits
          </h1>
          <p className="text-stone-600 text-sm mt-2">
            Freshly harvested oyster mushrooms, pantry staples, protein blends, and DIY grow kits.
          </p>
        </div>

        {/* Search, Sort & View Controls */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <SearchBox
            value={searchInput}
            onChange={setSearchInput}
            products={products}
            className="flex-1 sm:w-72 lg:w-80"
          />

          <select
            value={sortBy}
            onChange={(e) =>
              setParam('sort', e.target.value === 'featured' ? null : e.target.value)
            }
            aria-label="Sort products"
            className="px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-xl text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-xl border border-stone-300 bg-white p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setParam('view', null)}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-emerald-700 text-white'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setParam('view', 'list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-emerald-700 text-white'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 border border-stone-200 rounded-2xl shadow-xs md:sticky md:top-28 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
                <Filter size={18} className="text-emerald-700" /> Filters
                {activeFilterCount > 0 && (
                  <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Category */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                Category
              </h3>
              <div className="flex flex-wrap md:flex-col gap-1.5">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setParam('category', cat === 'All' ? null : cat)}
                      aria-pressed={active}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-emerald-700 text-white'
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-full ml-2 ${
                          active ? 'bg-white/20 text-white' : 'bg-stone-200/70 text-stone-600'
                        }`}
                      >
                        {categoryCounts[cat] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range */}
            <div className="pt-4 border-t border-stone-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                Price Range
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5">
                {PRICE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setParam('price', opt.key === 'all' ? null : opt.key)}
                    aria-pressed={priceFilter === opt.key}
                    className={`text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      priceFilter === opt.key
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability, Sale & Wishlist */}
            <div className="pt-4 border-t border-stone-100 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                Quick Toggles
              </h3>
              <label className="flex items-center justify-between gap-2.5 text-sm text-stone-700 cursor-pointer select-none">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={showInStockOnly}
                    onChange={(e) => setParam('stock', e.target.checked ? '1' : null)}
                    className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  In Stock Only
                </span>
              </label>
              <label className="flex items-center justify-between gap-2.5 text-sm text-stone-700 cursor-pointer select-none">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={showSaleOnly}
                    onChange={(e) => setParam('sale', e.target.checked ? '1' : null)}
                    className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  On Sale Only
                </span>
                <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-full">
                  {saleCount}
                </span>
              </label>
              <label className="flex items-center justify-between gap-2.5 text-sm text-stone-700 cursor-pointer select-none">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={showWishlistOnly}
                    onChange={(e) => setParam('wishlist', e.target.checked ? '1' : null)}
                    className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  Saved Wishlist
                </span>
                <span className="text-[11px] font-semibold text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              </label>
              <Link
                to="/wishlist"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <Heart className="h-3.5 w-3.5" /> View full wishlist
              </Link>
            </div>
          </div>
        </aside>

        {/* Product Results */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <span className="text-stone-600 text-sm font-medium">
              Showing{' '}
              <span className="text-stone-900 font-semibold">{filteredProducts.length}</span> of{' '}
              {products.length} {products.length === 1 ? 'product' : 'products'}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-3 text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Clear filters
                </button>
              )}
            </span>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {activeQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      lastPushedQuery.current = '';
                      setParam('q', null);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800"
                  >
                    “{activeQuery}” <X size={12} />
                  </button>
                )}
                {selectedCategory !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setParam('category', null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800"
                  >
                    {selectedCategory} <X size={12} />
                  </button>
                )}
                {priceFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setParam('price', null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    {priceLabel(priceFilter)} <X size={12} />
                  </button>
                )}
                {showSaleOnly && (
                  <button
                    type="button"
                    onClick={() => setParam('sale', null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700"
                  >
                    On Sale <X size={12} />
                  </button>
                )}
                {showInStockOnly && (
                  <button
                    type="button"
                    onClick={() => setParam('stock', null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    In Stock <X size={12} />
                  </button>
                )}
                {showWishlistOnly && (
                  <button
                    type="button"
                    onClick={() => setParam('wishlist', null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
                  >
                    Wishlist <X size={12} />
                  </button>
                )}
              </div>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 px-6 bg-white border border-dashed border-stone-300 rounded-2xl">
              <p className="text-stone-900 font-semibold mb-1">
                No products match your current filters.
              </p>
              <p className="text-stone-500 text-sm mb-5">
                Try a different search term or clear a filter to see the full harvest.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <ProductCard product={product} variant="grid" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div layout className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <ProductCard product={product} variant="list" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
