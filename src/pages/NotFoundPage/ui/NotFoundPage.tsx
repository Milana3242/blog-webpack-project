import * as React from "react";
import cls from "./NotFoundPage.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";
import { useTranslation } from "react-i18next";

export interface IAppProps {}

export function NotFoundPage(props: IAppProps) {
  const { t } = useTranslation();
  return (
    <div className={classNames(cls.NotFoundPage)}>{t("нет страницы")}</div>
  );
}
