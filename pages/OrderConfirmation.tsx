import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle,
  ArrowRight,
  Printer,
  MapPin,
  Phone,
  Mail,
  Clock,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  Package,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { OrderStatusStepper } from '../components/OrderStatusStepper';
import { SmartImage } from '../components/SmartImage';
import { usePageMeta } from '../utils/seo';

const formatPrice = (value: number) => `₹${value}`;

export const OrderConfirmation: React.FC = () => {
  usePageMeta({
    title: 'Order Confirmed',
    description: 'Your Shroomify harvest order is confirmed.',
    noIndex: true,
  });
  const { id } = useParams<{ id: string }>();
  const { orders, user } = useShop();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-stone-100 text-stone-500 flex items-center justify-center mx-auto mb-5">
          <Package className="h-7 w-7" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">Order not found</h1>
        <p className="text-stone-600 mt-2 text-sm sm:text-base">
          We couldn&apos;t find that order on this device. If you signed in, it may be listed
          under your dashboard.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to={user ? '/dashboard' : '/login'}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
          >
            {user ? 'Go to Dashboard' : 'Sign In'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 text-sm font-semibold transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = order.subtotal ?? order.total + (order.discount ?? 0);
  const discount = order.discount ?? 0;
  const greetingName = order.customerName || user?.name || 'Friend';

  const paymentLabel =
    order.paymentMethod === 'UPI'
      ? 'UPI'
      : order.paymentMethod === 'Card'
      ? 'Credit / Debit Card'
      : order.paymentMethod === 'COD'
      ? 'Cash on Delivery'
      : order.paymentMethod || 'Payment';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Success header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="h-8 w-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Order Confirmed
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1.5">
          Thank you, {greetingName}!
        </h1>
        <p className="mt-3 text-stone-600 text-sm sm:text-base">
          Your order <span className="font-semibold text-stone-900">#{order.id.slice(-6)}</span>{' '}
          is confirmed for the next dawn harvest. We&apos;ll send updates to{' '}
          <span className="font-medium text-stone-800">{order.email || user?.email || 'your email'}</span>.
        </p>
        <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 text-xs text-stone-600">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200">
            <Clock className="h-3.5 w-3.5 text-emerald-700" /> {order.deliverySlot || 'Next morning slot'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200">
            <ShoppingBag className="h-3.5 w-3.5 text-emerald-700" /> {itemCount}{' '}
            {itemCount === 1 ? 'item' : 'items'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200">
            Placed {order.date}
          </span>
        </div>
      </div>

      {/* Guest prompt */}
      {!user && (
        <div className="mt-8 max-w-3xl mx-auto rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 print:hidden">
          <p>
            You checked out as a guest. Save this order number{' '}
            <span className="font-bold">#{order.id.slice(-6)}</span> or sign in to track
            reorders from your dashboard.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex-shrink-0"
          >
            Sign In <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Receipt card */}
        <section className="lg:col-span-3 bg-white border border-stone-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-stone-900">Order Summary</h2>
            <span className="text-xs font-semibold text-stone-500">
              #{order.id.slice(-6)}
            </span>
          </div>

          <ul className="divide-y divide-stone-100 px-5 sm:px-6">
            {order.items.map((item) => (
              <li key={item.id} className="py-4 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 flex-shrink-0">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    widths={[96, 192]}
                    sizes="56px"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.id}`}
                    className="text-sm font-semibold text-stone-900 hover:text-emerald-700"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Qty {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <p className="text-sm font-bold text-stone-900 flex-shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="border-t border-stone-200 bg-stone-50/60 px-5 sm:px-6 py-4 space-y-2 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
              <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Promo Discount{order.promo ? ` (${order.promo})` : ''}</span>
                <span className="font-semibold">−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <span>Delivery (Pune)</span>
              <span className="font-semibold text-emerald-700">Free</span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-stone-200 text-base font-bold text-stone-900">
              <span>Total</span>
              <span className="text-emerald-800">{formatPrice(order.total)}</span>
            </div>
          </div>
        </section>

        {/* Sidebar */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tracking */}
          <section className="bg-white border border-stone-200 rounded-2xl shadow-xs p-5 sm:p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-1">
              Harvest Tracking
            </h2>
            <p className="text-sm text-stone-600">
              Your mushrooms are harvested fresh at 5 AM the morning of delivery.
            </p>
            <OrderStatusStepper status={order.status} />
            {order.status !== 'Delivered' && (
              <p className="mt-1 text-xs text-stone-500 border-t border-stone-100 pt-3">
                <span className="font-semibold text-stone-700">Next up:</span>{' '}
                {order.status === 'Received'
                  ? 'Dawn harvest at our Hinjewadi vertical farm.'
                  : order.status === 'Harvested'
                  ? 'Quality check & breathable eco packing.'
                  : order.status === 'Packed'
                  ? 'Out for delivery in your selected slot.'
                  : 'Handed to our delivery partner.'}
              </p>
            )}
          </section>

          {/* Delivery details */}
          <section className="bg-white border border-stone-200 rounded-2xl shadow-xs p-5 sm:p-6 space-y-3.5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
              Delivery Details
            </h2>
            <div className="flex gap-3 text-sm">
              <MapPin className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-stone-900">
                  {order.customerName || user?.name || 'Customer'}
                </p>
                <p className="text-stone-600 leading-relaxed">
                  {order.address || 'Pune'}
                </p>
                {order.notes && (
                  <p className="text-xs text-stone-500 mt-1">Note: {order.notes}</p>
                )}
              </div>
            </div>
            {order.phone && (
              <div className="flex items-center gap-3 text-sm text-stone-600">
                <Phone className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                <span>{order.phone}</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm text-stone-600">
              <Mail className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <span className="break-all">{order.email || user?.email || '—'}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-stone-600">
              <Clock className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" />
              <span>{order.deliverySlot || 'Selected delivery slot'}</span>
            </div>
          </section>

          {/* Payment */}
          <section className="bg-white border border-stone-200 rounded-2xl shadow-xs p-5 sm:p-6 space-y-3 text-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
              Payment
            </h2>
            <div className="flex items-center gap-3">
              <CreditCard className="h-4 w-4 text-emerald-700 flex-shrink-0" />
              <div>
                <p className="font-semibold text-stone-900">{paymentLabel}</p>
                {order.paymentDetail && (
                  <p className="text-xs text-stone-500">{order.paymentDetail}</p>
                )}
                <p className="text-xs text-stone-500 mt-0.5">
                  {order.paymentMethod === 'COD'
                    ? 'Pay in cash when your harvest arrives.'
                    : 'Demo payment recorded — no real charge was made.'}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Guarantee + CTAs */}
      <div className="mt-8 rounded-2xl bg-emerald-950 text-emerald-50 px-5 sm:px-7 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-emerald-300 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold">Fresh Harvest Guarantee</p>
            <p className="text-xs text-emerald-100/80 mt-0.5">
              Not crisp and fresh on arrival? Share a photo within 2 hours for a free
              replacement or refund.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-400/30 text-emerald-50 hover:bg-emerald-900 text-sm font-semibold transition-colors"
          >
            <Printer className="h-4 w-4" /> Print Receipt
          </button>
          <Link
            to={user ? '/dashboard' : '/login'}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400 text-stone-950 hover:bg-emerald-300 text-sm font-semibold transition-colors"
          >
            {user ? 'Track in Dashboard' : 'Sign In to Track'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
