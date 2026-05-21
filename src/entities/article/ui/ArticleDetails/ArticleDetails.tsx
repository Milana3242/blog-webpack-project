import { useAppDispatch } from "@/app/providers/StoreProvider";
import { getArticleDetailData } from "../../model/selectors/getArticleDetailData";
import { getArticleDetailError } from "../../model/selectors/getArticleDetailError";
import { getArticleDetailIsLoading } from "../../model/selectors/getArticleDetailsIsLoading";
import { ArticleBlock,  } from "../../model/types/article";
import { useSelector } from "react-redux";
import cls from './ArticleDetails.module.scss'
import articleDetail from '../../model/slices/articleSlice'
import EyeIcon from '@/shared/assets/icons/eye.svg'
import CalendarIcon from '@/shared/assets/icons/calendar.svg'
import { Skeleton } from "@/shared/ui/Skeleton/Skeleton";
import { Text, TextAlign, TextSize } from "@/shared/ui/Text/Text";
import { Avatar } from "@/shared/ui/Avatar/Avatar";
import { Icon } from "@/shared/ui/Icon/Icon";
import { memo, useEffect } from "react";
import { fetchArticleById } from "../../model/services/fetchArticleById";
import { DynamicModuleLoader, ReducersList } from "@/shared/lib/components/DynamicModuleLoader";
import { classNames } from "@/shared/lib/classnames/classnames";
import { ArticleCodeBlockComponent } from "../ArticleCodeBlockComponent/ArticleCodeBlockComponent";
import { ArticleImageBlockComponent } from "../ArticleImageBlockComponent/ArticleImageBlockComponent";
import { ArticleTextBlockComponent } from "../ArticleTextBlockComponent/ArticleTextBlockComponent";
import { HStack } from "@/shared/ui/Stack/HStack/HStack";
import { ArticleBlockType } from "../../model/consts/articleConsts";
// import { ArticleCodeBlockComponent } from "../ArticleCodeBlockComponent/ArticleCodeBlockComponent";
// import { ArticleImageBlockComponent } from "../ArticleImageBlockComponent/ArticleImageBlockComponent";
// import { ArticleTextBlockComponent } from "../ArticleTextBlockComponent/ArticleTextBlockComponent";

export interface IArticleDetailProps {
  id: string;
  className?: string;
}

const reducers: ReducersList = {
  articleDetails: articleDetail,
};


function ArticlDetails({ id, className }: IArticleDetailProps) {
  const dispatch = useAppDispatch();
  const data = useSelector(getArticleDetailData);
  const error = useSelector(getArticleDetailError);
  const isLoading = useSelector(getArticleDetailIsLoading);

  let content;

  function renderBlock(block: ArticleBlock) {
    switch (block.type) {
      case ArticleBlockType.CODE:
        return (
          <ArticleCodeBlockComponent
            key={block.id}
            block={block}
            className={cls.block}
          />
        );
      case ArticleBlockType.IMAGE:
        return (
          <ArticleImageBlockComponent
            key={block.id}
            block={block}
            className={cls.block}
          />
        );
      case ArticleBlockType.TEXT:
        return (
          <ArticleTextBlockComponent
            key={block.id}
            className={cls.block}
            block={block}
          />
        );
      default:
        return null;
    }
  }

  if (isLoading) {
    content = (
      <>
        <Skeleton
          className={cls.avatar}
          width={200}
          height={200}
          border="50%"
        />
        <Skeleton className={cls.title} width={300} height={32} />
        <Skeleton className={cls.skeleton} width={600} height={24} />
        <Skeleton className={cls.skeleton} width="100%" height={200} />
        <Skeleton className={cls.skeleton} width="100%" height={200} />
      </>
    );
  } else if (error) {
    content = (
      <Text
        size={TextSize.L}
        align={TextAlign.CENTER}
        title="Произошла ошибка при загрузке статьи."
      />
    );
  } else {
    content = (
      <>
        <HStack justify="center" className={cls.avatarWrapper}>
          <Avatar size={200} src={data?.img} className={cls.avatar} />
        </HStack>
        <Text
          className={cls.title}
          title={data?.title}
          text={data?.subtitle}
          size={TextSize.L}
        />
        <HStack >
          <Icon className={cls.icon} Svg={EyeIcon} />
          <Text text={String(data?.views)} />
        </HStack>
        <div className={cls.articleInfo}>
          <Icon className={cls.icon} Svg={CalendarIcon} />
          <Text text={data?.createdAt} />
        </div>
        {/* в скобки в renderBlock не передаем ничего так как работает так же как data?.blocks.map(block => renderBlock(block)) */}
        {data?.blocks.map(renderBlock)}
      </>
    );
  }

  useEffect(() => {
    dispatch(fetchArticleById(id));
  }, [dispatch, id]);


  return (
    <DynamicModuleLoader  reducers={reducers}>
      <div className={classNames(cls.ArticleDetails, {}, [className])}>
        {content}
      </div>
    </DynamicModuleLoader>
  );
}

export const ArticleDetails = memo(ArticlDetails);
