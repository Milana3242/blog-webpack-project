import { useTheme } from "@/app/providers/ThemeProvider";
import { Theme } from "@/app/providers/ThemeProvider/types";
import LightIcons from "@/shared/assets/icons/theme-light.svg";
import DarkIcons from "@/shared/assets/icons/theme-dark.svg";
import * as React from "react";
import { Button } from "@/shared/ui/Button/Button";

export interface IThemeButtonProps {}

 export function ThemeButtn (props: IThemeButtonProps) {
  const { theme, changeTheme } = useTheme();
  function a(){
    console.log('dww')
    changeTheme()

  }

  return (
    <Button onClick={a}>
      {theme == Theme.DARK ? <LightIcons /> : <DarkIcons />}

    </Button>
  );
}

export const ThemeButton=React.memo (ThemeButtn)


