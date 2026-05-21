import { useParams } from "react-router-dom";
import cls from "./ArticleDetailsPage.module.scss";
import { ArticleDetails } from "@/entities/article";
import {
  DynamicModuleLoader,
  ReducersList,
} from "@/shared/lib/components/DynamicModuleLoader";
import { classNames } from "@/shared/lib/classnames/classnames";
import { Page } from "@/shared/ui/Page/Page";
import { ArticleDetailsPageHeader } from "../ArticleDetailsPageHeader/ArticleDetailsPageHeader";
import { articleDetailsPageReducer } from "@/pages/ArticleDetailsPage/model/slices";
import { ArticleDetailsRecommendationList } from "@/features/articleDetailsRecommendationList";
import { ArticleDetailsPageComment } from "../ArticleDetailsPageComment/ArticleDetailsPageComment";
import { ArticleRating } from "@/features/ArticleRating";

export interface IArticleDetailPageProps {
  className?: string;
}

const reducers: ReducersList = {
  articleDetailsPage: articleDetailsPageReducer,
};

function ArticleDetailsPage({ className }: IArticleDetailPageProps) {
  const { id } = useParams();

  if (!id) {
    return <div>STOP!!ID NOT FOUND</div>;
  }

  return (
    <DynamicModuleLoader reducers={reducers} removeAfterUnmount>
      <Page className={classNames(cls.ArticleDetailsPage, {}, [className])}>
        <ArticleDetailsPageHeader />
        <ArticleDetails id={id} />
        <ArticleRating articleId={id}/>
        <ArticleDetailsRecommendationList />
        <ArticleDetailsPageComment id={id}/>
      </Page>
    </DynamicModuleLoader>
  );
}

export default ArticleDetailsPage;
