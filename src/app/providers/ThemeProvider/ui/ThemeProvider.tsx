import * as React from "react";
import { ThemeContext } from "../lib/ThemeContext";
import { Theme } from "../types";

export interface IAppProps {}

export function ThemeProvider({ children }: any) {
  const [theme, setTheme] = React.useState<Theme>(Theme.LIGHT);

  const defaultTheme = React.useMemo(() => {
    return { theme: theme, setTheme: setTheme };
  }, [theme]);

  return (
    <ThemeContext.Provider value={defaultTheme}>
      {children}
    </ThemeContext.Provider>
  );
}
