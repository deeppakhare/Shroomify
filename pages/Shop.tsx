import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Filter,
  Search,
  X,
  Heart,
  Eye,
  Plus,
  Minus,
  LayoutGrid,
  List,
  Clock,
  Sparkles,
  Tag,
  ArrowRight,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { SmartImage } from '../components/SmartImage';
import { motion, AnimatePresence } from 'motion/react';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type PriceFilter = 'all' | 'under-250' | '250-500' | 'over-500';

export const Shop: React.FC = () => {
  const {
    products,
    cart,
    addToCart,
    updateCartQuantity,
    toggleWishlist,
    isWishlisted,
    wishlist,
  } = useShop();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  useEffect(() => {
    if (!quickViewProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quickViewProduct]);

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (showInStockOnly && product.stock === 0) return false;
      if (showWishlistOnly && !wishlist.includes(product.id)) return false;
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
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [
    products,
    selectedCategory,
    priceFilter,
    showInStockOnly,
    showWishlistOnly,
    wishlist,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    priceFilter !== 'all' ||
    showInStockOnly ||
    showWishlistOnly ||
    Boolean(searchQuery.trim());

  const resetFilters = () => {
    setSelectedCategory('All');
    setPriceFilter('all');
    setShowInStockOnly(false);
    setShowWishlistOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  const getCartQty = (productId: string) =>
    cart.find((item) => item.id === productId)?.quantity || 0;

  const openQuickView = (product: Product) => {
    setQuickViewQty(1);
    setQuickViewProduct(product);
  };

  const renderCartAction = (product: Product, compact = false) => {
    const qtyInCart = getCartQty(product.id);
    if (product.stock === 0) {
      return (
        <button
          type="button"
          disabled
          className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-stone-200 text-stone-400 cursor-not-allowed"
        >
          Sold Out
        </button>
      );
    }

    if (qtyInCart > 0) {
      return (
        <div className="inline-flex items-center border border-emerald-600 bg-emerald-50 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => updateCartQuantity(product.id, qtyInCart - 1)}
            aria-label={`Decrease ${product.name} in cart`}
            className="px-2.5 py-2 text-emerald-800 hover:bg-emerald-100 transition-colors"
          >
            <Minus size={14} />
          </button>
          <span className="px-2.5 text-xs sm:text-sm font-bold text-emerald-950">{qtyInCart}</span>
          <button
            type="button"
            onClick={() => updateCartQuantity(product.id, qtyInCart + 1)}
            disabled={qtyInCart >= product.stock}
            aria-label={`Increase ${product.name} in cart`}
            className="px-2.5 py-2 text-emerald-800 hover:bg-emerald-100 disabled:opacity-40 transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
      );
    }

    return (
      <motion.button
        whileTap={{ scale: 0.94 }}
        onClick={() => addToCart(product)}
        className={`inline-flex items-center gap-1.5 rounded-xl text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors ${
          compact ? 'px-3 py-2' : 'px-4 py-2'
        }`}
        aria-label={`Add ${product.name} to Cart`}
      >
        <ShoppingBag size={15} />
        <span>Add</span>
      </motion.button>
    );
  };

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
          <div className="relative flex-1 sm:w-64">
            <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mushrooms, kits..."
              aria-label="Search products"
              className="w-full pl-9 pr-8 py-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-xl text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <div className="inline-flex rounded-xl border border-stone-300 bg-white p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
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
              onClick={() => setViewMode('list')}
              aria-label="List view"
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
          <div className="bg-white p-6 border border-stone-200 rounded-2xl shadow-xs sticky top-28 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
                <Filter size={18} className="text-emerald-700" /> Filters
              </div>
              {hasActiveFilters && (
                <button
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
                      onClick={() => setSelectedCategory(cat)}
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
                {[
                  { key: 'all', label: 'All Prices' },
                  { key: 'under-250', label: 'Under ₹250' },
                  { key: '250-500', label: '₹250 – ₹500' },
                  { key: 'over-500', label: 'Above ₹500' },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPriceFilter(opt.key as PriceFilter)}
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

            {/* Availability & Wishlist */}
            <div className="pt-4 border-t border-stone-100 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                Quick Toggles
              </h3>
              <label className="flex items-center gap-2.5 text-sm text-stone-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showInStockOnly}
                  onChange={(e) => setShowInStockOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                />
                In Stock Only
              </label>
              <label className="flex items-center gap-2.5 text-sm text-stone-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showWishlistOnly}
                  onChange={(e) => setShowWishlistOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                />
                Saved Wishlist ({wishlist.length})
              </label>
            </div>
          </div>
        </aside>

        {/* Product Results */}
        <div className="flex-1">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <span className="text-stone-600 text-sm font-medium">
              Showing <span className="text-stone-900 font-semibold">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {selectedCategory !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800"
                  >
                    {selectedCategory} <X size={12} />
                  </button>
                )}
                {priceFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setPriceFilter('all')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    {priceFilter === 'under-250'
                      ? 'Under ₹250'
                      : priceFilter === '250-500'
                      ? '₹250–₹500'
                      : 'Above ₹500'}{' '}
                    <X size={12} />
                  </button>
                )}
                {showInStockOnly && (
                  <button
                    type="button"
                    onClick={() => setShowInStockOnly(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    In Stock <X size={12} />
                  </button>
                )}
                {showWishlistOnly && (
                  <button
                    type="button"
                    onClick={() => setShowWishlistOnly(false)}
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
              <p className="text-stone-600 font-medium mb-3">
                No products match your current filters.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    key={product.id}
                    className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                      <Link to={`/product/${product.id}`} className="block w-full h-full">
                        <SmartImage
                          src={product.image}
                          alt={product.name}
                          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </Link>

                      {product.stock === 0 ? (
                        <div className="absolute inset-0 bg-stone-950/55 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
                          <span className="bg-stone-900 text-white px-3.5 py-1.5 font-bold text-xs tracking-wider uppercase rounded-full">
                            Out of Stock
                          </span>
                        </div>
                      ) : (
                        <>
                          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-stone-700 rounded-full pointer-events-none">
                            {product.category}
                          </span>
                          {product.stock < 20 && (
                            <span className="absolute bottom-3 left-3 bg-amber-500 text-stone-950 px-2.5 py-1 text-[11px] font-bold rounded-full pointer-events-none">
                              {product.stock} left
                            </span>
                          )}
                        </>
                      )}

                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openQuickView(product)}
                          aria-label={`Quick view ${product.name}`}
                          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center shadow-xs text-stone-700 transition-colors"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={
                            isWishlisted(product.id)
                              ? `Remove ${product.name} from wishlist`
                              : `Save ${product.name} to wishlist`
                          }
                          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center shadow-xs transition-colors"
                        >
                          <Heart
                            size={15}
                            className={
                              isWishlisted(product.id)
                                ? 'text-red-500 fill-red-500'
                                : 'text-stone-600'
                            }
                          />
                        </button>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1">
                          <span className="text-amber-500 text-xs">
                            {'★'.repeat(Math.round(product.rating))}
                          </span>
                          <span className="text-xs font-semibold text-stone-700">
                            {product.rating}
                          </span>
                          <span className="text-xs text-stone-400">({product.reviews})</span>
                        </div>
                        {product.harvestDate && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                            <Clock size={11} /> {product.harvestDate}
                          </span>
                        )}
                      </div>

                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-sm text-stone-600 line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
                          <span className="text-xs text-stone-500 block">
                            {product.category === 'Fresh' ? 'per pack' : 'per unit'}
                          </span>
                        </div>
                        {renderCartAction(product, true)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-all"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="relative w-full sm:w-44 h-44 sm:h-36 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0"
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      widths={[240, 480, 720]}
                      sizes="(min-width: 640px) 176px, 100vw"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-white/90 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase text-stone-700">
                      {product.category}
                    </span>
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link to={`/product/${product.id}`}>
                            <h3 className="text-lg font-bold text-stone-900 hover:text-emerald-700">
                              {product.name}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-2 text-xs text-stone-500 mt-1">
                            <span className="text-amber-500 font-semibold">★ {product.rating}</span>
                            <span>({product.reviews} reviews)</span>
                            <span>• Shelf life: {product.shelfLife}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openQuickView(product)}
                            aria-label={`Quick view ${product.name}`}
                            className="p-2 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-50"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label="Toggle wishlist"
                            className="p-2 rounded-xl border border-stone-200 hover:bg-stone-50"
                          >
                            <Heart
                              size={15}
                              className={
                                isWishlisted(product.id)
                                  ? 'text-red-500 fill-red-500'
                                  : 'text-stone-600'
                              }
                            />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-stone-600 mt-2">{product.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
                        <span className="text-xs text-stone-500 ml-1.5">
                          / {product.category === 'Fresh' ? 'pack' : 'unit'}
                        </span>
                      </div>
                      {renderCartAction(product)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Quick view: ${quickViewProduct.name}`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl border border-stone-200 max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-stone-100 min-h-[240px]">
                <SmartImage
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  priority
                  sizes="(min-width: 640px) 320px, 100vw"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-xs font-bold uppercase text-stone-800">
                  {quickViewProduct.category}
                </span>
              </div>

              <div className="p-6 flex flex-col justify-between relative">
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(null)}
                  aria-label="Close quick view"
                  className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
                >
                  <X size={18} />
                </button>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
                    <span className="text-amber-500 font-semibold">
                      ★ {quickViewProduct.rating}
                    </span>
                    <span>({quickViewProduct.reviews} reviews)</span>
                  </div>
                  <h2 className="text-xl font-bold text-stone-900 pr-6">
                    {quickViewProduct.name}
                  </h2>
                  <p className="text-2xl font-bold text-emerald-800 mt-2">
                    ₹{quickViewProduct.price}
                  </p>
                  <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div className="mt-4 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-stone-700 space-y-1">
                    <p>
                      <span className="font-semibold text-emerald-900">Nutrition:</span>{' '}
                      {quickViewProduct.nutrition}
                    </p>
                    <p>
                      <span className="font-semibold text-emerald-900">Shelf Life:</span>{' '}
                      {quickViewProduct.shelfLife}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center border border-stone-300 rounded-xl bg-stone-50">
                      <button
                        type="button"
                        onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                        className="p-2.5 text-stone-600 hover:text-stone-900"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-sm font-bold text-stone-900">{quickViewQty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuickViewQty((q) => Math.min(quickViewProduct.stock, q + 1))
                        }
                        disabled={quickViewQty >= quickViewProduct.stock}
                        className="p-2.5 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={quickViewProduct.stock === 0}
                      onClick={() => {
                        addToCart(quickViewProduct, quickViewQty);
                        setQuickViewProduct(null);
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold disabled:opacity-50 transition-colors"
                    >
                      {quickViewProduct.stock === 0
                        ? 'Out of Stock'
                        : `Add • ₹${quickViewProduct.price * quickViewQty}`}
                    </button>
                  </div>

                  <Link
                    to={`/product/${quickViewProduct.id}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="block w-full text-center py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                  >
                    View Full Details &amp; AI Recipes
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
