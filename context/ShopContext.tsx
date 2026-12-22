import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import {
  Product,
  CartItem,
  User,
  Order,
  BlogPost,
  Review,
  SubscriptionPlan,
  ActiveSubscription,
} from '../types';
import { INITIAL_PRODUCTS, INITIAL_BLOGS, PROMO_CODES } from '../constants';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

const STORAGE_KEYS = {
  products: 'shroomify_v1_products',
  cart: 'shroomify_v1_cart',
  user: 'shroomify_v1_user',
  orders: 'shroomify_v1_orders',
  blogs: 'shroomify_v1_blogs',
  wishlist: 'shroomify_v1_wishlist',
  subscriptions: 'shroomify_v1_subscriptions',
  promo: 'shroomify_v1_promo',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function addDaysFormatted(baseDate: Date, days: number): string {
  const next = new Date(baseDate.getTime());
  next.setDate(next.getDate() + days);
  return next.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  blogs: BlogPost[];
  wishlist: string[];
  subscriptions: ActiveSubscription[];
  appliedPromo: string | null;
  toasts: ToastMessage[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  getDiscountAmount: () => number;
  getFinalTotal: () => number;
  login: (email: string, role?: 'customer' | 'admin') => void;
  logout: () => void;
  placeOrder: (deliveryDetails: { address: string; slot: string; payment: string }) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  subscribeToPlan: (plan: SubscriptionPlan) => void;
  toggleSubscriptionStatus: (subId: string) => void;
  skipNextDelivery: (subId: string) => void;
  cancelSubscription: (subId: string) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateProductStock: (productId: string, newStock: number) => void;
  addBlog: (blog: BlogPost) => void;
  deleteBlog: (blogId: string) => void;
  addReview: (productId: string, review: Review) => void;
  getCartTotal: () => number;
  resetDemoData: () => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [user, setUser] = useState<User | null>(() => readStorage(STORAGE_KEYS.user, null));
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [blogs, setBlogs] = useState<BlogPost[]>(() =>
    readStorage(STORAGE_KEYS.blogs, INITIAL_BLOGS)
  );
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [subscriptions, setSubscriptions] = useState<ActiveSubscription[]>(() =>
    readStorage(STORAGE_KEYS.subscriptions, [])
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.promo, null)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      window.localStorage.setItem(STORAGE_KEYS.blogs, JSON.stringify(blogs));
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
      window.localStorage.setItem(STORAGE_KEYS.subscriptions, JSON.stringify(subscriptions));
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(appliedPromo));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [products, cart, user, orders, blogs, wishlist, subscriptions, appliedPromo]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const login = (email: string, role: 'customer' | 'admin' = 'customer') => {
    const name = email.split('@')[0];
    setUser({
      id: email.toLowerCase(),
      name,
      email,
      role,
    });
    showToast(`Signed in as ${name}${role === 'admin' ? ' (Admin)' : ''}`, 'success');
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out successfully', 'info');
  };

  const addToCart = (product: Product, quantity = 1) => {
    if (product.stock <= 0) {
      showToast(`${product.name} is currently out of stock`, 'error');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: nextQty } : item
        );
      }
      return [...prev, { ...product, quantity: Math.min(product.stock, Math.max(1, quantity)) }];
    });
    showToast(`Added ${product.name} to cart`, 'success');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const productStock = products.find((p) => p.id === productId)?.stock;
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        const maxQty = productStock ?? item.stock;
        return { ...item, quantity: Math.min(maxQty, quantity) };
      })
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const toggleWishlist = (productId: string) => {
    const productName = products.find((p) => p.id === productId)?.name || 'Item';
    const exists = wishlist.includes(productId);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast(
      exists ? `Removed ${productName} from wishlist` : `Saved ${productName} to wishlist`,
      exists ? 'info' : 'success'
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const promo = PROMO_CODES.find((p) => p.code === normalized);
    if (!promo) {
      showToast('Invalid promo code', 'error');
      return { ok: false, message: 'Invalid promo code. Try FRESH10, GROW15, or SHROOM50.' };
    }
    const subtotal = getCartTotal();
    if (subtotal < promo.minTotal) {
      const msg = `${promo.code} requires a minimum order of ₹${promo.minTotal}.`;
      showToast(msg, 'error');
      return { ok: false, message: msg };
    }
    setAppliedPromo(promo.code);
    showToast(`Applied ${promo.code}: ${promo.label}`, 'success');
    return { ok: true, message: promo.label };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast('Promo code removed', 'info');
  };

  const getDiscountAmount = () => {
    if (!appliedPromo) return 0;
    const subtotal = getCartTotal();
    const promo = PROMO_CODES.find((p) => p.code === appliedPromo);
    if (!promo || subtotal < promo.minTotal) return 0;
    if (promo.type === 'percent') {
      return Math.round((subtotal * promo.value) / 100);
    }
    return Math.min(subtotal, promo.value);
  };

  const getFinalTotal = () => {
    return Math.max(0, getCartTotal() - getDiscountAmount());
  };

  const placeOrder = (deliveryDetails: { address: string; slot: string; payment: string }) => {
    if (!user) return;
    const finalTotal = getFinalTotal();
    const newOrder: Order = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: finalTotal,
      status: 'Received',
      userId: user.id,
      deliverySlot: deliveryDetails.slot,
      paymentMethod: deliveryDetails.payment,
      address: deliveryDetails.address,
    };
    setOrders((prev) => [newOrder, ...prev]);

    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartItem = cart.find((c) => c.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      })
    );

    clearCart();
    showToast(`Order #${newOrder.id.slice(-6)} placed!`, 'success');
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
    showToast(`Order updated to ${status}`, 'info');
  };

  const subscribeToPlan = (plan: SubscriptionPlan) => {
    const ownerId = user?.id ?? 'demo-user';
    const alreadyActive = subscriptions.some(
      (s) => s.planId === plan.id && (s.userId === ownerId || s.userId === 'demo-user')
    );
    if (alreadyActive) {
      showToast(`You are already subscribed to ${plan.name}`, 'info');
      return;
    }
    const nextDate = addDaysFormatted(new Date(), plan.frequency === 'Weekly' ? 7 : 30);
    const newSub: ActiveSubscription = {
      id: 'sub-' + Date.now(),
      planId: plan.id,
      planName: plan.name,
      frequency: plan.frequency,
      price: plan.price,
      status: 'Active',
      nextDelivery: nextDate,
      userId: ownerId,
    };
    setSubscriptions((prev) => [newSub, ...prev]);
    showToast(`Subscribed to ${plan.name}! Manage anytime in Dashboard.`, 'success');
  };

  const toggleSubscriptionStatus = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id !== subId) return sub;
        const nextStatus = sub.status === 'Active' ? 'Paused' : 'Active';
        showToast(
          `${sub.planName} ${nextStatus === 'Paused' ? 'paused' : 'resumed'}`,
          'info'
        );
        return { ...sub, status: nextStatus };
      })
    );
  };

  const skipNextDelivery = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id !== subId) return sub;
        const parsed = new Date(sub.nextDelivery);
        const base = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
        const nextDelivery = addDaysFormatted(base, sub.frequency === 'Weekly' ? 7 : 30);
        showToast(`Skipped next delivery. Next box: ${nextDelivery}`, 'info');
        return { ...sub, nextDelivery };
      })
    );
  };

  const cancelSubscription = (subId: string) => {
    setSubscriptions((prev) => prev.filter((s) => s.id !== subId));
    showToast('Subscription cancelled', 'info');
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
    showToast(`Added "${product.name}" to catalog`, 'success');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`Updated "${updated.name}"`, 'success');
  };

  const deleteProduct = (productId: string) => {
    const target = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((c) => c.id !== productId));
    setWishlist((prev) => prev.filter((id) => id !== productId));
    showToast(`Deleted "${target?.name || 'product'}"`, 'info');
  };

  const updateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: newStock } : p))
    );
  };

  const addBlog = (blog: BlogPost) => {
    setBlogs((prev) => [blog, ...prev]);
    showToast(`Published "${blog.title}"`, 'success');
  };

  const deleteBlog = (blogId: string) => {
    setBlogs((prev) => prev.filter((b) => b.id !== blogId));
    showToast('Blog post deleted', 'info');
  };

  const addReview = (productId: string, review: Review) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newReviews = [review, ...p.reviewsList];
          const newRating = (p.rating * p.reviews + review.rating) / (p.reviews + 1);
          return {
            ...p,
            reviews: p.reviews + 1,
            rating: parseFloat(newRating.toFixed(1)),
            reviewsList: newReviews,
          };
        }
        return p;
      })
    );
    showToast('Thank you! Your review has been posted.', 'success');
  };

  const resetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // ignore
      }
    });
    setProducts(INITIAL_PRODUCTS);
    setBlogs(INITIAL_BLOGS);
    setCart([]);
    setOrders([]);
    setWishlist([]);
    setSubscriptions([]);
    setAppliedPromo(null);
    showToast('Demo data restored to defaults', 'info');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        user,
        orders,
        blogs,
        wishlist,
        subscriptions,
        appliedPromo,
        toasts,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromoCode,
        removePromoCode,
        getDiscountAmount,
        getFinalTotal,
        login,
        logout,
        placeOrder,
        updateOrderStatus,
        subscribeToPlan,
        toggleSubscriptionStatus,
        skipNextDelivery,
        cancelSubscription,
        addProduct,
        updateProduct,
        deleteProduct,
        updateProductStock,
        addBlog,
        deleteBlog,
        addReview,
        getCartTotal,
        resetDemoData,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
