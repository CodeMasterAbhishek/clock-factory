import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const colosseumTheme: ClockThemeRenderer = {
  name: 'colosseum',
  description: 'Flavian Amphitheatre in warm Roman travertine stone with vaulted three-tier arcades, Imperial bronze bezel, and gladius hands',
  defaultColors: {
    face: '#5b1a23',
    dialBorder: '#d4af37',
    hourTicks: '#f6d887',
    minuteTicks: '#cbd5e1',
    numbers: '#fef3c7',
    hourHand: '#fef3c7',
    minuteHand: '#e2e8f0',
    secondHand: '#ef4444',
    accent: '#d4af37',
    centerCap: '#d4af37',
    subdialBg: '#3b1017'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Precision Roman railway ticks inside porphyry chapter ring
    let minuteTicks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          minuteTicks += `<line x1="150" y1="12" x2="150" y2="21" stroke="${colors.hourTicks}" stroke-width="2.2" transform="rotate(${angle} 150 150)"/>`;
        } else {
          minuteTicks += `<line x1="150" y1="14" x2="150" y2="18.5" stroke="${colors.minuteTicks}" stroke-width="0.8" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Engraved Imperial numerals on the porphyry chapter ring
    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 131 * Math.cos(rad);
        const ry = 150 + 131 * Math.sin(rad) + 3.8;
        const label = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="${useArabic ? '11.5' : '10.5'}" font-weight="bold" fill="${colors.numbers}" letter-spacing="0.4">${label}</text>`;
      }
    }

    // Procedurally construct 3 curved travertine stories + 4th attic story of the Colosseum
    // Left half through x=178 shows full height (4 tiers); right side (x=178..244) steps down cleanly like the iconic ruined outer wall!
    let arcades = '';
    const bayCount = 11;
    for (let b = 0; b < bayCount; b++) {
      const x = 62 + b * 16;
      const centerDist = Math.abs(x - 148) / 96;
      const curveDrop = centerDist * centerDist * 10; // curved amphitheatre depth

      // Tier 1 (Ground floor arches) — full width across all 11 bays
      const y1 = 171 + curveDrop * 0.25;
      arcades += `
        <g>
          <path d="M ${x - 5} ${y1 + 22} L ${x - 5} ${y1 + 8} A 5 5 0 0 1 ${x + 5} ${y1 + 8} L ${x + 5} ${y1 + 22} Z" fill="#23140d" stroke="#8a6c44" stroke-width="0.5"/>
          <ellipse cx="${x}" cy="${y1 + 19}" rx="2.8" ry="2.2" fill="#f59e0b" opacity="0.55"/>
          <line x1="${x - 7.5}" y1="${y1 + 1}" x2="${x - 7.5}" y2="${y1 + 22}" stroke="#f3e1c2" stroke-width="1.1"/>
        </g>
      `;

      // Tier 2 arches — full width
      const y2 = 146 + curveDrop * 0.45;
      arcades += `
        <g>
          <path d="M ${x - 4.8} ${y2 + 21} L ${x - 4.8} ${y2 + 7.5} A 4.8 4.8 0 0 1 ${x + 4.8} ${y2 + 7.5} L ${x + 4.8} ${y2 + 21} Z" fill="#2c1910" stroke="#96774d" stroke-width="0.5"/>
          <ellipse cx="${x}" cy="${y2 + 18}" rx="2.2" ry="1.8" fill="#fbbf24" opacity="0.3"/>
          <line x1="${x - 7.5}" y1="${y2}" x2="${x - 7.5}" y2="${y2 + 21}" stroke="#f0d9b3" stroke-width="1"/>
        </g>
      `;

      // Tier 3 arches (bays 0..8 — intact high wall on left & center; stepping down cleanly on right!)
      if (b <= 8) {
        const y3 = 122 + curveDrop * 0.65;
        arcades += `
          <g>
            <path d="M ${x - 4.5} ${y3 + 20} L ${x - 4.5} ${y3 + 7} A 4.5 4.5 0 0 1 ${x + 4.5} ${y3 + 7} L ${x + 4.5} ${y3 + 20} Z" fill="#321d13" stroke="#9c7e54" stroke-width="0.5"/>
            <line x1="${x - 7.5}" y1="${y3}" x2="${x - 7.5}" y2="${y3 + 20}" stroke="#f2dec0" stroke-width="0.9"/>
          </g>
        `;
      }

      // Tier 4 Attic wall with bronze shields & clerestory windows (bays 0..7)
      if (b <= 7) {
        const y4 = 99 + curveDrop * 0.75;
        arcades += `
          <g>
            <rect x="${x - 3}" y="${y4 + 6}" width="6" height="6.5" fill="#26170f" stroke="#a6895e" stroke-width="0.45"/>
            ${b % 2 === 1 ? `<circle cx="${x}" cy="${y4 + 15.5}" r="2.2" fill="#d4af37" stroke="#5c4218" stroke-width="0.4"/>` : ''}
            <line x1="${x - 7.5}" y1="${y4}" x2="${x - 7.5}" y2="${y4 + 19}" stroke="#ecd6b2" stroke-width="0.9"/>
          </g>
        `;
      }
    }

    const labelText = options.label || 'ROMA · COLOSSEUM';

    return `
      <defs>
        <clipPath id="colosseum_dial_clip">
          <circle cx="150" cy="150" r="118"/>
        </clipPath>
        <filter id="colosseum_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="colosseum_bronze_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f6d887"/>
          <stop offset="30%" stop-color="#9e762c"/>
          <stop offset="65%" stop-color="#4d3512"/>
          <stop offset="100%" stop-color="#d4af37"/>
        </linearGradient>
        <linearGradient id="colosseum_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#172038"/>
          <stop offset="50%" stop-color="#7c2d3a"/>
          <stop offset="85%" stop-color="#df7748"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <linearGradient id="colosseum_stone" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#9e7f56"/>
          <stop offset="40%" stop-color="#e8d4b2"/>
          <stop offset="75%" stop-color="#c9ab7e"/>
          <stop offset="100%" stop-color="#876a43"/>
        </linearGradient>
        <linearGradient id="colosseum_piazza" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3a281d"/>
          <stop offset="100%" stop-color="#1a110d"/>
        </linearGradient>
      </defs>

      <!-- Antique Roman Bronze Outer Case & Imperial Porphyry Chapter Ring -->
      <circle cx="150" cy="150" r="148" fill="url(#colosseum_bronze_bezel)" stroke="#2c1d12" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="120" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <!-- Chapter Ticks & Roman Numerals -->
      <g class="ticks">${minuteTicks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Central Clipped Flavian Amphitheatre Scene -->
      <g clip-path="url(#colosseum_dial_clip)">
        <rect x="28" y="28" width="244" height="244" fill="url(#colosseum_sky)"/>
        <!-- Subtle face color tint overlay for theme customization -->
        <rect x="28" y="28" width="244" height="244" fill="${colors.face}" opacity="0.18"/>

        <!-- Mediterranean Dusk Sun Behind Upper Arches -->
        <circle cx="206" cy="108" r="24" fill="#fde047" opacity="0.22"/>
        <circle cx="206" cy="108" r="14" fill="#fef08a" opacity="0.35"/>

        <!-- Soft Distant Twilight Clouds -->
        <path d="M 46 82 Q 70 74 96 80 Q 114 76 130 84" stroke="#fca5a5" stroke-width="2" fill="none" opacity="0.28" stroke-linecap="round"/>
        <path d="M 186 74 Q 214 66 244 76" stroke="#fed7aa" stroke-width="2" fill="none" opacity="0.3" stroke-linecap="round"/>

        <!-- Exposed Inner Structural Hypogeum / Brick Inner Wall visible behind right ruin slope -->
        <path d="M 164 118 L 236 134 L 236 196 L 164 196 Z" fill="#6b4b32" stroke="#3b2616" stroke-width="0.8"/>
        <path d="M 178 136 Q 204 140 232 146" stroke="#a67c52" stroke-width="1.2" fill="none"/>
        <path d="M 178 158 Q 204 162 232 166" stroke="#a67c52" stroke-width="1.2" fill="none"/>

        <!-- Main Sweeping Travertine Amphitheatre Body -->
        <path d="M 52 102 Q 112 92 184 100 L 188 122 L 204 128 L 204 146 L 238 150 L 238 196 L 52 196 Z" fill="url(#colosseum_stone)" stroke="#4a331d" stroke-width="0.9"/>

        <!-- Horizontal Travertine Cornice Bands between 4 Tiers -->
        <path d="M 52 122 Q 118 112 188 121" stroke="#f6e6cb" stroke-width="2.2" fill="none"/>
        <path d="M 52 145 Q 130 135 204 146" stroke="#f6e6cb" stroke-width="2.2" fill="none"/>
        <path d="M 52 169 Q 145 159 238 170" stroke="#f6e6cb" stroke-width="2.4" fill="none"/>

        <!-- Multi-Tier Vaulted Arches & Columns -->
        ${arcades}

        <!-- Flanking Mediterranean Italian Cypress Silhouettes -->
        <path d="M 42 196 C 40 168 42 142 46 126 C 50 142 52 168 50 196 Z" fill="#182218"/>
        <path d="M 244 196 C 242 172 244 150 247 136 C 250 150 252 172 250 196 Z" fill="#182218"/>

        <!-- Cobblestone Roman Piazza & Shadow Foreground -->
        <rect x="28" y="194" width="244" height="80" fill="url(#colosseum_piazza)"/>
        <path d="M 48 195 L 244 195" stroke="#b8986b" stroke-width="1.8"/>
        <path d="M 56 206 Q 150 201 244 206" stroke="#614933" stroke-width="0.9" fill="none"/>
        <path d="M 68 216 Q 150 212 232 216" stroke="#4d3826" stroke-width="0.8" fill="none"/>
      </g>

      <!-- Framed Classical Plaque -->
      <rect x="92" y="216" width="116" height="15" rx="3" fill="#2c1d12" fill-opacity="0.88" stroke="#d4af37" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'Times New Roman', serif" font-size="8" font-weight="bold" fill="#fef3c7" letter-spacing="1.4">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Roman Gladius Broadsword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#colosseum_shadow)">
        <polygon points="150,74 144.5,102 145.5,138 141,141 159,141 154.5,138 155.5,102" fill="${colors.hourHand}" stroke="#4d3512" stroke-width="0.9"/>
        <line x1="150" y1="82" x2="150" y2="138" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      <!-- Imperial Pilum Spear Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#colosseum_shadow)">
        <polygon points="150,40 147,62 148.5,146 151.5,146 153,62" fill="${colors.minuteHand}" stroke="#4d3512" stroke-width="0.9"/>
        <rect x="147.8" y="136" width="4.4" height="12" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Crimson & Gold Laurel Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="150" cy="171" r="4.2" fill="none" stroke="${colors.accent}" stroke-width="1.6"/>
        <polygon points="150,24 148,32 152,32" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Bronze Medallion Center Cap -->
      <circle cx="150" cy="150" r="7" fill="#3b1017" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#fef3c7"/>
    `;
  }
};
