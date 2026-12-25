import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight, Tag, X, AlertTriangle } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SmartImage } from '../components/SmartImage';
import { ProductRecommendations } from '../components/ProductRecommendations';
import { PROMO_CODES } from '../constants';
import { usePageMeta } from '../utils/seo';
import { motion } from 'motion/react';

export const Cart: React.FC = () => {
  usePageMeta({
    title: 'Your Cart',
    description: 'Review your Shroomify harvest before checkout.',
    noIndex: true,
  });
  const {
    cart,
    products,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    getDiscountAmount,
    getFinalTotal,
    cartNotices,
    dismissCartNotices,
  } = useShop();
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const noticesBanner =
    cartNotices.length > 0 ? (
      <div
        role="status"
        aria-live="polite"
        className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm text-amber-900"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5 text-amber-600" />
            <div>
              <p className="font-semibold">Your cart was updated to match live stock & pricing</p>
              <ul className="mt-1.5 space-y-1 text-xs text-amber-800 list-disc pl-4">
                {cartNotices.map((notice, index) => (
                  <li key={`${index}-${notice}`}>{notice}</li>
                ))}
              </ul>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissCartNotices}
            aria-label="Dismiss cart update notices"
            className="p-1 rounded-lg text-amber-700 hover:bg-amber-100 flex-shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    ) : null;

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        {noticesBanner && <div className="text-left">{noticesBanner}</div>}
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="text-3xl font-bold text-stone-900 mb-3">Your cart is empty</h2>
        <p className="text-stone-600 mb-8 max-w-md mx-auto">
          Looks like you haven&apos;t added any fresh oyster mushrooms or grow kits yet.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Browse Fresh Catalog
        </Link>
      </div>
    );
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discount = getDiscountAmount();
  const finalTotal = getFinalTotal();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.ok ? null : res.message);
    if (res.ok) setPromoInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {noticesBanner}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-stone-200">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Shopping Cart</h1>
          <p className="text-sm text-stone-500 mt-1">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} ready for harvest &amp; dispatch
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/products"
            className="text-sm font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            Continue shopping
          </Link>
          <button
            onClick={clearCart}
            className="text-sm font-medium text-stone-500 hover:text-red-600 transition-colors"
          >
            Clear Cart
          </button>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-10 lg:items-start">
        <div className="lg:col-span-7 space-y-4">
          {cart.map((item) => {
            const liveStock = products.find((p) => p.id === item.id)?.stock ?? item.stock;
            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 p-4 sm:p-5 bg-white border border-stone-200 rounded-2xl shadow-xs"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="flex-shrink-0 w-full sm:w-28 h-40 sm:h-28 rounded-xl overflow-hidden bg-stone-100 border border-stone-200"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    widths={[224, 448]}
                    sizes="(min-width: 640px) 112px, 100vw"
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {item.category}
                      </span>
                      <h3 className="text-base font-bold text-stone-900 mt-0.5">
                        <Link to={`/product/${item.id}`} className="hover:text-emerald-700 transition-colors">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">₹{item.price} each</p>
                    </div>
                    <p className="text-lg font-bold text-stone-900">₹{item.price * item.quantity}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div className="inline-flex items-center border border-stone-200 rounded-xl bg-stone-50">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="p-2 text-stone-600 hover:text-stone-900"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-bold text-stone-900">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= liveStock}
                        aria-label={`Increase ${item.name} quantity`}
                        className="p-2 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs font-semibold text-red-600 hover:text-red-700 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5 mt-8 lg:mt-0">
          <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs sticky top-28 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-stone-900 mb-4">Order Summary</h2>

              {/* Promo Code Box */}
              <div className="mb-5 p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                <p className="text-xs font-semibold text-stone-700 flex items-center gap-1.5 mb-2">
                  <Tag className="h-3.5 w-3.5 text-emerald-700" /> Have a promo code?
                </p>

                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                    <span className="text-xs font-bold text-emerald-800">
                      {appliedPromo} applied (−₹{discount})
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      aria-label="Remove promo code"
                      className="text-emerald-700 hover:text-emerald-950"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter code (e.g. FRESH10)"
                        className="flex-1 px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                    {promoFeedback && (
                      <p className="text-[11px] text-red-600 mt-1.5">{promoFeedback}</p>
                    )}
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {PROMO_CODES.map((p) => (
                        <button
                          key={p.code}
                          type="button"
                          onClick={() => {
                            const res = applyPromoCode(p.code);
                            setPromoFeedback(res.ok ? null : res.message);
                          }}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-stone-200 text-stone-600 hover:border-emerald-500 hover:text-emerald-700"
                        >
                          {p.code}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-stone-600">
                  <p>Subtotal ({totalItems} items)</p>
                  <p className="font-semibold text-stone-900">₹{getCartTotal()}</p>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-emerald-700">
                    <p>Promo Discount ({appliedPromo})</p>
                    <p className="font-semibold">−₹{discount}</p>
                  </div>
                )}
                <div className="flex items-center justify-between text-stone-600">
                  <p>Same-Day Pune Delivery</p>
                  <p className="font-semibold text-emerald-700">Free</p>
                </div>
                <div className="border-t border-stone-200 pt-4 flex items-center justify-between">
                  <p className="text-base font-bold text-stone-900">Order Total</p>
                  <p className="text-2xl font-bold text-emerald-800">₹{finalTotal}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl py-3.5 px-4 text-base font-semibold shadow-sm transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-stone-500">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span>Harvested fresh after order confirmation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-sell recommendations */}
      <div className="mt-16 pt-12 border-t border-stone-200">
        <ProductRecommendations
          excludeIds={cart.map((item) => item.id)}
          limit={3}
          eyebrow="One More Thing"
          title="Popular Add-ons for Your Harvest"
          description="Frequently picked with orders like yours — add a grow kit, pickle, or protein boost."
        />
      </div>
    </motion.div>
  );
};
