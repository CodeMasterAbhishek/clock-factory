import { ClockThemeRenderer } from '../types';
import { swissTheme } from './swiss';

export const builtInThemes: Record<string, ClockThemeRenderer> = {
  swiss: swissTheme
};

const customThemes: Record<string, ClockThemeRenderer> = Object.create(null);

function hasOwnTheme(registry: Record<string, ClockThemeRenderer>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(registry, key);
}

export function registerBuiltInThemes(themes: Record<string, ClockThemeRenderer>): void {
  Object.assign(builtInThemes, themes);
}

export function getTheme(themeName?: string): ClockThemeRenderer {
  const name = typeof themeName === 'string' ? themeName.toLowerCase().trim() : 'swiss';
  if (!name) {
    return swissTheme;
  }
  if (hasOwnTheme(customThemes, name)) {
    return customThemes[name];
  }
  if (hasOwnTheme(builtInThemes, name)) {
    return builtInThemes[name];
  }
  const alt1 = name.replace(/-/g, '_');
  if (hasOwnTheme(builtInThemes, alt1)) return builtInThemes[alt1];
  const alt2 = name.replace(/_/g, '-');
  if (hasOwnTheme(builtInThemes, alt2)) return builtInThemes[alt2];

  return swissTheme;
}

export function registerTheme(theme: ClockThemeRenderer): void {
  if (
    !theme ||
    typeof theme.name !== 'string' ||
    typeof theme.renderDial !== 'function' ||
    typeof theme.renderHands !== 'function'
  ) {
    throw new Error('Invalid clock theme: expected an object with name, renderDial(), and renderHands().');
  }
  const key = theme.name.toLowerCase().trim();
  if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') {
    throw new Error(`Invalid clock theme name: "${theme.name}".`);
  }
  customThemes[key] = theme;
}

export function getAvailableThemes(): string[] {
  return [...Object.keys(builtInThemes), ...Object.keys(customThemes)];
}
