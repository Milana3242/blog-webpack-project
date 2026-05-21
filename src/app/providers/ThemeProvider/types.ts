export enum Theme {
    LIGHT = 'light',
    DARK = 'dark',
    ORANGE = 'orange',
}

export interface ThemeContextProps {
    theme?: Theme;
    setTheme?: (theme: Theme) => void;
}