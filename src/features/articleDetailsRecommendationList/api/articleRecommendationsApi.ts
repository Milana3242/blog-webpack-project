import { Article } from '@/entities/article';
import { rtkApi } from '@/shared/api/rtkApi';

//добавление в rtkApi endpoints новый endpoints,который отправляет запрос на бэк для получения статей с параметром:limit
const recommendationsApi = rtkApi.injectEndpoints({
    endpoints: (build) => ({
        getArticleRecommendationsList: build.query<Article[],number>({
            query: (limit) => ({
                url: '/articles',
                params: {
                    _limit: limit,
                },
            }),
        }),
    }),
});
//через эту константу можно получить все необходимые параметры-data,isLoading,error и тд
export const useArticleRecommendationsList = recommendationsApi.useGetArticleRecommendationsListQuery;
