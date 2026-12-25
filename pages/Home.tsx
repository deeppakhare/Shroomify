import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Award, Leaf, ShieldCheck, Sun, Droplets, ShoppingBag, Sparkles, Clock, Heart } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { useShop } from '../context/ShopContext';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { products, addToCart, toggleWishlist, isWishlisted } = useShop();
  const featured = products.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14 },
    },
    exit: { opacity: 0 },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.45 },
    },
  };

  return (
    <motion.div
      className="flex flex-col min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Hero Section */}
      <section className="relative bg-stone-950 overflow-hidden">
        <div className="absolute inset-0">
          <motion.img
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.48 }}
            transition={{ duration: 1.2 }}
            src="https://i.guim.co.uk/img/media/b9e09f1a5c3050fd2c585994a2c1e71f2745894f/0_523_3762_2258/master/3762.jpg?width=1200&dpr=1&s=none&crop=none"
            alt="Shroomify Oyster Mushroom Vertical Farm"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/75 to-stone-900/35" />
        </div>

        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:py-28 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wide uppercase mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Hinjewadi Vertical Farm • Pune
            </span>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              <span className="block">Pure. Organic. Fresh.</span>
              <span className="block text-emerald-400 mt-1">Premium Oyster Mushrooms</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-stone-200 leading-relaxed">
              Sustainably grown in our climate-controlled vertical farms. Harvested daily at dawn for peak nutrition, delicate texture, and rich umami flavor.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold text-stone-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-950/30 transition-all"
              >
                Order Fresh Harvest
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/subscription"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all"
              >
                Weekly Subscriptions
              </Link>
            </div>
          </motion.div>

          {/* Hero Metrics Strip */}
          <motion.div
            variants={itemVariants}
            className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl"
          >
            {[
              { value: '5:00 AM', label: 'Daily Dawn Harvest' },
              { value: '< 5 Hrs', label: 'Farm to Kitchen' },
              { value: '0%', label: 'Pesticides or Chemicals' },
              { value: '4.8 ★', label: 'Verified Pune Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-stone-300 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust & Certifications */}
      <section className="bg-emerald-900 border-y border-emerald-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center justify-items-center text-emerald-100 text-xs sm:text-sm font-semibold tracking-wider uppercase">
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} className="text-emerald-300" /> FSSAI Certified
            </div>
            <div className="flex items-center gap-2">
              <Leaf size={20} className="text-emerald-300" /> 100% Organic
            </div>
            <div className="flex items-center gap-2">
              <Sun size={20} className="text-emerald-300" /> Chemical Free
            </div>
            <div className="flex items-center gap-2">
              <Droplets size={20} className="text-emerald-300" /> Climate Controlled
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Our Promise
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
              Why Choose Shroomify?
            </h2>
            <p className="mt-3 text-stone-600">
              We don&apos;t just grow mushrooms—we cultivate clean, nutrient-dense superfoods using zero-waste vertical farming.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {[
              {
                icon: <Leaf className="h-6 w-6" />,
                title: 'Zero Pesticides',
                desc: 'Grown on sterilized wheat straw substrate inside clean, climate-controlled indoor chambers.',
                badgeClass: 'bg-emerald-100 text-emerald-700',
              },
              {
                icon: <Truck className="h-6 w-6" />,
                title: 'Harvested to Order',
                desc: 'We pick at 5 AM and deliver across Pune by 10 AM so every cluster arrives crisp and aromatic.',
                badgeClass: 'bg-amber-100 text-amber-700',
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: 'Nutrient Dense',
                desc: 'Naturally rich in plant protein, Vitamin D, beta-glucans, and antioxidants—an ideal meat alternative.',
                badgeClass: 'bg-stone-200 text-stone-800',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="p-8 rounded-2xl bg-stone-50 border border-stone-200/90 hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div className={`w-12 h-12 mb-5 rounded-xl flex items-center justify-center ${benefit.badgeClass}`}>
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-stone-900">{benefit.title}</h3>
                <p className="mt-2 text-stone-600 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Fresh From The Farm
            </span>
            <h2 className="text-3xl font-bold text-stone-900 mt-1">Featured Harvests &amp; Kits</h2>
          </div>
          <Link
            to="/products"
            className="text-emerald-700 hover:text-emerald-800 font-semibold text-sm inline-flex items-center gap-1.5 group"
          >
            View all products
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col group"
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
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-stone-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full pointer-events-none">
                  {product.category}
                </span>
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
                {product.stock > 0 && product.stock < 20 && (
                  <span className="absolute bottom-3 left-3 bg-amber-500 text-stone-950 text-[11px] font-bold px-2.5 py-1 rounded-full pointer-events-none">
                    Only {product.stock} Left
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                    <span>★ {product.rating}</span>
                    <span className="text-stone-400 font-normal">({product.reviews})</span>
                  </div>
                  {product.harvestDate && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                      <Clock className="h-3 w-3" /> {product.harvestDate}
                    </span>
                  )}
                </div>

                <Link to={`/product/${product.id}`}>
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="mt-1.5 text-sm text-stone-600 line-clamp-2 flex-1">
                  {product.description}
                </p>

                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
                    <span className="text-xs text-stone-500 ml-1">
                      / {product.category === 'Fresh' ? 'pack' : 'unit'}
                    </span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      product.stock === 0
                        ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800'
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {product.stock === 0 ? 'Sold Out' : 'Add'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Subscription CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-stone-950 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Never Run Out
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              Get Fresh Mushrooms Delivered Every Week
            </h2>
            <p className="mt-3 text-stone-300 text-sm sm:text-base">
              Save on recurring deliveries with our Weekend Chef and Monthly Health packs—harvested the morning of delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/subscription"
              className="px-6 py-3 rounded-xl bg-emerald-400 text-stone-950 font-semibold text-sm hover:bg-emerald-300 transition-colors"
            >
              Explore Plans
            </Link>
            <Link
              to="/farm-tour"
              className="px-6 py-3 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Take Virtual Farm Tour
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
