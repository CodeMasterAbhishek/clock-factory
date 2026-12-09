import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const cozy_farmsteadTheme: ClockThemeRenderer = {
  name: 'cozy_farmstead',
  description: 'Cozy pixel-valley harvest farmstead clock with red barn windmill sails, golden wheat rows, pumpkin patch, oak wood bezel, and pitchfork hands',
  defaultColors: {
    face: '#38bdf8',
    dialBorder: '#b45309',
    hourTicks: '#fef08a',
    minuteTicks: '#fef9c3',
    numbers: '#ffffff',
    hourHand: '#78350f',
    minuteHand: '#fef9c3',
    secondHand: '#ef4444',
    accent: '#f59e0b',
    centerCap: '#ef4444',
    subdialBg: '#451a03'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14.5" width="3" height="8" rx="1" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#78350f" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'VALLEY · HARVEST DAY';

    return `
      <defs>
        <clipPath id="cozy_farmstead_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="cozy_farmstead_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#451a03" flood-opacity="0.5"/>
        </filter>
        <linearGradient id="cozy_farmstead_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="45%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="cozy_farmstead_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7"/>
          <stop offset="55%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>
      </defs>

      <!-- Warm Honey-Oak Farmstead Wood Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#cozy_farmstead_bezel)" stroke="#451a03" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#cozy_farmstead_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#cozy_farmstead_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.2"/>

        <!-- Warm Afternoon Sun & Fluffy Valley Clouds -->
        <circle cx="196" cy="72" r="16" fill="#fef08a" stroke="#fde047" stroke-width="2"/>
        <path d="M 64 80 Q 74 68 88 76 Q 100 66 112 76 Q 122 72 128 82 Z" fill="#ffffff" opacity="0.88"/>

        <!-- Rolling Meadow Hills & Lush Valley Pasture -->
        <path d="M 20 156 Q 82 132 150 150 Q 218 134 280 156 L 280 280 L 20 280 Z" fill="#4ade80" stroke="#16a34a" stroke-width="1"/>
        <path d="M 20 176 Q 150 158 280 176 L 280 280 L 20 280 Z" fill="#22c55e"/>

        <!-- Tilled Soil Rows & Orange Pumpkins on Lower Farmstead -->
        <rect x="52" y="184" width="196" height="44" rx="4" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <line x1="58" y1="198" x2="242" y2="198" stroke="#92400e" stroke-width="2"/>
        <line x1="58" y1="212" x2="242" y2="212" stroke="#92400e" stroke-width="2"/>
        <!-- Harvest Pumpkins & Golden Wheat Tufts -->
        <circle cx="88" cy="196" r="6" fill="#f97316" stroke="#9a3412" stroke-width="0.7"/>
        <circle cx="106" cy="208" r="6.5" fill="#ea580c" stroke="#9a3412" stroke-width="0.7"/>
        <circle cx="204" cy="196" r="6" fill="#f97316" stroke="#9a3412" stroke-width="0.7"/>
        <circle cx="218" cy="208" r="6.5" fill="#fb923c" stroke="#9a3412" stroke-width="0.7"/>

        <!-- Classic Red Wooden Windmill Barn on Left Crest -->
        <g transform="translate(106, 140)">
          <rect x="-18" y="-14" width="36" height="28" fill="#dc2626" stroke="#7f1d1d" stroke-width="0.9"/>
          <polygon points="-21,-14 0,-30 21,-14" fill="#fef3c7" stroke="#92400e" stroke-width="0.9"/>
          <rect x="-6" y="-2" width="12" height="16" fill="#451a03"/>
          <line x1="-6" y1="-2" x2="6" y2="14" stroke="#fef3c7" stroke-width="0.7"/>
        </g>

        <!-- Tall Timber Windmill Tower & 4 Rotating Canvas Sails (x=184, y=132) -->
        <g transform="translate(184, 130)">
          <polygon points="-12,26 -6,-14 6,-14 12,26" fill="#92400e" stroke="#451a03" stroke-width="0.9"/>
          <polygon points="-8,-14 0,-26 8,-14" fill="#dc2626" stroke="#451a03" stroke-width="0.8"/>
          <g transform="translate(0, -10) rotate(25)">
            <rect x="-2" y="-24" width="4" height="48" fill="#fef3c7" stroke="#92400e" stroke-width="0.7"/>
            <rect x="-24" y="-2" width="48" height="4" fill="#fef3c7" stroke="#92400e" stroke-width="0.7"/>
            <circle cx="0" cy="0" r="3" fill="#451a03"/>
          </g>
        </g>

        <!-- White Picket Fence -->
        <path d="M 48 168 H 252" stroke="#ffffff" stroke-width="1.4"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="84" y="218" width="132" height="14" rx="7" fill="#451a03" fill-opacity="0.92" stroke="${colors.hourTicks}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef9c3" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Rustic Pitchfork Timber Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#cozy_farmstead_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#fef3c7" stroke-width="0.8"/>
      </g>

      <!-- Golden Wheat-Stalk Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#cozy_farmstead_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#78350f" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Red Barn Rooster-Feather Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#ffffff" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Golden Apple Harvest Hub -->
      <circle cx="150" cy="150" r="7" fill="#78350f" stroke="${colors.hourTicks}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
