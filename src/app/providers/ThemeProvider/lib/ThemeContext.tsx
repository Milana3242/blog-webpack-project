import React from "react";
import { ThemeContextProps } from "../types";




export const ThemeContext = React.createContext<ThemeContextProps>({});

export const LOCAL_STORAGE_THEME_KEY = 'theme';
