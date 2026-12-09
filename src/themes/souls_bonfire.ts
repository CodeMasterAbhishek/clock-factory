import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const souls_bonfireTheme: ClockThemeRenderer = {
  name: 'souls_bonfire',
  description: 'Gothic ash-ruin sanctuary bonfire clock with a coiled iron broadsword thrust into glowing ember cinders, stained arch tracery, and greatsword hands',
  defaultColors: {
    face: '#141215',
    dialBorder: '#78716c',
    hourTicks: '#fb923c',
    minuteTicks: '#a8a29e',
    numbers: '#fef3c7',
    hourHand: '#d6d3d1',
    minuteHand: '#fed7aa',
    secondHand: '#f97316',
    accent: '#f59e0b',
    centerCap: '#fb923c',
    subdialBg: '#1c1917'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,25 147.8,14.5 152.2,14.5" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="21" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.55" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabic ? '10.5' : '9.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#09080a" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    // Floating Rising Golden Ember Sparks
    let embers = '';
    const pts = [
      [134, 152, 1.5], [164, 146, 1.8], [142, 128, 1.3], [158, 118, 1.6],
      [126, 134, 1.1], [172, 132, 1.2], [148, 102, 1.4], [136, 92, 1.0]
    ];
    for (const [ex, ey, er] of pts) {
      embers += `<circle cx="${ex}" cy="${ey}" r="${er}" fill="#fde047" opacity="0.85"/>`;
    }

    const labelText = options.label || 'BONFIRE LIT · SANCTUARY';

    return `
      <defs>
        <clipPath id="souls_bonfire_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="souls_bonfire_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="souls_bonfire_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="souls_bonfire_iron" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#78716c"/>
          <stop offset="50%" stop-color="#292524"/>
          <stop offset="100%" stop-color="#0c0a09"/>
        </linearGradient>
        <radialGradient id="souls_bonfire_ember_wash" cx="50%" cy="68%" r="55%">
          <stop offset="0%" stop-color="#fb923c" stop-opacity="0.6"/>
          <stop offset="50%" stop-color="#9a3412" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#09080a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="souls_bonfire_flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#ea580c"/>
          <stop offset="55%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>
      </defs>

      <!-- Tarnished Gothic Iron Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#souls_bonfire_iron)" stroke="#09080a" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#souls_bonfire_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        <circle cx="150" cy="166" r="115" fill="url(#souls_bonfire_ember_wash)"/>

        <!-- Gothic Ruin Pointed Arch Silhouette -->
        <path d="M 48 240 L 48 118 Q 52 60 150 40 Q 248 60 252 118 L 252 240" fill="none" stroke="#292524" stroke-width="12"/>
        <path d="M 62 240 L 62 122 Q 66 72 150 52 Q 234 72 238 122 L 238 240" fill="none" stroke="#44403c" stroke-width="1.5"/>

        <!-- Ash Mound & Scattered Cinders/Bones -->
        <path d="M 80 218 Q 150 184 220 218 L 238 258 L 62 258 Z" fill="#1c1917" stroke="#44403c" stroke-width="0.9"/>
        <ellipse cx="150" cy="198" rx="34" ry="8" fill="#ea580c" opacity="0.55" filter="url(#souls_bonfire_glow)"/>

        <!-- Roaring Sacred Bonfire Flames -->
        <g filter="url(#souls_bonfire_glow)">
          <path d="M 150 198 C 122 192 128 164 140 150 C 138 168 144 172 150 132 C 156 172 162 168 160 150 C 172 164 178 192 150 198 Z" fill="url(#souls_bonfire_flame)"/>
          <path d="M 150 196 C 138 190 140 174 150 158 C 160 174 162 190 150 196 Z" fill="#fef08a"/>
        </g>

        <!-- Coiled Broadsword Thrust Diagonal into the Embers -->
        <g transform="translate(150, 166) rotate(12)">
          <polygon points="0,-46 -3.5,24 0,32 3.5,24" fill="#a8a29e" stroke="#292524" stroke-width="0.8"/>
          <path d="M -3 -32 Q 4 -24 -3 -16 Q 4 -8 -3 0 Q 4 8 -3 16" fill="none" stroke="#57534e" stroke-width="1.8"/>
          <path d="M -12 -46 Q 0 -41 12 -46 L 10 -43 Q 0 -38 -10 -43 Z" fill="#78716c" stroke="#1c1917" stroke-width="0.6"/>
          <rect x="-2" y="-58" width="4" height="12" fill="#44403c"/>
          <circle cx="0" cy="-60" r="3" fill="#a8a29e"/>
        </g>

        <!-- Charred Skull Relic Resting by Cinders -->
        <circle cx="122" cy="202" r="5.5" fill="#78716c" stroke="#1c1917" stroke-width="0.7"/>
        <circle cx="120.5" cy="201.5" r="1.1" fill="#1c1917"/>
        <circle cx="124" cy="201.5" r="1.1" fill="#1c1917"/>

        ${embers}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="220" width="128" height="14" rx="3" fill="#141215" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="229.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.6" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Gothic Greatsword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#souls_bonfire_shadow)">
        <polygon points="150,74 144.8,104 146.5,142 140,145 160,145 153.5,142 155.2,104" fill="${colors.hourHand}" stroke="#09080a" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.2"/>
      </g>

      <!-- Coiled Ember Estoc Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#souls_bonfire_shadow)">
        <polygon points="150,38 147,146 150,154 153,146" fill="${colors.minuteHand}" stroke="#09080a" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Ash Ember Spark Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#09080a" stroke-width="0.7"/>
        <polygon points="150,24 147.8,33 152.2,33" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Iron Hilt Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#1c1917" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#fef08a"/>
    `;
  }
};
