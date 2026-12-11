import axios from "axios";
import { store } from "@store/index";
import { authLogout } from "@store/auth/authSlice";

// Vercel injects this at build time; local development uses the mock API.
const API_URL: string =
  import.meta.env.VITE_API_URL || "http://localhost:5005";

// Remove any trailing slash so endpoints never resolve to `//products`.
axios.defaults.baseURL = API_URL.replace(/\/+$/, "");

// Send the saved session token so the API can check who owns the request.
axios.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// An expired or invalid token means the saved session is no longer usable.
axios.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      store.dispatch(authLogout());
    }

    return Promise.reject(error);
  },
);
