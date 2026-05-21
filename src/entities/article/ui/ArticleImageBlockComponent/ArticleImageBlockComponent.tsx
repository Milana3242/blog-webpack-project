import { ArticleImageBlock } from "../../model/types/article";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./ArticleImageBlockComponent.module.scss";
import { Text, TextAlign } from "@/shared/ui/Text/Text";
export interface IAppProps {
  block: ArticleImageBlock;
  className?: string;
}

export function ArticleImageBlockComponent({ block, className }: IAppProps) {
  return (
    <div className={classNames(cls.ArticleImage, {}, [className])}>
      {block.title && <Text text={block.title} align={TextAlign.CENTER} />}
      <img src={block.src} alt="Image" className={classNames(cls.img)} />
    </div>
  );
}
