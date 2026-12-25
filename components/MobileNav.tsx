import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, ChefHat, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';

/** Routes where a persistent mobile tab bar would distract from the task. */
const HIDDEN_PREFIXES = ['/checkout'];

export const MobileNav: React.FC = () => {
  const { cart, wishlist } = useShop();
  const location = useLocation();

  if (HIDDEN_PREFIXES.some((prefix) => location.pathname.startsWith(prefix))) {
    return null;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const links = [
    { to: '/', label: 'Home', icon: Home, badge: 0 },
    { to: '/products', label: 'Shop', icon: ShoppingBag, badge: 0 },
    { to: '/recipes', label: 'Recipes', icon: ChefHat, badge: 0 },
    { to: '/wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length },
    { to: '/cart', label: 'Cart', icon: ShoppingCart, badge: totalItems },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/products') {
      return location.pathname === '/products' || location.pathname.startsWith('/product/');
    }
    return location.pathname === path;
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.07)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 max-w-md mx-auto h-16">
        {links.map((link) => {
          const active = isActive(link.to);
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 ${
                active ? 'text-emerald-700' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-nav-active"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-emerald-600"
                />
              )}
              <span className="relative">
                <Icon
                  className={`h-5 w-5 ${active ? 'stroke-[2.25]' : ''} ${
                    link.label === 'Wishlist' && active ? 'fill-rose-100 text-rose-600' : ''
                  }`}
                />
                {link.badge > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded-full text-[9px] font-bold flex items-center justify-center ring-2 ring-white ${
                      link.label === 'Wishlist'
                        ? 'bg-rose-500 text-white'
                        : 'bg-emerald-700 text-white'
                    }`}
                  >
                    {link.badge > 99 ? '99+' : link.badge}
                  </span>
                )}
              </span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
