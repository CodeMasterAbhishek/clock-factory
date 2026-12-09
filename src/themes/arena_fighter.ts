import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const arena_fighterTheme: ClockThemeRenderer = {
  name: 'arena_fighter',
  description: '16-bit arcade versus fighting arena clock with dual P1/P2 HP life-bars at 12 oclock, fiery crimson vs electric-blue energy clash, and taped-fist hands',
  defaultColors: {
    face: '#181024',
    dialBorder: '#ef4444',
    hourTicks: '#facc15',
    minuteTicks: '#38bdf8',
    numbers: '#ffffff',
    hourHand: '#ef4444',
    minuteHand: '#38bdf8',
    secondHand: '#facc15',
    accent: '#f97316',
    centerCap: '#facc15',
    subdialBg: '#090612'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14.5" width="3" height="8.5" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="900" fill="${colors.numbers}" stroke="#090612" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'ROUND 3 · K.O.!';

    return `
      <defs>
        <clipPath id="arena_fighter_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="arena_fighter_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="arena_fighter_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="arena_fighter_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>

      <!-- Championship Fighter Belt-Buckle Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#arena_fighter_bezel)" stroke="#090612" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#arena_fighter_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Perspective Wooden Dojo Stage Floorboards -->
        <polygon points="20,188 280,188 280,280 20,280" fill="#451a03" stroke="#92400e" stroke-width="1.2"/>
        <line x1="150" y1="188" x2="150" y2="280" stroke="#78350f" stroke-width="1"/>
        <line x1="112" y1="188" x2="64" y2="280" stroke="#78350f" stroke-width="1"/>
        <line x1="188" y1="188" x2="236" y2="280" stroke="#78350f" stroke-width="1"/>

        <!-- Dual P1 (Crimson) vs P2 (Cyan) Life Bars Under 12 o'clock -->
        <rect x="64" y="64" width="66" height="10" rx="1.5" fill="#1e293b" stroke="#f8fafc" stroke-width="1"/>
        <rect x="66" y="66" width="52" height="6" fill="#ef4444"/>
        <rect x="170" y="64" width="66" height="10" rx="1.5" fill="#1e293b" stroke="#f8fafc" stroke-width="1"/>
        <rect x="186" y="66" width="48" height="6" fill="#22c55e"/>
        <!-- Timer KO Emblem Box -->
        <rect x="137" y="60" width="26" height="18" rx="3" fill="#eab308" stroke="#090612" stroke-width="1"/>
        <text x="150" y="72.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="900" fill="#090612">99</text>

        <!-- Elemental Fire Wave (Left) Clashing Against Lightning Surge (Right) at Center -->
        <g filter="url(#arena_fighter_glow)">
          <path d="M 60 156 Q 102 126 144 148 Q 112 174 60 156 Z" fill="#f97316"/>
          <path d="M 240 156 Q 198 126 156 148 Q 188 174 240 156 Z" fill="#38bdf8"/>
          <polygon points="150,124 142,146 152,146 144,174 162,148 152,148" fill="#fef08a"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#090612" fill-opacity="0.92" stroke="${colors.hourTicks}" stroke-width="0.9"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="900" fill="#facc15" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Crimson P1 Energy Blade Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#arena_fighter_shadow)">
        <polygon points="150,74 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#090612" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#fef08a" stroke-width="1.2"/>
      </g>

      <!-- Electric Blue P2 Sonic Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#arena_fighter_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#090612" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Golden Super Combo Meter Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#ffffff" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Impact Spark Center Pin -->
      <circle cx="150" cy="150" r="7" fill="#090612" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="#ffffff"/>
    `;
  }
};
