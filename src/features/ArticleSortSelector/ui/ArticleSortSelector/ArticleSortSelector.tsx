import { ArticleSortField } from "../../../../entities/article/model/consts/articleConsts";
import { useMemo } from "react";
import { SortOrder } from "@/shared/types";
import { Select, SelectOption } from "@/shared/ui/Select/Select";

export interface IArticleSortSelectorProps {
  order?: SortOrder;
  sort?: ArticleSortField;
  onChangeOrder: (newOrder: SortOrder) => void;
  onChangeSort: (newSort: ArticleSortField) => void;
}

export function ArticleSortSelector({
  order,
  sort,
  onChangeOrder,
  onChangeSort,
}: IArticleSortSelectorProps) {
  const orderOptions = useMemo<SelectOption[]>(
    () => [
      {
        value: "asc",
        content: "возрастанию",
      },
      {
        value: "desc",
        content: "убыванию",
      },
    ],
    []
  );

  const sortFieldOptions = useMemo<SelectOption[]>(
    () => [
      {
        value: ArticleSortField.CREATEAT,
        content: "дате создания",
      },
      {
        value: ArticleSortField.TITLE,
        content: "названию",
      },
      {
        value: ArticleSortField.VIEWS,
        content: "просмотрам",
      },
    ],
    []
  );

  function changeOrderHandler(newOrder: string) {
    onChangeOrder(newOrder as SortOrder);
  }
  function changeSortHandler(newSort: string) {
    onChangeSort(newSort as ArticleSortField);
  }
  return (
    <div>
      <Select
        onChange={changeOrderHandler}
        value={order}
        options={orderOptions}
        label="Сортировать по:"
      />
      <Select
        onChange={changeSortHandler}
        value={sort}
        options={sortFieldOptions}
        label="по:"
      />
    </div>
  );
}
