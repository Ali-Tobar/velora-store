import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistStore,
  persistReducer,
} from "redux-persist";
import storage from "redux-persist/es/storage";
import categoriesReducer from "@store/categories/categoriesSlice";
import productsReducer from "@store/products/productsSlice";
import cartReducer from "./cart/cartSlice";
import wishlistReducer from "./wishlist/wishlistSlice";
import authReducer from "./auth/authSlice";
import ordersReducer from "./orders/ordersSlice";

// Keep the signed-in user and token, but not temporary loading or error state.
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["user", "accessToken"],
};
// Save only the cart items between visits.
const cartPersistConfig = {
  key: "cart",
  storage,
  whitelist: ["items"],
};

// Keep each part of the app under its own store key.
const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  categories: categoriesReducer,
  products: productsReducer,
  cart: persistReducer(cartPersistConfig, cartReducer),
  wishlist: wishlistReducer,
  orders: ordersReducer,
});

// Combine the store sections used by the app.
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // redux-persist actions include values that are not serializable.
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Get these types from the store so they stay up to date.
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
export { store };

// Start persisting and restoring the selected app state.
export const persistor = persistStore(store);
