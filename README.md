# Velora Store

Velora Store is a full-stack fashion e-commerce application: a React 19 + TypeScript storefront backed by a `json-server` / `json-server-auth` mock REST API. The frontend covers catalog browsing, a normalized cart, user-scoped wishlists, JWT authentication, a protected account dashboard, and order history. The backend enforces read-only catalog rules, ownership guards, and a public email-availability endpoint, and is deployed as a Vercel Serverless Function.

---

## Live Demo

| Target | URL |
| --- | --- |
| **Storefront (`ecommerce-front`)** | https://velora-store-flame.vercel.app/ |
| **Mock REST API (`ecommerce-back`)** | https://velora-store-api.vercel.app |
| **Repository** | https://github.com/Ali-Tobar/velora-store |

**Backend runtime note:** the live API runs `json-server` + `json-server-auth` on Vercel Serverless. Because the deployment filesystem is read-only, `server.js` mirrors the committed `db.json` into `/tmp/db.json` on cold start and hands that path to `jsonServer.router(...)`. Writes (new accounts, orders, wishlist changes) are applied to the in-memory lowdb instance backed by `/tmp`, so they persist while the serverless instance stays warm and reset on the next cold start. The seeded catalog and demo account always come from the committed `db.json`.

---

## Key Features

- **Storefront & Catalog**
  - Editorial home page with a hero (`2026 Collection`), `Shop by Category`, `Featured Products`, and `Why Shop with Velora` value propositions (`src/pages/Home.tsx`).
  - Category browsing at `/categories` and category-filtered listings at `/products/:prefix`, protected by a React Router `loader` that rejects non-alphabetic prefixes.
  - `About Velora` brand story page (`/about-us`) with the three brand pillars in `src/data/storefrontContent.ts`.
- **Shopping Cart**
  - Normalized cart state (`items: { [id: number]: number }`) for constant-time quantity lookups.
  - Per-product stock `max` enforcement via `itemQuantityAvailabilityCheckingSelector`, a `300ms` timer guard on add-to-cart, live subtotal calculation, and selective `localStorage` persistence.
- **User-Scoped Wishlist**
  - Optimistic per-card loading state with a double-click guard and a `GET -> POST / DELETE` toggle flow (`actLikeToggle`).
  - Two-step hydration: `ProductIds` for header counts versus `productsFullInfo` for the wishlist grid (`actGetWishlist`), plus cleanup on unmount.
- **Authentication & Form Validation**
  - Register and login flows built on `React Hook Form` + `Zod` schemas (`signUpSchema`, `signInSchema`) resolved through `@hookform/resolvers`.
  - Reusable generic `<Input<TFieldValue>>` bound with `Path<TFieldValue>`, and real-time `onBlur` email availability checks against `GET /check-email` (request cancellation included).
  - JWT auth issued by `json-server-auth`; the token is attached by an Axios request interceptor and cleared on `401`.
- **Protected Account Dashboard & Order History**
  - `ProtectedRoute` redirects guests to `/login?message=login_required` while preserving the intended location.
  - Nested `ProfileLayout` (`<Outlet/>`) hosting `Account Info` (`/profile`) and `My Orders` (`/profile/orders`), both lazily loaded.
  - Orders render in a responsive table (`TableSkeleton` while loading), with an itemized order-details modal and a checkout confirmation modal from the cart subtotal.
- **Loading, Error & Performance UX**
  - Route-level code splitting with `React.lazy` + `Suspense` and a branded `PageSuspenseFallback` shared with `PersistGate`.
  - Custom SVG skeletons (`CategorySkeleton`, `ProductSkeleton`, `CartSkeleton`, `TableSkeleton`) built on `react-content-loader`.
  - `LottieHandler` feedback states (`loading`, `empty`, `error`, `notFound`, `success`), a lazy `errorElement` boundary, and `AbortSignal` cancellation that slices ignore so navigation never surfaces a false error.
- **Velora Design System**
  - CSS Modules + design tokens in `src/styles/global.css` for all component styling.
  - `Outfit` headings and `Plus Jakarta Sans` body text, with a `.tabular-nums` utility for aligned prices and totals.
  - `lucide-react` icons and a `MotionConfig reducedMotion="user"` wrapper for OS-level motion preferences.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend Core** | React `19.3.1`, React DOM `19.3.1`, TypeScript `~6.0.3`, Vite `^8.3.6`, `vite-tsconfig-paths`, `vite-plugin-svgr` |
| **State & Persistence** | Redux Toolkit `^2.14.0`, React-Redux `^9.3.1`, `redux-persist` `^6.0.0`, Axios `^1.21.1` |
| **Routing & Forms** | React Router DOM `^7.18.5`, React Hook Form `^7.92.0`, Zod `^4.6.7`, `@hookform/resolvers` `^7.0.9` |
| **Styling & Icons** | CSS Modules, Bootstrap `^5.3.9`, React-Bootstrap `^2.10.10`, `lucide-react` `^1.89.0`, `framer-motion` `^15.0.2`, `lottie-react` `^3.1.2`, `react-content-loader` `^7.1.2` |
| **Mock Backend & Auth** | `json-server` `^0.17.4`, `json-server-auth` `^2.1.0` |
| **Deployment** | Vercel — Vite SPA (`ecommerce-front`) + `@vercel/node` function (`ecommerce-back`) with `/tmp/db.json` mirroring |

---

## Architecture & Engineering Decisions

- **Feature-Sliced Redux Store & Selective Persistence (`src/store/index.ts`):**
  Six slices (`auth`, `categories`, `products`, `cart`, `wishlist`, `orders`). `redux-persist` whitelists only `auth` (`user`, `accessToken`) and `cart` (`items`), so large product objects are never duplicated in `localStorage`.
- **Memoization & Re-render Isolation:**
  `createSelector` derives cart totals and remaining stock; `React.memo` wraps `Product`, `CartItem`, `HeaderCounter`, and `Heading`; `useCallback` stabilizes cart handlers; `HeaderLeftBar` subscribes only to `wishlist.itemsId.length` and the cart total selector.
- **Custom Hooks & Separation of Concerns (`src/hooks/`):**
  Data fetching, derived state, and cleanup live in dedicated hooks — `useCart`, `useCategories`, `useProducts`, `useFeaturedProducts`, `useWishlist`, `useOrders`, `useLogin`, `useRegister`, `useCheckEmailAvailability` — keeping page components focused on layout and render props.
- **Network Resilience & Strict Type Safety:**
  `axiosErrorHandler` normalizes any thrown value into a readable message; `isString` is a custom type guard; `useCategories` short-circuits when records already exist; unmounts clear cached data (`cleanUpProductsRecords`, `cleanWishlistProductsFullInfo`, `resetOrderStatus`); every slice ignores `action.meta.aborted`. TypeScript runs in `strict` mode.
- **Reusable Generic & Polymorphic Components:**
  `<GridList<T>>` combines generics, `keyExtractor`, and a `renderItem` render prop across category, product, and wishlist grids. `<Input<TFieldValues>>` constrains `name` with `Path<TFieldValue>` and composes a custom `onBlur` with React Hook Form's handler. `<ProductInfo/>` supports `direction="row" | "column"` plus an optional `quantity` block, shared by product cards, cart rows, and order details.
- **Session-Scoped API Access (`services/axios-global.ts`, `ecommerce-back/server.js`):**
  A request interceptor adds `Authorization: Bearer <accessToken>`; a response interceptor dispatches `authLogout()` on `401`. The backend applies `json-server-auth` rules and a GET ownership guard so a signed-in user can only read their own wishlist/orders.

---

## Project Structure

```text
velora-store/
├── ecommerce-back/
│   ├── db.json                  # Seed data: categories, products, users, wishlist, orders
│   ├── server.js                # json-server-auth + /check-email + ownership guards; exports the app
│   ├── vercel.json              # @vercel/node build of server.js with db.json included
│   └── package.json             # npm start -> node server.js (port 5005)
└── ecommerce-front/
    ├── .env.example             # VITE_API_URL=http://localhost:5005
    ├── index.html               # Google Fonts (Outfit & Plus Jakarta Sans) + boot splash
    ├── package.json
    ├── vercel.json              # SPA rewrite to /index.html
    ├── vite.config.ts
    └── src/
        ├── assets/              # Lottie JSON animations & SVG icons
        ├── components/
        │   ├── Auth/            # ProtectedRoute guard
        │   ├── common/          # Header, Footer, Heading, GridList
        │   ├── ecommerce/       # Category, Product, ProductInfo, CartItem, CartItemList, CartSubtotalPrice
        │   ├── feedback/        # Loading, LottieHandler, PageSuspenseFallback, skeletons
        │   └── forms/           # Generic Input component
        ├── data/                # Static storefront copy, value propositions, brand pillars
        ├── hooks/               # Custom data & form hooks
        ├── layouts/             # MainLayout & ProfileLayout
        ├── pages/               # Home, Categories, Products, Cart, Wishlist, Login, Register, Account, Orders, AboutUs, Error
        ├── routes/              # AppRouter (lazy routes, loaders, protected routes)
        ├── services/            # Global Axios baseURL + interceptors
        ├── store/               # auth, categories, products, cart, wishlist, orders slices & thunks
        ├── styles/              # global.css design tokens
        ├── types/               # Shared TypeScript types & type guards
        ├── utilities/           # axiosErrorHandler, motion helpers
        └── validations/         # Zod signInSchema & signUpSchema
```

---

## Mock REST API & Access Rules

Frontend calls use relative paths on `axios.defaults.baseURL`, read from `VITE_API_URL` (falling back to `http://localhost:5005`) with trailing slashes stripped. The seeded database contains 5 categories (`men`, `women`, `kids`, `baby`, `sport`), 25 products, and one demo user with a wishlist entry and four orders.

| Method | Endpoint | Access | Usage |
| --- | --- | --- | --- |
| `GET` | `/categories` | Public | Fetch all categories |
| `GET` | `/products?cat_prefix=:prefix` | Public | Filter products by category |
| `GET` | `/products?_limit=8` | Public | Featured products on the home page |
| `GET` | `/products?id=...` | Public | Hydrate cart / wishlist items by id |
| `GET` | `/check-email?email=:email` | Public | `{ available: boolean }` without exposing `/users` |
| `POST` | `/register` · `/login` | Public | Create an account or receive `user` + `accessToken` |
| `GET` | `/wishlist?userId=:id` | Token (owner) | Read the signed-in user's wishlist |
| `POST` / `DELETE` | `/wishlist` · `/wishlist/:id` | Token (owner) | Toggle a wishlist entry |
| `GET` | `/orders?userId=:id` | Token (owner) | Read order history |
| `POST` | `/orders` | Token (owner) | Submit an order |

`json-server-auth` rules in `server.js`:

| Rule | Collections | Effect |
| --- | --- | --- |
| `444` | `products`, `categories` | Read-only; the storefront can never modify catalog data |
| `640` | `wishlist`, `orders` | Reads require a token and a matching owner; writes must reference the token owner |
| `600` | `users` | Protected collection; registration uses `/check-email` instead of reading users |

The custom middleware after `auth` enforces ownership on `GET /wishlist` and `GET /orders`: it requires `req.claims`, rejects missing tokens with `401`, checks `record.userId` on `/wishlist/:id` / `/orders/:id` with `403`, and requires `req.query.userId` to equal the JWT subject for collection reads.

---

## Deployment Architecture (Vercel Monorepo)

The repository deploys as two independent Vercel projects from one repo:

- **`ecommerce-front`** — a Vite SPA. `vercel.json` rewrites every route to `/index.html` so React Router deep links resolve after a refresh. `VITE_API_URL` is injected at build time and consumed by `src/services/axios-global.ts`; if it is unset, the client falls back to `http://localhost:5005`.
- **`ecommerce-back`** — `vercel.json` uses `@vercel/node` to build `server.js` directly with `includeFiles: ["db.json"]`, and routes every request to `server.js` (`src: "/(.*)"` → `dest: "server.js"`). This preserves the original `req.url` (`/categories`, `/check-email?email=...`, `/products?...`) instead of rewriting through an intermediary function. On Vercel, `server.js` copies `db.json` to `/tmp/db.json` once per cold start; locally it reads `db.json` from its own directory.

---

## Getting Started (Local Development)

### Prerequisites

- Node.js 20+ and npm

### 1. Clone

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

The API runs at `http://localhost:5005`.

**Demo account** (seeded with one wishlist item and four past orders):

```text
email:    demo@velora.store
password: Velora!2026
```

New accounts can be created from `/register`. `json-server-auth` bcrypt-hashes passwords; only the demo user's hash is committed in `db.json`.

### 3. Start the Frontend (`ecommerce-front`)

In a second terminal:

```bash
cd ecommerce-front
npm install
cp .env.example .env
npm run dev
```

`ecommerce-front/.env`:

```bash
VITE_API_URL=http://localhost:5005
```

The Vite dev server runs at `http://localhost:5173`.

### Available Frontend Scripts

```bash
npm run dev      # Start the Vite dev server
npm run build    # Type-check with tsc -b and build the production bundle
npm run lint     # Run ESLint across the frontend
npm run preview  # Preview the production build locally
```

---

## Roadmap & Author

**Planned next steps**

- Migrate `ecommerce-back` from `json-server` to a persistent `Node.js + Express + MongoDB` REST API with server-side JWT verification.
- Persist serverless data in an external database instead of the read-only `/tmp` filesystem.
- Add unit and integration tests with `Vitest` and `React Testing Library` for slices, hooks, and checkout flows.

**Author**

Ali Tobar — https://github.com/Ali-Tobar
