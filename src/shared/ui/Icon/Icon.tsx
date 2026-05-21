import React, { memo } from "react";
import cls from "./Icon.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  Svg: React.VFC<React.SVGProps<SVGSVGElement>>;
  inverted?: boolean;
}

export const Icon = memo((props: IconProps) => {
  const { className, Svg, inverted, ...otherProps } = props;

  return (
    <Svg
      className={classNames(
        inverted === true ? cls.Icon : cls.IconInverted,
        {},
        [className]
      )}
      {...otherProps}
    />
  );
});
