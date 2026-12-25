import React, { lazy, Suspense, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Leaf, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MobileNav } from './components/MobileNav';
import { BackToTop } from './components/BackToTop';
import { PageLoader } from './components/PageLoader';
import { ToastContainer } from './components/Toast';
import { Home } from './pages/Home';

// Route-level code splitting: Home stays eager for the fastest first paint,
// every other page is loaded on demand with a skeleton fallback.
const Shop = lazy(() => import('./pages/Shop').then((m) => ({ default: m.Shop })));
const ProductDetails = lazy(() =>
  import('./pages/ProductDetails').then((m) => ({ default: m.ProductDetails }))
);
const Wishlist = lazy(() => import('./pages/Wishlist').then((m) => ({ default: m.Wishlist })));
const Cart = lazy(() => import('./pages/Cart').then((m) => ({ default: m.Cart })));
const Checkout = lazy(() => import('./pages/Checkout').then((m) => ({ default: m.Checkout })));
const OrderConfirmation = lazy(() =>
  import('./pages/OrderConfirmation').then((m) => ({ default: m.OrderConfirmation }))
);
const Login = lazy(() => import('./pages/Login').then((m) => ({ default: m.Login })));
const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const Admin = lazy(() => import('./pages/Admin').then((m) => ({ default: m.Admin })));
const Blog = lazy(() => import('./pages/Blog').then((m) => ({ default: m.Blog })));
const Recipes = lazy(() => import('./pages/Recipes').then((m) => ({ default: m.Recipes })));
const GrowGuide = lazy(() => import('./pages/GrowGuide').then((m) => ({ default: m.GrowGuide })));
const FarmTour = lazy(() => import('./pages/FarmTour').then((m) => ({ default: m.FarmTour })));
const Nutrition = lazy(() => import('./pages/Nutrition').then((m) => ({ default: m.Nutrition })));
const About = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.Contact })));
const Subscription = lazy(() =>
  import('./pages/StaticPages').then((m) => ({ default: m.Subscription }))
);
const BulkInquiry = lazy(() =>
  import('./pages/StaticPages').then((m) => ({ default: m.BulkInquiry }))
);
const Legal = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.Legal })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

const withSuspense = (element: React.ReactNode) => (
  <Suspense fallback={<PageLoader />}>{element}</Suspense>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    // Instant jump on navigation (smooth-scroll on route change feels laggy).
    window.scrollTo(0, 0);
    // Move keyboard / screen-reader focus to the new page's main landmark.
    const frame = window.requestAnimationFrame(() => {
      const main = document.getElementById('main-content');
      if (main) main.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
};

const SkipLink = () => (
  <a
    href="#main-content"
    onClick={(event) => {
      // HashRouter owns the URL hash, so focus the landmark without changing it.
      event.preventDefault();
      const main = document.getElementById('main-content');
      if (main) {
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: 'start' });
      }
    }}
    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-emerald-700 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300"
  >
    Skip to main content
  </a>
);

const Footer = () => (
  <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 mt-auto pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <div className="flex items-center gap-2 text-white mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-900/70 border border-emerald-700/50 flex items-center justify-center text-emerald-400">
            <Leaf className="h-4 w-4" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">Shroomify India</span>
        </div>
        <p className="text-stone-400 text-sm leading-relaxed">
          Cultivating health and sustainability through daily-harvested, pesticide-free oyster mushrooms grown vertically in Pune.
        </p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-xs border border-stone-700 bg-stone-900 px-3 py-1.5 rounded-full text-stone-300">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          FSSAI Lic No. 1234567890
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Shop &amp; Learn</h4>
        <ul className="space-y-2.5 text-sm text-stone-400">
          <li><Link to="/products" className="hover:text-emerald-400 transition-colors">Shop Mushrooms</Link></li>
          <li><Link to="/recipes" className="hover:text-emerald-400 transition-colors">Chef Recipes</Link></li>
          <li><Link to="/grow-guide" className="hover:text-emerald-400 transition-colors">DIY Grow Kit Guide</Link></li>
          <li><Link to="/nutrition" className="hover:text-emerald-400 transition-colors">Nutrition &amp; Benefits</Link></li>
          <li><Link to="/subscription" className="hover:text-emerald-400 transition-colors">Weekly Subscriptions</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Company</h4>
        <ul className="space-y-2.5 text-sm text-stone-400">
          <li><Link to="/farm-tour" className="hover:text-emerald-400 transition-colors">Virtual Farm Tour</Link></li>
          <li><Link to="/about" className="hover:text-emerald-400 transition-colors">Our Farm &amp; Story</Link></li>
          <li><Link to="/blog" className="hover:text-emerald-400 transition-colors">Mushroom Blog</Link></li>
          <li><Link to="/bulk" className="hover:text-emerald-400 transition-colors">B2B / Wholesale</Link></li>
          <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact &amp; FAQs</Link></li>
          <li><Link to="/legal" className="hover:text-emerald-400 transition-colors">Privacy, Terms &amp; Refunds</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Pune Farm</h4>
        <ul className="space-y-3 text-sm text-stone-400">
          <li className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Plot 42, Agro Park, Hinjewadi Phase 3, Pune, MH</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-emerald-400 flex-shrink-0" />
            <span>hello@shroomify.in</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 text-emerald-400 flex-shrink-0" />
            <span>+91 98765 43210</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-stone-500 text-xs">
        <p>&copy; {new Date().getFullYear()} Shroomify India. All rights reserved.</p>
        <p>Farm-to-Table Prototype • Harvested Daily at 5 AM</p>
      </div>
    </div>
  </footer>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={withSuspense(<Shop />)} />
        <Route path="/product/:id" element={withSuspense(<ProductDetails />)} />
        <Route path="/recipes" element={withSuspense(<Recipes />)} />
        <Route path="/grow-guide" element={withSuspense(<GrowGuide />)} />
        <Route path="/farm-tour" element={withSuspense(<FarmTour />)} />
        <Route path="/nutrition" element={withSuspense(<Nutrition />)} />
        <Route path="/cart" element={withSuspense(<Cart />)} />
        <Route path="/wishlist" element={withSuspense(<Wishlist />)} />
        <Route path="/checkout" element={withSuspense(<Checkout />)} />
        <Route path="/order/:id" element={withSuspense(<OrderConfirmation />)} />
        <Route path="/login" element={withSuspense(<Login />)} />
        <Route path="/dashboard" element={withSuspense(<Dashboard />)} />
        <Route path="/admin" element={withSuspense(<Admin />)} />
        <Route path="/blog" element={withSuspense(<Blog />)} />
        <Route path="/about" element={withSuspense(<About />)} />
        <Route path="/contact" element={withSuspense(<Contact />)} />
        <Route path="/subscription" element={withSuspense(<Subscription />)} />
        <Route path="/bulk" element={withSuspense(<BulkInquiry />)} />
        <Route path="/legal" element={withSuspense(<Legal />)} />
        <Route path="*" element={withSuspense(<NotFound />)} />
      </Routes>
    </AnimatePresence>
  );
};

const AppShell = () => {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col min-h-screen bg-stone-50">
        <SkipLink />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
          <ErrorBoundary resetKey={location.pathname}>
            <AnimatedRoutes />
          </ErrorBoundary>
        </main>
        <Footer />
        <CartDrawer />
        <MobileNav />
        <BackToTop />
        <ToastContainer />
      </div>
    </MotionConfig>
  );
};

function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <AppShell />
      </Router>
    </ShopProvider>
  );
}

export default App;
