import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderPixelStarfighter(cx: number, cy: number, px: number, bodyColor: string, wingColor: string, coreColor: string): string {
  // Original symmetric geometric vector-pixel delta interceptor
  const cells: Array<[number, number, string]> = [
    [0, -3, coreColor],
    [-1, -2, bodyColor], [0, -2, coreColor], [1, -2, bodyColor],
    [-2, -1, wingColor], [-1, -1, bodyColor], [0, -1, '#ffffff'], [1, -1, bodyColor], [2, -1, wingColor],
    [-3, 0, wingColor], [-2, 0, wingColor], [-1, 0, bodyColor], [0, 0, coreColor], [1, 0, bodyColor], [2, 0, wingColor], [3, 0, wingColor],
    [-3, 1, wingColor], [-1, 1, bodyColor], [0, 1, bodyColor], [1, 1, bodyColor], [3, 1, wingColor],
    [-1, 2, coreColor], [1, 2, coreColor]
  ];
  let blocks = '';
  for (const [gx, gy, fill] of cells) {
    blocks += `<rect x="${(cx + (gx - 0.5) * px).toFixed(1)}" y="${(cy + (gy - 0.5) * px).toFixed(1)}" width="${px + 0.15}" height="${px + 0.15}" fill="${fill}"/>`;
  }
  return `<g>${blocks}</g>`;
}

export const arcade_cabinetTheme: ClockThemeRenderer = {
  name: 'arcade_cabinet',
  description: 'Neon Synth Arcade 1982 coin-op CRT marquee clock with cyan vector wireframe grid, geometric pixel starfighters, glowing track pellets, red T-molded bezel, and joystick/laser hands',
  defaultColors: {
    face: '#0f172a',
    dialBorder: '#22d3ee',
    hourTicks: '#f472b6',
    minuteTicks: '#fde047',
    numbers: '#67e8f9',
    hourHand: '#f8fafc',
    minuteHand: '#22d3ee',
    secondHand: '#f472b6',
    accent: '#ec4899',
    centerCap: '#ef4444',
    subdialBg: '#020617'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Glowing CRT neon cyan perspective wireframe grid (y = 152..276)
    let wireframeGrid = '';
    const horizonY = 150;
    const rays = [-6, -4.5, -3.2, -2.1, -1.2, -0.45, 0.45, 1.2, 2.1, 3.2, 4.5, 6];
    for (const slope of rays) {
      const xBottom = 150 + slope * 38;
      wireframeGrid += `<line x1="${(150 + slope * 4).toFixed(1)}" y1="${horizonY}" x2="${xBottom.toFixed(1)}" y2="276" stroke="#22d3ee" stroke-width="0.9" opacity="0.65"/>`;
    }
    const gridRows = [154, 160, 168, 178, 190, 205, 223, 244, 268];
    for (let r = 0; r < gridRows.length; r++) {
      const gy = gridRows[r];
      wireframeGrid += `<line x1="22" y1="${gy}" x2="278" y2="${gy}" stroke="#06b6d4" stroke-width="${(0.65 + r * 0.08).toFixed(2)}" opacity="${(0.45 + r * 0.05).toFixed(2)}"/>`;
    }

    // Glowing pellet dots & neon hour crystals lining the 60-minute track
    let trackPellets = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          trackPellets += `
            <g transform="rotate(${angle} 150 150)">
              <polygon points="150,24.5 147.2,28.5 150,32.5 152.8,28.5" fill="${colors.hourTicks}" filter="url(#arcade_cabinet_glow)"/>
              <circle cx="150" cy="28.5" r="1" fill="#ffffff"/>
            </g>
          `;
        } else {
          trackPellets += `<circle cx="150" cy="28.5" r="1.45" fill="${colors.minuteTicks}" opacity="0.88" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 107 * Math.cos(rad);
        const ry = 150 + 107 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#020617" stroke-width="2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Upper CRT deep space pixel stars
    const stars = [
      [74, 74, '#f8fafc'], [98, 56, '#67e8f9'], [128, 48, '#fde047'],
      [172, 48, '#f472b6'], [202, 58, '#f8fafc'], [226, 76, '#67e8f9'],
      [66, 124, '#fde047'], [234, 122, '#f472b6']
    ];
    let starfield = '';
    for (const [sx, sy, sc] of stars) {
      starfield += `<rect x="${sx}" y="${sy}" width="2.2" height="2.2" fill="${sc}" opacity="0.85"/>`;
    }

    const labelText = options.label || 'NEON SYNTH ARCADE 1982';

    return `
      <defs>
        <clipPath id="arcade_cabinet_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="arcade_cabinet_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="arcade_cabinet_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
        <linearGradient id="arcade_cabinet_red_tmold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="30%" stop-color="#dc2626"/>
          <stop offset="70%" stop-color="#7f1d1d"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>
        <radialGradient id="arcade_cabinet_crt_bg" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#17153b"/>
          <stop offset="55%" stop-color="#090d1e"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <linearGradient id="arcade_cabinet_synth_sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="52%" stop-color="#ec4899"/>
          <stop offset="100%" stop-color="#9333ea"/>
        </linearGradient>
        <pattern id="arcade_cabinet_scanlines" width="10" height="4" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="10" height="2" fill="#000000" opacity="0.28"/>
          <rect x="0" y="2" width="10" height="2" fill="none"/>
        </pattern>
      </defs>

      <!-- Red T-Molded Coin-Op Arcade Cabinet Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#arcade_cabinet_red_tmold)" stroke="#450a0a" stroke-width="2"/>
      <circle cx="150" cy="150" r="143" fill="none" stroke="#fca5a5" stroke-width="1" opacity="0.45"/>
      <circle cx="150" cy="150" r="139" fill="${colors.face}" stroke="#090d1e" stroke-width="2"/>
      <circle cx="150" cy="150" r="131" fill="#030712" stroke="${colors.dialBorder}" stroke-width="1.6"/>

      <!-- Clipped Obsidian CRT Screen -->
      <g clip-path="url(#arcade_cabinet_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#arcade_cabinet_crt_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Synthwave Marquee Horizon Sun (Sliced Retro Disc) -->
        <g opacity="0.72">
          <circle cx="150" cy="148" r="34" fill="url(#arcade_cabinet_synth_sun)"/>
          <rect x="112" y="136" width="76" height="2.2" fill="#090d1e"/>
          <rect x="112" y="141.5" width="76" height="2.6" fill="#090d1e"/>
          <rect x="112" y="147" width="76" height="3.2" fill="#090d1e"/>
          <rect x="112" y="150" width="76" height="36" fill="#050816"/>
        </g>

        <!-- Glowing Neon Cyan Wireframe Horizon Grid -->
        <line x1="22" y1="150" x2="278" y2="150" stroke="#22d3ee" stroke-width="1.6" filter="url(#arcade_cabinet_glow)"/>
        ${wireframeGrid}

        <!-- Deep Space CRT Pixel Stars & Laser Bolts -->
        ${starfield}
        <rect x="149" y="54" width="2" height="10" fill="#22d3ee" filter="url(#arcade_cabinet_glow)"/>
        <rect x="149" y="70" width="2" height="7" fill="#f472b6"/>

        <!-- Geometric Pixel Starfighter Squadron -->
        ${renderPixelStarfighter(150, 96, 3.2, '#f472b6', '#22d3ee', '#fde047')}
        ${renderPixelStarfighter(88, 108, 2.4, '#fde047', '#f472b6', '#22d3ee')}
        ${renderPixelStarfighter(212, 108, 2.4, '#fde047', '#f472b6', '#22d3ee')}
        ${renderPixelStarfighter(114, 76, 1.9, '#ec4899', '#fde047', '#ffffff')}
        ${renderPixelStarfighter(186, 76, 1.9, '#ec4899', '#fde047', '#ffffff')}

        <!-- Subtle Vignette & CRT Scanline Overlay -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#020617" stroke-width="18" opacity="0.45"/>
        <rect x="20" y="20" width="260" height="260" fill="url(#arcade_cabinet_scanlines)"/>

        <!-- Curved CRT Glass Specular Reflection Arc -->
        <path d="M 46 112 A 116 116 0 0 1 182 38" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.1"/>
        <path d="M 62 126 A 100 100 0 0 1 164 52" fill="none" stroke="#67e8f9" stroke-width="1.5" stroke-linecap="round" opacity="0.14"/>
      </g>

      <!-- CRT Screen Inner Frame, Glowing Pellet Track & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="150" cy="150" r="125" fill="none" stroke="${colors.dialBorder}" stroke-width="1" opacity="0.75"/>
      <g class="ticks">${trackPellets}</g>
      <g class="numerals">${numerals}</g>

      <!-- 1982 CRT Scoreboard Marquee Plaque -->
      <rect x="78" y="216" width="144" height="16" rx="3" fill="#020617" fill-opacity="0.9" stroke="${colors.accent}" stroke-width="1.2"/>
      <text x="150" y="227" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="7" font-weight="800" fill="#fde047" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Coin-Op Joystick Ball-Top Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#arcade_cabinet_shadow)">
        <ellipse cx="150" cy="144" rx="8.5" ry="4" fill="#1e293b" stroke="${colors.dialBorder}" stroke-width="0.8"/>
        <rect x="147.2" y="88" width="5.6" height="60" rx="2.5" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.9"/>
        <line x1="149" y1="92" x2="149" y2="140" stroke="#ffffff" stroke-width="1.2" opacity="0.65"/>
        <circle cx="150" cy="79" r="10.5" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="1.2"/>
        <circle cx="150" cy="79" r="7.5" fill="${colors.accent}" opacity="0.85"/>
        <circle cx="146.5" cy="75.5" r="2.6" fill="#ffffff" opacity="0.85"/>
      </g>

      <!-- Vector-Laser Blade Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#arcade_cabinet_shadow)">
        <polygon points="150,35 144.5,140 150,154 155.5,140" fill="${colors.minuteHand}" stroke="#020617" stroke-width="0.9"/>
        <polygon points="150,126 141,142 159,142" fill="${colors.minuteHand}" stroke="#020617" stroke-width="0.7"/>
        <line x1="150" y1="44" x2="150" y2="142" stroke="#ffffff" stroke-width="1.6" opacity="0.9"/>
        <line x1="150" y1="48" x2="150" y2="136" stroke="${colors.accent}" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- High-Speed Neon Laser Pulse Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="26" stroke="${colors.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="150,24 147,32 153,32" fill="${colors.secondHand}"/>
        <rect x="148" y="168" width="4" height="10" fill="${colors.accent}" stroke="#ffffff" stroke-width="0.5"/>
      </g>
      ` : ''}

      <!-- Illuminated Coin-Op Start Button Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#0f172a" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="4.8" fill="${colors.centerCap}"/>
      <circle cx="148.5" cy="148.5" r="1.5" fill="#ffffff" opacity="0.8"/>
    `;
  }
};
