import { Comment } from "@/entities/comment";
import { CommentCard } from "@/entities/comment";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./CommentsList.module.scss";
import { Text } from "@/shared/ui/Text/Text";

export interface ICommentsListProps {
  comments?: Comment[];
  isLoading?: boolean;
  className?: string;
}

export function CommentsList({
  comments,
  isLoading,
  className,
}: ICommentsListProps) {
  return (
    <div className={classNames(cls.comment, {}, [className])}>
      {comments?.length ? (
        comments.map((item) => {
          return <CommentCard key={item.id} comment={item} />;
        })
      ) : (
        <Text text="Комментарии отсутствуют" />
      )}
    </div>
  );
}
