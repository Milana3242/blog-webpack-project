import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ScrollSaveSchema } from "../types/ScrollSaveSchema";

const initialState: ScrollSaveSchema = {
  scroll: {},
};

export const scrollSaveSlices = createSlice({
  name: "scrollSave",
  initialState,
  reducers: {
    setScrollPosition(
      state,
      action: PayloadAction<{ path: string; position: number }>
    ) {
      state.scroll[action.payload.path] = action.payload.position;
    },
  },
});

export const { setScrollPosition } = scrollSaveSlices.actions;
export default scrollSaveSlices.reducer;
