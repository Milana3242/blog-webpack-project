import { getRouteArticles, getRouteProfile } from './../../../../shared/const/routes';
import { createSelector } from "@reduxjs/toolkit";
import { getUserAuthData } from "@/entities/user";
import AboutIcon from "@/shared/assets/icons/home.svg";
import MainIcon from "@/shared/assets/icons/user.svg";
import ProfileIcon from "@/shared/assets/icons/profile.svg";
import { getRouteAbout, getRouteMain } from "@/shared/const/routes";

export interface SidebarItemType {
  path: string;
  text: string;
  Icon: React.VFC<React.SVGProps<SVGSVGElement>>;
}

export const getSidebarItems = createSelector(getUserAuthData, (userData) => {
  const SidebarItemsList: SidebarItemType[] = [
    {
      path: getRouteMain(),
      Icon: MainIcon,
      text: "Главная",
    },
    {
      path: getRouteAbout(),
      Icon: AboutIcon,
      text: "О сайте",
    },
  ];

  if (userData) {
    SidebarItemsList.push(
      {
        path: getRouteProfile(userData.id), //добавляем id текущего пользователя
        Icon: ProfileIcon,
        text: "Профиль",
      },
      {
        path: getRouteArticles(),
        Icon: ProfileIcon,
        text: "Статьи",
      }
    );
  }

  return SidebarItemsList;
});
