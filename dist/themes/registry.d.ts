import { ClockThemeRenderer } from '../types';
export declare const builtInThemes: Record<string, ClockThemeRenderer>;
export declare function registerBuiltInThemes(themes: Record<string, ClockThemeRenderer>): void;
export declare function getTheme(themeName?: string): ClockThemeRenderer;
export declare function registerTheme(theme: ClockThemeRenderer): void;
export declare function getAvailableThemes(): string[];
