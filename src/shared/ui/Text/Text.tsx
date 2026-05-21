import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./Text.module.scss";

export enum TextTheme {
  PRIMARY = "primary",
  ERROR = "error",
}

export enum TextAlign {
  RIGHT = "right",
  LEFT = "left",
  CENTER = "center",
}

export enum TextSize {
  M = "size_m",
  L = "size_l",
  XL = "size_xl",
}

interface TextProps {
  className?: string;
  title?: string;
  text?: string;
  theme?: TextTheme;
  align?: TextAlign;
  size?: TextSize;
}

export const Text = (props: TextProps) => {
  const {
    className,
    text,
    title,
    size = TextSize.M,
    align = TextAlign.LEFT,
    theme = TextTheme.PRIMARY,
  } = props;

  return (
    <div
      className={classNames(
        cls.text,
        { [cls[theme]]: true, [cls[align]]: true, [cls[size]]: true },
        [className]
      )}
    >
      {title && <p className={cls.title}>{title}</p>}
      {text && <p className={cls.text}>{text}</p>}
    </div>
  );
};
