import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingCart,
  ShoppingBag,
  ChefHat,
  Sparkles,
  Calendar,
  Clock,
  Package,
  Plus,
  Minus,
  ChevronRight,
  Truck,
  Leaf,
  Heart,
  Share2,
  ShieldCheck,
  Star,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SmartImage } from '../components/SmartImage';
import { generateMushroomRecipe } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

const PANTRY_CHIPS = [
  'garlic, butter & pepper',
  'onions, curry leaves & spices',
  'pasta, cream & herbs',
  'paneer, spinach & ginger',
];

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    products,
    cart,
    user,
    addToCart,
    addReview,
    toggleWishlist,
    isWishlisted,
    showToast,
  } = useShop();

  const [recipe, setRecipe] = useState<string | null>(null);
  const [recipeSource, setRecipeSource] = useState<'gemini' | 'curated' | null>(null);
  const [pantryInput, setPantryInput] = useState('');
  const [recipeIndex, setRecipeIndex] = useState(0);
  const [loadingRecipe, setLoadingRecipe] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [quantity, setQuantity] = useState(1);

  // Inline review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setQuantity(1);
    setRecipe(null);
    setRecipeSource(null);
    setPantryInput('');
    setActiveTab('desc');
    setReviewRating(5);
    setReviewComment('');
  }, [id]);

  const product = products.find((p) => p.id === id);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const others = products.filter((p) => p.id !== product.id);
    const sameCategory = others.filter((p) => p.category === product.category);
    const rest = others.filter((p) => p.category !== product.category);
    return [...sameCategory, ...rest].slice(0, 3);
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">Product not found</h2>
        <p className="text-stone-600 mb-6">
          The product you are looking for may have been removed.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const qtyInCart = cart.find((item) => item.id === product.id)?.quantity || 0;

  const handleGetRecipe = async (overridePantry?: string) => {
    const ingredients = overridePantry !== undefined ? overridePantry : pantryInput;
    if (overridePantry !== undefined) setPantryInput(overridePantry);
    setLoadingRecipe(true);
    const result = await generateMushroomRecipe(
      product.name,
      product.category,
      ingredients,
      recipeIndex
    );
    setRecipe(result.text);
    setRecipeSource(result.source);
    setRecipeIndex((prev) => prev + 1);
    setLoadingRecipe(false);
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${product.name} — ${window.location.href}`);
      }
      showToast('Product link copied to clipboard', 'success');
    } catch {
      showToast('Ready to share this product!', 'info');
    }
  };

  const handleBuyNow = () => {
    if (product.stock === 0) return;
    addToCart(product, quantity, { openDrawer: false });
    navigate('/cart');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !reviewComment.trim()) return;
    addReview(product.id, {
      id: 'r' + Date.now(),
      userId: user.id,
      userName: user.name,
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().split('T')[0],
    });
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 lg:pb-12"
    >
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-stone-500 mb-8">
        <Link to="/" className="hover:text-emerald-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/products" className="hover:text-emerald-700">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-stone-500">{product.category}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-stone-900 font-medium truncate">{product.name}</span>
      </nav>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 items-start">
        {/* Left Column: Sticky Visual Showcase */}
        <motion.div
          initial={{ x: -16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.08 }}
          className="lg:col-span-6 space-y-4 mb-10 lg:mb-0 lg:sticky lg:top-28"
        >
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-stone-100 border border-stone-200 shadow-sm group">
            <SmartImage
              src={product.image}
              alt={product.name}
              priority
              widths={[600, 900, 1200]}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-stone-800">
              {product.category}
            </span>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share product"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center text-stone-700 shadow-xs transition-colors"
            >
              <Share2 className="h-4 w-4" />
            </button>

            {product.stock === 0 ? (
              <div className="absolute inset-0 bg-stone-950/55 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
                <span className="bg-stone-900 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  Out of Stock
                </span>
              </div>
            ) : (
              product.stock < 20 && (
                <span className="absolute bottom-4 left-4 bg-amber-500 text-stone-950 px-3 py-1 rounded-full text-xs font-bold shadow-xs">
                  Only {product.stock} left in this batch
                </span>
              )
            )}
          </div>

          {/* Harvest & Storage Quick Snapshot */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 text-center">
              <p className="text-[11px] font-medium text-stone-400 uppercase tracking-wider">
                Harvest
              </p>
              <p className="text-xs sm:text-sm font-bold text-stone-900 mt-1">
                {product.harvestDate || 'Small Batch'}
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 text-center">
              <p className="text-[11px] font-medium text-stone-400 uppercase tracking-wider">
                Shelf Life
              </p>
              <p className="text-xs sm:text-sm font-bold text-stone-900 mt-1">{product.shelfLife}</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-3.5 text-center">
              <p className="text-[11px] font-medium text-stone-400 uppercase tracking-wider">
                In Stock
              </p>
              <p
                className={`text-xs sm:text-sm font-bold mt-1 ${
                  product.stock === 0
                    ? 'text-red-600'
                    : product.stock < 20
                    ? 'text-amber-700'
                    : 'text-emerald-700'
                }`}
              >
                {product.stock} units
              </p>
            </div>
          </div>

          {/* Contextual Learning Banner */}
          <Link
            to={product.category === 'Kits' ? '/grow-guide' : '/nutrition'}
            className="flex items-center justify-between p-4 rounded-2xl bg-emerald-950 text-white hover:bg-emerald-900 transition-colors group"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                {product.category === 'Kits' ? 'Cultivation Companion' : 'Nutritional Science'}
              </p>
              <p className="text-sm font-semibold mt-0.5">
                {product.category === 'Kits'
                  ? 'Open our 14-Day Step-by-Step Grow Kit Guide'
                  : 'Explore Oyster Mushroom Protein & Bioactive Benefits'}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-emerald-300 group-hover:translate-x-1 transition-transform flex-shrink-0" />
          </Link>
        </motion.div>

        {/* Right Column: Buy Box, Tabs & AI Chef */}
        <motion.div
          initial={{ x: 16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.12 }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="flex justify-between items-start gap-4">
            <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl leading-tight">
              {product.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center mt-3 gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="flex text-amber-500 text-sm">
                {'★'.repeat(Math.floor(product.rating))}
              </div>
              <span className="text-sm font-bold text-stone-900">{product.rating}</span>
              <span className="text-sm text-stone-500 underline decoration-stone-300">
                {product.reviews} reviews
              </span>
            </button>

            {qtyInCart > 0 && (
              <Link
                to="/cart"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold"
              >
                <CheckCircle className="h-3.5 w-3.5" /> {qtyInCart} in cart
              </Link>
            )}
          </div>

          <div className="mt-5 pb-5 border-b border-stone-200 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl sm:text-4xl font-bold text-emerald-800">₹{product.price}</p>
                <span className="text-sm text-stone-500">
                  / {product.category === 'Fresh' ? 'pack' : 'unit'}
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-1">
                Inclusive of all taxes • Free same-day Pune delivery
              </p>
            </div>

            {product.stock > 0 && (
              <div className="flex items-center gap-1.5">
                {[1, 2, 4]
                  .filter((preset) => preset <= product.stock)
                  .map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        quantity === preset
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-500'
                      }`}
                    >
                      {preset}×
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Quantity + Add to Cart + Buy Now + Wishlist */}
          <div className="mt-6 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="inline-flex items-center justify-between border border-stone-300 rounded-xl bg-white px-2 h-12 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || product.stock === 0}
                  aria-label="Decrease quantity"
                  className="p-2 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-bold text-stone-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock || product.stock === 0}
                  aria-label="Increase quantity"
                  className="p-2 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock === 0}
                className={`flex-1 h-12 rounded-xl px-6 flex items-center justify-center text-sm sm:text-base font-semibold text-white transition-colors ${
                  product.stock === 0
                    ? 'bg-stone-400 cursor-not-allowed'
                    : 'bg-emerald-700 hover:bg-emerald-800 shadow-sm'
                }`}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {product.stock === 0
                  ? 'Out of Stock'
                  : `Add to Cart • ₹${product.price * quantity}`}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted(product.id) ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`h-12 w-12 rounded-xl border flex items-center justify-center transition-colors flex-shrink-0 ${
                  isWishlisted(product.id)
                    ? 'border-red-200 bg-red-50 text-red-500'
                    : 'border-stone-300 bg-white text-stone-600 hover:border-stone-400'
                }`}
              >
                <Heart className={`h-5 w-5 ${isWishlisted(product.id) ? 'fill-red-500' : ''}`} />
              </button>
            </div>

            {product.stock > 0 && (
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-11 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-900 text-sm font-semibold transition-colors"
              >
                Buy Now &amp; Go to Cart
              </button>
            )}
          </div>

          {/* Trust Micro-pills */}
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-stone-600">
            <div className="flex items-center gap-2 bg-white border border-stone-200 px-3.5 py-2.5 rounded-xl">
              <Truck className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span>Same-day Pune delivery</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-stone-200 px-3.5 py-2.5 rounded-xl">
              <Leaf className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span>100% Chemical Free</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-stone-200 px-3.5 py-2.5 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span>FSSAI Certified Farm</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-stone-200 px-3.5 py-2.5 rounded-xl">
              <Package className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span>Breathable Eco Packing</span>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-8">
            <div className="border-b border-stone-200">
              <nav className="-mb-px flex space-x-8">
                {(['desc', 'specs', 'reviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`${
                      activeTab === tab
                        ? 'text-emerald-700 font-semibold'
                        : 'text-stone-500 hover:text-stone-800'
                    } whitespace-nowrap py-3.5 px-1 text-sm relative transition-colors`}
                  >
                    {tab === 'desc'
                      ? 'Description'
                      : tab === 'specs'
                      ? 'Specifications'
                      : `Reviews (${product.reviewsList.length})`}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600"
                      />
                    )}
                  </button>
                ))}
              </nav>
            </div>

            <div className="py-6">
              {activeTab === 'desc' && (
                <div className="space-y-4">
                  <p className="text-stone-700 leading-relaxed">{product.description}</p>
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                      Nutritional Highlights
                    </h4>
                    <p className="text-stone-700 text-sm">{product.nutrition}</p>
                  </div>
                </div>
              )}

              {activeTab === 'specs' && (
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="border border-stone-200 p-4 rounded-xl bg-white">
                    <dt className="text-xs font-medium text-stone-500 flex items-center gap-1.5">
                      <Calendar size={14} className="text-emerald-700" /> Harvest Schedule
                    </dt>
                    <dd className="mt-1.5 text-sm text-stone-900 font-semibold">
                      {product.harvestDate || 'Small-Batch Prepared'}
                    </dd>
                  </div>
                  <div className="border border-stone-200 p-4 rounded-xl bg-white">
                    <dt className="text-xs font-medium text-stone-500 flex items-center gap-1.5">
                      <Clock size={14} className="text-emerald-700" /> Shelf Life
                    </dt>
                    <dd className="mt-1.5 text-sm text-stone-900 font-semibold">
                      {product.shelfLife}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 border border-stone-200 p-4 rounded-xl bg-white">
                    <dt className="text-xs font-medium text-stone-500 flex items-center gap-1.5">
                      <Package size={14} className="text-emerald-700" /> Storage Instructions
                    </dt>
                    <dd className="mt-1.5 text-sm text-stone-900">{product.storage}</dd>
                  </div>
                </dl>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-5">
                  {/* Write Review Box */}
                  <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h4 className="text-sm font-bold text-stone-900">Share Your Review</h4>
                      <span className="text-xs text-stone-500">
                        Average: <strong className="text-stone-800">{product.rating} ★</strong>
                      </span>
                    </div>
                    {user ? (
                      <form onSubmit={handleReviewSubmit} className="space-y-3">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setReviewRating(star)}
                              aria-label={`Rate ${star} stars`}
                              className="p-0.5"
                            >
                              <Star
                                size={20}
                                className={
                                  star <= reviewRating
                                    ? 'text-amber-400 fill-current'
                                    : 'text-stone-300'
                                }
                              />
                            </button>
                          ))}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            required
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder="How was the freshness, flavor, or harvest?"
                            className="flex-1 px-3.5 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex-shrink-0"
                          >
                            Post Review
                          </button>
                        </div>
                      </form>
                    ) : (
                      <p className="text-xs text-stone-600">
                        <Link to="/login" className="font-semibold text-emerald-700 underline">
                          Sign in
                        </Link>{' '}
                        to post a review on this product.
                      </p>
                    )}
                  </div>

                  {product.reviewsList && product.reviewsList.length > 0 ? (
                    product.reviewsList.map((review) => (
                      <div key={review.id} className="bg-white border border-stone-200 p-4 rounded-xl">
                        <div className="flex justify-between items-start mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-stone-900">
                              {review.userName}
                            </span>
                            <span className="text-amber-500 text-xs">
                              {'★'.repeat(review.rating)}
                            </span>
                          </div>
                          <span className="text-xs text-stone-400">{review.date}</span>
                        </div>
                        <p className="text-stone-600 text-sm">{review.comment}</p>
                        {review.imageUrl && (
                          <div className="mt-3">
                            <SmartImage
                              src={review.imageUrl}
                              alt="Customer review"
                              widths={[160, 320]}
                              sizes="80px"
                              className="w-20 h-20 object-cover rounded-lg border border-stone-200"
                            />
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-stone-500 text-sm py-2">
                      No written reviews yet. Be the first to share your experience!
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* AI Chef Recipe Inspiration Card */}
          <div className="mt-2 p-6 bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50 rounded-2xl border border-emerald-200/70">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <ChefHat className="text-emerald-700 h-5 w-5" />
                AI Chef&apos;s Kitchen Inspiration
              </h3>
              {recipeSource && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white border border-emerald-200 text-emerald-800">
                  {recipeSource === 'gemini' ? 'Powered by Gemini AI' : 'Shroomify Chef Kitchen'}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 mb-3">
              <input
                type="text"
                value={pantryInput}
                onChange={(e) => setPantryInput(e.target.value)}
                placeholder="Optional: ingredients you have (e.g. garlic, paneer)"
                className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
              <button
                type="button"
                onClick={() => handleGetRecipe()}
                disabled={loadingRecipe}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60 transition-colors flex-shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {loadingRecipe
                  ? 'Cooking up idea...'
                  : recipe
                  ? 'Generate Another'
                  : 'Suggest Recipe'}
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {PANTRY_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleGetRecipe(chip)}
                  className="px-2.5 py-1 rounded-full bg-white border border-stone-200 hover:border-emerald-400 text-[11px] font-medium text-stone-600 hover:text-emerald-800 transition-colors"
                >
                  + {chip}
                </button>
              ))}
            </div>

            {recipe ? (
              <div className="prose prose-sm prose-stone max-w-none bg-white p-4 rounded-xl border border-stone-200/80 shadow-xs mt-3">
                <ReactMarkdown>{recipe}</ReactMarkdown>
                <button
                  onClick={() => {
                    setRecipe(null);
                    setRecipeSource(null);
                  }}
                  className="mt-3 text-xs text-stone-500 hover:text-stone-800 underline"
                >
                  Clear recipe
                </button>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-stone-600">
                Pick a quick pairing above or click{' '}
                <span className="font-semibold text-emerald-800">Suggest Recipe</span> for an
                instant Indian-style recipe.
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-stone-200">
          <div className="flex items-end justify-between mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Pair With Your Order
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                More From Our Pune Farm
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
              >
                <Link
                  to={`/product/${rel.id}`}
                  className="aspect-[4/3] bg-stone-100 overflow-hidden block relative"
                >
                  <SmartImage
                    src={rel.image}
                    alt={rel.name}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase text-stone-700">
                    {rel.category}
                  </span>
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <Link to={`/product/${rel.id}`}>
                    <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                      {rel.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-stone-600 mt-1.5 line-clamp-2 flex-1">
                    {rel.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-lg font-bold text-stone-900">₹{rel.price}</span>
                    <button
                      type="button"
                      onClick={() => addToCart(rel)}
                      disabled={rel.stock === 0}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-40"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sticky mobile buy bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-[calc(0.75rem_+_env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">
              {product.category === 'Fresh' ? 'Fresh harvest' : product.category}
            </p>
            <p className="text-sm font-bold text-stone-900 truncate">{product.name}</p>
            <p className="text-xs text-stone-500">
              ₹{product.price}
              <span className="text-stone-400">
                {' '}
                / {product.category === 'Fresh' ? 'pack' : 'unit'}
              </span>
            </p>
          </div>
          {product.stock > 0 ? (
            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white text-sm font-semibold shadow-sm transition-transform flex-shrink-0 max-w-[58vw]"
            >
              <ShoppingCart className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">
                Add {quantity > 1 ? `${quantity} · ` : ''}₹{product.price * quantity}
              </span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="h-12 px-5 rounded-xl bg-stone-200 text-stone-500 text-sm font-semibold cursor-not-allowed flex-shrink-0"
            >
              Sold Out
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
