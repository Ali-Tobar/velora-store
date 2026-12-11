# Velora Store — Frontend

React 19 + TypeScript + Vite storefront for the Velora e-commerce project.

For the full project overview, architecture, API documentation, and backend setup, see the [root README](../README.md).

## Tech Stack

- **Core:** React 19, TypeScript, Vite 8
- **State:** Redux Toolkit, React-Redux, redux-persist, Axios
- **Routing & Forms:** React Router DOM 7, React Hook Form, Zod
- **Styling & UI:** CSS Modules, Bootstrap, React-Bootstrap, Framer Motion, lucide-react

## Getting Started

### Prerequisites

- Node.js v18+ and npm
- The Velora mock API running from [`../ecommerce-back`](../ecommerce-back) at `http://localhost:5005`

### Setup

```bash
npm install
npm run dev
```

The Vite dev server runs at `http://localhost:5173`.

### Environment

API calls read `VITE_API_URL`, falling back to `http://localhost:5005` when unset. Copy `.env.example` to `.env` and adjust it if the API runs elsewhere:

```bash
VITE_API_URL=http://localhost:5005
```

## Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Type-check with tsc -b and build the production bundle
npm run lint     # Run ESLint across the frontend codebase
npm run preview  # Preview the production build locally
```

## Deployment

Deploy this folder on Vercel with `ecommerce-front` as the project root, then set the `VITE_API_URL` environment variable to the deployed backend URL. The included `vercel.json` rewrites every route to `/index.html` so React Router deep links keep working.
