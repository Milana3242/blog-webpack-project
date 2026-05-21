import * as React from "react";
import { LOCAL_STORAGE_THEME_KEY, ThemeContext } from "./ThemeContext";
import { Theme } from "../types";

export interface IuseThemProps {}

export function useTheme() {
  const { theme, setTheme } = React.useContext(ThemeContext);

  function changeTheme() {
    let newTheme: Theme;
    switch (theme) {
    case Theme.DARK:
        newTheme = Theme.LIGHT;
        break;
    case Theme.LIGHT:
        newTheme = Theme.ORANGE;
        break;
    case Theme.ORANGE:
        newTheme = Theme.DARK;
        break;
    default:
        newTheme = Theme.LIGHT;
    }
    setTheme?.(newTheme);
    localStorage.setItem(LOCAL_STORAGE_THEME_KEY, newTheme);
};

  return {
    theme: theme || Theme.LIGHT,
    changeTheme,
  };
}
