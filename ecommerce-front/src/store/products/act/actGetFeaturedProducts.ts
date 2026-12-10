import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { axiosErrorHandler } from "@utilities/index";
import type { TProduct } from "@customTypes/product.types";

type TResponse = TProduct[];

const FEATURED_LIMIT = 8;

const actGetFeaturedProducts = createAsyncThunk<
  TResponse,
  void,
  { rejectValue: string }
>("products/actGetFeaturedProducts", async (_, thunkAPI) => {
  const { rejectWithValue, signal } = thunkAPI;
  try {
    // Use relative path via global Axios baseURL and cap at 8 items for backend flexibility.
    const response = await axios.get<TResponse>(
      `/products?_limit=${FEATURED_LIMIT}`,
      { signal },
    );
    return response.data.slice(0, FEATURED_LIMIT);
  } catch (error) {
    return rejectWithValue(axiosErrorHandler(error));
  }
});

export default actGetFeaturedProducts;
