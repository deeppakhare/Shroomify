import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Clock, Eye, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { SmartImage } from './SmartImage';
import { StarRating } from './StarRating';
import { QuickViewModal } from './QuickViewModal';
import { formatINR, getPricing } from '../utils/pricing';

export interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
  showQuickView?: boolean;
}

/**
 * Shared product card used across Home, Shop, Product Details and Wishlist.
 * Handles live cart quantity controls, wishlist toggling, sale pricing badges
 * and the quick-view modal so every surface stays consistent.
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'grid',
  showQuickView = true,
}) => {
  const { cart, addToCart, updateCartQuantity, toggleWishlist, isWishlisted } = useShop();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const closeQuickView = useCallback(() => setQuickViewOpen(false), []);

  const pricing = getPricing(product);
  const qtyInCart = cart.find((item) => item.id === product.id)?.quantity || 0;
  const outOfStock = product.stock === 0;
  const lowStock = !outOfStock && product.stock < 20;
  const unitLabel = product.category === 'Fresh' ? 'pack' : 'unit';
  const wishlisted = isWishlisted(product.id);

  const renderCartAction = (compact = false) => {
    if (outOfStock) {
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
      <button
        type="button"
        onClick={() => addToCart(product)}
        aria-label={`Add ${product.name} to Cart`}
        className={`inline-flex items-center gap-1.5 rounded-xl text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 active:scale-[0.97] transition-all ${
          compact ? 'px-3 py-2' : 'px-4 py-2'
        }`}
      >
        <ShoppingBag size={15} />
        <span>Add</span>
      </button>
    );
  };

  const wishlistButton = (
    <button
      type="button"
      onClick={() => toggleWishlist(product.id)}
      aria-label={
        wishlisted
          ? `Remove ${product.name} from wishlist`
          : `Save ${product.name} to wishlist`
      }
      aria-pressed={wishlisted}
      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center shadow-xs transition-colors"
    >
      <Heart
        size={15}
        className={wishlisted ? 'text-red-500 fill-red-500' : 'text-stone-600'}
      />
    </button>
  );

  const quickViewButton = showQuickView ? (
    <button
      type="button"
      onClick={() => setQuickViewOpen(true)}
      aria-label={`Quick view ${product.name}`}
      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center shadow-xs text-stone-700 transition-colors"
    >
      <Eye size={15} />
    </button>
  ) : null;

  return (
    <>
      {variant === 'grid' ? (
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group h-full">
          <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
            <Link to={`/product/${product.id}`} className="block w-full h-full">
              <SmartImage
                src={product.image}
                alt={product.name}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>

            {outOfStock ? (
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
                {pricing.hasDiscount && (
                  <span className="absolute top-10 left-3 bg-rose-600 text-white px-2.5 py-0.5 text-[11px] font-bold rounded-full pointer-events-none">
                    −{pricing.discountPercent}%
                  </span>
                )}
                {lowStock && (
                  <span className="absolute bottom-3 left-3 bg-amber-500 text-stone-950 px-2.5 py-1 text-[11px] font-bold rounded-full pointer-events-none">
                    {product.stock} left
                  </span>
                )}
              </>
            )}

            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              {quickViewButton}
              {wishlistButton}
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <StarRating rating={product.rating} size={13} reviewCount={product.reviews} />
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
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-xl font-bold text-stone-900">
                    {formatINR(pricing.price)}
                  </span>
                  {pricing.mrp && (
                    <span className="text-xs text-stone-400 line-through">
                      {formatINR(pricing.mrp)}
                    </span>
                  )}
                </div>
                <span className="text-xs text-stone-500 block">per {unitLabel}</span>
              </div>
              {renderCartAction(true)}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-all">
          <Link
            to={`/product/${product.id}`}
            className="relative w-full sm:w-44 h-44 sm:h-36 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0"
          >
            <SmartImage
              src={product.image}
              alt={product.name}
              widths={[352, 704]}
              sizes="(min-width: 640px) 176px, 100vw"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-2.5 left-2.5 bg-white/90 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase text-stone-700">
              {product.category}
            </span>
            {pricing.hasDiscount && !outOfStock && (
              <span className="absolute top-2.5 right-2.5 bg-rose-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                −{pricing.discountPercent}%
              </span>
            )}
            {outOfStock && (
              <span className="absolute inset-0 bg-stone-950/55 flex items-center justify-center text-white text-xs font-bold uppercase tracking-wider">
                Out of Stock
              </span>
            )}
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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mt-1">
                    <StarRating rating={product.rating} size={13} reviewCount={product.reviews} />
                    <span>• Shelf life: {product.shelfLife}</span>
                    {lowStock && (
                      <span className="text-amber-700 font-semibold">
                        • Only {product.stock} left
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {quickViewButton}
                  {wishlistButton}
                </div>
              </div>
              <p className="text-sm text-stone-600 mt-2">{product.description}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-xl font-bold text-stone-900">
                  {formatINR(pricing.price)}
                </span>
                {pricing.mrp && (
                  <span className="text-xs text-stone-400 line-through">
                    {formatINR(pricing.mrp)}
                  </span>
                )}
                <span className="text-xs text-stone-500">/ {unitLabel}</span>
              </div>
              {renderCartAction(false)}
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {quickViewOpen && (
          <QuickViewModal product={product} onClose={closeQuickView} />
        )}
      </AnimatePresence>
    </>
  );
};
