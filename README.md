# Shroomify India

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
- **Farm Admin Panel (`/admin`)**: Role-gated dashboard with tabs to:
  - **Manage Inventory**: Add new products to the catalog and adjust stock levels (`+10` / `-10`).
  - **Manage Orders**: Inspect incoming customer orders, delivery slots, and totals.
  - **Manage Blog**: Publish new Markdown-formatted articles.

### Content, Subscriptions & B2B
- **Mushroom Life Blog (`/blog`)**: Expandable articles rendered with `react-markdown` across `Health`, `Recipes`, and `Farming` categories.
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
│   └── Navbar.tsx          # Sticky navigation bar, active route indicator, cart badge & mobile menu
├── context/
│   └── ShopContext.tsx     # In-memory state for products, cart, auth, orders, reviews & blogs
├── pages/
│   ├── Admin.tsx           # Admin inventory, order overview & blog publishing panel
│   ├── Blog.tsx            # Markdown-powered blog listing
│   ├── Cart.tsx            # Shopping cart & order summary
│   ├── Checkout.tsx        # Address, delivery slot & payment checkout flow
│   ├── Dashboard.tsx       # Customer order tracking, reorder & review modal
│   ├── Home.tsx            # Landing page with hero, certifications & featured items
│   ├── Login.tsx           # Demo customer/admin sign-in page
│   ├── ProductDetails.tsx  # Product specs, reviews & recipe inspiration card
│   ├── Shop.tsx            # Catalog with category & stock filters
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
- **Prototype Scope**: Application state (cart, orders, stock changes, new products, reviews, and blog posts) is stored in memory via `ShopContext` and resets on page reload. Payment processing and delivery slot booking are simulated on the client, and the AI recipe generator hook in `pages/ProductDetails.tsx` is currently a UI placeholder awaiting a backend/service implementation.
