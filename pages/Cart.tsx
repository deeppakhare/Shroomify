import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, products, updateCartQuantity, removeFromCart, clearCart, getCartTotal } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-stone-200">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Shopping Cart</h1>
          <p className="text-sm text-stone-500 mt-1">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} ready for harvest &amp; dispatch
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm font-medium text-stone-500 hover:text-red-600 transition-colors"
        >
          Clear Cart
        </button>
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
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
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
          <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs sticky top-28">
            <h2 className="text-xl font-bold text-stone-900 mb-5">Order Summary</h2>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-center justify-between text-stone-600">
                <p>Subtotal ({totalItems} items)</p>
                <p className="font-semibold text-stone-900">₹{getCartTotal()}</p>
              </div>
              <div className="flex items-center justify-between text-stone-600">
                <p>Same-Day Pune Delivery</p>
                <p className="font-semibold text-emerald-700">Free</p>
              </div>
              <div className="border-t border-stone-200 pt-4 flex items-center justify-between">
                <p className="text-base font-bold text-stone-900">Order Total</p>
                <p className="text-2xl font-bold text-emerald-800">₹{getCartTotal()}</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl py-3.5 px-4 text-base font-semibold shadow-sm transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone-500">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span>Harvested fresh after order confirmation</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
