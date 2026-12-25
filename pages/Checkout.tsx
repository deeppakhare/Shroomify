import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Clock,
  CreditCard,
  Banknote,
  Smartphone,
  Lock,
  ShoppingBag,
  CheckCircle,
  AlertCircle,
  MapPin,
  ShieldCheck,
  ChevronRight,
  UserRound,
  Truck,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PlaceOrderDetails } from '../types';
import { checkPincode, DELIVERY_SLOTS } from '../utils/delivery';
import { SmartImage } from '../components/SmartImage';
import { usePageMeta } from '../utils/seo';

const CHECKOUT_INFO_KEY = 'shroomify_v1_checkout_info';

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  slot: string;
  payment: 'UPI' | 'Card' | 'COD';
  upiId: string;
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvv: string;
  notes: string;
  saveDetails: boolean;
}

interface SavedCheckoutInfo {
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  pincode?: string;
}

const PAYMENT_OPTIONS: Array<{
  value: CheckoutForm['payment'];
  label: string;
  hint: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}> = [
  {
    value: 'UPI',
    label: 'UPI',
    hint: 'GPay / PhonePe / Paytm',
    icon: Smartphone,
  },
  {
    value: 'Card',
    label: 'Credit / Debit Card',
    hint: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
  },
  {
    value: 'COD',
    label: 'Cash on Delivery',
    hint: 'Pay when your harvest arrives',
    icon: Banknote,
  },
];

function readSavedCheckoutInfo(): SavedCheckoutInfo {
  try {
    const raw = window.localStorage.getItem(CHECKOUT_INFO_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as SavedCheckoutInfo) : {};
  } catch {
    return {};
  }
}

function persistCheckoutInfo(info: SavedCheckoutInfo) {
  try {
    window.localStorage.setItem(CHECKOUT_INFO_KEY, JSON.stringify(info));
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

const digitsOnly = (value: string) => value.replace(/\D/g, '');

function luhnValid(digits: string): boolean {
  if (!/^\d+$/.test(digits)) return false;
  let sum = 0;
  let doubleIt = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (doubleIt) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleIt = !doubleIt;
  }
  return sum % 10 === 0;
}

function formatCardNumber(value: string): string {
  const digits = digitsOnly(value).slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value: string): string {
  const digits = digitsOnly(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function detectCardBrand(value: string): string {
  const digits = digitsOnly(value);
  if (/^4/.test(digits)) return 'Visa';
  if (/^5[1-5]/.test(digits)) return 'Mastercard';
  if (/^6/.test(digits)) return 'RuPay';
  return 'Card';
}

function validateForm(form: CheckoutForm): Record<string, string> {
  const errors: Record<string, string> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address for order updates.';
  }

  if (!/^[6-9]\d{9}$/.test(digitsOnly(form.phone))) {
    errors.phone = 'Enter a 10-digit Indian mobile number.';
  }

  if (form.address.trim().length < 10) {
    errors.address = 'Enter your full address with flat, building and landmark.';
  }

  const pincodeCheck = checkPincode(form.pincode);
  if (!pincodeCheck.serviceable) {
    errors.pincode =
      pincodeCheck.status === 'unserviceable'
        ? pincodeCheck.message
        : 'Enter a valid 6-digit Pune pincode (e.g. 411057).';
  } else {
    const zone = pincodeCheck.zone;
    const slotOption = DELIVERY_SLOTS.find((s) => s.label === form.slot);
    if (!slotOption || (zone && !slotOption.zones.includes(zone))) {
      errors.slot = 'Choose a delivery slot available for your pincode.';
    }
  }

  if (form.payment === 'UPI') {
    if (!/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(form.upiId.trim())) {
      errors.upiId = 'Enter a valid UPI ID (e.g. yourname@upi).';
    }
  } else if (form.payment === 'Card') {
    const number = digitsOnly(form.cardNumber);
    if (number.length !== 16 || !luhnValid(number)) {
      errors.cardNumber = 'Enter a valid 16-digit card number.';
    }
    if (form.cardName.trim().length < 2) {
      errors.cardName = 'Enter the name on your card.';
    }
    const expiryMatch = /^(\d{2})\/(\d{2})$/.exec(form.cardExpiry);
    if (!expiryMatch) {
      errors.cardExpiry = 'Use MM/YY format.';
    } else {
      const month = Number(expiryMatch[1]);
      const year = 2000 + Number(expiryMatch[2]);
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      if (month < 1 || month > 12) {
        errors.cardExpiry = 'Enter a valid expiry month.';
      } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
        errors.cardExpiry = 'This card has expired.';
      }
    }
    if (!/^\d{3}$/.test(form.cardCvv)) {
      errors.cardCvv = 'Enter the 3-digit CVV.';
    }
  }

  return errors;
}

const inputBaseClass =
  'block w-full border rounded-xl p-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-colors';
const inputClass = (hasError: boolean) =>
  `${inputBaseClass} ${hasError ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/20' : 'border-stone-300 bg-white'}`;

const FieldError: React.FC<{ id: string; message?: string }> = ({ id, message }) =>
  message ? (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600">
      <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 mt-px" />
      <span>{message}</span>
    </p>
  ) : null;

export const Checkout: React.FC = () => {
  usePageMeta({
    title: 'Secure Checkout',
    description: 'Enter your delivery details and confirm your Shroomify harvest.',
    noIndex: true,
  });
  const {
    user,
    cart,
    placeOrder,
    getCartTotal,
    getDiscountAmount,
    getFinalTotal,
    appliedPromo,
    showToast,
  } = useShop();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutForm>(() => {
    const saved = readSavedCheckoutInfo();
    return {
      fullName: user?.name || saved.fullName || '',
      email: user?.email || saved.email || '',
      phone: saved.phone || '',
      address: saved.address || '',
      city: 'Pune',
      pincode: saved.pincode || '',
      slot: DELIVERY_SLOTS[0].label,
      payment: 'UPI',
      upiId: '',
      cardNumber: '',
      cardName: user?.name || '',
      cardExpiry: '',
      cardCvv: '',
      notes: '',
      saveDetails: Boolean(saved.fullName || saved.address),
    };
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submitTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (submitTimer.current) window.clearTimeout(submitTimer.current);
    },
    []
  );

  const pincodeCheck = useMemo(() => checkPincode(form.pincode), [form.pincode]);
  const errors = useMemo(() => validateForm(form), [form]);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discount = getDiscountAmount();

  // Auto-switch the delivery slot when the pincode zone changes.
  useEffect(() => {
    if (!pincodeCheck.serviceable || !pincodeCheck.zone) return;
    const zone = pincodeCheck.zone;
    const allowed = DELIVERY_SLOTS.filter((s) => s.zones.includes(zone));
    if (allowed.length > 0 && !allowed.some((s) => s.label === form.slot)) {
      setForm((prev) => ({ ...prev, slot: allowed[0].label }));
    }
  }, [pincodeCheck.serviceable, pincodeCheck.zone, form.slot]);

  const updateField = <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const markTouched = (field: string) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  /** Only surface a field error after the user blurred it or tried to submit. */
  const fieldError = (field: string): string | undefined => {
    if (!(touched[field] || attempted)) return undefined;
    return errors[field];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      const el = document.getElementById(`checkout-${firstError}`);
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Please fix the highlighted fields to continue.', 'error');
      return;
    }

    setSubmitting(true);

    let paymentDetail: string | undefined;
    if (form.payment === 'UPI') {
      paymentDetail = form.upiId.trim();
    } else if (form.payment === 'Card') {
      const last4 = digitsOnly(form.cardNumber).slice(-4);
      paymentDetail = `${detectCardBrand(form.cardNumber)} ending •••• ${last4}`;
    }

    const payload: PlaceOrderDetails = {
      name: form.fullName.trim(),
      email: form.email.trim(),
      phone: digitsOnly(form.phone),
      address: form.address.trim(),
      city: form.city,
      pincode: form.pincode.trim(),
      slot: form.slot,
      payment: form.payment,
      paymentDetail,
      notes: form.notes.trim() || undefined,
    };

    submitTimer.current = window.setTimeout(() => {
      submitTimer.current = null;
      const order = placeOrder(payload);
      if (order) {
        if (form.saveDetails) {
          persistCheckoutInfo({
            fullName: payload.name,
            email: payload.email,
            phone: payload.phone,
            address: payload.address,
            pincode: payload.pincode,
          });
        } else {
          try {
            window.localStorage.removeItem(CHECKOUT_INFO_KEY);
          } catch {
            // ignore
          }
        }
        navigate(`/order/${order.id}`, { replace: true });
        return;
      }
      setSubmitting(false);
    }, 700);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-stone-200 rounded-2xl shadow-xs text-center">
        <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-600 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Your cart is empty</h2>
        <p className="text-sm text-stone-600 mb-6">
          Add fresh mushrooms or a grow kit before checking out.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center justify-center bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const pinZone = pincodeCheck.serviceable ? pincodeCheck.zone : undefined;
  const showPincodeSuccess = pincodeCheck.serviceable;
  const showPincodeFailure =
    pincodeCheck.status === 'unserviceable' ||
    (pincodeCheck.status === 'invalid' && (touched.pincode || attempted || form.pincode.length >= 6));
  const selectedSlotLabel = form.slot;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Header + steps */}
      <div className="mb-8">
        <nav
          aria-label="Checkout progress"
          className="flex items-center gap-2 text-xs text-stone-500 mb-3"
        >
          <Link to="/cart" className="hover:text-emerald-700 font-medium">
            Cart
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-stone-900 font-semibold">Checkout</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Confirmation</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
              <Lock className="h-3.5 w-3.5" /> Secure Checkout
            </span>
            <h1 className="text-3xl font-bold text-stone-900 mt-1">Almost there</h1>
            <p className="text-sm text-stone-600 mt-1">
              {user
                ? `Signed in as ${user.email}`
                : 'Continue as a guest — no account needed to place your harvest order.'}
            </p>
          </div>
          <Link
            to="/cart"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
          >
            Edit cart
          </Link>
        </div>

        {!user && (
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm text-emerald-900">
            <p className="flex items-center gap-2">
              <UserRound className="h-4 w-4 flex-shrink-0" />
              Have an account? Sign in to track orders and reorder faster.
            </p>
            <Link
              to="/login"
              className="font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950 flex-shrink-0"
            >
              Sign in
            </Link>
          </div>
        )}
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-10 items-start">
        {/* Form Section */}
        <div className="lg:col-span-7 bg-white p-5 sm:p-8 shadow-xs rounded-2xl border border-stone-200">
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* 1. Contact Details */}
            <fieldset>
              <legend className="w-full text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                1. Contact Details
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-fullName" className="block text-sm font-medium text-stone-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="checkout-fullName"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    onBlur={() => markTouched('fullName')}
                    aria-invalid={Boolean(fieldError('fullName'))}
                    aria-describedby={fieldError('fullName') ? 'checkout-fullName-error' : undefined}
                    placeholder="e.g. Aarav Sharma"
                    className={inputClass(Boolean(fieldError('fullName')))}
                  />
                  <FieldError id="checkout-fullName-error" message={fieldError('fullName')} />
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-sm font-medium text-stone-700 mb-1">
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    onBlur={() => markTouched('email')}
                    aria-invalid={Boolean(fieldError('email'))}
                    aria-describedby={fieldError('email') ? 'checkout-email-error' : undefined}
                    placeholder="you@example.com"
                    className={inputClass(Boolean(fieldError('email')))}
                  />
                  <FieldError id="checkout-email-error" message={fieldError('email')} />
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-sm font-medium text-stone-700 mb-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-stone-500 pointer-events-none">
                      +91
                    </span>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) => updateField('phone', digitsOnly(e.target.value).slice(0, 10))}
                      onBlur={() => markTouched('phone')}
                      aria-invalid={Boolean(fieldError('phone'))}
                      aria-describedby={fieldError('phone') ? 'checkout-phone-error' : 'checkout-phone-hint'}
                      placeholder="98765 43210"
                      className={`${inputClass(Boolean(fieldError('phone')))} pl-12`}
                    />
                  </div>
                  {!fieldError('phone') && (
                    <p id="checkout-phone-hint" className="mt-1.5 text-xs text-stone-500">
                      For delivery updates and slot coordination.
                    </p>
                  )}
                  <FieldError id="checkout-phone-error" message={fieldError('phone')} />
                </div>
              </div>
            </fieldset>

            {/* 2. Delivery Address */}
            <fieldset>
              <legend className="w-full text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                2. Delivery Address
              </legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-address" className="block text-sm font-medium text-stone-700 mb-1">
                    Full Address
                  </label>
                  <textarea
                    id="checkout-address"
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    required
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    onBlur={() => markTouched('address')}
                    aria-invalid={Boolean(fieldError('address'))}
                    aria-describedby={fieldError('address') ? 'checkout-address-error' : undefined}
                    placeholder="Flat No, Building, Society, Landmark"
                    className={inputClass(Boolean(fieldError('address')))}
                  />
                  <FieldError id="checkout-address-error" message={fieldError('address')} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-city" className="block text-sm font-medium text-stone-700 mb-1">
                      City
                    </label>
                    <input
                      id="checkout-city"
                      name="city"
                      type="text"
                      value={form.city}
                      readOnly
                      aria-readonly="true"
                      className="block w-full bg-stone-100 border border-stone-300 rounded-xl p-3 text-sm text-stone-600 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-pincode" className="block text-sm font-medium text-stone-700 mb-1">
                      Pincode
                    </label>
                    <input
                      id="checkout-pincode"
                      name="pincode"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      required
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) => updateField('pincode', digitsOnly(e.target.value).slice(0, 6))}
                      onBlur={() => markTouched('pincode')}
                      aria-invalid={Boolean(fieldError('pincode'))}
                      aria-describedby="checkout-pincode-feedback"
                      placeholder="411057"
                      className={inputClass(Boolean(fieldError('pincode')))}
                    />
                  </div>
                </div>

                {/* Live serviceability feedback */}
                <div id="checkout-pincode-feedback" aria-live="polite">
                  {showPincodeSuccess && pincodeCheck.eta && (
                    <p className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-900">
                      <Truck className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <span className="font-semibold">Deliverable to {form.pincode}.</span>{' '}
                        {pincodeCheck.eta}
                      </span>
                    </p>
                  )}
                  {showPincodeFailure && !showPincodeSuccess && (
                    <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800">
                      <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>{pincodeCheck.message}</span>
                    </p>
                  )}
                  {!showPincodeFailure &&
                    !showPincodeSuccess &&
                    fieldError('pincode') && (
                      <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800">
                        <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                        <span>{fieldError('pincode')}</span>
                      </p>
                    )}
                  {form.pincode.length === 0 && (
                    <p className="flex items-center gap-1.5 text-xs text-stone-500">
                      <MapPin className="h-3.5 w-3.5" />
                      We deliver across Pune district (pincodes starting 410, 411 or 412).
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-sm font-medium text-stone-700 mb-1">
                    Delivery Instructions <span className="text-stone-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="checkout-notes"
                    name="notes"
                    type="text"
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="e.g. Leave with security, call before arriving"
                    className={inputClass(false)}
                  />
                </div>
              </div>
            </fieldset>

            {/* 3. Delivery Slot */}
            <fieldset>
              <legend className="w-full text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                3. Harvest &amp; Delivery Slot
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERY_SLOTS.map((slot) => {
                  const selected = selectedSlotLabel === slot.label;
                  const available = !pinZone || slot.zones.includes(pinZone);
                  return (
                    <label
                      key={slot.id}
                      className={`border rounded-xl p-4 flex items-start justify-between gap-3 transition-all ${
                        !available
                          ? 'border-stone-200 bg-stone-50 opacity-55 cursor-not-allowed'
                          : selected
                          ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600 cursor-pointer'
                          : 'border-stone-200 hover:border-stone-300 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <Clock
                          size={18}
                          className={`flex-shrink-0 mt-0.5 ${
                            slot.window.includes('AM') ? 'text-amber-500' : 'text-emerald-700'
                          }`}
                        />
                        <div>
                          <span className="text-sm font-medium text-stone-800 block">
                            {slot.label}
                          </span>
                          <span className="text-[11px] text-stone-500 block mt-0.5">
                            {available ? slot.note : 'Available for Pune city (411xxx) only'}
                          </span>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="slot"
                        value={slot.label}
                        checked={selected}
                        disabled={!available}
                        onChange={(e) => updateField('slot', e.target.value)}
                        className="mt-0.5 text-emerald-700 focus:ring-emerald-600"
                      />
                    </label>
                  );
                })}
              </div>
              <FieldError id="checkout-slot-error" message={fieldError('slot')} />
            </fieldset>

            {/* 4. Payment Method */}
            <fieldset>
              <legend className="w-full text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                4. Payment Method
              </legend>
              <div className="space-y-3">
                {PAYMENT_OPTIONS.map(({ value, label, hint, icon: Icon }) => {
                  const selected = form.payment === value;
                  return (
                    <div key={value}>
                      <label
                        className={`border rounded-xl p-4 flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          selected
                            ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            size={20}
                            className={selected ? 'text-emerald-700' : 'text-stone-500'}
                          />
                          <span>
                            <span className="text-sm font-medium text-stone-900 block">{label}</span>
                            <span className="text-[11px] text-stone-500 block mt-0.5">{hint}</span>
                          </span>
                        </span>
                        <input
                          type="radio"
                          name="payment"
                          value={value}
                          checked={selected}
                          onChange={() => updateField('payment', value)}
                          className="text-emerald-700 focus:ring-emerald-600"
                        />
                      </label>

                      {/* Conditional payment fields */}
                      {selected && value === 'UPI' && (
                        <div className="mt-3 ml-1 pl-4 border-l-2 border-emerald-200">
                          <label htmlFor="checkout-upiId" className="block text-sm font-medium text-stone-700 mb-1">
                            UPI ID
                          </label>
                          <input
                            id="checkout-upiId"
                            name="upiId"
                            type="text"
                            autoComplete="off"
                            spellCheck={false}
                            value={form.upiId}
                            onChange={(e) => updateField('upiId', e.target.value)}
                            onBlur={() => markTouched('upiId')}
                            aria-invalid={Boolean(fieldError('upiId'))}
                            aria-describedby={fieldError('upiId') ? 'checkout-upiId-error' : 'checkout-upiId-hint'}
                            placeholder="yourname@okhdfcbank"
                            className={inputClass(Boolean(fieldError('upiId')))}
                          />
                          {!fieldError('upiId') && (
                            <p id="checkout-upiId-hint" className="mt-1.5 text-xs text-stone-500">
                              You&apos;ll receive a demo collect request — this prototype never
                              charges your account.
                            </p>
                          )}
                          <FieldError id="checkout-upiId-error" message={fieldError('upiId')} />
                        </div>
                      )}

                      {selected && value === 'Card' && (
                        <div className="mt-3 ml-1 pl-4 border-l-2 border-emerald-200 space-y-4">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <label htmlFor="checkout-cardNumber" className="block text-sm font-medium text-stone-700">
                                Card Number
                              </label>
                              {digitsOnly(form.cardNumber).length >= 4 && (
                                <span className="text-[11px] font-semibold text-emerald-700">
                                  {detectCardBrand(form.cardNumber)}
                                </span>
                              )}
                            </div>
                            <input
                              id="checkout-cardNumber"
                              name="cardNumber"
                              type="text"
                              inputMode="numeric"
                              autoComplete="cc-number"
                              value={form.cardNumber}
                              onChange={(e) => updateField('cardNumber', formatCardNumber(e.target.value))}
                              onBlur={() => markTouched('cardNumber')}
                              aria-invalid={Boolean(fieldError('cardNumber'))}
                              aria-describedby={fieldError('cardNumber') ? 'checkout-cardNumber-error' : undefined}
                              placeholder="1234 5678 9012 3456"
                              className={inputClass(Boolean(fieldError('cardNumber')))}
                            />
                            <FieldError id="checkout-cardNumber-error" message={fieldError('cardNumber')} />
                          </div>

                          <div>
                            <label htmlFor="checkout-cardName" className="block text-sm font-medium text-stone-700 mb-1">
                              Name on Card
                            </label>
                            <input
                              id="checkout-cardName"
                              name="cardName"
                              type="text"
                              autoComplete="cc-name"
                              value={form.cardName}
                              onChange={(e) => updateField('cardName', e.target.value)}
                              onBlur={() => markTouched('cardName')}
                              aria-invalid={Boolean(fieldError('cardName'))}
                              aria-describedby={fieldError('cardName') ? 'checkout-cardName-error' : undefined}
                              placeholder="As printed on card"
                              className={inputClass(Boolean(fieldError('cardName')))}
                            />
                            <FieldError id="checkout-cardName-error" message={fieldError('cardName')} />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="checkout-cardExpiry" className="block text-sm font-medium text-stone-700 mb-1">
                                Expiry (MM/YY)
                              </label>
                              <input
                                id="checkout-cardExpiry"
                                name="cardExpiry"
                                type="text"
                                inputMode="numeric"
                                autoComplete="cc-exp"
                                value={form.cardExpiry}
                                onChange={(e) => updateField('cardExpiry', formatExpiry(e.target.value))}
                                onBlur={() => markTouched('cardExpiry')}
                                aria-invalid={Boolean(fieldError('cardExpiry'))}
                                aria-describedby={fieldError('cardExpiry') ? 'checkout-cardExpiry-error' : undefined}
                                placeholder="12/28"
                                className={inputClass(Boolean(fieldError('cardExpiry')))}
                              />
                              <FieldError id="checkout-cardExpiry-error" message={fieldError('cardExpiry')} />
                            </div>
                            <div>
                              <label htmlFor="checkout-cardCvv" className="block text-sm font-medium text-stone-700 mb-1">
                                CVV
                              </label>
                              <input
                                id="checkout-cardCvv"
                                name="cardCvv"
                                type="password"
                                inputMode="numeric"
                                autoComplete="cc-csc"
                                maxLength={3}
                                value={form.cardCvv}
                                onChange={(e) => updateField('cardCvv', digitsOnly(e.target.value).slice(0, 3))}
                                onBlur={() => markTouched('cardCvv')}
                                aria-invalid={Boolean(fieldError('cardCvv'))}
                                aria-describedby={fieldError('cardCvv') ? 'checkout-cardCvv-error' : undefined}
                                placeholder="•••"
                                className={inputClass(Boolean(fieldError('cardCvv')))}
                              />
                              <FieldError id="checkout-cardCvv-error" message={fieldError('cardCvv')} />
                            </div>
                          </div>

                          <p className="flex items-start gap-2 text-xs text-stone-500">
                            <ShieldCheck className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-px" />
                            Demo checkout: card details are validated in your browser and never
                            stored or sent anywhere.
                          </p>
                        </div>
                      )}

                      {selected && value === 'COD' && (
                        <p className="mt-2.5 ml-1 text-xs text-stone-500">
                          Pay cash or UPI directly to the delivery partner when your harvest
                          arrives.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Save details */}
            <label className="flex items-start gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 cursor-pointer select-none">
              <input
                id="checkout-saveDetails"
                type="checkbox"
                checked={form.saveDetails}
                onChange={(e) => updateField('saveDetails', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
              />
              <span className="text-sm text-stone-700">
                Save my delivery details on this device for faster checkout next time
                <span className="block text-xs text-stone-500 mt-0.5">
                  Name, phone and address only. Card and UPI details are never saved.
                </span>
              </span>
            </label>

            {attempted && Object.keys(errors).length > 0 && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>
                  Please fix the highlighted fields above to place your order.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl shadow-sm text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                submitting ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  Confirming Your Harvest...
                </>
              ) : (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Confirm &amp; Pay ₹{getFinalTotal()}
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-stone-500">
              <Lock className="h-3.5 w-3.5 text-emerald-700" />
              Your information is kept private. Demo checkout — no real payment is processed.
            </p>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 mt-8 lg:mt-0">
          <div className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-xs lg:sticky lg:top-28">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-stone-900">Order Summary</h2>
              <span className="text-xs font-medium text-stone-500">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
            </div>

            <ul className="divide-y divide-stone-100 mb-5">
              {cart.map((item) => (
                <li key={item.id} className="py-3.5 flex justify-between gap-3">
                  <div className="flex gap-3 min-w-0">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border border-stone-200 bg-stone-100 flex-shrink-0">
                      <SmartImage
                        src={item.image}
                        alt={item.name}
                        widths={[96, 192]}
                        sizes="56px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-stone-900 line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Qty {item.quantity} × ₹{item.price}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-stone-900 flex-shrink-0">
                    ₹{item.price * item.quantity}
                  </p>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-t border-stone-200 pt-4 text-sm">
              <div className="flex justify-between text-stone-600">
                <p>Subtotal</p>
                <p className="font-medium text-stone-900">₹{getCartTotal()}</p>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <p>Promo ({appliedPromo})</p>
                  <p className="font-semibold">−₹{discount}</p>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <p>Delivery</p>
                <p className="text-emerald-700 font-semibold">Free</p>
              </div>
              <div className="flex justify-between items-baseline text-base font-bold text-stone-900 pt-3 border-t border-stone-200">
                <p>Total</p>
                <p className="text-xl text-emerald-800">₹{getFinalTotal()}</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4 space-y-2 text-xs text-emerald-900">
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 flex-shrink-0 mt-px" />
                <span>
                  <span className="font-semibold">Fresh Harvest Guarantee:</span> free
                  replacement or refund if quality is compromised in transit.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="h-4 w-4 flex-shrink-0 mt-px" />
                <span>
                  <span className="font-semibold">Harvested at 5 AM</span> on the morning of
                  your selected delivery slot.
                </span>
              </p>
            </div>

            <p className="mt-4 text-[11px] text-stone-500 leading-relaxed">
              Place your order and pay on delivery or via your selected method. By placing
              this order you agree to our{' '}
              <Link to="/legal" className="underline hover:text-emerald-700">
                Terms &amp; Refund Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
