import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function tile(x: number, y: number, color: string, hi: string, lo: string, size = 14): string {
  return `
    <g>
      <rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${color}" stroke="#0f172a" stroke-width="0.7"/>
      <polygon points="${x},${y} ${x + size},${y} ${x + size - 2.4},${y + 2.4} ${x + 2.4},${y + 2.4} ${x + 2.4},${y + size - 2.4} ${x},${y + size}" fill="${hi}" opacity="0.6"/>
      <polygon points="${x + size},${y + size} ${x},${y + size} ${x + 2.4},${y + size - 2.4} ${x + size - 2.4},${y + size - 2.4} ${x + size - 2.4},${y + 2.4} ${x + size},${y}" fill="${lo}" opacity="0.55"/>
    </g>
  `;
}

export const brick_puzzleTheme: ClockThemeRenderer = {
  name: 'brick_puzzle',
  description: 'Falling-block tetromino puzzle matrix clock with 3D beveled stone blocks, stacked multi-color bricks, NEXT & SCORE panels, and puzzle-block hands',
  defaultColors: {
    face: '#0f172a',
    dialBorder: '#94a3b8',
    hourTicks: '#38bdf8',
    minuteTicks: '#cbd5e1',
    numbers: '#f8fafc',
    hourHand: '#facc15',
    minuteHand: '#38bdf8',
    secondHand: '#ef4444',
    accent: '#22c55e',
    centerCap: '#f8fafc',
    subdialBg: '#1e293b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.2" y="14" width="3.6" height="8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<rect x="149.4" y="16" width="1.2" height="4" fill="${colors.minuteTicks}" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#020617" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Recessed Well Grid Lines (x=94..206, y=56..238, 14px cells: 8 columns)
    let wellGrid = '';
    for (let c = 1; c < 8; c++) {
      const gx = 94 + c * 14;
      wellGrid += `<line x1="${gx}" y1="56" x2="${gx}" y2="238" stroke="#1e293b" stroke-width="0.6"/>`;
    }
    for (let r = 1; r < 13; r++) {
      const gy = 56 + r * 14;
      wellGrid += `<line x1="94" y1="${gy}" x2="206" y2="${gy}" stroke="#1e293b" stroke-width="0.6"/>`;
    }

    // Stacked Beveled Tetromino Bricks inside Well (rows at bottom + active falling T-piece)
    const stackedBlocks = [
      // Bottom row y=224
      tile(94, 224, '#06b6d4', '#67e8f9', '#0e7490'),
      tile(108, 224, '#06b6d4', '#67e8f9', '#0e7490'),
      tile(122, 224, '#06b6d4', '#67e8f9', '#0e7490'),
      tile(136, 224, '#06b6d4', '#67e8f9', '#0e7490'),
      tile(150, 224, '#eab308', '#fef08a', '#a16207'),
      tile(164, 224, '#eab308', '#fef08a', '#a16207'),
      tile(178, 224, '#f97316', '#fdba74', '#9a3412'),
      tile(192, 224, '#f97316', '#fdba74', '#9a3412'),
      // Row y=210
      tile(94, 210, '#22c55e', '#86efac', '#15803d'),
      tile(108, 210, '#22c55e', '#86efac', '#15803d'),
      tile(150, 210, '#eab308', '#fef08a', '#a16207'),
      tile(164, 210, '#eab308', '#fef08a', '#a16207'),
      tile(178, 210, '#f97316', '#fdba74', '#9a3412'),
      // Row y=196
      tile(108, 196, '#22c55e', '#86efac', '#15803d'),
      tile(122, 196, '#22c55e', '#86efac', '#15803d'),
      tile(178, 196, '#f97316', '#fdba74', '#9a3412'),
      // Active mid-air falling Magenta T-piece around y=84..98
      tile(136, 84, '#a855f7', '#e9d5ff', '#6b21a8'),
      tile(122, 98, '#a855f7', '#e9d5ff', '#6b21a8'),
      tile(136, 98, '#a855f7', '#e9d5ff', '#6b21a8'),
      tile(150, 98, '#a855f7', '#e9d5ff', '#6b21a8')
    ].join('');

    // Mini NEXT Red Z-piece preview at 3 o'clock sidebar
    const nextMini = [
      tile(222, 146, '#ef4444', '#fca5a5', '#991b1b', 8),
      tile(230, 146, '#ef4444', '#fca5a5', '#991b1b', 8),
      tile(230, 154, '#ef4444', '#fca5a5', '#991b1b', 8),
      tile(238, 154, '#ef4444', '#fca5a5', '#991b1b', 8)
    ].join('');

    const labelText = options.label || 'BLOCK MATRIX · LVL 09';

    return `
      <defs>
        <clipPath id="brick_puzzle_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="brick_puzzle_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="brick_puzzle_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- Beveled Stone-Brick Outer Housing -->
      <circle cx="150" cy="150" r="148" fill="url(#brick_puzzle_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#brick_puzzle_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Dark Slate Playfield Matrix Well -->
        <rect x="92" y="54" width="116" height="186" fill="#020617" stroke="#64748b" stroke-width="2"/>
        ${wellGrid}
        ${stackedBlocks}

        <!-- Left Sidebar SCORE & LINES Box -->
        <rect x="44" y="128" width="42" height="44" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
        <text x="65" y="140" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="800" fill="#94a3b8">SCORE</text>
        <text x="65" y="151" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="800" fill="#facc15">99400</text>
        <text x="65" y="164" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5" font-weight="700" fill="#38bdf8">LN 42</text>

        <!-- Right Sidebar NEXT Block Preview -->
        <rect x="214" y="128" width="42" height="44" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
        <text x="235" y="140" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="800" fill="#94a3b8">NEXT</text>
        ${nextMini}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="242" width="128" height="14" rx="3" fill="#0f172a" stroke="${colors.hourTicks}" stroke-width="0.8"/>
      <text x="150" y="251.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="700" fill="#f8fafc" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- L-Block Tetris Brick Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#brick_puzzle_shadow)">
        <rect x="145.5" y="76" width="9" height="74" fill="${colors.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="145.5" y1="92" x2="154.5" y2="92" stroke="#020617" stroke-width="0.7"/>
        <line x1="145.5" y1="112" x2="154.5" y2="112" stroke="#020617" stroke-width="0.7"/>
        <line x1="145.5" y1="132" x2="154.5" y2="132" stroke="#020617" stroke-width="0.7"/>
      </g>

      <!-- Straight I-Block Cyan Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#brick_puzzle_shadow)">
        <rect x="146.8" y="40" width="6.4" height="110" fill="${colors.minuteHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="146.8" y1="62" x2="153.2" y2="62" stroke="#020617" stroke-width="0.7"/>
        <line x1="146.8" y1="84" x2="153.2" y2="84" stroke="#020617" stroke-width="0.7"/>
        <line x1="146.8" y1="106" x2="153.2" y2="106" stroke="#020617" stroke-width="0.7"/>
      </g>

      ${showSeconds ? `
      <!-- Red Line-Clear Laser Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.8"/>
        <rect x="147" y="167" width="6" height="6" fill="${colors.accent}" stroke="#020617" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Square Center Block Hub -->
      <rect x="143.5" y="143.5" width="13" height="13" rx="2" fill="#1e293b" stroke="${colors.centerCap}" stroke-width="1.8"/>
      <rect x="147.5" y="147.5" width="5" height="5" fill="${colors.hourTicks}"/>
    `;
  }
};
