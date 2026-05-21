import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { ArticleDetailSchema } from "../types/ArticleDetailSchema";
import { fetchArticleById } from "../services/fetchArticleById";
import { Article } from "../types/article";


const initialState: ArticleDetailSchema= {
  isLoading: false,
  error: undefined,
  data: undefined,
};

export const articleSlice = createSlice({
  name: "article",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticleById.pending, (state) => {
        state.error = undefined;
        state.isLoading = true;
      })
      .addCase(
        fetchArticleById.fulfilled,
        (state, action: PayloadAction<Article>) => {
          state.isLoading = false;
          state.data = action.payload;
        }
      )
      .addCase(fetchArticleById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

  },
});

export const { } =
articleSlice.actions;
export default articleSlice.reducer;
