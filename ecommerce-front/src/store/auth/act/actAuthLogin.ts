import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utilities/axiosErrorHandler";

type TFormData = {
  email: string;
  password: string;
};
type TResponse = {
  user: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
  };
  accessToken: string;
};

const actAuthLogin = createAsyncThunk(
  "auth/actAuthLogin",
  async (formData: TFormData, thunk) => {
    const { rejectWithValue } = thunk;

    try {
      // Send the entered credentials and read the returned user session.
      const res = await axios.post<TResponse>("/login", formData);
      return res.data;
    } catch (error) {
      // Turn the request error into a message that the auth state can use.
      return rejectWithValue(axiosErrorHandler(error));
    }
  },
);
export default actAuthLogin;
