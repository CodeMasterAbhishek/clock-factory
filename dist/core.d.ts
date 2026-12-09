import { AnalogClock } from './AnalogClock';
import { ClockOptions } from './types';
import { getTimeData } from './engine/time';
import { renderClockSVG, renderClockLayers } from './engine/renderer';
import { getTheme, registerTheme, getAvailableThemes } from './themes/registry';
/**
 * Programmatic helper to create and mount an analog clock to any DOM element.
 */
export declare function createClock(target: HTMLElement | string, options?: ClockOptions): AnalogClock;
export { AnalogClock, getTimeData, renderClockSVG, renderClockLayers, getTheme, registerTheme, getAvailableThemes };
export * from './types';
export default AnalogClock;
