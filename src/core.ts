import { AnalogClock } from './AnalogClock';
import { ClockOptions } from './types';
import { getTimeData } from './engine/time';
import { renderClockSVG, renderClockLayers } from './engine/renderer';
import { getTheme, registerTheme, getAvailableThemes } from './themes/registry';

// Auto-register custom element if in a browser environment
if (typeof window !== 'undefined' && typeof customElements !== 'undefined') {
  if (!customElements.get('analog-clock')) {
    customElements.define('analog-clock', AnalogClock);
  }
}

const OPTION_TO_ATTR: ReadonlyArray<[keyof ClockOptions, string]> = [
  ['theme', 'theme'],
  ['timezone', 'timezone'],
  ['size', 'size'],
  ['smooth', 'smooth'],
  ['accentColor', 'accent-color'],
  ['faceColor', 'face-color'],
  ['handColor', 'hand-color'],
  ['showSeconds', 'show-seconds'],
  ['showNumbers', 'show-numbers'],
  ['showTicks', 'show-ticks'],
  ['showDate', 'show-date'],
  ['label', 'label'],
  ['blink', 'blink']
];

/**
 * Programmatic helper to create and mount an analog clock to any DOM element.
 */
export function createClock(target: HTMLElement | string, options: ClockOptions = {}): AnalogClock {
  const container = typeof target === 'string' ? document.querySelector(target) : target;
  if (!container) {
    throw new Error(`Target element "${target}" not found.`);
  }

  const clock = document.createElement('analog-clock') as AnalogClock;
  for (const [optKey, attrName] of OPTION_TO_ATTR) {
    const value = options[optKey];
    if (value !== undefined && value !== '') {
      clock.setAttribute(attrName, String(value));
    }
  }

  container.appendChild(clock);
  return clock;
}

export {
  AnalogClock,
  getTimeData,
  renderClockSVG,
  renderClockLayers,
  getTheme,
  registerTheme,
  getAvailableThemes
};

export * from './types';

export default AnalogClock;
