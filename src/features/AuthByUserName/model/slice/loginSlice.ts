import { createSlice } from "@reduxjs/toolkit";
import { LoginSchema } from "../types/LoginSchema";
import { loginByUsername } from "../services/loginByUsername";

const initialState: LoginSchema = {
  username: "",
  password: "",
  error:'',
  isLoading:false
};

const loginSlice = createSlice({
  name: "loginForm",
  initialState,
  reducers: {
    setNameValue(state, action) {
      state.username = action.payload;
    },
    setPasswordValue(state, action) {
      state.password = action.payload;
    },

  },
  extraReducers: (builder) => {
    builder
        .addCase(loginByUsername.pending, (state) => {
            state.error = undefined;
            state.isLoading = true;
        })
        .addCase(loginByUsername.fulfilled, (state, action) => {
            state.isLoading = false;
        })
        .addCase(loginByUsername.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
},
});

export const { setNameValue, setPasswordValue } = loginSlice.actions;
export default loginSlice.reducer;
