import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { AddCommentFormSchema } from "../types/AddCommentFormSchema";

const initialState: AddCommentFormSchema = {
  text: "",
};

const addCommentSlice = createSlice({
  name: "addCommentForm",
  initialState,
  reducers: {
    setText(state, action: PayloadAction<string>) {
      state.text = action.payload;
    },
  },
});

export const {setText} = addCommentSlice.actions;
export default addCommentSlice.reducer;
