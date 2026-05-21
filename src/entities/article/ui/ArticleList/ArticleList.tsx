import { Article } from "../../model/types/article";
import {} from "react";
import { ArticleListItem } from "../ArticleListItem/ArticleListItem";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./ArticleList.module.scss";
import { ArticleListItemSkeleton } from "../ArticleListItem/ArticleListItemSkeleton";
import { ArticleView } from "../../model/consts/articleConsts";

export interface IAppProps {
  className?: string;
  isLoading?: boolean;
  view?: ArticleView;
  articles: Article[];
  target?: string;
}

export function ArticleList({
  className,
  isLoading,
  view = ArticleView.SMALL,
  articles,
}: IAppProps) {
  const getSkeletons = (view: ArticleView) =>
    new Array(view === ArticleView.SMALL ? 9 : 3)
      .fill(0)
      .map((item, index) => (
        <ArticleListItemSkeleton className={cls.card} key={index} view={view} />
      ));

  function renderArticleItem(article: Article) {
    return (
      <ArticleListItem view={view} article={article} className={cls.card} />
    );
  }

  return (
    <div className={classNames(cls.ArticleList, {}, [className, cls[view]])}>
      {articles.length > 0
        ? articles.map((article) => renderArticleItem(article))
        : null}
      {isLoading && getSkeletons(view)}
    </div>
  );
}
