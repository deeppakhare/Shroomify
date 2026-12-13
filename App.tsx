import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Leaf, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';
import { Blog } from './pages/Blog';
import { Recipes } from './pages/Recipes';
import { GrowGuide } from './pages/GrowGuide';
import { FarmTour } from './pages/FarmTour';
import { Nutrition } from './pages/Nutrition';
import { About, Contact, Subscription, BulkInquiry, Legal } from './pages/StaticPages';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 mt-auto">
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
        <Route path="/products" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/grow-guide" element={<GrowGuide />} />
        <Route path="/farm-tour" element={<FarmTour />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/bulk" element={<BulkInquiry />} />
        <Route path="/legal" element={<Legal />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-stone-50">
          <Navbar />
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          <Footer />
          <ToastContainer />
        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;
