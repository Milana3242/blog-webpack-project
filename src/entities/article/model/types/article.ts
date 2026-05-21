import { User } from "@/entities/user";
import { ArticleBlockType, ArticleType } from "../consts/articleConsts";

export interface ArticlesBlockBase {
  id: string;
  type: string;
}

// export enum ArticleBlockType {
//   CODE = "CODE",
//   IMAGE = "IMAGE",
//   TEXT = "TEXT",
// }

// export enum ArticleSortField {
//   VIEWS = 'views',
//   TITLE = 'title',
//   CREATEAT = 'createdAt',
// }

export interface ArticleCodeBlock extends ArticlesBlockBase {
  type: ArticleBlockType.CODE;
  code: string;
}
export interface ArticleTextBlock extends ArticlesBlockBase {
  type: ArticleBlockType.TEXT;
  title: string;
  paragraphs: string[];
}
export interface ArticleImageBlock extends ArticlesBlockBase {
  type: ArticleBlockType.IMAGE;
  src: string;
  title: string;
}

export type ArticleBlock =
  | ArticleCodeBlock
  | ArticleTextBlock
  | ArticleImageBlock;

//   export enum ArticleType {
//     ALL = 'ALL',
//     IT = 'IT',
//     SCIENCE = 'SCIENCE',
//     ECONOMICS = 'ECONOMICS'
// }

// export enum ArticleView {
//   BIG = "BIG",
//   SMALL = "SMALL",
// }

export interface Article {
  id: string;
  title: string;
  user: User;
  subtitle: string;
  img: string;
  views: number;
  createdAt: string;
  type: ArticleType[];
  blocks: ArticleBlock[];
}
