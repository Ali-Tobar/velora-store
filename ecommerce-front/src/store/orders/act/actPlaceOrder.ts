import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { RootState } from "@store/index";
import type { TOrderItem, TOrderProduct } from "@customTypes/order.types";
import { axiosErrorHandler } from "@utilities/index";

const actPlaceOrder = createAsyncThunk(
  "orders/actPlaceOrder",
  async (subtotal: number, thunkAPI) => {
    const { rejectWithValue, getState } = thunkAPI;
    // Read the cart and signed-in user when the order is submitted.
    const { cart, auth } = getState() as RootState;

    // Combine each product's details with its quantity from the cart.
    const orderItems: TOrderProduct[] = cart.productsFullInfo.map((el) => ({
      id: el.id,
      title: el.title,
      price: el.price,
      img: el.img,
      quantity: cart.items[el.id],
    }));

    try {
      // Save the order so it can be retrieved from the backend later.
      const res = await axios.post<TOrderItem>("/orders", {
        userId: auth.user?.id,
        items: orderItems,
        subtotal,
      });
      return res.data;
    } catch (error) {
      // Return a readable message for the orders slice to display.
      return rejectWithValue(axiosErrorHandler(error));
    }
  },
);

export default actPlaceOrder;
