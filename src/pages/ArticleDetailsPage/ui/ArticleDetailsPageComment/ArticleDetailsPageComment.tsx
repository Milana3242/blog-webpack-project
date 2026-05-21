import { useAppDispatch } from "@/app/providers/StoreProvider";
import { CommentsList } from "@/features/CommentsList";
import { fetchCommentsListByArticleId } from "@/features/CommentsList";
import { getArticleComments } from "@/features/CommentsList/model/slice/articleDetailsPageCommentsSlice";
import { AddCommentForm } from "@/features/addCommentForm";
import { fetchArticleRecommendations } from "@/pages/ArticleDetailsPage";
import * as React from "react";
import cls from "./ArticleDetailsPageComment.module.scss";
import { useSelector } from "react-redux";
import { Text, TextSize } from "@/shared/ui/Text/Text";

export interface IArticleDetailsPageCommentProps {
  id: string;
}

export function ArticleDetailsPageComment({
  id,
}: IArticleDetailsPageCommentProps) {
  const dispatch = useAppDispatch();

  const comments = useSelector(getArticleComments.selectAll);

  React.useEffect(() => {
    if (id) {
      dispatch(fetchCommentsListByArticleId(id));
      dispatch(fetchArticleRecommendations());
    }
  }, [dispatch]);

  return (
    <>
      <Text
        size={TextSize.L}
        className={cls.commentTitle}
        title="Комментарии"
      />
      <AddCommentForm />
      <CommentsList comments={comments} />
    </>
  );
}
