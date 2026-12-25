export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  imageUrl?: string;
  /** Whether the reviewer bought this product (verified purchase badge). */
  verified?: boolean;
  /** Seeded helpful votes; the shopper's own vote is layered on top. */
  helpfulCount?: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  /** Optional compare-at MRP; when higher than price a discount badge is shown. */
  mrp?: number;
  image: string;
  category: string;
  description: string;
  nutrition: string;
  stock: number;
  harvestDate?: string; // For fresh products
  shelfLife: string;
  storage: string;
  rating: number;
  reviews: number;
  reviewsList: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Received' | 'Harvested' | 'Packed' | 'Shipped' | 'Delivered';
  userId: string;
  deliverySlot?: string;
  paymentMethod?: string;
  address?: string;
  /** Order snapshot captured at checkout (Phase 1) */
  customerName?: string;
  email?: string;
  phone?: string;
  city?: string;
  pincode?: string;
  notes?: string;
  paymentDetail?: string;
  subtotal?: number;
  discount?: number;
  promo?: string | null;
}

export interface PlaceOrderDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  slot: string;
  payment: string;
  paymentDetail?: string;
  notes?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  frequency: 'Weekly' | 'Monthly';
  price: number;
  description: string;
}

export interface ActiveSubscription {
  id: string;
  planId: string;
  planName: string;
  frequency: 'Weekly' | 'Monthly';
  price: number;
  status: 'Active' | 'Paused';
  nextDelivery: string;
  userId: string;
}

export interface PromoCode {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  minTotal: number;
  label: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Recipes' | 'Health' | 'Farming';
  image: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: 'Quick Stir-Fry' | 'Indian Curries' | 'Comfort & Pasta' | 'Broths & Snacks';
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium';
  image: string;
  description: string;
  productId: string;
  ingredients: string[];
  steps: string[];
}
