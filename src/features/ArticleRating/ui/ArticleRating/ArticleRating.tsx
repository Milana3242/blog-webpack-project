import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./ArticleRating.module.scss";
import { Rating } from "@/entities/rating";
import { useSelector } from "react-redux";
import { getUserAuthData } from "@/entities/user";
import {
  useGetArticleRating,
  useRateArticle,
} from "../../model/api/articleRatingApi";

export interface IArticleRatingProps {
  className?: string;
  articleId?: string;
}

function ArticleRating({ className, articleId }: IArticleRatingProps) {
  const userData = useSelector(getUserAuthData);
  const [rateArticleMutation] = useRateArticle();

  if (!articleId) {
    return null;
  }

  const { data } = useGetArticleRating({
    articleId,
    userId: userData?.id ?? "",
  });

  function handleRateArticle(starsCount: number, feedback?: string) {
    if (!articleId) return null;

    try {
      rateArticleMutation({
        articleId,
        userId: userData?.id ?? "",
        rate: starsCount,
        feedback,
      });
    } catch (error) {
      console.log(error);
    }
  }

  function onAccept(starsCount: number, feedback?: string) {
    handleRateArticle(starsCount, feedback);
  }
  function onCancel(starsCount: number) {
    handleRateArticle(starsCount);
  }

  return (
    <Rating
      onCancel={onCancel} //получаем чисто звезды
      onAccept={onAccept} //получаем звезды и комментарий
      hasFeedBack
      rate={data?.[0]?.rate}
      title="Oцените пж"
      feedBackTitle="Оцените"
      className={className}
    />
  );
}

export default ArticleRating;
