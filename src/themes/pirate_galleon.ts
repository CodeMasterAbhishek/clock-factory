import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const pirate_galleonTheme: ClockThemeRenderer = {
  name: 'pirate_galleon',
  description: 'High-seas corsair adventure clock with coiled obsidian kraken tentacles rising around a three-masted galleon over weathered nautical parchment and rope-brass bezel',
  defaultColors: {
    face: '#0e353d',
    dialBorder: '#d97706',
    hourTicks: '#fef08a',
    minuteTicks: '#94a3b8',
    numbers: '#fef3c7',
    hourHand: '#fef9c3',
    minuteHand: '#fde047',
    secondHand: '#ef4444',
    accent: '#d97706',
    centerCap: '#d97706',
    subdialBg: '#092228'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,25 147.8,14.5 152.2,14.5" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabic ? '10.5' : '9.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#092228" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'CORSAIR · KRAKEN SEA';

    return `
      <defs>
        <clipPath id="pirate_galleon_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="pirate_galleon_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="pirate_galleon_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="45%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="pirate_galleon_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#081c22"/>
          <stop offset="55%" stop-color="#134e5e"/>
          <stop offset="100%" stop-color="#3a7d7c"/>
        </linearGradient>
      </defs>

      <!-- Weathered Brass Spyglass & Rope Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#pirate_galleon_bezel)" stroke="#07181c" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <circle cx="150" cy="150" r="139" fill="none" stroke="#92400e" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.65"/>

      <g clip-path="url(#pirate_galleon_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#pirate_galleon_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Distant Lightning Bolt in Storm Clouds -->
        <polygon points="94,48 86,74 96,74 88,96 104,68 94,68" fill="#fef08a" opacity="0.75"/>

        <!-- Faint Compass Rose Rhumb Lines Watermark -->
        <line x1="40" y1="150" x2="260" y2="150" stroke="#fde68a" stroke-width="0.5" opacity="0.2"/>
        <line x1="150" y1="40" x2="150" y2="260" stroke="#fde68a" stroke-width="0.5" opacity="0.2"/>

        <!-- Three-Masted Pirate Galleon Riding Storm Swell -->
        <g transform="translate(150, 144) rotate(-4)">
          <!-- Timber Hull -->
          <path d="M -38 8 L -28 24 L 30 24 L 40 4 L 22 4 L 18 10 L -38 8 Z" fill="#451a03" stroke="#92400e" stroke-width="0.8"/>
          <!-- Masts -->
          <line x1="-18" y1="8" x2="-18" y2="-30" stroke="#78350f" stroke-width="1.6"/>
          <line x1="0" y1="10" x2="0" y2="-40" stroke="#78350f" stroke-width="2"/>
          <line x1="20" y1="6" x2="20" y2="-26" stroke="#78350f" stroke-width="1.5"/>
          <!-- Billowing Canvas Sails -->
          <path d="M -26 -24 Q -18 -20 -10 -24 L -12 -6 Q -18 -2 -26 -6 Z" fill="#fef3c7" stroke="#92400e" stroke-width="0.6"/>
          <path d="M -10 -32 Q 0 -27 12 -32 L 10 -6 Q 0 0 -10 -6 Z" fill="#fefce8" stroke="#92400e" stroke-width="0.7"/>
          <path d="M 12 -22 Q 20 -18 28 -22 L 26 -6 Q 20 -2 12 -6 Z" fill="#fef3c7" stroke="#92400e" stroke-width="0.6"/>
          <!-- Black Pirate Pennant Flag -->
          <polygon points="0,-40 12,-37 0,-34" fill="#0f172a"/>
        </g>

        <!-- Coiled Dark Kraken Tentacles Rising Around Galleon -->
        <path d="M 52 204 Q 76 146 92 124 Q 98 118 90 138 Q 84 166 74 204 Z" fill="#091519" stroke="#2dd4bf" stroke-width="0.8"/>
        <path d="M 248 206 Q 222 142 206 118 Q 200 112 208 134 Q 214 164 226 206 Z" fill="#091519" stroke="#2dd4bf" stroke-width="0.8"/>
        <path d="M 122 204 Q 112 172 118 158 Q 124 162 128 204 Z" fill="#091519" stroke="#2dd4bf" stroke-width="0.7"/>

        <!-- Choppy Emerald-Teal Storm Waves Foreground -->
        <path d="M 20 182 Q 62 168 104 182 T 188 182 T 280 182 L 280 280 L 20 280 Z" fill="#08242b"/>
        <path d="M 20 198 Q 74 184 128 198 T 236 198 L 280 198 L 280 280 L 20 280 Z" fill="#041519"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#092228" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Curved Pirate Cutlass Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#pirate_galleon_shadow)">
        <path d="M 150 75 Q 143 108 146 144 L 154 144 Q 156 108 150 75 Z" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      <!-- Brass Compass Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#pirate_galleon_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Crimson Jolly Anchor Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#07181c" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Ship's Helm Brass Hub -->
      <circle cx="150" cy="150" r="7" fill="#451a03" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#fef3c7"/>
    `;
  }
};
