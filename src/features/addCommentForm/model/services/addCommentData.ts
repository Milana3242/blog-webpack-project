import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";
import { getAddCommentData } from "../selectors/getAddComment";
import { StateSchema } from "@/app/providers/StoreProvider";
import { getArticleDetailData } from "@/entities/article";
import { getUserAuthData } from "@/entities/user";

export const addCommentData = createAsyncThunk<
  Comment,
  void,
  { rejectValue: string; state: StateSchema }
>("comment/addCommentData", async (_, thunkAPI) => {
  const userData = getUserAuthData(thunkAPI.getState());
  const article = getArticleDetailData(thunkAPI.getState());
  const newComment = getAddCommentData(thunkAPI.getState());

  if (!newComment || !article || !userData) {
    return thunkAPI.rejectWithValue("no data");
  }

  try {
    const response = await axios.post<Comment>(
      "http://localhost:8000/comments",
      {
        articleId: article.id,
        userId: userData.id,
        text: newComment,
      },
      {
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
    console.log(e);
    return thunkAPI.rejectWithValue("error");
  }
});
