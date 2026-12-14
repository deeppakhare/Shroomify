import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  RefreshCw,
  Star,
  Image as ImageIcon,
  X,
  Lock,
  Heart,
  ShoppingBag,
  Calendar,
  Trash2,
} from 'lucide-react';
import { Order, Product } from '../types';

const OrderStatusStepper = ({ status }: { status: Order['status'] }) => {
  const steps: Order['status'][] = ['Received', 'Harvested', 'Packed', 'Shipped', 'Delivered'];
  const currentStepIndex = Math.max(0, steps.indexOf(status));

  return (
    <div className="w-full py-5">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-4 right-4 top-4 h-1 bg-stone-200 z-0 rounded-full" />
        <div
          className="absolute left-4 top-4 h-1 bg-emerald-600 z-0 rounded-full transition-all duration-500"
          style={{ width: `calc(${(currentStepIndex / (steps.length - 1)) * 100}% - 2rem)` }}
        />

        {steps.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          return (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                  isCompleted
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                    : 'bg-white border-stone-300 text-stone-400'
                }`}
              >
                {index === 0 && <Clock size={14} />}
                {index === 1 && <Package size={14} />}
                {index === 2 && <Package size={14} />}
                {index === 3 && <Truck size={14} />}
                {index === 4 && <CheckCircle size={14} />}
              </div>
              <span
                className={`text-[11px] sm:text-xs mt-1.5 font-medium ${
                  isCompleted ? 'text-emerald-800 font-semibold' : 'text-stone-400'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  onSubmit: (data: { rating: number; comment: string; image: string | null }) => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, productName, onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [image, setImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ rating, comment, image });
    setRating(5);
    setComment('');
    setImage(null);
  };

  return (
    <div className="fixed inset-0 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xl p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          aria-label="Close review modal"
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 p-1 rounded-lg hover:bg-stone-100"
        >
          <X size={20} />
        </button>
        <h3 className="text-xl font-bold text-stone-900 mb-1">Write a Review</h3>
        <p className="text-sm text-stone-500 mb-5">{productName}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Rating</label>
            <div className="flex space-x-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none p-0.5"
                >
                  <Star
                    size={26}
                    className={star <= rating ? 'text-amber-400 fill-current' : 'text-stone-300'}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Photo (Optional)</label>
            <div className="flex items-center space-x-4">
              <label className="cursor-pointer bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 flex items-center gap-2 transition-colors">
                <ImageIcon size={16} /> Upload Image
                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
              {image && (
                <img
                  src={image}
                  alt="Preview"
                  className="h-12 w-12 object-cover rounded-xl border border-stone-200"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Comment</label>
            <textarea
              rows={3}
              className="w-full border border-stone-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              placeholder="How was the freshness and taste?"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 rounded-xl transition-colors"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const {
    user,
    orders,
    products,
    wishlist,
    subscriptions,
    addToCart,
    toggleWishlist,
    addReview,
    toggleSubscriptionStatus,
    skipNextDelivery,
    cancelSubscription,
    resetDemoData,
  } = useShop();
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'subscriptions'>('orders');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedProductForReview, setSelectedProductForReview] = useState<Product | null>(null);

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-stone-200 rounded-2xl text-center shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 mb-2">Sign in to view your dashboard</h2>
        <p className="text-sm text-stone-600 mb-6">
          Track active harvests, manage subscriptions, and view your saved wishlist.
        </p>
        <Link
          to="/login"
          className="inline-block w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const myOrders = orders.filter((o) => o.userId === user.id);
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));
  const mySubscriptions = subscriptions.filter(
    (s) => s.userId === user.id || s.userId === 'demo-user'
  );

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => addToCart(item, item.quantity));
  };

  const openReviewModal = (product: Product) => {
    setSelectedProductForReview(product);
    setReviewModalOpen(true);
  };

  const handleReviewSubmit = (reviewData: { rating: number; comment: string; image: string | null }) => {
    if (user && selectedProductForReview) {
      addReview(selectedProductForReview.id, {
        id: 'r' + Date.now(),
        userId: user.id,
        userName: user.name,
        rating: reviewData.rating,
        comment: reviewData.comment,
        imageUrl: reviewData.image || undefined,
        date: new Date().toISOString().split('T')[0],
      });
      setReviewModalOpen(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 pb-6 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Account Overview
          </span>
          <h1 className="text-3xl font-bold text-stone-900 mt-1">My Dashboard</h1>
          <p className="mt-1 text-sm text-stone-600">
            Manage your fresh orders, saved wishlist, and recurring subscriptions.
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
        >
          Order Fresh Produce
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === 'orders'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Package className="h-4 w-4" /> Orders ({myOrders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('wishlist')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === 'wishlist'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Heart className="h-4 w-4" /> Wishlist ({wishlistedProducts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('subscriptions')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === 'subscriptions'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Calendar className="h-4 w-4" /> Subscriptions ({mySubscriptions.length})
            </button>
          </div>

          {activeTab === 'orders' && (
            <div className="space-y-6">
              {myOrders.length === 0 ? (
                <div className="bg-white p-10 rounded-2xl text-center border border-dashed border-stone-300">
                  <p className="text-stone-600 mb-5">You haven&apos;t placed any orders yet.</p>
                  <Link
                    to="/products"
                    className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                myOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs"
                  >
                    <div className="px-6 py-4 border-b border-stone-100 bg-stone-50/70 flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <p className="text-sm text-stone-600">
                          Placed on <span className="font-semibold text-stone-900">{order.date}</span>
                        </p>
                        <p className="text-xs text-stone-400">Order #{order.id.slice(-6)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-bold text-stone-900">₹{order.total}</p>
                        <button
                          onClick={() => handleReorder(order)}
                          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 mt-0.5"
                        >
                          <RefreshCw size={12} /> Reorder All
                        </button>
                      </div>
                    </div>

                    <div className="px-6 py-5">
                      <OrderStatusStepper status={order.status} />

                      <div className="mt-5 pt-5 border-t border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                            Items
                          </h4>
                          <ul className="text-sm text-stone-700 space-y-2.5">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="flex justify-between items-center gap-2">
                                <span className="font-medium text-stone-800">
                                  {item.name} × {item.quantity}
                                </span>
                                <button
                                  onClick={() => openReviewModal(item)}
                                  className="text-xs font-medium bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 px-2.5 py-1 rounded-lg text-stone-700 transition-colors"
                                >
                                  Rate &amp; Review
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                            Delivery Details
                          </h4>
                          <p className="text-sm text-stone-700">{order.address}</p>
                          <p className="text-sm text-stone-600 mt-1">
                            <span className="font-medium text-stone-800">Slot:</span> {order.deliverySlot}
                          </p>
                          <p className="text-sm text-stone-600 mt-1">
                            <span className="font-medium text-stone-800">Payment:</span> {order.paymentMethod}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              {wishlistedProducts.length === 0 ? (
                <div className="bg-white p-10 rounded-2xl text-center border border-dashed border-stone-300">
                  <Heart className="h-8 w-8 text-stone-300 mx-auto mb-3" />
                  <p className="text-stone-600 mb-5">No saved items in your wishlist yet.</p>
                  <Link
                    to="/products"
                    className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
                  >
                    Explore Shop
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {wishlistedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
                    >
                      <Link to={`/product/${product.id}`} className="aspect-[16/10] bg-stone-100 block">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="p-4 flex-1 flex flex-col">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          {product.category}
                        </span>
                        <Link to={`/product/${product.id}`}>
                          <h3 className="text-base font-bold text-stone-900 mt-0.5 hover:text-emerald-700">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-sm font-bold text-stone-900 mt-1">₹{product.price}</p>
                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            disabled={product.stock === 0}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-40"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="p-2 rounded-xl border border-stone-200 text-stone-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'subscriptions' && (
            <div className="space-y-4">
              {mySubscriptions.length === 0 ? (
                <div className="bg-white p-10 rounded-2xl text-center border border-dashed border-stone-300">
                  <Calendar className="h-8 w-8 text-stone-300 mx-auto mb-3" />
                  <p className="text-stone-600 mb-5">You have no active mushroom subscriptions.</p>
                  <Link
                    to="/subscription"
                    className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
                  >
                    Browse Subscription Plans
                  </Link>
                </div>
              ) : (
                mySubscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-lg font-bold text-stone-900">{sub.planName}</h3>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            sub.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {sub.status}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 mt-1">
                        ₹{sub.price} / {sub.frequency.toLowerCase()} • Next box:{' '}
                        <span className="font-semibold text-stone-900">{sub.nextDelivery}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSubscriptionStatus(sub.id)}
                        className="px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                      >
                        {sub.status === 'Active' ? 'Pause' : 'Resume'}
                      </button>
                      <button
                        type="button"
                        onClick={() => skipNextDelivery(sub.id)}
                        className="px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                      >
                        Skip Next
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelSubscription(sub.id)}
                        className="px-3 py-2 rounded-xl border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Account Details Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Profile Details</h3>
            <div className="space-y-3.5 text-sm">
              <div>
                <label className="block text-xs font-medium text-stone-400">Name</label>
                <p className="font-semibold text-stone-900 mt-0.5 capitalize">{user.name}</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-400">Email</label>
                <p className="font-medium text-stone-800 mt-0.5">{user.email}</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-400">Role</label>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 capitalize">
                  {user.role}
                </span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={resetDemoData}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-100 transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Reset Demo Data
              </button>
            </div>
          </div>

          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200/70">
            <h3 className="text-lg font-bold text-emerald-950 mb-1.5">Need Help?</h3>
            <p className="text-sm text-emerald-800 mb-4">
              Have an issue with your delivery slot or harvest quality?
            </p>
            <Link
              to="/contact"
              className="block w-full text-center px-4 py-2.5 bg-white border border-emerald-300 rounded-xl text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        productName={selectedProductForReview?.name}
        onSubmit={handleReviewSubmit}
      />
    </div>
  );
};
