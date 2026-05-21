import { useAppDispatch } from "@/app/providers/StoreProvider";
import { ArticleSortField, ArticleType, ArticleView } from "@/entities/article";
import {
  getArticlesPageIsLoading,
  getArticlesPageOrder,
  getArticlesPageSearch,
  getArticlesPageSort,
  getArticlesPageType,
  getArticlesPageView,
} from "@/pages/ArticlesPage";
import {
  getArticles,
  setOrder,
  setPage,
  setSearch,
  setSort,
  setType,
  setView,
} from "@/pages/ArticlesPage/model/slices/articlesPageSlice";
import cls from "./ArticlePageFilters.module.scss";
import { useSelector } from "react-redux";
import { Card } from "@/shared/ui/Card/Card";
import { Input } from "@/shared/ui/Input/Input";
import { SortOrder } from "@/shared/types";
import { fetchArticlesList } from "@/pages/ArticlesPage";
import { useDebounce } from "@/shared/lib/hooks/useDebounce";
import { ArticleViewSelector } from "@/features/ArticleViewSelector";
import { ArticleSortSelector } from "@/features/ArticleSortSelector";
import { ArticleTypeSelector } from "@/features/ArticleTypeSelector";

export interface IArticlePageFltersProps {}

export function ArticlePageFilters(props: IArticlePageFltersProps) {
  const dispatch = useAppDispatch();
  const view = useSelector(getArticlesPageView);
  const sort = useSelector(getArticlesPageSort);
  const order = useSelector(getArticlesPageOrder);
  const search = useSelector(getArticlesPageSearch);
  const articles = useSelector(getArticles.selectAll);
  const isLoading = useSelector(getArticlesPageIsLoading);
  const type = useSelector(getArticlesPageType);
  const debounce = useDebounce(fetchData, 500);

  //выкачка статей по обновленным параметрам(sort,search, ...)
  function fetchData() {
    dispatch(fetchArticlesList({ replace: true }));
  }

  function onChangeView(view: ArticleView) {
    dispatch(setView(view));
  }
  function onChangeSort(newSort: ArticleSortField) {
    console.log("sort");
    dispatch(setSort(newSort));
    dispatch(setPage(1));
    fetchData();
  }
  function onChangeOrder(newSort: SortOrder) {
    dispatch(setOrder(newSort));
    dispatch(setPage(1));
    fetchData();
  }

  function onChangeSearch(search: string) {
    dispatch(setSearch(search));
    dispatch(setPage(1));
    debounce();
  }

  function onChangeType(type: ArticleType) {
    dispatch(setType(type));
    dispatch(setPage(1));
    fetchData();
  }

  console.log(articles, isLoading);

  return (
    <div>
      <div className={cls.sortWrapper}>
        <ArticleSortSelector
          order={order}
          sort={sort}
          onChangeOrder={onChangeOrder}
          onChangeSort={onChangeSort}
        />
        <ArticleViewSelector view={view} onViewClick={onChangeView} />
      </div>
      <div>
        <Card className={cls.search}>
          <Input value={search} onChange={onChangeSearch} placeholder="" />
        </Card>
      </div>
      {articles.length <= 0 && isLoading === false ? (
        <div>Ничего не найдено!!</div>
      ) : (
        <></>
      )}
      <ArticleTypeSelector onChangeType={onChangeType} value={type} />
    </div>
  );
}
