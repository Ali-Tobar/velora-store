import { createSlice } from "@reduxjs/toolkit";
import type { TLoading, TProduct } from "@customTypes/index";
import { isString } from "@customTypes/index";
import actLikeToggle from "./act/actLikeToggle";
import actGetWishlist from "./act/actGetWishlist";
import { authLogout } from "@store/auth/authSlice";
interface IWishlistState {
  itemsId: number[];
  productsFullInfo: TProduct[];
  error: string | null;
  loading: TLoading;
}
const initialState: IWishlistState = {
  itemsId: [],
  productsFullInfo: [],
  error: null,
  loading: "idle",
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // Remove old product details before loading a fresh wishlist view.
    cleanWishlistProductsFullInfo: (state) => {
      state.productsFullInfo = [];
    },
  },
  extraReducers: (builder) => {
    // Skip pending so toggling one product does not show loading on every card.
    // Update the wishlist IDs based on whether the thunk added or removed the product.
    builder.addCase(actLikeToggle.fulfilled, (state, action) => {
      if (action.payload.type === "add") {
        state.itemsId.push(action.payload.id);
      } else {
        // Keep every product ID except the one being removed.
        state.itemsId = state.itemsId.filter((id) => id !== action.payload.id);
        state.productsFullInfo = state.productsFullInfo.filter(
          (el) => el.id !== action.payload.id,
        );
      }
    });

    // Save the error only when the thunk returned a readable message.
    builder.addCase(actLikeToggle.rejected, (state, action) => {
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });

    // Start loading and clear any old wishlist error.
    builder.addCase(actGetWishlist.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    // Save the fetched wishlist products for the page to display.
    builder.addCase(actGetWishlist.fulfilled, (state, action) => {
      state.loading = "succeeded";

      if (action.payload.dataType === "productsFullInfo") {
        state.productsFullInfo = action.payload.data as TProduct[];
      } else if (action.payload.dataType === "ProductIds") {
        state.itemsId = action.payload.data as number[];
      } else {
        state.productsFullInfo = [];
        state.itemsId = [];
      }
    });
    // Save the error only when the thunk returned a readable message.
    builder.addCase(actGetWishlist.rejected, (state, action) => {
      // The wishlist page cancels this request on unmount; ignore that.
      if (action.meta.aborted) return;

      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    // Clear the user's wishlist when they log out.
    builder.addCase(authLogout, (state) => {
      state.itemsId = [];
      state.productsFullInfo = [];
    });
  },
});

export const { cleanWishlistProductsFullInfo } = wishlistSlice.actions;
export { actLikeToggle, actGetWishlist };
export default wishlistSlice.reducer;
