# Shroomify India

## Live Link :- https://shroomify-rho.vercel.app/

A farm-to-table **Oyster Mushroom e-commerce web application** built with React, TypeScript, Vite, and Tailwind CSS. Designed around an urban vertical farm in Hinjewadi, Pune, the application provides a full storefront experience—from browsing fresh harvests and DIY grow kits to checkout, order tracking, Markdown blogging, and an admin management panel.

---

## Key Features

### Storefront & Shopping Experience
- **Landing Page (`/`)**: Hero banner, trust certifications bar (FSSAI Certified, 100% Organic, Chemical Free, Hydroponic), farm-to-table benefits, and featured products with low-stock indicators.
- **Filterable Shop (`/products`)**: Filter products by category (`Fresh`, `Dried`, `Kits`, `Pantry`, `Health`) and stock availability (`In Stock Only`), with animated grid transitions and quick add-to-cart actions.
- **Product Details (`/product/:id`)**: Tabbed product view covering **Description & Nutrition**, **Specifications** (harvest schedule, shelf life, storage instructions), and **Customer Reviews**, alongside an AI Recipe inspiration section.
- **Cart & Checkout (`/cart`, `/checkout`)**: Order summary with item removal, delivery address entry (Pune), delivery time-slot selection, and payment options (`UPI`, `Credit / Debit Card`, `Cash on Delivery`). Placing an order automatically deducts product stock.

### Customer & Admin Portals
- **Demo Authentication (`/login`)**: Email-based demo login with an optional **Admin Mode** toggle for testing role-based routes.
- **Customer Dashboard (`/dashboard`)**: View order history with a 5-stage fulfillment stepper (`Received` → `Harvested` → `Packed` → `Shipped` → `Delivered`), one-click **Reorder**, and a **Rate & Review** modal supporting star ratings and optional image uploads.
- **Farm Admin Panel (`/admin`)**: Role-gated operations console with KPI cards and 4 tabs:
  - **Overview & Analytics**: Category stock health bars, order fulfillment pipeline counts, and a 1-click restock queue for low-stock SKUs.
  - **Inventory**: Search/filter products, add or edit SKUs with live preview, adjust stock (`±10`), and delete products with inline confirmation.
  - **Orders**: Filter by status or search ID/address, update fulfillment stages, or advance orders with 1-click stage buttons.
  - **Blog & Content**: Publish Markdown posts with a live preview toggle and manage/delete published articles.

### Content, Learning, Subscriptions & B2B
- **Chef Recipes Hub (`/recipes`)**: Searchable and filterable oyster mushroom recipes with step-by-step methods and one-click **Add Ingredient** to cart.
- **DIY Grow Kit Guide (`/grow-guide`)**: Interactive 14-day cultivation timeline, home-spot readiness checklist, and troubleshooting FAQs.
- **Virtual Farm Tour (`/farm-tour`)**: Interactive 4-stage Pune vertical farming pipeline, sustainability impact metrics, and a weekend farm visit booking form.
- **Nutrition & Benefits (`/nutrition`)**: Interactive serving nutrition calculator, bioactive compound breakdown, and nutrition-focused product picks.
- **Mushroom Life Blog (`/blog`)**: Category-filterable articles rendered with `react-markdown` in a reader modal across `Health`, `Recipes`, and `Farming`.
- **Subscriptions (`/subscription`)**: Weekly (*The Weekend Chef*) and Monthly (*Monthly Health Pack*) recurring mushroom plans.
- **B2B / Bulk Inquiry (`/bulk`)**: Wholesale inquiry form for restaurants, hotels, and retailers (with optional GSTIN).
- **Information & Legal (`/about`, `/contact`, `/legal`)**: Farm story and certifications, Pune farm location map and FAQ accordion, plus Privacy, Terms, and Refund policies.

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
| **AI SDK** | `@google/genai` (configured for Gemini API) |

---

## Project Structure

```text
Shroomify.com/
├── components/
│   ├── Navbar.tsx          # Sticky navigation bar, Explore dropdown, cart badge & mobile drawer
│   └── Toast.tsx           # Animated toast notifications
├── context/
│   └── ShopContext.tsx     # localStorage-persisted state for products, cart, promos, wishlist, subscriptions, orders & blogs
├── services/
│   └── geminiService.ts    # Gemini AI recipe & grow-coach helpers with curated offline fallbacks
├── pages/
│   ├── Admin.tsx           # Admin analytics, inventory CRUD, order fulfillment & blog management console
│   ├── Blog.tsx            # Markdown-powered blog listing with category filters & reader modal
│   ├── Cart.tsx            # Shopping cart with quantity controls & order summary
│   ├── Checkout.tsx        # Address, delivery slot & payment checkout flow
│   ├── Dashboard.tsx       # Customer order tracking, reorder & review modal
│   ├── FarmTour.tsx        # Interactive 4-stage vertical farm pipeline & visit booking
│   ├── GrowGuide.tsx       # 14-day DIY grow kit cultivation timeline & readiness check
│   ├── Home.tsx            # Landing page with hero, certifications & featured items
│   ├── Login.tsx           # Demo customer/admin sign-in page
│   ├── Nutrition.tsx       # Interactive serving nutrition calculator & bioactive benefits
│   ├── ProductDetails.tsx  # Product specs, reviews & recipe inspiration card
│   ├── Recipes.tsx         # Searchable oyster mushroom recipes with 1-click ingredient add
│   ├── Shop.tsx            # Catalog with search, sorting, category & stock filters
│   └── StaticPages.tsx     # About, Contact/FAQ, Subscription, Bulk/B2B & Legal pages
├── App.tsx                 # HashRouter routes, animated transitions & Footer
├── constants.ts            # Initial seed data for products, subscription plans & blog posts
├── index.css               # Tailwind CSS v4 entry & theme font tokens
├── index.html              # HTML shell & Google Fonts (Inter)
├── index.tsx               # React root mount
├── metadata.json           # App metadata
├── package.json            # Dependencies & npm scripts
├── tsconfig.json           # TypeScript configuration
├── types.ts                # Shared TypeScript interfaces
└── vite.config.ts          # Vite configuration (port 3000, @/ alias, GEMINI_API_KEY env mapping)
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
| `npm run preview` | Serves the production build locally for preview. |

---

## Demo Walkthrough & Notes

- **Customer Flow**: Visit `/login` and enter any email address to sign in as a customer. Browse `/products`, add items to the cart, complete `/checkout`, and track or review your orders on `/dashboard`.
- **Admin Flow**: On `/login`, check **Log in as Admin (Demo Mode)** before signing in to access `/admin` from the user menu.
- **Prototype Scope**: Catalog changes, cart, promo codes, wishlist, orders, subscriptions, reviews, and blog posts are persisted locally in `localStorage` via `ShopContext` (with a one-click **Reset Demo Data** action on the Dashboard and Admin Panel). Payment processing and delivery slot booking are simulated on the client, and the recipe inspiration card in `pages/ProductDetails.tsx` serves curated recipes offline.
