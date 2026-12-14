import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Filter, Search, X, Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const Shop: React.FC = () => {
  const { products, addToCart, toggleWishlist, isWishlisted } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (showInStockOnly && product.stock === 0) return false;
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
  }, [products, selectedCategory, showInStockOnly, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setShowInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-stone-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Farm Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1">Shop Mushrooms &amp; Kits</h1>
          <p className="text-stone-600 text-sm mt-2">
            Freshly harvested oyster mushrooms, pantry staples, and home grow kits.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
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
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 border border-stone-200 rounded-2xl shadow-xs sticky top-28">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
                <Filter size={18} className="text-emerald-700" /> Filters
              </div>
              {(selectedCategory !== 'All' || showInStockOnly || searchQuery) && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-medium text-emerald-700 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                Category
              </h3>
              <div className="flex flex-wrap md:flex-col gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-emerald-700 text-white'
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                Availability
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
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <span className="text-stone-600 text-sm font-medium">
              Showing <span className="text-stone-900 font-semibold">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 px-6 bg-white border border-dashed border-stone-300 rounded-2xl">
              <p className="text-stone-600 font-medium mb-3">No products match your current filters.</p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={product.id}
                    className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                      <Link to={`/product/${product.id}`} className="block w-full h-full">
                        <img
                          src={product.image}
                          alt={product.name}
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
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={isWishlisted(product.id) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center shadow-xs transition-colors"
                      >
                        <Heart
                          size={15}
                          className={isWishlisted(product.id) ? 'text-red-500 fill-red-500' : 'text-stone-600'}
                        />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <div className="flex text-amber-500 text-xs">
                          {'★'.repeat(Math.round(product.rating))}
                        </div>
                        <span className="text-xs font-medium text-stone-700">{product.rating}</span>
                        <span className="text-xs text-stone-400">({product.reviews})</span>
                      </div>

                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-sm text-stone-600 line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                        <div>
                          <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
                          <span className="text-xs text-stone-500 block">
                            {product.category === 'Fresh' ? 'per pack' : 'per unit'}
                          </span>
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          onClick={() => addToCart(product)}
                          disabled={product.stock === 0}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                            product.stock === 0
                              ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                              : 'bg-emerald-700 text-white hover:bg-emerald-800'
                          }`}
                          aria-label={`Add ${product.name} to Cart`}
                        >
                          <ShoppingBag size={16} />
                          <span>Add</span>
                        </motion.button>
                      </div>
                    </div>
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
