import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Article, ArticleType } from "@/entities/article";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";
import {
  getArticlesPageLimit,
  getArticlesPageNum,
  getArticlesPageOrder,
  getArticlesPageSearch,
  getArticlesPageSort,
  getArticlesPageType,
} from "../selectors/articlesPageSelectors";
import { StateSchema } from "@/app/providers/StoreProvider";
import { addQueryParams } from "@/shared/url/addQueryParams/addQueryParams";

interface argArticlesList {
  replace?: boolean; //при false(по умолчанию) новые статьи добавляются в конец,получается бесконечный скролл,
  //при true полная замена всех статей на новые(при фильтрации,поиске,..)
}

export const fetchArticlesList = createAsyncThunk<
  Article[],
  argArticlesList,
  { rejectValue: string; state: StateSchema }
>("ArticlesPage/fetchArticlesList", async (_, thunkAPI) => {
  const limit = getArticlesPageLimit(thunkAPI.getState());
  const sort = getArticlesPageSort(thunkAPI.getState());
  const order = getArticlesPageOrder(thunkAPI.getState());
  const search = getArticlesPageSearch(thunkAPI.getState());
  const page = getArticlesPageNum(thunkAPI.getState());
  const type = getArticlesPageType(thunkAPI.getState());

  console.log(type);
  try {
    //Фильтруем undefined значения
    const queryParams: Record<string, string> = {};
    if (sort) queryParams.sort = sort;
    if (order) queryParams.order = order;
    if (search) queryParams.search = search;
    if (type) queryParams.type = type;

    addQueryParams(queryParams);

    const response = await axios.get<Article[]>(
      `http://localhost:8000/articles`,
      // Делаем запрос с параметрами
      {
        params: {
          _expand: "user",
          _page: page,
          _limit: limit,
          _sort: sort,
          _order: order,
          _type: type === ArticleType.ALL ? undefined : type,
          q: search,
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
    console.log(e);
    return thunkAPI.rejectWithValue("error");
  }
});
