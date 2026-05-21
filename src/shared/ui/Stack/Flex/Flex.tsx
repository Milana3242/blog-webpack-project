import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import cls from "./Flex.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";

export type FlexJustify = "start" | "center" | "spacebetween" | "end";
export type FlexAlign = "start" | "center" | "end";
export type FlexDirection = "column" | "row";
export type FlexGap = "4" | "8" | "16" | "32";

const justifyClasses: Record<FlexJustify, string> = {
  start: cls.justifyStart,
  center: cls.justifyCenter,
  end: cls.justifyEnd,
  spacebetween: cls.justifyBetween,
};

const alignClasses: Record<FlexAlign, string> = {
  start: cls.alignStart,
  center: cls.alignCenter,
  end: cls.alignEnd,
};

const directionClasses: Record<FlexDirection, string> = {
  row: cls.directionRow,
  column: cls.directionColumn,
};

const gapClasses: Record<FlexGap, string> = {
  4: cls.gap4,
  8: cls.gap8,
  16: cls.gap16,
  32: cls.gap32,
};

type DivProps = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

export interface IFlexProps extends DivProps {
  justify?: FlexJustify;
  align?: FlexAlign;
  gap?: FlexGap;
  children?: ReactNode;
  max?: boolean;
  direction?: FlexDirection;
  className?: string;
}

export function Flex({
  gap,
  children,
  max,
  className,
  justify = "start",
  align = "center",
  direction = "row",
}: IFlexProps) {

  const classes = [
    className,
    justifyClasses[justify],
    alignClasses[align],
    directionClasses[direction],
    gap && gapClasses[gap],
  ];

  const mods = {
    [cls.max]: max,
  };

  return <div className={classNames(cls.Flex, mods, classes)}>{children}</div>;
}
