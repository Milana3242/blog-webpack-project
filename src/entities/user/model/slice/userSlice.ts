import { createSlice } from "@reduxjs/toolkit";
import { UserSchema } from "../types/userSchema";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";

const initialState: UserSchema = {};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuthData(state, actions) {
      state.authData = actions.payload;
    },
    initAuthData: (state) => {
      const user = localStorage.getItem(USER_LOCALSTORAGE_KEY);
      if (user) {
        state.authData = JSON.parse(user);
      }
    },
    logout: (state) => {
      state.authData = undefined;
      localStorage.removeItem(USER_LOCALSTORAGE_KEY);
    },
  },
});

export const { setAuthData, initAuthData, logout } = userSlice.actions;
export default userSlice.reducer;
