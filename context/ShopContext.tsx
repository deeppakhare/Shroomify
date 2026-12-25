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
  PlaceOrderDetails,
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
  recentlyViewed: 'shroomify_v1_recently_viewed',
  subscriptions: 'shroomify_v1_subscriptions',
  promo: 'shroomify_v1_promo',
  checkoutInfo: 'shroomify_v1_checkout_info',
  reviewHelpful: 'shroomify_v1_review_helpful',
} as const;

interface CartReconciliationResult {
  items: CartItem[];
  notices: string[];
  changed: boolean;
}

/**
 * Keeps a persisted cart in sync with the live catalog: drops deleted / sold-out
 * SKUs, clamps quantities to available stock and refreshes prices + images.
 */
function reconcileCartWithCatalog(cart: CartItem[], products: Product[]): CartReconciliationResult {
  if (cart.length === 0) return { items: cart, notices: [], changed: false };

  const notices: string[] = [];
  const items: CartItem[] = [];
  let changed = false;

  for (const item of cart) {
    const live = products.find((p) => p.id === item.id);
    if (!live) {
      notices.push(`"${item.name}" is no longer available and was removed from your cart.`);
      changed = true;
      continue;
    }
    if (live.stock <= 0) {
      notices.push(`"${live.name}" just sold out and was removed from your cart.`);
      changed = true;
      continue;
    }
    if (live.price !== item.price) {
      notices.push(`Price of "${live.name}" changed to ₹${live.price}.`);
      changed = true;
    }
    const quantity = Math.min(item.quantity, live.stock);
    if (quantity !== item.quantity) {
      notices.push(
        `Only ${live.stock} left of "${live.name}" — quantity updated to ${quantity}.`
      );
      changed = true;
    }
    if (
      live.name !== item.name ||
      live.image !== item.image ||
      live.stock !== item.stock ||
      live.category !== item.category
    ) {
      changed = true;
    }
    items.push({ ...live, quantity });
  }

  return { items, notices, changed };
}

/**
 * Backfills fields added to seed catalog entries after a shopper's catalog was
 * first cached in localStorage: sale MRPs and seeded review lists / metadata.
 */
function hydrateStoredProducts(stored: Product[]): Product[] {
  return stored.map((product) => {
    const seed = INITIAL_PRODUCTS.find((candidate) => candidate.id === product.id);
    if (!seed) return product;

    let next = product;
    if (next.mrp === undefined && seed.mrp !== undefined) {
      next = { ...next, mrp: seed.mrp };
    }

    const reviewsList = next.reviewsList ?? [];
    if (reviewsList.length === 0 && seed.reviewsList.length > 0) {
      next = { ...next, reviewsList: seed.reviewsList };
    } else if (reviewsList.length > 0 && seed.reviewsList.length > 0) {
      const seedById = new Map(seed.reviewsList.map((review) => [review.id, review]));
      let changed = false;
      const enriched = reviewsList.map((review) => {
        const seedReview = seedById.get(review.id);
        if (!seedReview) return review;
        const verified = review.verified ?? seedReview.verified;
        const helpfulCount = review.helpfulCount ?? seedReview.helpfulCount;
        if (verified === review.verified && helpfulCount === review.helpfulCount) return review;
        changed = true;
        return { ...review, verified, helpfulCount };
      });
      if (changed) next = { ...next, reviewsList: enriched };
    }

    return next;
  });
}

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
  recentlyViewed: string[];
  subscriptions: ActiveSubscription[];
  appliedPromo: string | null;
  toasts: ToastMessage[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  cartNotices: string[];
  dismissCartNotices: () => void;
  addToCart: (
    product: Product,
    quantity?: number,
    options?: { openDrawer?: boolean; silent?: boolean }
  ) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
  recordProductView: (productId: string) => void;
  clearRecentlyViewed: () => void;
  helpfulReviewIds: string[];
  toggleReviewHelpful: (reviewId: string) => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  getDiscountAmount: () => number;
  getFinalTotal: () => number;
  login: (email: string, role?: 'customer' | 'admin') => void;
  logout: () => void;
  placeOrder: (deliveryDetails: PlaceOrderDetails) => Order | null;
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
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = readStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS);
    return Array.isArray(stored) ? hydrateStoredProducts(stored) : INITIAL_PRODUCTS;
  });
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [user, setUser] = useState<User | null>(() => readStorage(STORAGE_KEYS.user, null));
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [blogs, setBlogs] = useState<BlogPost[]>(() =>
    readStorage(STORAGE_KEYS.blogs, INITIAL_BLOGS)
  );
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const stored = readStorage<string[]>(STORAGE_KEYS.recentlyViewed, []);
    return Array.isArray(stored) ? stored.slice(0, 8) : [];
  });
  const [helpfulReviewIds, setHelpfulReviewIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.reviewHelpful, [])
  );
  const [subscriptions, setSubscriptions] = useState<ActiveSubscription[]>(() =>
    readStorage(STORAGE_KEYS.subscriptions, [])
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.promo, null)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartNotices, setCartNotices] = useState<string[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      window.localStorage.setItem(STORAGE_KEYS.blogs, JSON.stringify(blogs));
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
      window.localStorage.setItem(STORAGE_KEYS.recentlyViewed, JSON.stringify(recentlyViewed));
      window.localStorage.setItem(STORAGE_KEYS.subscriptions, JSON.stringify(subscriptions));
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(appliedPromo));
      window.localStorage.setItem(STORAGE_KEYS.reviewHelpful, JSON.stringify(helpfulReviewIds));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [
    products,
    cart,
    user,
    orders,
    blogs,
    wishlist,
    recentlyViewed,
    helpfulReviewIds,
    subscriptions,
    appliedPromo,
  ]);

  // Reconcile the persisted cart against the live catalog (price / stock changes,
  // deleted products). Runs on mount and whenever the catalog changes.
  useEffect(() => {
    const result = reconcileCartWithCatalog(cart, products);
    if (result.changed) {
      setCart(result.items);
      if (result.notices.length > 0) {
        setCartNotices((prev) => {
          const merged = [...prev];
          result.notices.forEach((notice) => {
            if (!merged.includes(notice)) merged.push(notice);
          });
          return merged;
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const dismissCartNotices = useCallback(() => setCartNotices([]), []);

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

  const addToCart = (
    product: Product,
    quantity = 1,
    options: { openDrawer?: boolean; silent?: boolean } = {}
  ) => {
    const { openDrawer = true, silent = false } = options;

    if (product.stock <= 0) {
      showToast(`${product.name} is currently out of stock`, 'error');
      return;
    }

    const requestedQty = Math.max(1, quantity);
    const existingQty = cart.find((item) => item.id === product.id)?.quantity ?? 0;
    const maxAllowed = Math.min(product.stock, existingQty + requestedQty);

    if (existingQty >= product.stock) {
      if (!silent) {
        showToast(
          `Only ${product.stock} ${product.stock === 1 ? 'unit' : 'units'} of ${product.name} available`,
          'info'
        );
      }
      if (openDrawer) setIsCartOpen(true);
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, ...product, quantity: Math.min(product.stock, existing.quantity + requestedQty) }
            : item
        );
      }
      return [...prev, { ...product, quantity: Math.min(product.stock, requestedQty) }];
    });

    if (!silent) {
      if (existingQty + requestedQty > product.stock) {
        showToast(
          `Added ${product.name} — cart limited to ${maxAllowed} available`,
          'info'
        );
      } else {
        showToast(`Added ${product.name} to cart`, 'success');
      }
    }
    if (openDrawer) setIsCartOpen(true);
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
    setCartNotices([]);
    setIsCartOpen(false);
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

  const clearWishlist = () => {
    if (wishlist.length === 0) return;
    setWishlist([]);
    showToast('Wishlist cleared', 'info');
  };

  const recordProductView = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      if (prev[0] === productId) return prev;
      return [productId, ...prev.filter((id) => id !== productId)].slice(0, 8);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([]);
    showToast('Browsing history cleared', 'info');
  }, [showToast]);

  const toggleReviewHelpful = (reviewId: string) => {
    setHelpfulReviewIds((prev) =>
      prev.includes(reviewId) ? prev.filter((id) => id !== reviewId) : [...prev, reviewId]
    );
  };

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

  const placeOrder = (deliveryDetails: PlaceOrderDetails): Order | null => {
    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      return null;
    }

    // Re-validate stock + product availability right before confirming.
    const problems: string[] = [];
    const liveItems: CartItem[] = [];
    for (const item of cart) {
      const live = products.find((p) => p.id === item.id);
      if (!live) {
        problems.push(`"${item.name}" is no longer available`);
        continue;
      }
      if (live.stock <= 0) {
        problems.push(`"${live.name}" is out of stock`);
        continue;
      }
      if (item.quantity > live.stock) {
        problems.push(`Only ${live.stock} of "${live.name}" available`);
        continue;
      }
      liveItems.push({ ...live, quantity: item.quantity });
    }

    if (problems.length > 0) {
      showToast(problems[0], 'error');
      const reconciled = reconcileCartWithCatalog(cart, products);
      setCart(reconciled.items);
      return null;
    }

    const subtotal = liveItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = getDiscountAmount();
    const finalTotal = Math.max(0, subtotal - discount);

    const newOrder: Order = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      items: liveItems,
      total: finalTotal,
      subtotal,
      discount,
      promo: appliedPromo,
      status: 'Received',
      userId: user?.id ?? 'guest',
      customerName: deliveryDetails.name,
      email: deliveryDetails.email,
      phone: deliveryDetails.phone,
      address: `${deliveryDetails.address}, ${deliveryDetails.city} - ${deliveryDetails.pincode}`,
      city: deliveryDetails.city,
      pincode: deliveryDetails.pincode,
      deliverySlot: deliveryDetails.slot,
      paymentMethod: deliveryDetails.payment,
      paymentDetail: deliveryDetails.paymentDetail,
      notes: deliveryDetails.notes?.trim() || undefined,
    };
    setOrders((prev) => [newOrder, ...prev]);

    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartItem = liveItems.find((c) => c.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      })
    );

    clearCart();
    showToast(`Order #${newOrder.id.slice(-6)} placed!`, 'success');
    return newOrder;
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
    setRecentlyViewed([]);
    setHelpfulReviewIds([]);
    setSubscriptions([]);
    setAppliedPromo(null);
    setCartNotices([]);
    setIsCartOpen(false);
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
        isCartOpen,
        openCart,
        closeCart,
        cartNotices,
        dismissCartNotices,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        clearWishlist,
        recentlyViewed,
        recordProductView,
        clearRecentlyViewed,
        helpfulReviewIds,
        toggleReviewHelpful,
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
