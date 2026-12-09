import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const zombie_bunkerTheme: ClockThemeRenderer = {
  name: 'zombie_bunker',
  description: 'Outbreak survival bunker Geiger counter clock with radioactive trefoil warning emblem, backlit amber rad meter, olive steel plate, and machete hands',
  defaultColors: {
    face: '#1a2416',
    dialBorder: '#a3e635',
    hourTicks: '#bef264',
    minuteTicks: '#84cc16',
    numbers: '#ecfccb',
    hourHand: '#d9f99d',
    minuteHand: '#f8fafc',
    secondHand: '#eab308',
    accent: '#a3e635',
    centerCap: '#eab308',
    subdialBg: '#0f160c'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14" width="3" height="8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#0f160c" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'BUNKER 13 · RADS 0.8';

    return `
      <defs>
        <clipPath id="zombie_bunker_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="zombie_bunker_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="zombie_bunker_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="zombie_bunker_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4d5d44"/>
          <stop offset="50%" stop-color="#273123"/>
          <stop offset="100%" stop-color="#11160f"/>
        </linearGradient>
        <radialGradient id="zombie_bunker_rad" cx="50%" cy="55%" r="52%">
          <stop offset="0%" stop-color="#a3e635" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#1a2416" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Riveted Military Olive Steel Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#zombie_bunker_bezel)" stroke="#0c100a" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#zombie_bunker_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        <circle cx="150" cy="150" r="115" fill="url(#zombie_bunker_rad)"/>

        <!-- Backlit Amber Analog Geiger Meter Window at 12 o'clock -->
        <g>
          <path d="M 106 86 A 56 56 0 0 1 194 86 L 184 102 A 42 42 0 0 0 116 102 Z" fill="#fef08a" fill-opacity="0.88" stroke="#1c1917" stroke-width="1.2"/>
          <path d="M 154 78 A 48 48 0 0 1 186 92" fill="none" stroke="#ef4444" stroke-width="3.5"/>
          <line x1="150" y1="100" x2="168" y2="74" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
        </g>

        <!-- Glowing Radioactive Trefoil Hazard Emblem Center -->
        <g transform="translate(150, 150)" filter="url(#zombie_bunker_glow)">
          <circle cx="0" cy="0" r="38" fill="#141c11" fill-opacity="0.85" stroke="#84cc16" stroke-width="1.2"/>
          <path d="M -8 -14 L -22 -38 A 42 42 0 0 1 22 -38 L 8 -14 A 15 15 0 0 0 -8 -14 Z" fill="#eab308" transform="scale(0.75)"/>
          <path d="M -8 -14 L -22 -38 A 42 42 0 0 1 22 -38 L 8 -14 A 15 15 0 0 0 -8 -14 Z" fill="#eab308" transform="rotate(120) scale(0.75)"/>
          <path d="M -8 -14 L -22 -38 A 42 42 0 0 1 22 -38 L 8 -14 A 15 15 0 0 0 -8 -14 Z" fill="#eab308" transform="rotate(240) scale(0.75)"/>
        </g>

        <!-- Steel Bunker Scratches & Bolt Reinforcements -->
        <line x1="48" y1="112" x2="82" y2="118" stroke="#65a30d" stroke-width="0.9" opacity="0.35"/>
        <line x1="212" y1="176" x2="246" y2="164" stroke="#65a30d" stroke-width="0.9" opacity="0.35"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="84" y="218" width="132" height="14" rx="2" fill="#0f160c" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#bef264" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Tactical Bunker Machete Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#zombie_bunker_shadow)">
        <polygon points="150,74 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#0f160c" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      <!-- Military Steel Lancet Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#zombie_bunker_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#0f160c" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Geiger Radiation Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#0f160c" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Caution Yellow Hub -->
      <circle cx="150" cy="150" r="7" fill="#0f160c" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.centerCap}"/>
    `;
  }
};
