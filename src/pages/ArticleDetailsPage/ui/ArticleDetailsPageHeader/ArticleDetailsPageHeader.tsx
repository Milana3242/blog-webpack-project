import { getArticleDetailData } from "@/entities/article";
import { getCanEditArticle } from "@/pages/ArticleDetailsPage";
import * as React from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Button, ButtonTheme } from "@/shared/ui/Button/Button";
import {
  getRouteArticleDetails,
  getRouteArticles,
} from "@/shared/const/routes";

export interface IArticleDetailsPageHeaderProps {}

export function ArticleDetailsPageHeader() {
  const navigate = useNavigate();
  const article = useSelector(getArticleDetailData);
  const canEdit = useSelector(getCanEditArticle);
  function onBackArticle() {
    navigate(getRouteArticles());
  }
  function onEditArticle() {
    if (!article) return null;
    navigate(getRouteArticleDetails(article?.id));
  }

  return (
    <div>
      <Button theme={ButtonTheme.OUTLINE} onClick={onBackArticle}>
        Назад к списку
      </Button>
      {canEdit && (
        <Button theme={ButtonTheme.OUTLINE} onClick={onEditArticle}>
          Редактировать
        </Button>
      )}
    </div>
  );
}
