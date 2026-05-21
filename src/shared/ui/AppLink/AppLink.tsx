import * as React from "react";
import { Link, LinkProps } from "react-router-dom";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./AppLink.module.scss";

export enum AppLinkTheme {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  RED = "red",
}

export interface IAppLinkProps extends LinkProps {
  className?: string;
  theme?: AppLinkTheme;
}

export function AppLink({
  to,
  className,
  children,
  theme = AppLinkTheme.PRIMARY,
  ...otherProps
}: IAppLinkProps) {
  return (
    <Link
      to={to}
      className={classNames(cls.AppLink, { [cls[theme]]: true }, [className])}
      {...otherProps}
    >
      {children}
    </Link>
  );
}
