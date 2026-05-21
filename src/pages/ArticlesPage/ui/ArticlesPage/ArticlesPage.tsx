import { useAppDispatch } from "@/app/providers/StoreProvider";
import { useCallback, useEffect } from "react";
import {
  DynamicModuleLoader,
  ReducersList,
} from "@/shared/lib/components/DynamicModuleLoader";
import articlesPage from "../../model/slices/articlesPageSlice";
import { Page } from "@/shared/ui/Page/Page";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./ArticlesPage.module.scss";
import { fetchNextArticlesPage } from "../../model/services/fetchNextArticlePage";
import { ArticlePageFilters } from "../ArticlePageFilters/ArticlePageFilters";
import { initArticlesPage } from "@/pages/ArticlesPage";
import { useSearchParams } from "react-router-dom";
import { ArticleInfinityList } from "../ArticleInfinityList/ArticleInfinityList";

export interface IAppProps {
  className?: string;
}

const reducers: ReducersList = {
  articlesPage: articlesPage,
};

function ArticlesPage({ className }: IAppProps) {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    dispatch(initArticlesPage(searchParams));
  }, [dispatch]);

  //срабатывает При скролле вниз
  const onLoadNextPart = useCallback(() => {
    dispatch(fetchNextArticlesPage());
  }, [dispatch]);

  return (
    <DynamicModuleLoader reducers={reducers}>
      <Page
        onScrollEnd={onLoadNextPart}
        className={classNames(cls.ArticlesPage, {}, [className])}
      >
        <ArticlePageFilters />
        <ArticleInfinityList />
      </Page>
    </DynamicModuleLoader>
  );
}

export default ArticlesPage;
