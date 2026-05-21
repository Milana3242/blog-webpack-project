import { ReactNode } from "react";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./Card.module.scss";

export enum CardTheme {
  OUTLINED = "outlined",
  NORMAL = "normal",
}

export interface ICardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  theme?: CardTheme;
}

export function Card({
  children,
  className,
  onClick,
  theme = CardTheme.NORMAL,
}: ICardProps) {
  return (
    <div
      onClick={onClick}
      className={classNames(cls.Card, {}, [className, cls[theme]])}
    >
      {children}
    </div>
  );
}
