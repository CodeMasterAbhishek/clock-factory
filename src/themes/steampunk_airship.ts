import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderCogWheel(cx: number, cy: number, r: number, teeth: number, fill: string): string {
  let gear = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${fill}" stroke-width="2.6" stroke-dasharray="3.2 2.5"/>`;
  gear += `<circle cx="${cx}" cy="${cy}" r="${r * 0.72}" fill="none" stroke="${fill}" stroke-width="1.2"/>`;
  for (let i = 0; i < teeth; i++) {
    const a = (i * 360) / teeth;
    gear += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.72}" stroke="${fill}" stroke-width="1" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  return gear;
}

export const steampunk_airshipTheme: ClockThemeRenderer = {
  name: 'steampunk_airship',
  description: 'Victorian brass automaton sky-ship clock with exposed interlocking cogwheels, dirigible airship floating over sunset clouds, copper bezel, and cog hands',
  defaultColors: {
    face: '#361f12',
    dialBorder: '#d97706',
    hourTicks: '#fef08a',
    minuteTicks: '#fed7aa',
    numbers: '#fef3c7',
    hourHand: '#fde68a',
    minuteHand: '#fed7aa',
    secondHand: '#ef4444',
    accent: '#f59e0b',
    centerCap: '#d97706',
    subdialBg: '#23130b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14.5" width="3" height="8" rx="0.8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabic ? '10.5' : '9.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#1c0f08" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'AETHER · SKY-SHIP';

    return `
      <defs>
        <clipPath id="steampunk_airship_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="steampunk_airship_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="steampunk_airship_copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="40%" stop-color="#b45309"/>
          <stop offset="75%" stop-color="#7c2d12"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="steampunk_airship_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2a161b"/>
          <stop offset="50%" stop-color="#7c2d12"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>

      <!-- Riveted Copper Boiler Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#steampunk_airship_copper)" stroke="#1c0f08" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#steampunk_airship_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#steampunk_airship_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.25"/>

        <!-- Exposed Interlocking Brass Clockwork Cogwheels in Background -->
        <g opacity="0.45">
          ${renderCogWheel(86, 178, 28, 6, '#fbbf24')}
          ${renderCogWheel(212, 180, 26, 5, '#d97706')}
          ${renderCogWheel(150, 206, 22, 6, '#fcd34d')}
        </g>

        <!-- Billowing Golden Sunset Cloud Banks -->
        <path d="M 20 198 Q 62 174 106 194 Q 152 172 198 192 Q 240 176 280 198 L 280 280 L 20 280 Z" fill="#451a03" opacity="0.8"/>

        <!-- Victorian Dirigible Airship Floating in Amber Sky -->
        <g transform="translate(150, 108)">
          <!-- Steam Balloon Envelope -->
          <ellipse cx="0" cy="-14" rx="44" ry="18" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
          <path d="M -38 -14 Q 0 -28 38 -14" fill="none" stroke="#b45309" stroke-width="0.9"/>
          <path d="M -38 -14 Q 0 0 38 -14" fill="none" stroke="#b45309" stroke-width="0.9"/>
          <!-- Tail Fin Stabilizers -->
          <polygon points="-42,-14 -54,-22 -48,-6" fill="#b45309"/>
          <!-- Hanging Mahogany Ship Gondola -->
          <line x1="-18" y1="2" x2="-12" y2="14" stroke="#f59e0b" stroke-width="0.8"/>
          <line x1="18" y1="2" x2="12" y2="14" stroke="#f59e0b" stroke-width="0.8"/>
          <polygon points="-20,14 20,14 14,24 -14,24" fill="#451a03" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="-6" cy="19" r="1.8" fill="#fde047"/>
          <circle cx="0" cy="19" r="1.8" fill="#fde047"/>
          <circle cx="6" cy="19" r="1.8" fill="#fde047"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#23130b" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Brass Gearwork Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#steampunk_airship_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <circle cx="150" cy="108" r="4" fill="#361f12" stroke="${colors.accent}" stroke-width="1.2"/>
      </g>

      <!-- Copper Pressure Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#steampunk_airship_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Crimson Valve Regulator Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4.2" fill="${colors.accent}" stroke="#1c0f08" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Riveted Brass Cog Hub -->
      <circle cx="150" cy="150" r="7" fill="#451a03" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#fef08a"/>
    `;
  }
};
