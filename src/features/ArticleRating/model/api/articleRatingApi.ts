import { RatingSchema } from '@/entities/rating';
import { rtkApi } from '@/shared/api/rtkApi';


//добавление в rtkApi endpoints новый endpoints,который отправляет запрос на бэк для получения  рейтинга определенной статьи с параметрами:articleId,userId
const articleRatingApi = rtkApi.injectEndpoints({
    endpoints: (build) => ({
        getArticleRating: build.query<RatingSchema[], {articleId:string,userId:string}>({
            query: ({ articleId, userId }) => ({
                url: '/article-ratings',
                params: {
                    userId,
                    articleId,
                },
            }),
        }),
        rateArticle: build.mutation<void, {articleId:string,userId:string,feedback?:string,rate:number}>({
            query: (arg) => ({
                url: '/article-ratings',
                method:"post",
                body:arg
            }),
        }),

    }),
});
//через эту константу можно получить все необходимые параметры-data,isLoading,error и тд
export const useGetArticleRating = articleRatingApi.useGetArticleRatingQuery;

export const useRateArticle = articleRatingApi.useRateArticleMutation;


