import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const tarot_arcanaTheme: ClockThemeRenderer = {
  name: 'tarot_arcana',
  description: 'Rogue deckbuilder tarot tabletop clock with midnight star-velvet cloth, gilded ivory arcana card XXI, radiant moon/sun runes, and gilded-dagger hands',
  defaultColors: {
    face: '#160d2c',
    dialBorder: '#d4af37',
    hourTicks: '#fef08a',
    minuteTicks: '#c084fc',
    numbers: '#fef3c7',
    hourHand: '#fef9c3',
    minuteHand: '#e9d5ff',
    secondHand: '#f59e0b',
    accent: '#d4af37',
    centerCap: '#a855f7',
    subdialBg: '#241547'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,25 147.8,14.5 152.2,14.5" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<circle cx="150" cy="19" r="0.85" fill="${colors.minuteTicks}" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabic ? '10.5' : '9.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#0d071b" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'XXI · ARCANA FOIL';

    return `
      <defs>
        <clipPath id="tarot_arcana_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="tarot_arcana_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="tarot_arcana_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="tarot_arcana_brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="45%" stop-color="#a16207"/>
          <stop offset="100%" stop-color="#d4af37"/>
        </linearGradient>
        <linearGradient id="tarot_arcana_card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="55%" stop-color="#fef3c7"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>
      </defs>

      <!-- Antique Foil Brass Card-Table Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#tarot_arcana_brass)" stroke="#0d071b" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#tarot_arcana_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Celestial Constellation Lines on Velvet Cloth -->
        <g stroke="#a855f7" stroke-width="0.6" opacity="0.45">
          <line x1="62" y1="84" x2="94" y2="112"/>
          <line x1="94" y1="112" x2="72" y2="164"/>
          <line x1="238" y1="88" x2="206" y2="122"/>
          <line x1="206" y1="122" x2="226" y2="178"/>
        </g>

        <!-- Shadowed Under-Card Deck Card -->
        <g transform="translate(150, 146) rotate(-10)">
          <rect x="-44" y="-66" width="88" height="132" rx="6" fill="#2e1065" stroke="#d4af37" stroke-width="1.2"/>
        </g>

        <!-- Hero Tilted Gilded Ivory Foil Tarot Arcana Card -->
        <g transform="translate(150, 146) rotate(4)">
          <rect x="-44" y="-66" width="88" height="132" rx="6" fill="url(#tarot_arcana_card)" stroke="#92400e" stroke-width="1.5"/>
          <rect x="-38" y="-60" width="76" height="120" rx="3" fill="none" stroke="#b45309" stroke-width="1"/>
          <!-- Inner Arcana Circle & Crescent Moon -->
          <circle cx="0" cy="-4" r="24" fill="#31105f" stroke="#d4af37" stroke-width="1.3"/>
          <path d="M 4 -16 A 12 12 0 1 0 4 8 A 9 9 0 1 1 4 -16 Z" fill="#fef08a" filter="url(#tarot_arcana_glow)"/>
          <!-- Corner Stars -->
          <circle cx="-30" cy="-50" r="2" fill="#92400e"/>
          <circle cx="30" cy="-50" r="2" fill="#92400e"/>
          <circle cx="-30" cy="48" r="2" fill="#92400e"/>
          <circle cx="30" cy="48" r="2" fill="#92400e"/>
          <text x="0" y="-47" text-anchor="middle" font-family="'Times New Roman', serif" font-size="8" font-weight="bold" fill="#78350f">XXI</text>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#160d2c" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Gilded Ritual Dagger Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#tarot_arcana_shadow)">
        <polygon points="150,74 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.centerCap}" stroke-width="1.3"/>
      </g>

      <!-- Celestial Foil Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#tarot_arcana_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Golden Foil Star-Wand Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.centerCap}" stroke="#fef3c7" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Amethyst Mystic Gem Hub -->
      <circle cx="150" cy="150" r="7" fill="#2e1065" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
