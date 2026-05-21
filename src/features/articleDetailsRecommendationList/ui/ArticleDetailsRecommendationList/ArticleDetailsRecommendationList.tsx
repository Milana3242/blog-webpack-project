import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./ArticleDetailsRecommendationList.module.scss";
import { ArticleList } from "@/entities/article";
import { Text, TextSize } from "@/shared/ui/Text/Text";
import { VStack } from "@/shared/ui/Stack/VStack/VStack";
import { useArticleRecommendationsList } from "../../api/articleRecommendationsApi";

interface IArticleDetailsRecommendationListProps {
  className?: string;
}

export function ArticleDetailsRecommendationList({
  className,
}: IArticleDetailsRecommendationListProps) {

  const {data:recommendations,isLoading,error}=useArticleRecommendationsList(3)

  if (isLoading || error ||!recommendations) {
    return null;
}
  return (
    <VStack gap="8" className={classNames('', {}, [className])}>
      <Text
        size={TextSize.L}
        className={cls.commentTitle}
        title="Рекомендуем"
      />
      <ArticleList
        articles={recommendations}
        isLoading={isLoading}
        className={cls.recommendations}
        target="_blank"
      />
    </VStack>
  );
}
