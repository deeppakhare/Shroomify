import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SUBSCRIPTION_PLANS } from '../constants';
import { ChevronDown, MapPin, Mail, Phone, CheckCircle, ShieldCheck, Leaf, Recycle } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { usePageMeta } from '../utils/seo';

export const About: React.FC = () => {
  usePageMeta({
    title: 'Our Farm & Story',
    description:
      'From a small garage in Pune to a climate-controlled vertical farm — how Shroomify grows pesticide-free oyster mushrooms on upcycled agricultural substrate.',
  });
  return (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
    <div className="text-center mb-10">
      <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
        Pune Urban Farm
      </span>
      <h1 className="text-4xl font-bold text-stone-900 mt-1 mb-3">Our Story</h1>
      <p className="text-lg text-stone-600">
        From a small garage in Pune to your kitchen table.
      </p>
    </div>

    <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 shadow-xs space-y-8">
      <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
        Founded in 2024, Shroomify started when our founder realized the lack of truly fresh,
        chemical-free mushrooms in the local market. Most mushrooms travel hundreds of kilometers
        before reaching the shelf, losing delicate texture, flavor, and nutrition along the way.
      </p>

      <img
        src="https://images.unsplash.com/photo-1626202377852-c6cb9269550c?auto=format&fit=crop&q=80&w=1000"
        alt="Shroomify Vertical Mushroom Farm"
        className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
      />

      <div>
        <h2 className="text-2xl font-bold text-stone-900 mb-3">Our Vertical Farming Method</h2>
        <p className="text-stone-700 leading-relaxed">
          We use a <strong>Vertical Farming</strong> approach in climate-controlled growing rooms.
          Our substrate consists of sterilized agricultural waste—wheat straw and cotton waste—which
          we upcycle. This method is sustainable and ensures zero contact with soil-borne pathogens,
          eliminating the need for pesticides.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {[
          {
            icon: ShieldCheck,
            title: 'FSSAI Registered',
            desc: 'License No. 1234567890',
          },
          {
            icon: Leaf,
            title: 'Organic Certified',
            desc: 'NPOP India compliant',
          },
          {
            icon: Recycle,
            title: 'Zero Waste Loop',
            desc: 'Spent substrate composted locally',
          },
        ].map((item) => (
          <div key={item.title} className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <item.icon className="h-5 w-5 text-emerald-700 mb-2" />
            <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
            <p className="text-xs text-stone-600 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
  );
};

export const Contact: React.FC = () => {
  usePageMeta({
    title: 'Contact & FAQs',
    description:
      'Get in touch with the Shroomify Pune farm team, find visit directions and read answers to common delivery, storage and grow kit questions.',
  });
  return (
  <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
    <div className="text-center mb-10">
      <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
        Support &amp; Visits
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1">Get in Touch</h1>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      <div className="bg-white border border-stone-200 shadow-xs rounded-2xl p-8">
        <h3 className="text-xl font-bold text-stone-900 mb-6">Contact Information</h3>
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-emerald-700">
              <Mail size={20} />
            </div>
            <div>
              <p className="font-semibold text-stone-900 text-sm">Email</p>
              <p className="text-stone-600 text-sm">hello@shroomify.in</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-emerald-700">
              <Phone size={20} />
            </div>
            <div>
              <p className="font-semibold text-stone-900 text-sm">Phone</p>
              <p className="text-stone-600 text-sm">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-emerald-700">
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-semibold text-stone-900 text-sm">Farm Address</p>
              <p className="text-stone-600 text-sm">
                Plot 42, Agro Park, Hinjewadi Phase 3, Pune, MH.
              </p>
            </div>
          </div>
        </div>
      </div>

      <iframe
        title="Shroomify Pune Farm Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.365319803517!2d73.725!3d18.575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM0JzMwLjAiTiA3M8KwNDMnMzAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
        className="w-full h-full rounded-2xl border border-stone-200 shadow-xs min-h-[300px]"
        loading="lazy"
      />
    </div>

    {/* FAQs */}
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-stone-900 mb-6 text-center">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {[
          {
            q: 'How long do fresh oyster mushrooms last?',
            a: 'When refrigerated in a breathable paper bag, they stay fresh for 5–7 days.',
          },
          {
            q: 'Do you deliver on Sundays?',
            a: 'Yes, we harvest at dawn and deliver across Pune 7 days a week.',
          },
          {
            q: 'Is it safe to eat raw?',
            a: 'We recommend cooking oyster mushrooms thoroughly to unlock their full nutritional value, digestibility, and umami flavor.',
          },
          {
            q: 'Do you offer refunds?',
            a: 'Yes, if quality is compromised during transit, share a photo within 2 hours of delivery for an immediate replacement or refund.',
          },
        ].map((faq, idx) => (
          <details
            key={idx}
            className="bg-white border border-stone-200 rounded-xl p-4 cursor-pointer group shadow-xs"
          >
            <summary className="flex justify-between items-center font-semibold text-stone-900 text-sm list-none">
              <span>{faq.q}</span>
              <ChevronDown className="h-4 w-4 text-stone-500 group-open:rotate-180 transition-transform" />
            </summary>
            <p className="mt-3 pt-3 border-t border-stone-100 text-stone-600 text-sm leading-relaxed">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  </div>
  );
};

export const Subscription: React.FC = () => {
  usePageMeta({
    title: 'Weekly & Monthly Subscriptions',
    description:
      'Never run out of fresh mushrooms with The Weekend Chef weekly box or the Monthly Health Pack — flexible recurring Pune deliveries with pause and skip controls.',
  });
  const { subscriptions, subscribeToPlan, user } = useShop();
  const ownerId = user?.id ?? 'demo-user';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Recurring Harvests
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-1 mb-3">
          Mushroom Subscriptions
        </h1>
        <p className="text-stone-600">
          Never run out of fresh mushrooms. Harvested at dawn and delivered straight to your doorstep.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {SUBSCRIPTION_PLANS.map((plan, index) => {
          const isPopular = index === 1;
          const isSubscribed = subscriptions.some(
            (s) => s.planId === plan.id && (s.userId === ownerId || s.userId === 'demo-user')
          );
          return (
            <div
              key={plan.id}
              className={`bg-white rounded-2xl p-7 flex flex-col justify-between transition-all shadow-xs ${
                isPopular
                  ? 'border-2 border-emerald-600 ring-4 ring-emerald-50'
                  : 'border border-stone-200 hover:border-emerald-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-stone-900">{plan.name}</h3>
                  {isPopular && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
                      Best Value
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-stone-600">{plan.description}</p>
                <p className="mt-6 pb-6 border-b border-stone-100">
                  <span className="text-4xl font-bold text-stone-900">₹{plan.price}</span>
                  <span className="text-sm font-medium text-stone-500">
                    /{plan.frequency.toLowerCase()}
                  </span>
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-stone-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-700" /> Morning 5 AM harvest
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-700" /> Pause or skip anytime
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-700" /> Free doorstep delivery
                  </li>
                </ul>
              </div>

              {isSubscribed ? (
                <Link
                  to="/dashboard"
                  className="mt-8 w-full text-center rounded-xl py-3 text-sm font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-emerald-200 transition-colors"
                >
                  Active Plan ✓ — Manage in Dashboard
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => subscribeToPlan(plan)}
                  className="mt-8 w-full rounded-xl py-3 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors"
                >
                  Subscribe Now
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const BulkInquiry: React.FC = () => {
  usePageMeta({
    title: 'B2B & Bulk Orders',
    description:
      'Partner with Shroomify for wholesale oyster mushrooms, restaurant supply and retail packs across Pune. Send a bulk inquiry with your monthly volume.',
  });
  const { showToast } = useShop();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    businessName: '',
    gstin: '',
    contactPerson: '',
    monthlyKg: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Bulk inquiry submitted! Our B2B team will contact you shortly.', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          HORECA &amp; Retail Partners
        </span>
        <h1 className="text-3xl font-bold text-stone-900 mt-1 mb-2">Bulk / B2B Inquiry</h1>
        <p className="text-stone-600 text-sm sm:text-base">
          Restaurants, hotels, and specialty grocers—partner with us for consistent daily supply and GST invoicing.
        </p>
      </div>

      {submitted ? (
        <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center shadow-xs">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Inquiry Received</h2>
          <p className="text-sm text-stone-600 mb-6">
            Thank you, <span className="font-semibold">{form.contactPerson || 'Partner'}</span>. Our farm supply desk will reach out within 24 hours.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ businessName: '', gstin: '', contactPerson: '', monthlyKg: '', message: '' });
            }}
            className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-stone-200 shadow-xs rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Business Name</label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                GSTIN (Optional)
              </label>
              <input
                type="text"
                value={form.gstin}
                onChange={(e) => setForm({ ...form, gstin: e.target.value })}
                className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Contact Person</label>
              <input
                type="text"
                required
                value={form.contactPerson}
                onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Estimated Monthly Requirement (kg)
              </label>
              <input
                type="number"
                min={5}
                value={form.monthlyKg}
                onChange={(e) => setForm({ ...form, monthlyKg: e.target.value })}
                className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Message</label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share preferred delivery schedule, fresh vs. dried split, or packaging needs..."
              className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-stone-900 hover:bg-stone-800 transition-colors"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
};

export const Legal: React.FC = () => {
  usePageMeta({
    title: 'Privacy, Terms & Refunds',
    description:
      'Read the Shroomify India privacy policy, terms of service, refund and return policy, and shipping information.',
  });
  return (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
    <h1 className="text-3xl font-bold text-stone-900 mb-8">Legal &amp; Policies</h1>

    <div className="space-y-6">
      <section className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
        <h2 className="text-xl font-bold text-stone-900 mb-2">Privacy Policy</h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          We collect basic information (Name, Address, Phone) solely for order fulfillment and
          delivery coordination. We do not sell or share your personal data with third parties
          outside our delivery partners.
        </p>
      </section>

      <section className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
        <h2 className="text-xl font-bold text-stone-900 mb-2">Terms &amp; Conditions</h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          By placing an order, you agree to receive perishable fresh produce during your selected
          delivery window. Prices are subject to change based on seasonal harvest availability.
        </p>
      </section>

      <section className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
        <h2 className="text-xl font-bold text-stone-900 mb-2">Refund &amp; Return Policy</h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          <strong>Fresh Produce:</strong> Due to the perishable nature of mushrooms, we do not accept
          physical returns. However, if items arrive damaged, please share a photo within 2 hours of
          delivery for a full replacement or refund.
          <br />
          <br />
          <strong>Dry Goods &amp; Grow Kits:</strong> Returns are accepted within 7 days if original
          packaging remains unopened.
        </p>
      </section>
    </div>
  </div>
  );
};
