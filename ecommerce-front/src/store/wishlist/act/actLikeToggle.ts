import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { axiosErrorHandler } from "@utilities/index";
import type { RootState } from "@store/index";
const actLikeToggle = createAsyncThunk(
  "wishlist/actLikeToggle",
  async (id: number, thunkAPI) => {
    const { rejectWithValue, getState } = thunkAPI;
    const userId = (getState() as RootState).auth.user?.id;
    if (userId === undefined) {
      return rejectWithValue(
        "You need to log in before updating your wishlist.",
      );
    }

    try {
      // Check whether this product is already in the user's wishlist.
      const isRecordExist = await axios.get(
        `/wishlist?userId=${userId}&productId=${id}`,
      );

      // Remove the existing entry, or add it if it is not in the wishlist yet.      (Toggle pattern) important ya ali
      if (isRecordExist.data.length > 0) {
        await axios.delete(`/wishlist/${isRecordExist.data[0].id}`);
        return { type: "remove", id };
      } else {
        await axios.post("/wishlist", { userId, productId: id });
        return { type: "add", id };
      }
      //Error Handling
    } catch (error) {
      return rejectWithValue(axiosErrorHandler(error));
    }
  },
);

export default actLikeToggle;
