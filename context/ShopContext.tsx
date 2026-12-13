import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { Product, CartItem, User, Order, BlogPost, Review } from '../types';
import { INITIAL_PRODUCTS, INITIAL_BLOGS } from '../constants';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  blogs: BlogPost[];
  toasts: ToastMessage[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  login: (email: string, role?: 'customer' | 'admin') => void;
  logout: () => void;
  placeOrder: (deliveryDetails: { address: string; slot: string; payment: string }) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addProduct: (product: Product) => void;
  updateProductStock: (productId: string, newStock: number) => void;
  addBlog: (blog: BlogPost) => void;
  addReview: (productId: string, review: Review) => void;
  getCartTotal: () => number;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 3200);
  }, [dismissToast]);

  // Simple demo mock login
  const login = (email: string, role: 'customer' | 'admin' = 'customer') => {
    const name = email.split('@')[0];
    setUser({
      id: Date.now().toString(),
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

  const clearCart = () => setCart([]);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const placeOrder = (deliveryDetails: { address: string; slot: string; payment: string }) => {
    if (!user) return;
    const newOrder: Order = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: getCartTotal(),
      status: 'Received',
      userId: user.id,
      deliverySlot: deliveryDetails.slot,
      paymentMethod: deliveryDetails.payment,
      address: deliveryDetails.address,
    };
    setOrders((prev) => [newOrder, ...prev]);

    // Reduce stock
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

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
    showToast(`Added "${product.name}" to catalog`, 'success');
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

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        user,
        orders,
        blogs,
        toasts,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        login,
        logout,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProductStock,
        addBlog,
        addReview,
        getCartTotal,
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
