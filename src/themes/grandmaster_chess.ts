import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const grandmaster_chessTheme: ClockThemeRenderer = {
  name: 'grandmaster_chess',
  description: 'Tournament obsidian and ivory marble chessboard clock with sculpted White King and Black Queen piece silhouettes, walnut mahogany bezel, and bishop-spire hands',
  defaultColors: {
    face: '#f1e8d6',
    dialBorder: '#92400e',
    hourTicks: '#fef3c7',
    minuteTicks: '#d97706',
    numbers: '#fef3c7',
    hourHand: '#fef9c3',
    minuteHand: '#fde047',
    secondHand: '#ef4444',
    accent: '#d97706',
    centerCap: '#d97706',
    subdialBg: '#1c1917'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14.5" width="3" height="8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabic ? '10.5' : '9.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#1c1917" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // 8x8 Chessboard pattern clipped cleanly to central medallion
    let squares = '';
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const x = 46 + col * 26;
        const y = 46 + row * 26;
        const isDark = (row + col) % 2 === 1;
        squares += `<rect x="${x}" y="${y}" width="26" height="26" fill="${isDark ? '#1e1b18' : colors.face}"/>`;
      }
    }

    const labelText = options.label || 'GRANDMASTER · MATE';

    return `
      <defs>
        <clipPath id="grandmaster_chess_dial_clip">
          <circle cx="150" cy="150" r="102"/>
        </clipPath>
        <filter id="grandmaster_chess_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="grandmaster_chess_mahogany" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="45%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
      </defs>

      <!-- Tournament Mahogany & Brass Chess-Clock Case -->
      <circle cx="150" cy="150" r="148" fill="url(#grandmaster_chess_mahogany)" stroke="#1c0d04" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="140" fill="#29150a" stroke="${colors.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped 8x8 Inlaid Chessboard -->
      <g clip-path="url(#grandmaster_chess_dial_clip)">
        ${squares}

        <!-- White Ivory King Piece Silhouette (Left) -->
        <g transform="translate(110, 148)">
          <path d="M -12 28 L 12 28 L 8 18 L 6 -6 L 10 -12 L -10 -12 L -6 -6 L -8 18 Z" fill="#fefce8" stroke="#451a03" stroke-width="1.2"/>
          <rect x="-2" y="-24" width="4" height="12" fill="#fefce8" stroke="#451a03" stroke-width="0.7"/>
          <rect x="-6" y="-20" width="12" height="3.5" fill="#fefce8" stroke="#451a03" stroke-width="0.7"/>
        </g>

        <!-- Black Obsidian Queen Piece Silhouette (Right) -->
        <g transform="translate(190, 148)">
          <path d="M -12 28 L 12 28 L 8 18 L 6 -6 L 11 -18 L 4 -12 L 0 -20 L -4 -12 L -11 -18 L -6 -6 L -8 18 Z" fill="#09090b" stroke="#d4af37" stroke-width="1"/>
          <circle cx="0" cy="-22" r="2.2" fill="#d4af37"/>
        </g>
      </g>

      <!-- Gold Filigree Inner Frame Separating Board from Numerals -->
      <circle cx="150" cy="150" r="102" fill="none" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="84" y="216" width="132" height="14" rx="7" fill="#1c1917" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.9"/>
      <text x="150" y="225.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Sculpted Chess Bishop-Mitre Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#grandmaster_chess_shadow)">
        <polygon points="150,75 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      <!-- Ivory Queen-Crown Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#grandmaster_chess_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Blitz Timer Flag Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#1c1917" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Brass Tournament Timer Hub -->
      <circle cx="150" cy="150" r="7" fill="#1c1917" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#fef3c7"/>
    `;
  }
};
