import { createAsyncThunk } from "@reduxjs/toolkit";
import { Article } from "../types/article";
import axios from "axios";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";

export const fetchArticleById = createAsyncThunk<
  Article,
  string,
  { rejectValue: string }
>("article/fetchArticleById", async (id, thunkAPI) => {
  try {
    const response = await axios.get<Article>(
      `http://localhost:8000/articles/${id}`,
      {
        params: {
          _expand: "user",
        },
        headers: {
          Authorization: USER_LOCALSTORAGE_KEY,
        },
      }
    );
    // throw new Error();

    if (!response.data) {
      throw new Error();
    }

    // localStorage.setItem(USER_LOCALSTORAGE_KEY, JSON.stringify(response.data));
    return response.data;
  } catch (e) {
    console.log(e);
    return thunkAPI.rejectWithValue("error");
  }
});
