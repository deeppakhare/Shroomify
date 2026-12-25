# Shroomify India

## Live Link :- https://shroomify-rho.vercel.app/

A farm-to-table **Oyster Mushroom e-commerce storefront** built with React 19, TypeScript, Vite, and Tailwind CSS v4. Designed around an urban vertical farm in Hinjewadi, Pune, the application covers discovery, checkout, order tracking, reviews, subscriptions, content, and an admin console — all persisted client-side in `localStorage`.

---

## Key Features

### Storefront & Shopping Experience
- **Landing Page (`/`)**: Hero banner, trust certifications, farm-to-table benefits, featured products, category & sale quick links, and a **Recently Viewed** rail that appears once a shopper has browsing history.
- **Shop (`/products`)**: URL-synced discovery — search (`q`), category, price bucket, sort, grid/list view, in-stock, on-sale and saved-wishlist toggles all live in query params so filtered views are shareable and survive refresh/back navigation. Includes active filter chips, counts, and a responsive search box with instant filtering and debounced URL writes.
- **Search Autocomplete**: Keyboard-accessible combobox in the header search with product thumbnails, top-rated "Popular right now" suggestions when empty, and Arrow/Enter/Escape support.
- **Product Cards & Quick View**: Shared `ProductCard` (grid + list variants) with fractional star ratings, MRP strike-through, discount %, low-stock and out-of-stock states, wishlist heart, and live quantity stepper. The quick view modal supports keyboard dismissal, stock-capped quantities, and add-to-cart.
- **Product Details (`/product/:id`)**: Tabbed Description, Specifications and **Reviews**; MRP/savings/discount pricing; share & wishlist actions; AI Chef recipe inspiration with curated offline fallbacks; complementary recommendations; recently viewed rail; sticky mobile buy bar.
- **Richer Reviews**: Rating summary with interactive star-distribution histogram, star filter, "with photos" filter, sort (recent/highest/lowest/most helpful), verified-purchase badges, reviewer initials and dates, helpful votes persisted locally, and a validated review form (min length, 1 MB image limit, interactive star picker, preview).
- **Tasteful Recommendations**: Category-complement scoring feeds a shared `ProductRecommendations` rail using live catalog data on product pages and in the cart.
- **Wishlist (`/wishlist`)**: Dedicated saved-items page with total savings callout, add-all-in-stock-to-cart, clear wishlist, and navbar heart links with live counts (desktop, mobile bar, mobile menu, bottom tab bar).
- **Cart & Checkout (`/cart`, `/checkout`)**: Cart page with notices for reconciled items (price/stock changes), promo codes (`FRESH10`, `GROW15`, `SHROOM50`), cross-sell recommendations, saved checkout details, pincode serviceability checks, delivery slots, demo payment options (`UPI`, `Card`, `COD`), and stock re-validation before placing an order.
- **Order Confirmation (`/order/:id`)**: Printable receipt, 5-stage harvest tracking stepper, delivery details, payment summary, and guest sign-in prompt.

### Customer & Admin Portals
- **Demo Authentication (`/login`)**: Email-based demo login with optional **Admin Mode** toggle.
- **Customer Dashboard (`/dashboard`)**: Order history with fulfillment stepper, one-click **Reorder**, review modal with photo upload, saved wishlist tab, and subscription controls (pause/resume, skip delivery, cancel).
- **Farm Admin Panel (`/admin`)**: Role-gated console with KPI overview, category stock health, inventory CRUD with live preview and stock adjustments, order search/status management, and Markdown blog publishing with live preview.

### Content, Learning, Subscriptions & B2B
- **Chef Recipes Hub (`/recipes`)**: Searchable, category-filterable recipes with one-click ingredient add-to-cart.
- **DIY Grow Kit Guide (`/grow-guide`)**: Interactive 14-day timeline, home-spot readiness checklist, troubleshooting FAQs, and AI grow coach.
- **Virtual Farm Tour (`/farm-tour`)**: 4-stage vertical farm walkthrough, sustainability metrics, and weekend visit booking.
- **Nutrition & Benefits (`/nutrition`)**: Serving calculator and bioactive compound breakdown.
- **Mushroom Life Blog (`/blog`)**: Category-filterable Markdown articles with reader modal and saved posts.
- **Subscriptions (`/subscription`)**: Weekly and monthly mushroom plans.
- **B2B / Bulk Inquiry (`/bulk`)**: Wholesale inquiry form with optional GSTIN.
- **Information & Legal (`/about`, `/contact`, `/legal`)**: Farm story, contact/FAQ accordion, and policies.

### Platform & Experience Polish
- **Resilience**: Route-level code splitting (Home eager, all other pages lazy with skeleton fallback), an `ErrorBoundary` around routed content that resets on navigation, and a dedicated 404 page with helpful links and popular picks.
- **SEO & Sharing**: `usePageMeta` keeps titles, descriptions, robots, Open Graph and Twitter cards in sync per page; product pages inject JSON-LD `Product` structured data with offers and aggregate ratings. Transactional/account pages are marked `noindex`.
- **Mobile Navigation**: Fixed five-tab bottom bar (Home, Shop, Recipes, Wishlist, Cart) with live badges, scroll-triggered Back-to-Top button, and layout offsets so sticky buy bars sit above the tabs.
- **Accessibility**: Skip-to-content link, focus moved to the main landmark on route change, visible focus rings, ARIA labels/roles on comboboxes, modals and toggles, and `prefers-reduced-motion` support via CSS and Motion's `MotionConfig`.
- **Installability**: Web app manifest, theme color, Apple web-app metadata and SVG favicon.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19, TypeScript (~5.8) |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Routing** | React Router v7 (`HashRouter`) |
| **Animations** | Motion (`motion/react`) |
| **Icons & Content** | `lucide-react`, `react-markdown` |
| **AI SDK** | `@google/genai` (configured for Gemini API, with curated offline fallbacks) |

---

## Project Structure

```text
Shroomify.com/
├── components/
│   ├── BackToTop.tsx          # Scroll-triggered back-to-top button
│   ├── CartDrawer.tsx         # Slide-over mini cart with focus trap + scroll lock
│   ├── ErrorBoundary.tsx      # Route error recovery screen
│   ├── MobileNav.tsx          # Fixed mobile bottom tab bar
│   ├── Navbar.tsx             # Sticky header, Explore dropdown, search, wishlist & cart
│   ├── OrderStatusStepper.tsx # 5-stage harvest fulfillment stepper
│   ├── ProductCard.tsx        # Shared grid/list product card with cart stepper
│   ├── ProductRecommendations.tsx # Cross-sell rail using recommendation scoring
│   ├── ProductReviews.tsx     # Histogram, filters, verified badges, helpful votes, form
│   ├── QuickViewModal.tsx     # Accessible quick-view dialog
│   ├── RecentlyViewed.tsx     # Browsing-history product rail
│   ├── SearchBox.tsx          # Accessible autocomplete search combobox
│   ├── SmartImage.tsx         # Responsive Unsplash image helper
│   ├── StarRating.tsx         # Fractional star display
│   ├── Toast.tsx              # Animated toast notifications
│   └── PageLoader.tsx         # Suspense skeleton fallback
├── context/
│   └── ShopContext.tsx        # localStorage state: products, cart, wishlist, recently viewed, orders, reviews, subscriptions, blogs, promos, toasts
├── pages/
│   ├── Admin.tsx              # Admin analytics, inventory, orders & blog console
│   ├── Blog.tsx               # Markdown blog listing + reader modal
│   ├── Cart.tsx               # Cart with promo codes, notices & recommendations
│   ├── Checkout.tsx           # Address, slot, pincode check & demo payment
│   ├── Dashboard.tsx          # Orders, reorder, review modal, wishlist, subscriptions
│   ├── FarmTour.tsx           # Farm pipeline & visit booking
│   ├── GrowGuide.tsx          # 14-day grow timeline & AI coach
│   ├── Home.tsx               # Hero, benefits, featured & recently viewed
│   ├── Login.tsx              # Demo customer/admin sign-in
│   ├── NotFound.tsx           # 404 page with popular picks
│   ├── Nutrition.tsx          # Nutrition calculator & benefits
│   ├── OrderConfirmation.tsx  # Receipt, tracking & delivery summary
│   ├── ProductDetails.tsx     # PDP with pricing, tabs, recommendations & sticky CTA
│   ├── Recipes.tsx            # Recipe hub with ingredient add-to-cart
│   ├── Shop.tsx               # URL-synced catalog filters, sort & search
│   ├── StaticPages.tsx        # About, Contact/FAQ, Subscription, Bulk & Legal
│   └── Wishlist.tsx           # Saved items, savings & add-all-to-cart
├── utils/
│   ├── delivery.ts            # Pincode serviceability & delivery slots
│   ├── pricing.ts             # MRP/discount pricing and INR formatting
│   ├── recommendations.ts     # Lightweight recommendation scoring
│   └── seo.ts                 # usePageMeta hook (title, OG, JSON-LD)
├── services/
│   └── geminiService.ts       # Gemini AI recipe & grow-coach helpers with fallbacks
├── public/
│   ├── favicon.svg
│   └── manifest.webmanifest
├── App.tsx                    # Routes, animated transitions, layout shell, skip link
├── constants.ts               # Seed catalog (with MRPs + reviews), blogs, recipes, promos
├── index.css                  # Tailwind v4 entry, theme tokens, focus & reduced-motion rules
├── index.html                 # HTML shell, fonts, hero preload, default social meta
├── index.tsx                  # React root mount
└── vite.config.ts             # Vite config (port 3000, @/ alias, GEMINI_API_KEY mapping)
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Installation

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional):**
   Create a `.env.local` file in the project root if you plan to connect the Gemini API:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   > `vite.config.ts` loads `GEMINI_API_KEY` from `.env*` files and exposes it to the app as `process.env.GEMINI_API_KEY` and `process.env.API_KEY`.

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000` (bound to `0.0.0.0:3000`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on port `3000`. |
| `npm run build` | Bundles the application for production into `dist/`. |
| `npm run typecheck` | Runs `tsc --noEmit` without emitting files. |
| `npm run preview` | Serves the production build locally for preview. |

---

## Demo Walkthrough & Notes

- **Customer Flow**: Sign in at `/login` with any email (or check out as a guest), browse `/products`, try search autocomplete and filters, save items to your wishlist, add to cart, and complete `/checkout`. Track, reorder, review and manage subscriptions from `/dashboard`.
- **Admin Flow**: On `/login`, check **Log in as Admin (Demo Mode)** to open `/admin` from the user menu.
- **Prototype Scope**: Catalog changes, cart, promo codes, wishlist, browsing history, helpful review votes, orders, reviews, subscriptions, and blog posts are persisted locally in `localStorage` via `ShopContext`. **Reset Demo Data** on the Dashboard and Admin Panel restores the seed catalog and clears session state. Payment processing, delivery booking and order emails are simulated on the client.
