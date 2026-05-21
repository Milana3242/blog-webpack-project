import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Comment } from "@/entities/comment";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";

export const fetchCommentsListByArticleId = createAsyncThunk<
  Comment[],
  string ,
  { rejectValue: string }
>("comment/fetchCommentsListByArticleId", async (articleId, thunkAPI) => {
  try {
    const response = await axios.get<Comment[]>(
      `http://localhost:8000/comments`,
      {
        params: {
          articleId,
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
