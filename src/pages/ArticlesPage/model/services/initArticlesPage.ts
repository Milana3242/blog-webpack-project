import { createAsyncThunk } from "@reduxjs/toolkit";
import { SortOrder } from "@/shared/types";
import { getArticlesPageInited } from "../selectors/articlesPageSelectors";
import { ArticleSortField, ArticleType } from "@/entities/article";
import { StateSchema } from "@/app/providers/StoreProvider";
import {
  initState,
  setOrder,
  setSearch,
  setSort,
  setType,
} from "../slices/articlesPageSlice";
import { fetchArticlesList } from "./fetchArticlesList";

export const initArticlesPage = createAsyncThunk<
  void,
  URLSearchParams,
  { rejectValue: string; state: StateSchema }
>("articlesPage/initArticlesPage", async (searchParams, thunkApi) => {
  const { getState, dispatch } = thunkApi;
  // Проверяем не инициализирована ли уже страница
  const inited = getArticlesPageInited(getState());

  if (!inited) {
    //Читаем параметры из URL (если есть)
    if (searchParams) {
      const orderFromUrl = searchParams.get("order") as SortOrder;
      const sortFromUrl = searchParams.get("sort") as ArticleSortField;
      const searchFromUrl = searchParams.get("search");
      const typeFromUrl = searchParams.get("type") as ArticleType;

      if (orderFromUrl) {
        dispatch(setOrder(orderFromUrl));
      }
      if (sortFromUrl) {
        dispatch(setSort(sortFromUrl));
      }
      if (searchFromUrl) {
        dispatch(setSearch(searchFromUrl));
      }
      if (typeFromUrl) {
        dispatch(setType(typeFromUrl));
      }
    }
    //Устанавливаем начальное состояние
    dispatch(initState());
    // Загружаем первые статьи
    dispatch(fetchArticlesList({}));
  }
});
