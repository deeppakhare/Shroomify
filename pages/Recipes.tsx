import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Clock, Search, ShoppingBag, Utensils, X } from 'lucide-react';
import { motion } from 'motion/react';
import { INITIAL_RECIPES } from '../constants';
import { Recipe } from '../types';
import { useShop } from '../context/ShopContext';
import { usePageMeta } from '../utils/seo';

export const Recipes: React.FC = () => {
  usePageMeta({
    title: 'Chef Recipes',
    description:
      'Searchable oyster mushroom recipes — quick stir-fries, Indian curries, comfort pasta, broths and snacks with one-click ingredient add to cart.',
  });
  const { products, addToCart } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<'All' | Recipe['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);

  const categories: Array<'All' | Recipe['category']> = [
    'All',
    'Quick Stir-Fry',
    'Indian Curries',
    'Comfort & Pasta',
    'Broths & Snacks',
  ];

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIAL_RECIPES.filter((rec) => {
      if (selectedCategory !== 'All' && rec.category !== selectedCategory) return false;
      if (
        q &&
        !rec.title.toLowerCase().includes(q) &&
        !rec.description.toLowerCase().includes(q) &&
        !rec.ingredients.some((i) => i.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const getLinkedProduct = (productId: string) => products.find((p) => p.id === productId);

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
            Shroomify Kitchen
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
            Oyster Mushroom Recipes
          </h1>
          <p className="text-stone-600 text-sm mt-2 max-w-xl">
            Chef-tested Indian curries, 15-minute garlic stir-fries, and nourishing broths crafted around our daily Pune harvest.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search recipes or ingredients..."
            aria-label="Search recipes"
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
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-9">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-emerald-700 text-white'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed border-stone-300 rounded-2xl">
          <p className="text-stone-600 font-medium mb-3">No recipes match your search.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
          >
            Show All Recipes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredRecipes.map((recipe) => {
            const linkedProduct = getLinkedProduct(recipe.productId);
            return (
              <article
                key={recipe.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col group"
              >
                <div
                  onClick={() => setActiveRecipe(recipe)}
                  className="relative aspect-[16/10] bg-stone-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-stone-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full">
                    {recipe.category}
                  </span>
                  <span className="absolute top-3 right-3 bg-emerald-700 text-white px-2.5 py-1 text-[11px] font-bold rounded-full">
                    {recipe.difficulty}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-stone-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-emerald-700" />
                      {recipe.prepTime} + {recipe.cookTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Utensils className="h-3.5 w-3.5 text-emerald-700" />
                      Serves {recipe.servings}
                    </span>
                  </div>

                  <h3
                    onClick={() => setActiveRecipe(recipe)}
                    className="text-lg font-bold text-stone-900 group-hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    {recipe.title}
                  </h3>
                  <p className="text-sm text-stone-600 mt-1.5 mb-5 flex-1 line-clamp-2">
                    {recipe.description}
                  </p>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveRecipe(recipe)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      <ChefHat className="h-4 w-4" /> View Recipe
                    </button>

                    {linkedProduct && (
                      <button
                        type="button"
                        onClick={() => addToCart(linkedProduct)}
                        disabled={linkedProduct.stock === 0}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-emerald-700 hover:text-white text-stone-800 text-xs font-semibold transition-colors disabled:opacity-40"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Add Ingredient
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Recipe Reader Modal */}
      {activeRecipe && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveRecipe(null)}
        >
          <div
            className="bg-white rounded-2xl border border-stone-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-stone-100">
              <img
                src={activeRecipe.image}
                alt={activeRecipe.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveRecipe(null)}
                aria-label="Close recipe"
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-stone-800 p-2 rounded-full shadow-md"
              >
                <X size={18} />
              </button>
              <span className="absolute bottom-4 left-6 bg-emerald-700 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {activeRecipe.category}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
                  {activeRecipe.title}
                </h2>
                <p className="text-sm text-stone-600 mt-2">{activeRecipe.description}</p>
                <div className="flex flex-wrap gap-3 mt-4 text-xs font-semibold text-stone-700">
                  <span className="px-3 py-1.5 rounded-lg bg-stone-100">
                    Prep: {activeRecipe.prepTime}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-stone-100">
                    Cook: {activeRecipe.cookTime}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-stone-100">
                    Servings: {activeRecipe.servings}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-stone-900 mb-3">Ingredients</h3>
                <ul className="space-y-2 text-sm text-stone-700 list-disc pl-5">
                  {activeRecipe.ingredients.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-stone-900 mb-3">Method</h3>
                <ol className="space-y-3">
                  {activeRecipe.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-stone-700">
                      <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {(() => {
                const product = getLinkedProduct(activeRecipe.productId);
                if (!product) return null;
                return (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        Featured Shroomify Ingredient
                      </p>
                      <p className="text-sm font-bold text-stone-900 mt-0.5">
                        {product.name} — ₹{product.price}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to={`/product/${product.id}`}
                        className="px-3.5 py-2 rounded-xl border border-emerald-300 bg-white text-emerald-800 text-xs font-semibold hover:bg-emerald-100"
                      >
                        View Product
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
