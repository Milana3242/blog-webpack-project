import { Suspense, lazy } from "react";
import { IArticleRatingProps } from "./ArticleRating";

const ArticleRatingAsync = lazy(() => import("./ArticleRating"));

export const ArticleRatingLazy = ({//просто сразу обернутый в Suspense отдаем наверх
  className,
  articleId,
}: IArticleRatingProps) => (
  <Suspense fallback={"..."}>
    <ArticleRatingAsync className={className} articleId={articleId} />
  </Suspense>
);
