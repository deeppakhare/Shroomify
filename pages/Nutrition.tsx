import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Zap, Award, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { usePageMeta } from '../utils/seo';

interface NutritionProfile {
  id: string;
  label: string;
  unitLabel: string;
  calories: number;
  protein: number;
  fiber: number;
  vitD: number;
  iron: number;
  productId: string;
}

const NUTRITION_PROFILES: NutritionProfile[] = [
  {
    id: 'fresh',
    label: 'Fresh Grey Oyster',
    unitLabel: '100g serving',
    calories: 33,
    protein: 3.3,
    fiber: 2.3,
    vitD: 29,
    iron: 1.3,
    productId: '1',
  },
  {
    id: 'dried',
    label: 'Dried Oyster',
    unitLabel: '30g serving',
    calories: 92,
    protein: 9.4,
    fiber: 6.5,
    vitD: 75,
    iron: 3.8,
    productId: '2',
  },
  {
    id: 'protein',
    label: 'Mushroom Protein Powder',
    unitLabel: '1 scoop (30g)',
    calories: 118,
    protein: 20.0,
    fiber: 3.5,
    vitD: 120,
    iron: 4.2,
    productId: '5',
  },
];

export const Nutrition: React.FC = () => {
  usePageMeta({
    title: 'Nutrition & Benefits',
    description:
      'Calculate the protein, fibre, vitamin D and iron in your oyster mushroom serving, and explore the bioactive compounds that make mushrooms a superfood.',
  });
  const { products, addToCart } = useShop();
  const [selectedProfileId, setSelectedProfileId] = useState<string>('fresh');
  const [servings, setServings] = useState<number>(2);

  const profile =
    NUTRITION_PROFILES.find((p) => p.id === selectedProfileId) || NUTRITION_PROFILES[0];
  const featuredNutritionProducts = products.filter((p) => ['1', '2', '5'].includes(p.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="h-3.5 w-3.5" /> Functional Food Science
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
          Why Oyster Mushrooms Are a Daily Superfood
        </h1>
        <p className="mt-4 text-stone-600 text-base sm:text-lg leading-relaxed">
          Naturally low in calories and fat yet packed with bioavailable plant protein, beta-glucans, and Vitamin D—perfect for everyday Indian kitchens.
        </p>
      </div>

      {/* Interactive Serving Calculator */}
      <section className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-xs mb-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-stone-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Interactive Estimator
            </span>
            <h2 className="text-2xl font-bold text-stone-900 mt-1">
              Nutritional Serving Calculator
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Select a Shroomify format and serving count to estimate your daily intake.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {NUTRITION_PROFILES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedProfileId(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  selectedProfileId === item.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm font-semibold text-stone-800">
              Servings ({profile.unitLabel} each)
            </p>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setServings(count)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                    servings === count
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-600'
                  }`}
                >
                  {count}×
                </button>
              ))}
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">
              Values are approximate nutritional estimates for clean, chemical-free <em>Pleurotus ostreatus</em> servings.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: 'Calories', value: `${Math.round(profile.calories * servings)} kcal` },
              { label: 'Protein', value: `${(profile.protein * servings).toFixed(1)} g` },
              { label: 'Dietary Fiber', value: `${(profile.fiber * servings).toFixed(1)} g` },
              { label: 'Vitamin D', value: `${Math.round(profile.vitD * servings)} IU` },
              { label: 'Iron', value: `${(profile.iron * servings).toFixed(1)} mg` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-center"
              >
                <p className="text-xs font-medium text-emerald-800">{stat.label}</p>
                <p className="text-xl font-bold text-stone-900 mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bioactive Compounds */}
      <section className="mb-14">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Key Bioactives
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            4 Functional Benefits in Every Bite
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Beta-Glucans',
              tag: 'Immunity Support',
              desc: 'Natural mushroom polysaccharides that help prime innate immune cell activity.',
            },
            {
              icon: Heart,
              title: 'Natural Lovastatin',
              tag: 'Cardio Wellness',
              desc: 'Oyster mushrooms naturally produce compounds studied for supporting healthy cholesterol.',
            },
            {
              icon: Award,
              title: 'Ergothioneine',
              tag: 'Cellular Antioxidant',
              desc: 'A rare amino-acid antioxidant found abundantly in fungi that helps combat oxidative stress.',
            },
            {
              icon: Zap,
              title: 'B-Complex & Iron',
              tag: 'Clean Energy',
              desc: 'Supports metabolism and oxygen transport—ideal for vegetarian and plant-forward diets.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs hover:border-emerald-300 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                {item.tag}
              </span>
              <h3 className="text-lg font-bold text-stone-900 mt-0.5">{item.title}</h3>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop Nutrient-Dense Range */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Shop High-Nutrition Picks</h2>
            <p className="text-sm text-stone-600 mt-1">
              Add fresh, sun-dried, or concentrated extract protein to your daily routine.
            </p>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Full Catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNutritionProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <Link to={`/product/${product.id}`} className="aspect-[4/3] bg-stone-100 block overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  {product.category}
                </span>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-lg font-bold text-stone-900 mt-0.5 hover:text-emerald-700">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-xs text-stone-600 mt-2 flex-1">{product.nutrition}</p>
                <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-lg font-bold text-stone-900">₹{product.price}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-40"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
