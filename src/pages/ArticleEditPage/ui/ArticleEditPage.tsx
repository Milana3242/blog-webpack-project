import { } from "react";
import { useParams } from "react-router-dom";
import { Page } from "@/shared/ui/Page/Page";

export interface IAppProps {}

function ArticleEditPage(props: IAppProps) {
  const { id } = useParams();
  const isEdit = Boolean(id);

  return <Page>{isEdit ? "Редактирование" : "Создание"} статьи</Page>;
}

export default ArticleEditPage;
