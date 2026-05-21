import { useAppDispatch } from "@/app/providers/StoreProvider";
import { getAddCommentData } from "@/features/addCommentForm";
import { setText } from "../../model/slice/addCommentSlice";
import { useSelector } from "react-redux";
import {
  DynamicModuleLoader,
  ReducersList,
} from "@/shared/lib/components/DynamicModuleLoader";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";
import { addCommentData } from "../../model/services/addCommentData";
import addComment from "../../model/slice/addCommentSlice";
import { useParams } from "react-router-dom";
import cls from "./AddComment.module.scss";
import { fetchCommentsListByArticleId } from "@/features/CommentsList";

export interface IAddCommentFormProps {}

const reducers: ReducersList = {
  addCommentForm: addComment,
};

export function AddCommentForm(props: IAddCommentFormProps) {
  const text = useSelector(getAddCommentData);
  const dispatch = useAppDispatch();
  function onChangeTextComment(value: string) {
    dispatch(setText(value));
  }

  const { id } = useParams();

  function addNewComment() {
    dispatch(addCommentData());
    if (id) {
      dispatch(fetchCommentsListByArticleId(id));
      dispatch(setText(""));
    }
  }

  return (
    <DynamicModuleLoader reducers={reducers}>
      <div className={cls.comment_btn}>
        <Input
          value={text}
          onChange={onChangeTextComment}
          placeholder="Введите комментарий"
        />
        <Button onClick={addNewComment}>Добавить</Button>
      </div>
    </DynamicModuleLoader>
  );
}
