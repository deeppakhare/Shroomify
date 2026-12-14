import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingCart,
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
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

const RECIPE_SUGGESTIONS: Record<string, string[]> = {
  Fresh: [
    `### Crispy Garlic Butter Oyster Mushrooms\n**Prep:** 5 mins • **Cook:** 10 mins\n\n- Tear **200g fresh grey oyster mushrooms** into bite-sized strips.\n- Heat **1 tbsp butter + 1 tsp oil** in a pan until sizzling.\n- Sear mushrooms undisturbed for 3 mins until golden-brown edges form.\n- Toss with **5 cloves minced garlic**, cracked black pepper, pinch of salt, and fresh coriander.`,
    `### South Indian Mushroom Pepper Fry\n**Prep:** 10 mins • **Cook:** 12 mins\n\n- Sauté **1 sliced onion**, curry leaves, and ginger-garlic paste in coconut oil.\n- Add **250g torn oyster mushrooms**, ½ tsp turmeric, and 1 tsp freshly crushed black pepper.\n- Cook on high flame for 6–7 mins until dry and roasted. Serve hot with parotta or steamed rice.`,
  ],
  Dried: [
    `### Smoky Umami Mushroom Rasam / Broth\n**Prep:** 20 mins (soak) • **Cook:** 15 mins\n\n- Rehydrate **30g dried oyster mushrooms** in warm water for 20 mins; reserve the aromatic soaking liquid.\n- Simmer the broth with crushed tomatoes, cumin, black pepper, garlic, and tamarind.\n- Slice the rehydrated mushrooms, add to the pot, and finish with a mustard-curry leaf tadka.`,
  ],
  Kits: [
    `### Chef Tip for Your First Harvest\nOnce your DIY Grow Kit produces its first flush in 7–10 days:\n\n- Harvest clusters by twisting gently at the base before the cap edges flatten.\n- Pan-sear fresh clusters in **ghee and cumin** for a 5-minute protein-rich side dish.`,
  ],
  Pantry: [
    `### Spicy Mushroom Pickle Avocado / Paratha Bowl\n**Prep:** 5 mins\n\n- Pair **1 tbsp Spicy Mushroom Pickle** with warm aloo or paneer parathas and curd.\n- Or spoon over steamed jeera rice with a drizzle of ghee for an instant umami comfort meal.`,
  ],
  Health: [
    `### Spiced Cocoa & Mushroom Protein Smoothie\n**Prep:** 3 mins\n\n- Blend **1 scoop Mushroom Protein Powder**, 1 frozen banana, 250ml almond or oat milk, 1 tsp unsweetened cocoa, and a pinch of cinnamon.\n- Enjoy chilled post-workout for 20g plant protein + immunity support.`,
  ],
};

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isWishlisted } = useShop();
  const [recipe, setRecipe] = useState<string | null>(null);
  const [recipeIndex, setRecipeIndex] = useState(0);
  const [loadingRecipe, setLoadingRecipe] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">Product not found</h2>
        <p className="text-stone-600 mb-6">The product you are looking for may have been removed.</p>
        <button
          onClick={() => navigate('/products')}
          className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const handleGetRecipe = () => {
    setLoadingRecipe(true);
    const pool = RECIPE_SUGGESTIONS[product.category] || RECIPE_SUGGESTIONS.Fresh;
    window.setTimeout(() => {
      setRecipe(pool[recipeIndex % pool.length]);
      setRecipeIndex((prev) => prev + 1);
      setLoadingRecipe(false);
    }, 450);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-stone-500 mb-8">
        <Link to="/" className="hover:text-emerald-700">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/products" className="hover:text-emerald-700">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-stone-900 font-medium truncate">{product.name}</span>
      </nav>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 items-start">
        {/* Product Image */}
        <motion.div
          initial={{ x: -16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs mb-8 lg:mb-0 sticky top-28"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-stone-800">
            {product.category}
          </span>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ x: 16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col"
        >
          <div className="flex justify-between items-start gap-4">
            <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{product.name}</h1>
            {product.stock > 0 && product.stock < 20 && (
              <span className="bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full flex-shrink-0">
                Only {product.stock} left
              </span>
            )}
          </div>

          <div className="flex items-center mt-3 gap-3">
            <div className="flex text-amber-500 text-sm">{'★'.repeat(Math.floor(product.rating))}</div>
            <span className="text-sm font-semibold text-stone-800">{product.rating}</span>
            <span className="text-sm text-stone-500">({product.reviews} reviews)</span>
          </div>

          <div className="mt-5 pb-5 border-b border-stone-200">
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-emerald-800">₹{product.price}</p>
              <span className="text-sm text-stone-500">
                / {product.category === 'Fresh' ? 'pack' : 'unit'}
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-1">Inclusive of all taxes • Free Pune delivery</p>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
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
              className={`flex-1 h-12 rounded-xl px-8 flex items-center justify-center text-base font-semibold text-white transition-colors ${
                product.stock === 0
                  ? 'bg-stone-400 cursor-not-allowed'
                  : 'bg-emerald-700 hover:bg-emerald-800 shadow-sm'
              }`}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.stock === 0 ? 'Out of Stock' : `Add to Cart • ₹${product.price * quantity}`}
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

          {/* Trust Micro-pills */}
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-stone-600">
            <div className="flex items-center gap-2 bg-stone-100/80 px-3 py-2.5 rounded-xl">
              <Truck className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span>Same-day Pune delivery</span>
            </div>
            <div className="flex items-center gap-2 bg-stone-100/80 px-3 py-2.5 rounded-xl">
              <Leaf className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span>100% Chemical Free</span>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-9">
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
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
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
                    <dd className="mt-1.5 text-sm text-stone-900 font-semibold">{product.shelfLife}</dd>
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
                <div className="space-y-4">
                  {product.reviewsList && product.reviewsList.length > 0 ? (
                    product.reviewsList.map((review) => (
                      <div key={review.id} className="bg-white border border-stone-200 p-4 rounded-xl">
                        <div className="flex justify-between items-start mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-stone-900">{review.userName}</span>
                            <span className="text-amber-500 text-xs">{'★'.repeat(review.rating)}</span>
                          </div>
                          <span className="text-xs text-stone-400">{review.date}</span>
                        </div>
                        <p className="text-stone-600 text-sm">{review.comment}</p>
                        {review.imageUrl && (
                          <div className="mt-3">
                            <img
                              src={review.imageUrl}
                              alt="Customer review"
                              className="w-20 h-20 object-cover rounded-lg border border-stone-200"
                            />
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-stone-500 text-sm py-4">
                      No written reviews yet. Order and share your feedback from your Dashboard!
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Chef Recipe Inspiration Card */}
          <div className="mt-4 p-6 bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50 rounded-2xl border border-emerald-200/70">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <ChefHat className="text-emerald-700 h-5 w-5" />
                Chef&apos;s Kitchen Inspiration
              </h3>
              <button
                type="button"
                onClick={handleGetRecipe}
                disabled={loadingRecipe}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {loadingRecipe ? 'Cooking up idea...' : recipe ? 'Try Another Recipe' : 'Suggest Recipe'}
              </button>
            </div>

            {recipe ? (
              <div className="prose prose-sm prose-stone max-w-none bg-white p-4 rounded-xl border border-stone-200/80 shadow-xs mt-3">
                <ReactMarkdown>{recipe}</ReactMarkdown>
                <button
                  onClick={() => setRecipe(null)}
                  className="mt-3 text-xs text-stone-500 hover:text-stone-800 underline"
                >
                  Clear recipe
                </button>
              </div>
            ) : (
              <p className="text-sm text-stone-600">
                Not sure how to cook {product.name}? Click <span className="font-semibold text-emerald-800">Suggest Recipe</span> for a quick Indian-style preparation.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
