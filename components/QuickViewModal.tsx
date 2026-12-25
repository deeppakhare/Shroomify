import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { SmartImage } from './SmartImage';
import { formatINR, getPricing } from '../utils/pricing';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pricing = getPricing(product);
  const outOfStock = product.stock === 0;

  useEffect(() => {
    setQuantity(1);
  }, [product.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-3xl border border-stone-200 max-w-2xl w-full my-auto overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-stone-100 min-h-[240px]">
          <SmartImage
            src={product.image}
            alt={product.name}
            priority
            sizes="(min-width: 640px) 320px, 100vw"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-xs font-bold uppercase text-stone-800">
            {product.category}
          </span>
          {pricing.hasDiscount && (
            <span className="absolute bottom-3 left-3 bg-rose-600 text-white px-2.5 py-1 rounded-full text-xs font-bold">
              {pricing.discountPercent}% OFF
            </span>
          )}
        </div>

        <div className="p-6 flex flex-col justify-between relative">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <X size={18} />
          </button>

          <div>
            <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
              <span className="text-amber-500 font-semibold">★ {product.rating}</span>
              <span>({product.reviews} reviews)</span>
            </div>
            <h2 className="text-xl font-bold text-stone-900 pr-6">{product.name}</h2>

            <div className="flex flex-wrap items-baseline gap-2 mt-2">
              <p className="text-2xl font-bold text-emerald-800">{formatINR(pricing.price)}</p>
              {pricing.mrp && (
                <p className="text-sm text-stone-400 line-through">{formatINR(pricing.mrp)}</p>
              )}
              {pricing.hasDiscount && (
                <span className="text-xs font-bold text-rose-600">
                  Save {formatINR(pricing.savings)}
                </span>
              )}
            </div>

            <p className="text-sm text-stone-600 mt-3 leading-relaxed">{product.description}</p>

            <div className="mt-4 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-stone-700 space-y-1">
              <p>
                <span className="font-semibold text-emerald-900">Nutrition:</span>{' '}
                {product.nutrition}
              </p>
              <p>
                <span className="font-semibold text-emerald-900">Shelf Life:</span>{' '}
                {product.shelfLife}
              </p>
              {product.stock > 0 && product.stock < 20 && (
                <p className="text-amber-700 font-semibold">Only {product.stock} left in stock</p>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center border border-stone-300 rounded-xl bg-stone-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || outOfStock}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                >
                  <Minus size={14} />
                </button>
                <span className="px-3 text-sm font-bold text-stone-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock || outOfStock}
                  aria-label="Increase quantity"
                  className="p-2.5 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                disabled={outOfStock}
                onClick={() => {
                  addToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ShoppingBag size={15} />
                {outOfStock ? 'Out of Stock' : `Add • ${formatINR(product.price * quantity)}`}
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="block w-full text-center py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              View Full Details &amp; AI Recipes
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
