import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Leaf, ChevronDown, LogOut, Package, ShieldCheck, Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Shop' },
  { path: '/recipes', label: 'Recipes' },
  { path: '/grow-guide', label: 'Grow Guide' },
  { path: '/subscription', label: 'Subscribe' },
  { path: '/bulk', label: 'B2B / Bulk' },
];

const EXPLORE_LINKS = [
  { path: '/farm-tour', label: 'Virtual Farm Tour' },
  { path: '/nutrition', label: 'Nutrition & Benefits' },
  { path: '/blog', label: 'Mushroom Life Blog' },
  { path: '/about', label: 'Our Story' },
  { path: '/contact', label: 'Contact & FAQs' },
];

export const Navbar: React.FC = () => {
  const { cart, user, logout, openCart, wishlist } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsExploreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (exploreRef.current && !exploreRef.current.contains(e.target as Node)) {
        setIsExploreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) =>
    location.pathname === path
      ? 'text-emerald-700 font-semibold'
      : 'text-stone-600 hover:text-emerald-700 transition-colors';

  const isExploreActive = EXPLORE_LINKS.some((l) => l.path === location.pathname);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Announcement Strip */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-1.5 px-4 text-center tracking-wide">
        Harvested at 5 AM in Pune • <span className="text-amber-300 font-medium">Free Same-Day Delivery</span> on all fresh orders
      </div>

      <nav className="bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Brand */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ rotate: 16 }}
                transition={{ type: 'spring', stiffness: 320 }}
                className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors"
              >
                <Leaf className="h-5 w-5" />
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xl tracking-tight text-stone-900 group-hover:text-emerald-800 transition-colors">
                  Shroomify
                </span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-700 font-semibold">
                  India
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-7">
              {NAV_LINKS.map((link) => (
                <Link key={link.path} to={link.path} className={`relative py-1 text-sm ${isActive(link.path)}`}>
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-emerald-600 rounded-full"
                    />
                  )}
                </Link>
              ))}

              {/* Explore Dropdown */}
              <div className="relative" ref={exploreRef}>
                <button
                  type="button"
                  onClick={() => setIsExploreOpen((prev) => !prev)}
                  aria-expanded={isExploreOpen}
                  className={`flex items-center gap-1 py-1 text-sm ${
                    isExploreActive ? 'text-emerald-700 font-semibold' : 'text-stone-600 hover:text-emerald-700'
                  } transition-colors`}
                >
                  <span>Explore</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${isExploreOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isExploreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-52 bg-white border border-stone-200 rounded-xl shadow-lg py-1.5 z-50"
                    >
                      {EXPLORE_LINKS.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`block px-3.5 py-2 text-sm ${
                            location.pathname === item.path
                              ? 'bg-emerald-50 text-emerald-800 font-semibold'
                              : 'text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-4">
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen((prev) => !prev)}
                    aria-expanded={isUserMenuOpen}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-100 text-sm font-medium text-stone-700 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-emerald-700 text-white text-xs flex items-center justify-center font-semibold uppercase">
                      {user.name.slice(0, 1)}
                    </span>
                    <span className="max-w-[110px] truncate">{user.name}</span>
                    <ChevronDown className={`h-3.5 w-3.5 text-stone-500 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-52 bg-white border border-stone-200 rounded-xl shadow-lg py-1.5 z-50"
                      >
                        <div className="px-3.5 py-2 border-b border-stone-100">
                          <p className="text-xs font-semibold text-stone-900 truncate">{user.name}</p>
                          <p className="text-xs text-stone-500 truncate">{user.email}</p>
                        </div>
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-2 px-3.5 py-2 text-sm text-stone-700 hover:bg-stone-50"
                        >
                          <Package className="h-4 w-4 text-stone-400" /> My Orders
                        </Link>
                        {user.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 px-3.5 py-2 text-sm text-emerald-700 font-medium hover:bg-emerald-50"
                          >
                            <ShieldCheck className="h-4 w-4" /> Admin Panel
                          </Link>
                        )}
                        <button
                          onClick={logout}
                          className="flex items-center gap-2 w-full text-left px-3.5 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-stone-100 mt-1"
                        >
                          <LogOut className="h-4 w-4" /> Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-stone-300 text-sm font-medium text-stone-700 hover:border-emerald-600 hover:text-emerald-700 transition-colors"
                >
                  <User className="h-4 w-4" /> Login
                </Link>
              )}

              <Link
                to="/wishlist"
                aria-label={`View wishlist with ${wishlist.length} saved ${
                  wishlist.length === 1 ? 'item' : 'items'
                }`}
                className="relative p-2 rounded-full bg-stone-100 hover:bg-rose-50 text-stone-700 hover:text-rose-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[11px] font-bold rounded-full h-5 min-w-5 px-1 flex items-center justify-center ring-2 ring-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openCart}
                aria-haspopup="dialog"
                aria-label={`Open cart with ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}
                className="relative p-2 rounded-full bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <ShoppingCart className="h-5 w-5" />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key={totalItems}
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[11px] font-bold rounded-full h-5 min-w-5 px-1 flex items-center justify-center ring-2 ring-white"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            {/* Mobile / Tablet Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                to="/wishlist"
                aria-label={`View wishlist with ${wishlist.length} saved ${
                  wishlist.length === 1 ? 'item' : 'items'
                }`}
                className="relative p-2 text-stone-700 hover:text-rose-600 transition-colors"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  openCart();
                }}
                aria-haspopup="dialog"
                aria-label={`Open cart with ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}
                className="relative p-2 text-stone-700 hover:text-emerald-700"
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle navigation menu"
                className="text-stone-700 hover:text-emerald-700 p-2 rounded-lg hover:bg-stone-100"
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-stone-200 overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-lg ${
                      location.pathname === link.path
                        ? 'bg-emerald-50 text-emerald-800 font-semibold'
                        : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-2 mt-2 border-t border-stone-100">
                  <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    Explore
                  </p>
                  {EXPLORE_LINKS.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`block px-3 py-2 text-sm font-medium rounded-lg ${
                        location.pathname === link.path
                          ? 'bg-emerald-50 text-emerald-800 font-semibold'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="pt-2 mt-2 border-t border-stone-100">
                  <Link
                    to="/wishlist"
                    className={`flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg ${
                      location.pathname === '/wishlist'
                        ? 'bg-rose-50 text-rose-700 font-semibold'
                        : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Heart className="h-4 w-4 text-rose-500" /> Wishlist
                    </span>
                    <span className="text-[11px] font-bold bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full">
                      {wishlist.length}
                    </span>
                  </Link>
                </div>

                <div className="pt-2 mt-2 border-t border-stone-100 space-y-1">
                  {user ? (
                    <>
                      <Link
                        to="/dashboard"
                        className="block px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 rounded-lg"
                      >
                        My Dashboard ({user.name})
                      </Link>
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="block px-3 py-2.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50 rounded-lg"
                        >
                          Admin Panel
                        </Link>
                      )}
                      <button
                        onClick={logout}
                        className="w-full text-left px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="block px-3 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
