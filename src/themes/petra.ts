import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const petraTheme: ClockThemeRenderer = {
  name: 'petra',
  description: 'Petra Al-Khazneh Treasury carved into rose-red sandstone canyon cliffs with Nabataean bronze bezel and glowing portal lantern light',
  defaultColors: {
    face: '#3b181c',
    dialBorder: '#d4785e',
    hourTicks: '#f3c677',
    minuteTicks: '#d49a7e',
    numbers: '#fde6c4',
    hourHand: '#fde6c4',
    minuteHand: '#f6d198',
    secondHand: '#f59e0b',
    accent: '#e07a5f',
    centerCap: '#f3c677',
    subdialBg: '#2b1214'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Precision desert-brass ticks around outer sandstone chapter ring
    let minuteTicks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          minuteTicks += `<line x1="150" y1="16" x2="150" y2="25" stroke="${colors.hourTicks}" stroke-width="2.2" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
        } else {
          minuteTicks += `<line x1="150" y1="18" x2="150" y2="22.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.8" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Cardinal Nabataean carved pyramid-stone indices + numerals
    let hourMarkers = '';
    for (let i = 0; i < 12; i++) {
      const angle = i * 30;
      if (i % 3 === 0) {
        hourMarkers += `
          <g transform="rotate(${angle} 150 150)">
            <polygon points="150,24 146.5,14 153.5,14" fill="${colors.accent}" stroke="#2b1214" stroke-width="0.6"/>
            <circle cx="150" cy="18.5" r="1.2" fill="#fde6c4"/>
          </g>
        `;
      } else {
        hourMarkers += `
          <g transform="rotate(${angle} 150 150)">
            <rect x="148.8" y="15" width="2.4" height="7" rx="0.8" fill="${colors.hourTicks}" opacity="0.9"/>
          </g>
        `;
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.5' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#240e10" stroke-width="0.6" paint-order="stroke">${txt}</text>`;
      }
    }

    // Six Corinthian fluted lower columns of Al-Khazneh
    const lowerColXs = [110, 122, 134, 166, 178, 190];
    let lowerColumns = '';
    for (const cx of lowerColXs) {
      lowerColumns += `
        <g>
          <rect x="${cx - 3.2}" y="124" width="6.4" height="62" fill="url(#petra_column_grad)" stroke="#6d2a24" stroke-width="0.45"/>
          <line x1="${cx - 1}" y1="126" x2="${cx - 1}" y2="184" stroke="#8a3830" stroke-width="0.45" opacity="0.65"/>
          <line x1="${cx + 1}" y1="126" x2="${cx + 1}" y2="184" stroke="#fbd3b6" stroke-width="0.45" opacity="0.5"/>
          <!-- Corinthian Capital & Base -->
          <polygon points="${cx - 4.5},123 ${cx + 4.5},123 ${cx + 3.2},127 ${cx - 3.2},127" fill="#e89a78" stroke="#6d2a24" stroke-width="0.4"/>
          <rect x="${cx - 4.2}" y="185" width="8.4" height="3" rx="0.5" fill="#c7654d" stroke="#5c211c" stroke-width="0.4"/>
        </g>
      `;
    }

    // Rock strata layers inside canyon cliffs
    let cliffStrata = '';
    const strataYs = [52, 68, 84, 102, 122, 144, 168, 192, 214];
    for (let idx = 0; idx < strataYs.length; idx++) {
      const y = strataYs[idx];
      const op = idx % 2 === 0 ? '0.28' : '0.18';
      cliffStrata += `<path d="M 15 ${y} Q 52 ${y - 4} 84 ${y + 3} M 216 ${y + 2} Q 252 ${y - 5} 285 ${y + 2}" stroke="#fbd0b3" stroke-width="1.4" fill="none" opacity="${op}"/>`;
      cliffStrata += `<path d="M 15 ${y + 4} Q 58 ${y + 7} 82 ${y + 1}" stroke="#280e10" stroke-width="1.2" fill="none" opacity="0.35"/>`;
    }

    const labelText = options.label || 'PETRA · AL-KHAZNEH';

    return `
      <defs>
        <clipPath id="petra_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="petra_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="petra_hand_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="petra_bezel_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3c677"/>
          <stop offset="35%" stop-color="#a8563f"/>
          <stop offset="70%" stop-color="#5c241e"/>
          <stop offset="100%" stop-color="#d48c64"/>
        </linearGradient>
        <linearGradient id="petra_sky_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#191330"/>
          <stop offset="45%" stop-color="#6b2e46"/>
          <stop offset="100%" stop-color="#d97b54"/>
        </linearGradient>
        <linearGradient id="petra_cliff_left" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stop-color="#220d10"/>
          <stop offset="55%" stop-color="#642724"/>
          <stop offset="100%" stop-color="#b85b48"/>
        </linearGradient>
        <linearGradient id="petra_cliff_right" x1="1" y1="0" x2="0" y2="0.2">
          <stop offset="0%" stop-color="#1f0b0e"/>
          <stop offset="55%" stop-color="#5c2320"/>
          <stop offset="100%" stop-color="#ae5140"/>
        </linearGradient>
        <linearGradient id="petra_facade_stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3a987"/>
          <stop offset="45%" stop-color="#d4765b"/>
          <stop offset="100%" stop-color="#9e4335"/>
        </linearGradient>
        <linearGradient id="petra_column_grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f8bea0"/>
          <stop offset="50%" stop-color="#d27358"/>
          <stop offset="100%" stop-color="#7c2e28"/>
        </linearGradient>
        <radialGradient id="petra_lantern_glow" cx="50%" cy="65%" r="55%">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="#f59e0b" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#2a0d0d" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="petra_sand_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8c4235"/>
          <stop offset="50%" stop-color="#c46b50"/>
          <stop offset="100%" stop-color="#4d1e1b"/>
        </linearGradient>
      </defs>

      <!-- Outer Rose-Bronze Bezel & Nabataean Stepped Frame -->
      <circle cx="150" cy="150" r="148" fill="url(#petra_bezel_grad)" stroke="#2b1214" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="128" fill="#230e10" stroke="#f3c677" stroke-width="1"/>

      <!-- Clipped Canyon & Treasury Architectural Scene -->
      <g clip-path="url(#petra_dial_clip)">
        <!-- Desert Dusk Sky Backdrop -->
        <rect x="20" y="20" width="260" height="260" fill="url(#petra_sky_grad)"/>
        <!-- Subtle face override wash if customized -->
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Desert Dusk Sun & Celestial Stars -->
        <circle cx="150" cy="52" r="22" fill="#f59e0b" opacity="0.18"/>
        <circle cx="136" cy="36" r="1" fill="#fde6c4" opacity="0.8"/>
        <circle cx="164" cy="40" r="0.9" fill="#fde6c4" opacity="0.7"/>
        <circle cx="152" cy="32" r="1.1" fill="#fde6c4" opacity="0.85"/>

        <!-- Recessed Sandstone Rock Face behind Al-Khazneh -->
        <rect x="86" y="48" width="128" height="150" fill="#702c28"/>
        <rect x="92" y="54" width="116" height="142" fill="#4f1c1b"/>

        <!-- Treasury (Al-Khazneh) Carved Upper Tier: Broken Pediments & Tholos -->
        <!-- Left & Right Wing Pediments -->
        <rect x="102" y="76" width="28" height="36" fill="url(#petra_facade_stone)" stroke="#5c211c" stroke-width="0.6"/>
        <polygon points="100,76 130,68 130,76" fill="#e89878" stroke="#5c211c" stroke-width="0.6"/>
        <rect x="107" y="80" width="4.5" height="30" fill="url(#petra_column_grad)"/>
        <rect x="120" y="80" width="4.5" height="30" fill="url(#petra_column_grad)"/>
        <rect x="113" y="84" width="5.5" height="18" rx="2.5" fill="#632520"/>

        <rect x="170" y="76" width="28" height="36" fill="url(#petra_facade_stone)" stroke="#5c211c" stroke-width="0.6"/>
        <polygon points="200,76 170,68 170,76" fill="#e89878" stroke="#5c211c" stroke-width="0.6"/>
        <rect x="175.5" y="80" width="4.5" height="30" fill="url(#petra_column_grad)"/>
        <rect x="188.5" y="80" width="4.5" height="30" fill="url(#petra_column_grad)"/>
        <rect x="181.5" y="84" width="5.5" height="18" rx="2.5" fill="#632520"/>

        <!-- Central Tholos Rotunda & Carved Sacred Urn -->
        <rect x="134" y="73" width="32" height="39" fill="#b85443" stroke="#4d1b18" stroke-width="0.6"/>
        <polygon points="131,74 150,62 169,74" fill="#f0a886" stroke="#5c211c" stroke-width="0.6"/>
        <!-- Sculpted Urn Finial -->
        <path d="M 148 62 L 152 62 L 151.5 57.5 C 153 56 153 54 150 53 C 147 54 147 56 148.5 57.5 Z" fill="#f3c677" stroke="#5c211c" stroke-width="0.5"/>
        <rect x="137.5" y="75" width="4" height="35" fill="url(#petra_column_grad)"/>
        <rect x="148" y="75" width="4" height="35" fill="url(#petra_column_grad)"/>
        <rect x="158.5" y="75" width="4" height="35" fill="url(#petra_column_grad)"/>

        <!-- Main Classical Entablature & Frieze Cornice -->
        <rect x="98" y="108" width="104" height="6" fill="#e89878" stroke="#5c211c" stroke-width="0.6"/>
        <rect x="102" y="114" width="96" height="5" fill="#b04f3f" stroke="#5c211c" stroke-width="0.5"/>
        <!-- Central Triangular Tympanum Pediment -->
        <polygon points="122,122 150,108 178,122" fill="#f4b192" stroke="#5c211c" stroke-width="0.7"/>
        <polygon points="129,120.5 150,111.5 171,120.5" fill="#9c4234"/>
        <rect x="101" y="121" width="98" height="4.5" fill="#f0a686" stroke="#5c211c" stroke-width="0.6"/>

        <!-- Lower Portico Shadow Cavity & Sanctuary Portal -->
        <rect x="103" y="125" width="94" height="62" fill="#3a1414"/>
        <!-- Flanking Lower Wing Niches -->
        <rect x="114" y="138" width="9" height="22" rx="4.5" fill="#230b0c" stroke="#c96b52" stroke-width="0.6"/>
        <rect x="177" y="138" width="9" height="22" rx="4.5" fill="#230b0c" stroke="#c96b52" stroke-width="0.6"/>

        <!-- Grand Dark Portal with Warm Amber Lantern Light -->
        <rect x="138" y="139" width="24" height="47" fill="#120506" stroke="#c96b52" stroke-width="0.8"/>
        <polygon points="136,139 150,132 164,139" fill="#e0896b" stroke="#5c211c" stroke-width="0.6"/>
        <ellipse cx="150" cy="173" rx="14" ry="18" fill="url(#petra_lantern_glow)" filter="url(#petra_glow)"/>
        <circle cx="150" cy="176" r="2.2" fill="#fde047"/>

        <!-- 6 Lower Fluted Corinthian Columns -->
        ${lowerColumns}

        <!-- Carved Sandstone Stepped Threshold Stairs -->
        <rect x="128" y="186" width="44" height="3.5" fill="#d97c60" stroke="#5c211c" stroke-width="0.4"/>
        <rect x="124" y="189.5" width="52" height="3.5" fill="#c7684f" stroke="#5c211c" stroke-width="0.4"/>
        <rect x="120" y="193" width="60" height="4" fill="#b45640" stroke="#5c211c" stroke-width="0.4"/>

        <!-- Towering Siq Canyon Rock Walls Framing Left & Right -->
        <path d="M 15 15 L 106 15 Q 98 62 94 98 Q 88 145 96 196 L 108 242 L 15 280 Z" fill="url(#petra_cliff_left)" stroke="#240b0c" stroke-width="1"/>
        <path d="M 285 15 L 194 15 Q 202 62 206 98 Q 212 145 204 196 L 192 242 L 285 280 Z" fill="url(#petra_cliff_right)" stroke="#240b0c" stroke-width="1"/>
        <!-- Inner Canyon Vertical Crag Shadows -->
        <path d="M 88 22 Q 78 88 86 164 L 74 235" stroke="#1e0809" stroke-width="3" fill="none" opacity="0.55"/>
        <path d="M 212 22 Q 222 88 214 164 L 226 235" stroke="#1e0809" stroke-width="3" fill="none" opacity="0.55"/>
        ${cliffStrata}

        <!-- Canyon Gravel Floor & Warm Torchlight Wash -->
        <path d="M 15 202 Q 150 192 285 202 L 285 285 L 15 285 Z" fill="url(#petra_sand_floor)"/>
        <ellipse cx="150" cy="212" rx="46" ry="14" fill="#f59e0b" opacity="0.16"/>

        <!-- Canyon Vignette Ring for Crisp Numerals -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#1a090a" stroke-width="18" opacity="0.38"/>
      </g>

      <!-- Rose-Gold Chapter Ring Track & Engraved Tick System -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="#f3c677" stroke-width="1.2" opacity="0.85"/>
      <circle cx="150" cy="150" r="105" fill="none" stroke="#f3c677" stroke-width="0.6" stroke-dasharray="2 4" opacity="0.55"/>
      <g class="ticks">${minuteTicks}</g>
      <g class="markers">${hourMarkers}</g>
      <g class="numerals">${numerals}</g>

      <!-- Architectural Heritage Inscription -->
      <rect x="94" y="218" width="112" height="16" rx="8" fill="#230c0e" fill-opacity="0.82" stroke="#f3c677" stroke-width="0.8"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700" fill="#fde6c4" letter-spacing="1.4">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Nabataean Obelisk Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#petra_hand_shadow)">
        <polygon points="150,76 144.5,146 150,154 155.5,146" fill="${colors.hourHand}" stroke="#5c211c" stroke-width="1"/>
        <polygon points="150,82 148,144 150,144" fill="${colors.accent}" opacity="0.75"/>
      </g>

      <!-- Carved Rose-Sandstone Lancet Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#petra_hand_shadow)">
        <polygon points="150,42 146.2,146 150,154 153.8,146" fill="${colors.minuteHand}" stroke="#5c211c" stroke-width="0.9"/>
        <line x1="150" y1="52" x2="150" y2="142" stroke="${colors.accent}" stroke-width="1.2"/>
      </g>

      ${showSeconds ? `
      <!-- Nabataean Sun-Disc Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="150" cy="172" r="4" fill="${colors.accent}" stroke="#fde6c4" stroke-width="0.9"/>
        <polygon points="150,24 147.8,33 152.2,33" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Rosette Center Pin -->
      <circle cx="150" cy="150" r="6.5" fill="#2b1214" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.accent}"/>
    `;
  }
};
