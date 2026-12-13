import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ShieldCheck, UserCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const { login } = useShop();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email, isAdmin ? 'admin' : 'customer');
      navigate(isAdmin ? '/admin' : '/dashboard');
    }
  };

  const quickLogin = (demoEmail: string, admin: boolean) => {
    login(demoEmail, admin ? 'admin' : 'customer');
    navigate(admin ? '/admin' : '/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center bg-stone-50 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <Leaf className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-stone-900">Welcome to Shroomify</h2>
          <p className="mt-1.5 text-sm text-stone-600">
            Demo sign-in: enter any email or pick a quick preset below.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label htmlFor="email-address" className="block text-sm font-medium text-stone-700 mb-1.5">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="block w-full px-3.5 py-2.5 border border-stone-300 rounded-xl text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label className="flex items-center gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
            <input
              id="admin-check"
              name="admin-check"
              type="checkbox"
              className="h-4 w-4 text-emerald-700 focus:ring-emerald-600 border-stone-300 rounded"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
            />
            <span className="text-sm text-stone-800 font-medium">
              Log in as Farm Admin (Demo Mode)
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs"
          >
            Sign in
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 text-center mb-3">
            One-Click Demo Accounts
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => quickLogin('aarav@shroomify.in', false)}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <UserCheck className="h-3.5 w-3.5 text-emerald-700" /> Customer
            </button>
            <button
              type="button"
              onClick={() => quickLogin('admin@shroomify.in', true)}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50/50 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> Farm Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
