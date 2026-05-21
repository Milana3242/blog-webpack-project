import * as React from "react";
import { useTranslation } from "react-i18next";

export interface IMainPageProps {}

function MainPage(props: IMainPageProps) {
  const { t } = useTranslation();

  return <div>{t("Главная страница")}</div>;
}

export default MainPage;
