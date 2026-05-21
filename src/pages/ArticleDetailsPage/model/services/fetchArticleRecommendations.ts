import { createAsyncThunk } from "@reduxjs/toolkit";
import { StateSchema } from "@/app/providers/StoreProvider";
import axios from "axios";
import { Article } from "@/entities/article";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";

export const fetchArticleRecommendations = createAsyncThunk<
  Article[],
  void,
  { rejectValue: string; state: StateSchema }
>("articleDetailsPage/fetchArticleRecommendations", async (props, thunkApi) => {
  const { extra, rejectWithValue } = thunkApi;

  try {
    const response = await axios.get<Article[]>(
      "http://localhost:8000/articles",
      {
        params: {
          _limit: 4,
        },
        headers: {
          Authorization: USER_LOCALSTORAGE_KEY,
        },
      }
    );

    if (!response.data) {
      throw new Error();
    }

    return response.data;
  } catch (e) {
    return rejectWithValue("error");
  }
});
