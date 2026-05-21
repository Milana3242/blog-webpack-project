import {
  Article,
  ArticleTextBlock,
} from "../../model/types/article";
import {} from "react";
import { Icon } from "@/shared/ui/Icon/Icon";
import { Text } from "@/shared/ui/Text/Text";
import eye from "@/shared/assets/icons/eye.svg";
import cls from "./ArticleListItem.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";
import { Card } from "@/shared/ui/Card/Card";
import { Avatar } from "@/shared/ui/Avatar/Avatar";
import { Button } from "@/shared/ui/Button/Button";
import { ButtonTheme } from "@/shared/ui/Button/Button";
import { ArticleTextBlockComponent } from "../ArticleTextBlockComponent/ArticleTextBlockComponent";
import { useNavigate } from "react-router-dom";
import { HStack } from "@/shared/ui/Stack/HStack/HStack";
import { ArticleBlockType, ArticleView } from "../../model/consts/articleConsts";
import { getRouteArticleDetails } from "@/shared/const/routes";
import { AppImage } from "@/shared/ui/AppImage/AppImage";
import { Skeleton } from "@/shared/ui/Skeleton/Skeleton";
export interface IArticleListItemProps {
  className?: string;
  article: Article;
  view?: ArticleView;
}

export function ArticleListItem({
  article,
  view,
  className,
}: IArticleListItemProps) {
  const navigate = useNavigate();

  const types = <Text text={article.type.join(", ")} className={cls.types} />;
  const views = (
    <>
      <Text text={String(article.views)} className={cls.views} />
      <Icon Svg={eye} />
    </>
  );

  function onOpenArticle() {
    navigate(getRouteArticleDetails(article.id));
  }

  if (view === ArticleView.BIG) {
    const textBlock = article.blocks.find(
      (block) => block.type === ArticleBlockType.TEXT
    ) as ArticleTextBlock;
    return (
      <div
        className={classNames(cls.ArticleListItem, {}, [className, cls[view]])}
      >
        <Card className={cls.card}>
          <HStack>
            <Avatar size={30} src={article.user.avatar} />
            <Text text={article.user.username} className={cls.username} />
            <Text text={article.createdAt} className={cls.date} />
          </HStack>
          <Text title={article.title} className={cls.title} />
          {types}
          <AppImage fallback={<Skeleton width={'100%'} height={250}/>}  src={article.img} className={cls.img} alt={article.title} />
          {textBlock && (
            <ArticleTextBlockComponent
              block={textBlock}
              className={cls.textBlock}
            />
          )}
          <HStack className={cls.footer}>
            <Button onClick={onOpenArticle} theme={ButtonTheme.OUTLINE}>
              Читать далее...
            </Button>
            {views}
          </HStack>
        </Card>
      </div>
    );
  }

  return (
    <div className={classNames(cls.SMALL, {}, [className])}>
      <Card onClick={onOpenArticle}>
        <div className={cls.imageWrapper}>
          <AppImage fallback={<Skeleton width={150} height={150}/>} width={150} height={150} src={article.img} className={cls.img} />
          <Text text={article.createdAt} className={cls.date} />
        </div>
        <HStack className={cls.infoWrapper}>
          {types}
          {views}
        </HStack>
        <Text text={article?.title} className={cls.title} />
      </Card>
    </div>
  );
}
