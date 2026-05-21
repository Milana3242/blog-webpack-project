import { createAsyncThunk } from '@reduxjs/toolkit';
import { StateSchema } from '@/app/providers/StoreProvider';
import {
    getArticlesPageHasMore,
    getArticlesPageIsLoading,
    getArticlesPageNum,
} from '../selectors/articlesPageSelectors';
import { fetchArticlesList } from './fetchArticlesList';
import { setPage } from '../slices/articlesPageSlice';

export const fetchNextArticlesPage = createAsyncThunk<
    void,
    void,
    { rejectValue: string,state: StateSchema  }
    >(
        'articlesPage/fetchNextArticlesPage',
        async (_, thunkApi) => {

            const { getState, dispatch } = thunkApi;
            // Проверяем можно ли грузить еще
            const hasMore = getArticlesPageHasMore(getState());// есть ли еще статьи
            const isLoading = getArticlesPageIsLoading(getState());// не грузим уже

            const page = getArticlesPageNum(getState());// текущая страница

            if (hasMore && !isLoading) {
                dispatch(setPage(page + 1));// увеличиваем страницу
                dispatch(fetchArticlesList({})); // грузим следующую порцию
            }
        },
    );
