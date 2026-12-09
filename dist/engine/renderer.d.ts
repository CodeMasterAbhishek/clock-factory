import { ClockOptions, ThemeColors, TimeData } from '../types';
export declare const GLOBAL_SVG_DEFS: string;
export declare function resolveColors(defaultColors: Partial<ThemeColors>, options: ClockOptions): ThemeColors;
export interface RenderedClockLayers {
    dialMarkup: string;
    handsMarkup: string;
    overlayMarkup: string;
    themeStyles: string;
    timeLabel: string;
}
export declare function renderClockLayers(options: ClockOptions, time: TimeData): RenderedClockLayers;
export declare function renderClockSVG(options: ClockOptions, time: TimeData): string;
