import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
import axios from "axios";
import { axiosErrorHandler } from "@utilities/index";
import type { TProduct } from "@customTypes/product.types";

type TDataType = "productsFullInfo" | "ProductIds";
type TResponse = TProduct[];

const actGetWishlist = createAsyncThunk(
  "wishlist/actGetWishlist",
  async (dataType: TDataType, thunkAPI) => {
    const { rejectWithValue, signal, getState } = thunkAPI;
    const { auth } = getState() as RootState;
    const userId = auth.user?.id;
    if (userId === undefined) {
      return rejectWithValue(
        "You need to log in before loading your wishlist.",
      );
    }

    try {
      const userWishlist = await axios.get<{ productId: number }[]>(
        `/wishlist?userId=${userId}`,
        { signal },
      );

      if (!userWishlist.data.length) {
        return { data: [], dataType: "empty" };
      }

      if (dataType === "ProductIds") {
        const concatenatedItemsId = userWishlist.data.map((el) => el.productId);
        return { data: concatenatedItemsId, dataType: "ProductIds" };
      } else {
        const concatenatedItemsId = userWishlist.data
          .map((el) => `id=${el.productId}`)
          .join("&");

        const response = await axios.get<TResponse>(
          `/products?${concatenatedItemsId}`,
          { signal },
        );
        return { data: response.data, dataType: "productsFullInfo" };
      }

      //Error Handling
    } catch (error) {
      return rejectWithValue(axiosErrorHandler(error));
    }
  },
);

export default actGetWishlist;
