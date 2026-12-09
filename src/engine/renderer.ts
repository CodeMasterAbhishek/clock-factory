import { ClockOptions, ThemeColors, TimeData } from '../types';
import { getTheme } from '../themes/registry';
import { escapeXML, sanitizeColor, sanitizeStyleBlock } from './sanitize';

const COLOR_KEYS: (keyof ThemeColors)[] = [
  'face',
  'dialBorder',
  'hourTicks',
  'minuteTicks',
  'numbers',
  'hourHand',
  'minuteHand',
  'secondHand',
  'accent',
  'centerCap',
  'subdialBg',
  'glow',
  'shadow'
];

export const GLOBAL_SVG_DEFS = `
  <filter id="drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.6"/>
  </filter>
  <filter id="inset-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="1" dy="1" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.3"/>
  </filter>
`.trim();

export function resolveColors(defaultColors: Partial<ThemeColors>, options: ClockOptions): ThemeColors {
  const colors = {} as ThemeColors;
  for (const key of COLOR_KEYS) {
    const raw = defaultColors[key];
    if (typeof raw === 'string') {
      colors[key] = sanitizeColor(raw, '', true);
    }
  }

  const faceOverride = sanitizeColor(options.faceColor);
  if (faceOverride) colors.face = faceOverride;

  const accentOverride = sanitizeColor(options.accentColor);
  if (accentOverride) {
    colors.accent = accentOverride;
    colors.secondHand = accentOverride;
    colors.centerCap = accentOverride;
  }

  const handOverride = sanitizeColor(options.handColor);
  if (handOverride) {
    colors.hourHand = handOverride;
    colors.minuteHand = handOverride;
  }

  return colors;
}

function sanitizeOptions(options: ClockOptions): ClockOptions {
  return {
    ...options,
    label: options.label !== undefined ? escapeXML(options.label) : undefined,
    timezone: options.timezone !== undefined ? escapeXML(options.timezone) : undefined,
    faceColor: sanitizeColor(options.faceColor) || undefined,
    accentColor: sanitizeColor(options.accentColor) || undefined,
    handColor: sanitizeColor(options.handColor) || undefined
  };
}

function sanitizeTimeData(time: TimeData): TimeData {
  return {
    ...time,
    dateString: escapeXML(time.dateString),
    dayString: escapeXML(time.dayString),
    monthString: escapeXML(time.monthString),
    timeString12: escapeXML(time.timeString12),
    timeString24: escapeXML(time.timeString24),
    timezoneName: escapeXML(time.timezoneName)
  };
}

export interface RenderedClockLayers {
  dialMarkup: string;
  handsMarkup: string;
  overlayMarkup: string;
  themeStyles: string;
  timeLabel: string;
}

export function renderClockLayers(options: ClockOptions, time: TimeData): RenderedClockLayers {
  const safeOptions = sanitizeOptions(options);
  const safeTime = sanitizeTimeData(time);
  const theme = getTheme(safeOptions.theme);
  const colors = resolveColors(theme.defaultColors || {}, safeOptions);

  const dialMarkup = theme.renderDial(safeOptions, colors, safeTime);
  const handsMarkup = theme.renderHands(safeOptions, colors, safeTime);
  const overlayMarkup = theme.renderOverlay ? theme.renderOverlay(safeOptions, colors, safeTime) : '';
  const themeStyles = theme.getStyles ? sanitizeStyleBlock(theme.getStyles(colors)) : '';
  const timeLabel = `Analog Clock showing ${safeTime.timeString12} (${safeTime.timezoneName})`;

  return { dialMarkup, handsMarkup, overlayMarkup, themeStyles, timeLabel };
}

export function renderClockSVG(options: ClockOptions, time: TimeData): string {
  const { dialMarkup, handsMarkup, overlayMarkup, themeStyles, timeLabel } = renderClockLayers(options, time);

  return `
    <svg 
      class="clock-svg" 
      viewBox="0 0 300 300" 
      width="100%" 
      height="100%" 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="${timeLabel}"
    >
      ${themeStyles ? `<style>${themeStyles}</style>` : ''}
      <defs>
        ${GLOBAL_SVG_DEFS}
      </defs>

      <!-- Dial Base Layer -->
      <g class="dial-layer">
        ${dialMarkup}
      </g>

      <!-- Hands Layer -->
      <g class="hands-layer">
        ${handsMarkup}
      </g>

      <!-- Overlay Layer -->
      ${overlayMarkup ? `<g class="overlay-layer">${overlayMarkup}</g>` : ''}
    </svg>
  `;
}
