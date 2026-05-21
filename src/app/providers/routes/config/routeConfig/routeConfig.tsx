import { RouteProps } from "react-router-dom";
import { MainPage } from "@/pages/MainPage";
import { AboutPage } from "@/pages/AboutPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { ArticlesPage } from "@/pages/ArticlesPage";
import { ArticleDetailsPage } from "@/pages/ArticleDetailsPage";
import { ArticleEditPage } from "@/pages/ArticleEditPage";
import {
  AppRoutes,
  getRouteAbout,
  getRouteAdmin,
  getRouteArticleCreate,
  getRouteArticleDetails,
  getRouteArticleEdit,
  getRouteForbidden,
  getRouteArticles,
  getRouteMain,
  getRouteProfile,
} from '@/shared/const/routes';

export const routeConfig: Record<AppRoutes, RouteProps> = {
  [AppRoutes.MAIN]: {
    path: getRouteMain(),
    element: <MainPage />,
},
[AppRoutes.ABOUT]: {
    path: getRouteAbout(),
    element: <AboutPage />,
},
[AppRoutes.PROFILE]: {
    path: getRouteProfile(':id'),
    element: <ProfilePage />,
},
[AppRoutes.ARTICLES]: {
    path: getRouteArticles(),
    element: <ArticlesPage />,
},
[AppRoutes.ARTICLE]: {
    path: getRouteArticleDetails(':id'),
    element: <ArticleDetailsPage />,
},
[AppRoutes.ARTICLE_CREATE]: {
    path: getRouteArticleCreate(),
    element: <ArticleEditPage />,
},
[AppRoutes.ARTICLE_EDIT]: {
    path: getRouteArticleEdit(':id'),
    element: <ArticleEditPage />,
},

// last
[AppRoutes.NOT_FOUND]: {
    path: '*',
    element: <NotFoundPage />,
},
};
