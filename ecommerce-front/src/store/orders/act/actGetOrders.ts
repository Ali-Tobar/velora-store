import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { RootState } from "@store/index";
import type { TOrderItem } from "@customTypes/order.types";
import { axiosErrorHandler } from "@utilities/index";

const actGetOrders = createAsyncThunk(
  "orders/actGetOrders",
  async (_, thunkAPI) => {
    const { rejectWithValue, getState, signal } = thunkAPI;
    const { auth } = getState() as RootState;

    try {
      // Fetch this user's orders and allow the page to cancel the request.
      const response = await axios.get<TOrderItem[]>(
        `/orders?userId=${auth.user?.id}`,
        { signal },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(axiosErrorHandler(error));
    }
  },
);

export default actGetOrders;
