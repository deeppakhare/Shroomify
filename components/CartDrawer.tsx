import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SmartImage } from './SmartImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
    getCartTotal,
    getDiscountAmount,
    getFinalTotal,
    appliedPromo,
  } = useShop();
  const location = useLocation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discount = getDiscountAmount();

  // Close the drawer whenever the route changes.
  useEffect(() => {
    closeCart();
  }, [location.pathname, closeCart]);

  // Escape to close, body scroll lock and basic focus management.
  useEffect(() => {
    if (!isCartOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[55] flex justify-end" role="presentation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-stone-950/50 backdrop-blur-[2px]"
            onClick={closeCart}
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="relative h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-stone-200">
              <div>
                <h2 id="cart-drawer-title" className="text-lg font-bold text-stone-900">
                  Your Cart
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  {totalItems === 0
                    ? 'No items yet'
                    : `${totalItems} ${totalItems === 1 ? 'item' : 'items'} ready for harvest`}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="p-2 rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free delivery strip */}
            <div className="flex items-center gap-2 px-5 sm:px-6 py-2.5 bg-emerald-50 border-b border-emerald-100 text-xs font-medium text-emerald-900">
              <Truck className="h-3.5 w-3.5 flex-shrink-0" />
              Free same-day Pune delivery on every order
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-stone-900">Your cart is empty</h3>
                <p className="text-sm text-stone-500 mt-1.5 max-w-xs">
                  Add fresh oyster mushrooms or a DIY grow kit to get started.
                </p>
                <Link
                  to="/products"
                  onClick={closeCart}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                >
                  Browse Fresh Catalog <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto divide-y divide-stone-100 px-5 sm:px-6">
                  {cart.map((item) => {
                    const liveStock = products.find((p) => p.id === item.id)?.stock ?? item.stock;
                    return (
                      <li key={item.id} className="py-4 flex gap-3.5">
                        <Link
                          to={`/product/${item.id}`}
                          onClick={closeCart}
                          className="w-16 h-16 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 flex-shrink-0"
                        >
                          <SmartImage
                            src={item.image}
                            alt={item.name}
                            widths={[96, 192]}
                            sizes="64px"
                            className="w-full h-full object-cover"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                to={`/product/${item.id}`}
                                onClick={closeCart}
                                className="text-sm font-semibold text-stone-900 hover:text-emerald-700 line-clamp-2"
                              >
                                {item.name}
                              </Link>
                              <p className="text-xs text-stone-500 mt-0.5">
                                ₹{item.price} each
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name} from cart`}
                              className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors flex-shrink-0"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center border border-stone-200 rounded-lg bg-stone-50">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="p-1.5 text-stone-600 hover:text-stone-900"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2 text-xs font-bold text-stone-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                disabled={item.quantity >= liveStock}
                                aria-label={`Increase ${item.name} quantity`}
                                className="p-1.5 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-sm font-bold text-stone-900">
                              ₹{item.price * item.quantity}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Footer */}
                <div className="border-t border-stone-200 px-5 sm:px-6 py-5 space-y-4 bg-stone-50/60">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Subtotal</span>
                      <span className="font-semibold text-stone-900">₹{getCartTotal()}</span>
                    </div>
                    {discount > 0 && appliedPromo && (
                      <div className="flex items-center justify-between text-emerald-700">
                        <span>Promo ({appliedPromo})</span>
                        <span className="font-semibold">−₹{discount}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-stone-600">
                      <span>Delivery</span>
                      <span className="font-semibold text-emerald-700">Free</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-base font-bold text-stone-900">
                      <span>Total</span>
                      <span className="text-emerald-800">₹{getFinalTotal()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to="/cart"
                      onClick={closeCart}
                      className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 text-sm font-semibold transition-colors"
                    >
                      View Cart
                    </Link>
                    <Link
                      to="/checkout"
                      onClick={closeCart}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors shadow-sm"
                    >
                      Checkout <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                    Fresh harvest guarantee • Free replacement on quality issues
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
