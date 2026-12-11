# Velora Store

A fashion e-commerce storefront built with React 19, TypeScript, and Redux Toolkit, paired with a `json-server-auth` mock REST API. The API runs locally at `http://localhost:5005` and can also be deployed as a Vercel Serverless Function, where the read-only `db.json` is mirrored to `/tmp` per cold start. The project implements end-to-end catalog browsing, cart normalization, user-scoped wishlists, form validation, authentication, and order history tracking.

---

## Features

- **Storefront & Catalog**
  - Home page with an editorial hero banner, category grid, featured products (`_limit=8`), and value propositions (`src/pages/Home.tsx`).
  - Category browsing (`/categories`) and category-filtered product listings (`/products/:prefix`) guarded by a React Router `loader` that validates alphabetic category prefixes.
  - Brand story page (`/about-us`).
- **Shopping Cart**
  - Normalized cart state (`items: { [id: number]: number }`) for `O(1)` quantity lookups.
  - Per-product `max` stock enforcement, `300ms` click debouncing on add-to-cart actions, live subtotal calculation, and `localStorage` persistence via `redux-persist`.
- **Wishlist**
  - User-scoped wishlist synced with the mock API via a `GET -> POST / DELETE` toggle flow (`actLikeToggle`).
  - Per-card loading spinners with double-click protection, guest modal gate prompting sign-in, and two-step product hydration (`ProductIds` vs `productsFullInfo`).
- **Authentication & Form Validation**
  - Registration (`/register`) and login (`/login`) flows powered by `react-hook-form`, `zod`, and `@hookform/resolvers`.
  - Reusable generic `<Input<TFieldValues>>` component and real-time email availability checking on `onBlur` (`useCheckEmailAvailability`) with last-checked email caching.
- **Account Dashboard & Orders**
  - Route-guarded `/profile` shell (`ProtectedRoute` + `ProfileLayout`) with `Account Info` (`/profile`) and `My Orders` (`/profile/orders`).
  - Order placement from the cart subtotal (`actPlaceOrder`) and an itemized `Product Details` modal inside `My Orders`.
- **Loading & Error UX**
  - An inline, CSS-only boot splash in `index.html` paints before the JavaScript bundle and fades into a matching React loader after the first commit, so the first screen is never blank.
  - Route-level code splitting with `React.lazy` and `Suspense` (`PageSuspenseFallback`, a branded CSS loader shared with `PersistGate`).
  - Custom SVG skeleton loaders (`CategorySkeleton`, `ProductSkeleton`, `CartSkeleton`, `TableSkeleton`) built with `react-content-loader`.
  - Lottie state animations (`loading`, `empty`, `error`, `notFound`, `success`) and a lazy-loaded React Router `errorElement` boundary (`Error.tsx`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend Core** | React `19.3`, TypeScript `~6.0`, Vite `8.3`, `vite-tsconfig-paths`, `vite-plugin-svgr` |
| **State & Persistence** | Redux Toolkit `2.14`, React-Redux `9.3`, `redux-persist` `6.0`, Axios `1.21` |
| **Routing & Forms** | React Router DOM `7.18`, React Hook Form `7.92`, Zod `4.6`, `@hookform/resolvers` `7.0` |
| **Styling & UI** | CSS Modules, Bootstrap `5.3`, React-Bootstrap `2.10`, `lucide-react` `1.89`, `react-content-loader` `7.1`, `lottie-react` `3.1`, Framer Motion `15.0` |
| **Mock Backend** | `json-server` `0.17.4`, `json-server-auth` `2.1.0` |
| **Deployment** | Vercel (SPA frontend + serverless API, read-only DB mirrored to `/tmp`) |

---

## Architecture & Engineering Decisions

- **Feature-Sliced Redux Store & Selective Persistence (`src/store/index.ts`):**
  Six independent slices (`auth`, `categories`, `products`, `cart`, `wishlist`, `orders`). `redux-persist` whitelists only `auth` (`user`, `accessToken`) and `cart` (`items`) so full product objects are never duplicated in `localStorage`.
- **Memoization & Re-render Isolation:**
  Uses `createSelector` (`getCartTotalQuantitySelector`) for derived cart counts, `React.memo` + `useCallback` across `CartItemList`, `Product`, and `Heading`, and isolated Redux subscriptions inside `HeaderLeftBar`.
- **Custom Hooks & Separation of Concerns (`src/hooks/`):**
  Data fetching, derived state, and cleanup side effects live in dedicated hooks (`useCart`, `useCategories`, `useProducts`, `useFeaturedProducts`, `useWishlist`, `useOrders`, `useLogin`, `useRegister`, `useCheckEmailAvailability`), keeping page components focused on layout and rendering.
- **Network Resilience & Type Safety:**
  Centralized `axiosErrorHandler` that always normalizes API errors to a readable string, custom type guards (`isString`), client-side category caching (`if (records.length > 0) return`), state cleanup on unmount (`cleanUpProductsRecords`, `cleanWishlistProductsFullInfo`, `resetOrderStatus`), and `AbortSignal` request cancellation. Aborted requests are ignored by every slice so navigation never surfaces a false error, and TypeScript runs in `strict` mode in both the app and node configs.
- **Session-Scoped API Access (`services/axios-global.ts`, `ecommerce-back/server.js`):**
  An Axios interceptor attaches the persisted `accessToken` to every request and clears the session on `401`. The mock API applies json-server-auth guards, so wishlist and order reads/writes are limited to the JWT owner, catalog data is read-only, and the public `/check-email` route answers availability without exposing the protected `users` collection.
- **Serverless-Ready API (`ecommerce-back/server.js`, `api/index.js`, `vercel.json`):**
  `server.js` exports the configured Express app and only calls `server.listen(...)` when executed directly (`require.main === module`), so `npm start` still works locally while Vercel invokes the exported handler. When `process.env.VERCEL` is set, the read-only `db.json` is copied once to `/tmp/db.json` and that path is handed to `jsonServer.router(...)`; locally the router reads `__dirname/db.json`. `api/index.js` re-exports the app for Vercel, and `vercel.json` rewrites every request to `/api`.
- **Boot Hand-off & Perceived Performance (`index.html`, `src/main.tsx`):**
  A static splash with inline critical styles renders before React and hands off to the same Velora loader used by `PersistGate` and `Suspense`, then fades out after the first commit. The error page is lazy-loaded so the Lottie player stays out of the entry chunk.
- **Motion & Micro-interactions (`src/utilities/motion.ts`):**
  `MotionConfig reducedMotion="user"` respects the operating system's motion preference. The UI uses only declarative basics — a short route fade in `MainLayout`, `whileInView` reveals on Home sections and the Footer, `whileHover`/`whileTap` on product and category cards, a staggered fade for cart items, and a spring pop on the checkout modal icon. No scroll-linked, layout, drag, or exit animations are used.
- **Reusable Generic Components:**
  `<GridList<T>>` combines TypeScript generics, `keyExtractor`, and render props (`renderItem`) across categories, products, and wishlist grids; `<Input<TFieldValue>>` constrains `name` with `Path<TFieldValue>` and preserves `react-hook-form`'s `onBlur`.
- **Scoped Styling:**
  CSS Modules (`*.module.css`) paired with design tokens in `src/styles/global.css`, keeping component styling isolated with zero inline `style` attributes in application views.

---

## Project Structure

```text
velora-store/
├── ecommerce-back/
│   ├── api/
│   │   └── index.js             # Vercel serverless entry: exports server.js
│   ├── db.json                  # Seed data (categories, products, users, wishlist, orders)
│   ├── server.js                # json-server-auth + route guards; exports the app
│   ├── vercel.json              # Rewrites all requests to /api
│   └── package.json             # Starts the mock API with node server.js
└── ecommerce-front/
    ├── .env.example             # VITE_API_URL (defaults to localhost:5005)
    ├── index.html               # Google Fonts (Outfit & Plus Jakarta Sans)
    ├── package.json
    ├── vercel.json              # SPA rewrite to /index.html
    └── src/
        ├── assets/              # Lottie JSON animations & SVG icons
        ├── components/
        │   ├── Auth/            # ProtectedRoute guard
        │   ├── common/          # Header, Footer, Heading, GridList
        │   ├── ecommerce/       # Category, Product, ProductInfo, CartItem, CartItemList, CartSubtotalPrice
        │   ├── feedback/        # Loading, LottieHandler, PageSuspenseFallback, skeletons
        │   └── forms/           # Generic Input component
        ├── data/                # Static storefront copy & value propositions
        ├── hooks/               # Custom data & form hooks
        ├── layouts/             # MainLayout & ProfileLayout
        ├── pages/               # Home, Categories, Products, Cart, Wishlist, Login, Register, Account, Orders, AboutUs, Error
        ├── routes/              # AppRouter (lazy routes, loaders, protected routes)
        ├── services/            # Global Axios baseURL configuration
        ├── store/               # auth, categories, products, cart, wishlist, orders slices & thunks
        ├── styles/              # global.css design tokens
        ├── types/               # Shared TypeScript types & type guards
        ├── utilities/           # axiosErrorHandler
        └── validations/         # Zod signInSchema & signUpSchema
```

---

## Mock API Endpoints (`json-server-auth`)

All frontend requests use relative paths built on `axios.defaults.baseURL`, which is set from `VITE_API_URL` (falling back to `http://localhost:5005`) in `ecommerce-front/src/services/axios-global.ts`, with any trailing slash removed. An Axios request interceptor attaches `Authorization: Bearer <accessToken>` to every call, so private endpoints are scoped to the signed-in user; a `401` clears the persisted session.

| Method | Endpoint | Access | Usage |
| --- | --- | --- | --- |
| `GET` | `/categories` | Public | Fetch all store categories |
| `GET` | `/products?cat_prefix=:prefix` | Public | Fetch products filtered by category |
| `GET` | `/products?_limit=8` | Public | Fetch featured products for the home page |
| `GET` | `/products?id=...` | Public | Hydrate cart or wishlist items by product ID |
| `GET` | `/check-email?email=:email` | Public | Check email availability (`{ available: boolean }`) |
| `POST` | `/register` / `/login` | Public | Create an account or obtain `user` + `accessToken` |
| `GET` | `/wishlist?userId=:id` | Token (owner only) | Fetch wishlist entries or product IDs for a user |
| `POST` / `DELETE` | `/wishlist` / `/wishlist/:id` | Token (owner only) | Toggle a product in the signed-in user's wishlist |
| `GET` / `POST` | `/orders?userId=:id` / `/orders` | Token (owner only) | Fetch user order history and submit a new order |

`ecommerce-back/server.js` enables json-server-auth guards (`640` for wishlist/orders reads+writes, `600` for users, `444` read-only for catalog data) and blocks reads whose `userId` does not match the JWT subject. The `/check-email` endpoint exists so registration never needs to read the protected `users` collection.

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### 1. Clone the repository

```bash
git clone https://github.com/Ali-Tobar/velora-store.git
cd velora-store
```

### 2. Start the Mock API (`ecommerce-back`)

```bash
cd ecommerce-back
npm install
npm start
```

The mock server runs at `http://localhost:5005`.

**Demo account** (seeded with one wishlist item and four past orders):

```text
email:    demo@velora.store
password: Velora!2026
```

New accounts can be created from `/register`; passwords are bcrypt-hashed by `json-server-auth`, and only the demo user's hash is committed in `db.json`.

### 3. Start the Frontend (`ecommerce-front`)

In a second terminal:

```bash
cd ecommerce-front
npm install
npm run dev
```

The Vite dev server runs at `http://localhost:5173`.

### Available Frontend Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Type-check with tsc -b and build production bundle
npm run lint     # Run ESLint across the frontend codebase
npm run preview  # Preview the production build locally
```

### 4. Deploying to Vercel (optional)

**Backend (`ecommerce-back`)** — create a Vercel project with `ecommerce-back` as the root directory. Vercel picks up `api/index.js` as the serverless handler and `vercel.json` rewrites every route to it. On the first invocation of each cold start, `server.js` copies `db.json` into `/tmp/db.json` because the deployment filesystem is read-only.

> Writes (new users, orders, wishlist changes) are applied to an in-memory/lowdb store backed by `/tmp`, so they are **ephemeral** and reset on a new cold start. The seed catalog and demo account always come from the committed `db.json`.

**Frontend (`ecommerce-front`)** — create a Vercel project with `ecommerce-front` as the root directory and set the `VITE_API_URL` environment variable to the deployed backend URL (e.g. `https://your-api.vercel.app`). Its `vercel.json` rewrites all routes to `/index.html` so React Router deep links work.

---

## Current Scope & Future Roadmap

- **Current Scope:** `ecommerce-back` is a `json-server-auth` mock REST API that runs locally and can be deployed as a Vercel Serverless Function to prototype the complete frontend architecture, state persistence, authentication, and order flows. Serverless writes are ephemeral because the database is mirrored to `/tmp`.
- **Planned Next Steps:**
  - Replace the mock API with a production Node.js / Express / MongoDB backend and server-side JWT verification.
  - Persist serverless data in an external database instead of the read-only filesystem.
  - Add unit and integration tests using Vitest and React Testing Library for slices, custom hooks, and checkout flows.

---

## Author

- **Ali Tobar** — [GitHub](https://github.com/Ali-Tobar)
