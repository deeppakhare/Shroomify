import { Product } from '../types';

export interface ProductPricing {
  price: number;
  mrp?: number;
  hasDiscount: boolean;
  discountPercent: number;
  savings: number;
}

/** Resolves sale pricing for a product (MRP only counts when higher than price). */
export function getPricing(product: Pick<Product, 'price' | 'mrp'>): ProductPricing {
  const price = product.price;
  const mrp =
    typeof product.mrp === 'number' && product.mrp > price ? product.mrp : undefined;
  const savings = mrp ? mrp - price : 0;
  const discountPercent = mrp ? Math.round((savings / mrp) * 100) : 0;
  return { price, mrp, hasDiscount: Boolean(mrp), discountPercent, savings };
}

/** Formats a number as Indian rupees with Indian digit grouping. */
export const formatINR = (value: number): string =>
  `₹${Math.round(value).toLocaleString('en-IN')}`;
