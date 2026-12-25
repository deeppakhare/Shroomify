import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Leaf,
  ShieldCheck,
  UserCheck,
  Mail,
  ArrowRight,
  Package,
  Heart,
  Calendar,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { usePageMeta } from '../utils/seo';

export const Login: React.FC = () => {
  usePageMeta({
    title: 'Sign In',
    description: 'Sign in to track your Shroomify orders, reviews and subscriptions.',
    noIndex: true,
  });
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'customer' | 'admin'>('customer');
  const { user, login, logout } = useShop();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    login(email.trim(), role);
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  const quickLogin = (demoEmail: string, demoRole: 'customer' | 'admin') => {
    login(demoEmail, demoRole);
    navigate(demoRole === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[calc(100vh-14rem)] flex items-center justify-center bg-stone-50 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl w-full bg-white rounded-3xl border border-stone-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Showcase */}
        <div className="lg:col-span-5 relative bg-emerald-950 text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=900"
            alt="Fresh Oyster Mushrooms"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/95 via-emerald-900/90 to-stone-950/95" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Shroomify India
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold leading-snug">
              Fresh 5 AM Harvests, Tracked to Your Kitchen
            </h1>
            <p className="mt-3 text-sm text-stone-300 leading-relaxed">
              Sign in to manage your Pune morning deliveries, recurring weekly mushroom boxes, and saved farm favorites.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-stone-200">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-white/10 text-emerald-300 flex items-center justify-center flex-shrink-0">
                  <Package className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">5-Stage Harvest Tracking</p>
                  <p className="text-xs text-stone-300">Follow orders from dawn pick to doorstep.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-white/10 text-emerald-300 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">Flexible Subscriptions</p>
                  <p className="text-xs text-stone-300">Pause, resume, or skip deliveries in one tap.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-white/10 text-emerald-300 flex items-center justify-center flex-shrink-0">
                  <Heart className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">Saved Wishlist &amp; Reviews</p>
                  <p className="text-xs text-stone-300">Bookmark oyster varieties and share recipes.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="relative z-10 mt-10 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-stone-300">
            <span>Hinjewadi Vertical Farm</span>
            <span className="text-emerald-300 font-semibold">100% Organic • Pune</span>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          {user ? (
            <div className="max-w-md mx-auto w-full text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                <UserCheck className="h-7 w-7" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase">
                  {user.role}
                </span>
                <h2 className="text-2xl font-bold text-stone-900 mt-2">
                  Signed in as <span className="capitalize">{user.name}</span>
                </h2>
                <p className="text-sm text-stone-500 mt-1">{user.email}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                >
                  {user.role === 'admin' ? 'Open Admin Console' : 'Go to Dashboard'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-stone-300 text-sm font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  <LogOut className="h-4 w-4" /> Switch Account
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto w-full space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2 lg:hidden">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="font-display font-bold text-lg text-stone-900">
                    Shroomify India
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
                  Welcome back
                </h2>
                <p className="mt-1.5 text-sm text-stone-600">
                  Choose a role and enter any email to continue in demo mode.
                </p>
              </div>

              {/* Segmented Role Switcher */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Account Type
                </label>
                <div className="grid grid-cols-2 gap-2.5 p-1 bg-stone-100 rounded-2xl border border-stone-200">
                  <button
                    type="button"
                    onClick={() => setRole('customer')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      role === 'customer'
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <UserCheck
                      className={`h-4 w-4 ${
                        role === 'customer' ? 'text-emerald-700' : 'text-stone-400'
                      }`}
                    />
                    Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      role === 'admin'
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <ShieldCheck
                      className={`h-4 w-4 ${
                        role === 'admin' ? 'text-emerald-700' : 'text-stone-400'
                      }`}
                    />
                    Farm Admin
                  </button>
                </div>
                <p className="text-xs text-stone-500 mt-2">
                  {role === 'admin'
                    ? 'Opens the Farm Admin Dashboard to edit inventory, orders, and blog posts.'
                    : 'Opens your Customer Dashboard to track harvests, wishlist, and subscriptions.'}
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleLogin}>
                <div>
                  <label
                    htmlFor="email-address"
                    className="block text-sm font-medium text-stone-700 mb-1.5"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="email-address"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="block w-full pl-10 pr-4 py-3 border border-stone-300 rounded-xl text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      placeholder={
                        role === 'admin' ? 'admin@shroomify.in' : 'you@example.com'
                      }
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs"
                >
                  <span>
                    {role === 'admin' ? 'Sign in to Admin Console' : 'Sign in as Customer'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="pt-5 border-t border-stone-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 text-center mb-3">
                  Instant One-Click Demo Sign-In
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => quickLogin('aarav@shroomify.in', 'customer')}
                    className="text-left p-3 rounded-xl border border-stone-200 hover:border-emerald-400 hover:bg-stone-50 transition-all group"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-stone-900 group-hover:text-emerald-800">
                      <UserCheck className="h-3.5 w-3.5 text-emerald-700" /> Demo Customer
                    </div>
                    <p className="text-[11px] text-stone-500 mt-0.5 truncate">
                      aarav@shroomify.in
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => quickLogin('admin@shroomify.in', 'admin')}
                    className="text-left p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 hover:border-emerald-400 transition-all group"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> Demo Farm Admin
                    </div>
                    <p className="text-[11px] text-emerald-700 mt-0.5 truncate">
                      admin@shroomify.in
                    </p>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
