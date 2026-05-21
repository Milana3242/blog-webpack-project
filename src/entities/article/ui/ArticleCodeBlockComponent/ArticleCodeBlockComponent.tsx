import { ArticleCodeBlock } from "../../model/types/article";
import { Code } from "@/shared/ui/Code/Code";

export interface IAppProps {
  block: ArticleCodeBlock;
  className?: string;
}

export function ArticleCodeBlockComponent({ block, className }: IAppProps) {
  return (
    <div>
      <Code text={block.code}></Code>
    </div>
  );
}
