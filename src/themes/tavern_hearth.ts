import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const tavern_hearthTheme: ClockThemeRenderer = {
  name: 'tavern_hearth',
  description: 'Cozy fantasy RPG inn hearth clock with roaring stone fireplace, hanging iron cauldron, frosted pewter ale tankard, quest notice scroll, and copper-oak bezel',
  defaultColors: {
    face: '#2b1911',
    dialBorder: '#d97706',
    hourTicks: '#fde68a',
    minuteTicks: '#fdba74',
    numbers: '#fef3c7',
    hourHand: '#fef3c7',
    minuteHand: '#fde047',
    secondHand: '#f97316',
    accent: '#d97706',
    centerCap: '#fde047',
    subdialBg: '#1c100b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.6" y="14.5" width="2.8" height="8" rx="1" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.55" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useRoman ? '9.5' : '10.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#140b07" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'TAVERN · SAVE POINT';

    return `
      <defs>
        <clipPath id="tavern_hearth_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="tavern_hearth_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="tavern_hearth_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="tavern_hearth_oak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="50%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <radialGradient id="tavern_hearth_fireglow" cx="50%" cy="62%" r="55%">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.6"/>
          <stop offset="55%" stop-color="#ea580c" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#1c100b" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Riveted Copper & Oak Inn Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#tavern_hearth_oak)" stroke="#140b07" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#tavern_hearth_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        <circle cx="150" cy="166" r="112" fill="url(#tavern_hearth_fireglow)"/>

        <!-- Timber Plank Wall & Exposed Oak Beams -->
        <g stroke="#140b07" stroke-width="0.9" opacity="0.55">
          <line x1="20" y1="74" x2="280" y2="74"/>
          <line x1="20" y1="102" x2="280" y2="102"/>
          <line x1="20" y1="130" x2="280" y2="130"/>
        </g>

        <!-- Stone Hearth Archway & Heavy Oak Mantle -->
        <rect x="82" y="112" width="136" height="96" fill="#44403c" stroke="#1c1917" stroke-width="1.2"/>
        <rect x="76" y="106" width="148" height="10" rx="2" fill="#78350f" stroke="#291202" stroke-width="1"/>
        <!-- Firebox Cavity -->
        <path d="M 100 208 L 100 156 A 50 38 0 0 1 200 156 L 200 208 Z" fill="#140906" stroke="#292524" stroke-width="1.2"/>

        <!-- Stacked Logs & Crackling Hearth Fire + Hanging Iron Cauldron -->
        <g filter="url(#tavern_hearth_glow)">
          <path d="M 150 200 C 122 195 126 170 140 156 C 142 170 146 172 150 142 C 154 172 158 170 160 156 C 174 170 178 195 150 200 Z" fill="#f97316"/>
          <path d="M 150 198 C 136 192 140 176 150 160 C 160 176 164 192 150 198 Z" fill="#fef08a"/>
        </g>
        <rect x="122" y="196" width="56" height="7" rx="3" fill="#451a03" stroke="#1c1917" stroke-width="0.8"/>
        <line x1="150" y1="120" x2="150" y2="150" stroke="#78716c" stroke-width="1.4"/>
        <ellipse cx="150" cy="156" rx="14" ry="10" fill="#292524" stroke="#57534e" stroke-width="0.9"/>

        <!-- Wooden Ale Tankard with Frothy Cream Foam on Mantle -->
        <g transform="translate(106, 98)">
          <rect x="-8" y="-12" width="16" height="20" rx="2" fill="#92400e" stroke="#451a03" stroke-width="0.9"/>
          <path d="M 8 -8 Q 14 -8 14 -2 Q 14 4 8 4" fill="none" stroke="#b45309" stroke-width="2"/>
          <ellipse cx="0" cy="-12" rx="9" ry="3.5" fill="#fefce8"/>
        </g>

        <!-- Pinned Quest Parchment Notice on Right Mantle Wall -->
        <g transform="translate(186, 84) rotate(5)">
          <rect x="-10" y="-12" width="22" height="26" rx="1" fill="#fef3c7" stroke="#92400e" stroke-width="0.8"/>
          <line x1="-6" y1="-6" x2="8" y2="-6" stroke="#b45309" stroke-width="1"/>
          <line x1="-6" y1="-1" x2="6" y2="-1" stroke="#78350f" stroke-width="0.8"/>
          <line x1="-6" y1="4" x2="8" y2="4" stroke="#78350f" stroke-width="0.8"/>
          <circle cx="1" cy="-10" r="1.6" fill="#dc2626"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#1c100b" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Forged Iron Fire-Poker Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#tavern_hearth_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#291202" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      <!-- Brass Innkeeper Skeleton Key Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#tavern_hearth_shadow)">
        <polygon points="150,39 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#291202" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Hearth Spark Ember Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#fef3c7" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.1" fill="${colors.hourTicks}"/>
      </g>
      ` : ''}

      <!-- Hammered Copper Center Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#2b1911" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.secondHand}"/>
    `;
  }
};
