import { ArticleList } from "@/entities/article";
import cls from "./ArticleInfinityList.module.scss";
import { useSelector } from "react-redux";
import { getArticles } from "../../model/slices/articlesPageSlice";
import {
  getArticlesPageIsLoading,
  getArticlesPageView,
} from "@/pages/ArticlesPage";

export interface IArticleInfinityListProps {}

export function ArticleInfinityList(props: IArticleInfinityListProps) {
  const articles = useSelector(getArticles.selectAll);
  const isLoading = useSelector(getArticlesPageIsLoading);
  const view = useSelector(getArticlesPageView);

  return (
    <ArticleList
      className={cls.list}
      isLoading={isLoading}
      view={view}
      articles={articles}
    />
  );
}
