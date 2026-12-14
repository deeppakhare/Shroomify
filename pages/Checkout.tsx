import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Clock, CreditCard, Banknote, Smartphone, Lock, ShoppingBag, CheckCircle } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { user, cart, getCartTotal, getDiscountAmount, getFinalTotal, appliedPromo, placeOrder } = useShop();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    address: '',
    city: 'Pune',
    zip: '',
    slot: 'Tomorrow 7AM - 10AM',
    payment: 'UPI',
  });

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-stone-200 rounded-2xl shadow-xs text-center">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Sign in to Checkout</h2>
        <p className="text-sm text-stone-600 mb-6">
          Use our one-click demo sign-in so we can track your fresh harvest order on your dashboard.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-stone-200 rounded-2xl shadow-xs text-center">
        <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-600 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Your cart is empty</h2>
        <p className="text-sm text-stone-600 mb-6">Add mushrooms or grow kits before checking out.</p>
        <Link
          to="/products"
          className="inline-block bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      placeOrder({
        address: `${formData.address}, ${formData.city} - ${formData.zip}`,
        slot: formData.slot,
        payment: formData.payment,
      });
      setLoading(false);
      navigate('/dashboard');
    }, 900);
  };

  const deliverySlots = [
    'Tomorrow 7AM - 10AM',
    'Tomorrow 5PM - 8PM',
    'Day After Tomorrow 7AM - 10AM',
  ];

  const paymentOptions = [
    { value: 'UPI', label: 'UPI (GPay / PhonePe / Paytm)', icon: Smartphone },
    { value: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
    { value: 'COD', label: 'Cash on Delivery', icon: Banknote },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Step 2 of 2
        </span>
        <h1 className="text-3xl font-bold text-stone-900 mt-1">Secure Checkout</h1>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-10 items-start">
        {/* Form Section */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 shadow-xs rounded-2xl border border-stone-200">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Shipping Address */}
            <div>
              <h2 className="text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                1. Delivery Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Full Address</label>
                  <textarea
                    name="address"
                    rows={3}
                    required
                    className="block w-full border border-stone-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Flat No, Building, Society, Landmark"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      readOnly
                      className="block w-full bg-stone-100 border border-stone-300 rounded-xl p-3 text-sm text-stone-600 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Pincode</label>
                    <input
                      type="text"
                      name="zip"
                      required
                      pattern="[0-9]{6}"
                      title="Enter a 6-digit Pune pincode"
                      placeholder="411057"
                      className="block w-full border border-stone-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      value={formData.zip}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Slot */}
            <div>
              <h2 className="text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                2. Select Harvest &amp; Delivery Slot
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {deliverySlots.map((slot) => {
                  const selected = formData.slot === slot;
                  return (
                    <label
                      key={slot}
                      className={`border rounded-xl p-4 cursor-pointer flex items-center justify-between transition-all ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Clock
                          size={18}
                          className={slot.includes('AM') ? 'text-amber-500' : 'text-emerald-700'}
                        />
                        <span className="text-sm font-medium text-stone-800">{slot}</span>
                      </div>
                      <input
                        type="radio"
                        name="slot"
                        value={slot}
                        checked={selected}
                        onChange={handleInputChange}
                        className="text-emerald-700 focus:ring-emerald-600"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h2 className="text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                3. Payment Method
              </h2>
              <div className="space-y-3">
                {paymentOptions.map(({ value, label, icon: Icon }) => {
                  const selected = formData.payment === value;
                  return (
                    <label
                      key={value}
                      className={`border rounded-xl p-4 cursor-pointer flex items-center justify-between transition-all ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={selected ? 'text-emerald-700' : 'text-stone-500'} size={20} />
                        <span className="text-sm font-medium text-stone-900">{label}</span>
                      </div>
                      <input
                        type="radio"
                        name="payment"
                        value={value}
                        checked={selected}
                        onChange={handleInputChange}
                        className="text-emerald-700 focus:ring-emerald-600"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl shadow-sm text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors ${
                loading ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              <CheckCircle className="h-5 w-5" />
              {loading ? 'Confirming Your Harvest...' : `Confirm & Pay ₹${getFinalTotal()}`}
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 mt-8 lg:mt-0">
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200 shadow-xs sticky top-28">
            <h2 className="text-lg font-bold text-stone-900 mb-4">Order Summary</h2>
            <ul className="divide-y divide-stone-100 mb-5">
              {cart.map((item) => (
                <li key={item.id} className="py-3.5 flex justify-between gap-4">
                  <div className="flex gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-xl border border-stone-200"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-stone-900">{item.name}</h3>
                      <p className="text-xs text-stone-500 mt-0.5">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-stone-900">₹{item.price * item.quantity}</p>
                </li>
              ))}
            </ul>
            <div className="space-y-2.5 border-t border-stone-200 pt-4 text-sm">
              <div className="flex justify-between text-stone-600">
                <p>Subtotal</p>
                <p className="font-medium text-stone-900">₹{getCartTotal()}</p>
              </div>
              {getDiscountAmount() > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <p>Promo ({appliedPromo})</p>
                  <p className="font-semibold">−₹{getDiscountAmount()}</p>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <p>Delivery</p>
                <p className="text-emerald-700 font-semibold">Free</p>
              </div>
              <div className="flex justify-between text-base font-bold text-stone-900 pt-3 border-t border-stone-200">
                <p>Total</p>
                <p className="text-xl text-emerald-800">₹{getFinalTotal()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
