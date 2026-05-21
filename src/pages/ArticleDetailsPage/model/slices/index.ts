import { combineReducers } from '@reduxjs/toolkit';
import { ArticleDetailsPageSchema } from '../types';
import  articleDetailsCommentsReducer  from '@/features/CommentsList/model/slice/articleDetailsPageCommentsSlice';
import  articleDetailsPageRecommendationsReducer  from './articleDetailsPageRecommendationsSlice';

export const articleDetailsPageReducer = combineReducers<ArticleDetailsPageSchema>({
    recommendations: articleDetailsPageRecommendationsReducer,
    comments: articleDetailsCommentsReducer,
});
