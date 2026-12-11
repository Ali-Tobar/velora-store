import { createSlice } from "@reduxjs/toolkit";
import type { TLoading, TOrderItem } from "@customTypes/index";
import { isString } from "@customTypes/index";
import actPlaceOrder from "./act/actPlaceOrder";
import actGetOrders from "./act/actGetOrders";
import { authLogout } from "@store/auth/authSlice";

// Keep successful orders and the status of the latest order request.
interface IOrdersState {
  orderList: TOrderItem[];
  loading: TLoading;
  error: string | null;
}

const initialState: IOrdersState = {
  orderList: [],
  loading: "idle",
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    // Clear request feedback when leaving the cart or orders view.
    resetOrderStatus: (state) => {
      state.loading = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Clear an old error while the new order is being submitted.
    builder.addCase(actPlaceOrder.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    // Add the saved order to the current store state.
    builder.addCase(actPlaceOrder.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.orderList.push(action.payload);
    });
    // Show an error only when the thunk returned a readable message.
    builder.addCase(actPlaceOrder.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    // Clear old errors while the user's order history is loading.
    builder.addCase(actGetOrders.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    // Replace the list with the latest orders returned by the backend.
    builder.addCase(actGetOrders.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.orderList = action.payload;
    });
    // Keep a readable error for the orders page to display.
    builder.addCase(actGetOrders.rejected, (state, action) => {
      // The orders page cancels this request on unmount; ignore that.
      if (action.meta.aborted) return;

      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    // Do not keep one user's order history in memory after they sign out.
    builder.addCase(authLogout, (state) => {
      state.orderList = [];
      state.loading = "idle";
      state.error = null;
    });
  },
});

export const { resetOrderStatus } = ordersSlice.actions;
export { actPlaceOrder, actGetOrders };
export default ordersSlice.reducer;
