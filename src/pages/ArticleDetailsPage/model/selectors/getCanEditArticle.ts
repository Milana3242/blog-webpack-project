import { createSelector } from '@reduxjs/toolkit';
import { getUserAuthData } from '@/entities/user';
import { getArticleDetailData } from '@/entities/article';

export const getCanEditArticle = createSelector(
    getArticleDetailData,
    getUserAuthData,
    (article, user) => {
        if (!article || !user) {
            return false;
        }


        return article.user.id === user.id;
    },
);
