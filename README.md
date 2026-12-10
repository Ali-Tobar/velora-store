# Velora Store

A fashion e-commerce storefront built with React 19, TypeScript, and Redux Toolkit, paired with a local `json-server-auth` mock REST API (`http://localhost:5005`). The project implements end-to-end catalog browsing, cart normalization, user-scoped wishlists, form validation, authentication, and order history tracking.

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
  - Route-level code splitting with `React.lazy` and `Suspense` (`PageSuspenseFallback`).
  - Custom SVG skeleton loaders (`CategorySkeleton`, `ProductSkeleton`, `CartSkeleton`, `TableSkeleton`) built with `react-content-loader`.
  - Lottie state animations (`loading`, `empty`, `error`, `notFound`, `success`) and a React Router `errorElement` boundary (`Error.tsx`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend Core** | React `19.3`, TypeScript `~6.0`, Vite `8.3`, `vite-tsconfig-paths`, `vite-plugin-svgr` |
| **State & Persistence** | Redux Toolkit `2.14`, React-Redux `9.3`, `redux-persist` `6.0`, Axios `1.21` |
| **Routing & Forms** | React Router DOM `7.18`, React Hook Form `7.92`, Zod `4.6`, `@hookform/resolvers` `7.0` |
| **Styling & UI** | CSS Modules, Bootstrap `5.3`, React-Bootstrap `2.10`, `lucide-react` `1.89`, `react-content-loader` `7.1`, `lottie-react` `3.1` |
| **Mock Backend** | `json-server` `0.17.4`, `json-server-auth` `2.1.0` |

---

## Architecture & Engineering Decisions

- **Feature-Sliced Redux Store & Selective Persistence (`src/store/index.ts`):**
  Six independent slices (`auth`, `categories`, `products`, `cart`, `wishlist`, `orders`). `redux-persist` whitelists only `auth` (`user`, `accessToken`) and `cart` (`items`) so full product objects are never duplicated in `localStorage`.
- **Memoization & Re-render Isolation:**
  Uses `createSelector` (`getCartTotalQuantitySelector`) for derived cart counts, `React.memo` + `useCallback` across `CartItemList`, `Product`, and `Heading`, and isolated Redux subscriptions inside `HeaderLeftBar`.
- **Custom Hooks & Separation of Concerns (`src/hooks/`):**
  Data fetching, derived state, and cleanup side effects live in dedicated hooks (`useCart`, `useCategories`, `useProducts`, `useFeaturedProducts`, `useWishlist`, `useOrders`, `useLogin`, `useRegister`, `useCheckEmailAvailability`), keeping page components focused on layout and rendering.
- **Network Resilience & Type Safety:**
  Centralized `axiosErrorHandler` with custom type guards (`isString`), client-side category caching (`if (records.length > 0) return`), state cleanup on unmount (`cleanUpProductsRecords`, `cleanWishlistProductsFullInfo`, `resetOrderStatus`), and `AbortSignal` request cancellation.
- **Reusable Generic Components:**
  `<GridList<T>>` combines TypeScript generics, `keyExtractor`, and render props (`renderItem`) across categories, products, and wishlist grids; `<Input<TFieldValue>>` constrains `name` with `Path<TFieldValue>` and preserves `react-hook-form`'s `onBlur`.
- **Scoped Styling:**
  CSS Modules (`*.module.css`) paired with design tokens in `src/styles/global.css`, keeping component styling isolated with zero inline `style` attributes in application views.

---

## Project Structure

```text
velora-store/
├── ecommerce-back/
│   ├── db.json                  # Seed data (categories, products, wishlist, orders, users)
│   └── package.json             # json-server-auth script on port 5005
└── ecommerce-front/
    ├── index.html               # Google Fonts (Outfit & Plus Jakarta Sans)
    ├── package.json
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

All frontend requests use relative paths configured via `axios.defaults.baseURL = "http://localhost:5005"` in `ecommerce-front/src/services/axios-global.ts`.

| Method | Endpoint | Usage |
| --- | --- | --- |
| `GET` | `/categories` | Fetch all store categories |
| `GET` | `/products?cat_prefix=:prefix` | Fetch products filtered by category |
| `GET` | `/products?_limit=8` | Fetch featured products for the home page |
| `GET` | `/products?id=...` | Hydrate cart or wishlist items by product ID |
| `GET` | `/wishlist?userId=:id` | Fetch wishlist entries or product IDs for a user |
| `POST` / `DELETE` | `/wishlist` / `/wishlist/:id` | Toggle a product in the signed-in user's wishlist |
| `GET` / `POST` | `/orders?userId=:id` / `/orders` | Fetch user order history and submit a new order |
| `GET` | `/users?email=:email` | Check email availability during registration |
| `POST` | `/register` / `/login` | Create an account and obtain `user` + `accessToken` |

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

---

## Current Scope & Future Roadmap

- **Current Scope:** `ecommerce-back` is a local `json-server-auth` mock REST API used to prototype the complete frontend architecture, state persistence, authentication, and order flows.
- **Planned Next Steps:**
  - Replace the local mock API with a production Node.js / Express / MongoDB backend and server-side JWT verification.
  - Add unit and integration tests using Vitest and React Testing Library for slices, custom hooks, and checkout flows.

---

## Author

- **Ali Tobar** — [GitHub](https://github.com/Ali-Tobar)
