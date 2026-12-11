import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PageSuspenseFallback from "@components/feedback/PageSuspenseFallback/PageSuspenseFallback";

// layouts and lazy loading
const MainLayout = lazy(() => import("@layouts/MainLayout/MainLayout"));

// pages and lazy loading
const Home = lazy(() => import("@pages/Home"));
const Categories = lazy(() => import("@pages/Categories"));
const Products = lazy(() => import("@pages/Products"));
const AboutUs = lazy(() => import("@pages/AboutUs"));
const Login = lazy(() => import("@pages/Login"));
const Register = lazy(() => import("@pages/Register"));
const Cart = lazy(() => import("@pages/Cart"));
const Wishlist = lazy(() => import("@pages/Wishlist"));
const ProfileLayout = lazy(() => import("@layouts/ProfileLayout/ProfileLayout"));
const Account = lazy(() => import("@pages/Account"));
const Orders = lazy(() => import("@pages/Orders"));
// page Error
const Error = lazy(() => import("@pages/Error"));

// Shared guard for routes that require a signed-in user.
import ProtectedRoute from "@components/Auth/ProtectedRoute";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<PageSuspenseFallback fullScreen />}>
        <MainLayout />
      </Suspense>
    ),
    errorElement: (
      <Suspense fallback={<PageSuspenseFallback fullScreen />}>
        <Error />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "cart",
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <Cart />
          </Suspense>
        ),
      },
      {
        path: "categories",
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <Categories />
          </Suspense>
        ),
      },
      {
        path: "wishlist",
        // Guests are sent to login before they can view their wishlist.
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageSuspenseFallback />}>
              <Wishlist />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "products/:prefix",
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <Products />
          </Suspense>
        ),
        // Only allow letter-only category prefixes in the URL.
        loader: ({ params }) => {
          if (
            typeof params.prefix !== "string" ||
            !/^[a-z]+$/i.test(params.prefix)
          ) {
            throw new Response("Bad Request", {
              statusText: "Category not found",
              status: 404,
            });
          }
          return true;
        },
      },
      {
        path: "about-us",
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <AboutUs />
          </Suspense>
        ),
      },
      {
        path: "login",
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: "register",
        element: (
          <Suspense fallback={<PageSuspenseFallback />}>
            <Register />
          </Suspense>
        ),
      },
      {
        path: "profile",
        // Keep profile pages protected and load their shared layout lazily.
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageSuspenseFallback />}>
              <ProfileLayout />
            </Suspense>
          </ProtectedRoute>
        ),
        // Keep the profile layout visible while a lazy child page loads.
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<PageSuspenseFallback />}>
                <Account />
              </Suspense>
            ),
          },
          {
            path: "orders",
            element: (
              <Suspense fallback={<PageSuspenseFallback />}>
                <Orders />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
]);

const AppRouter = () => {
  // Show the page that matches the current URL.
  return <RouterProvider router={router} />;
};

export default AppRouter;
