import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function starPoints(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = (i * 36 - 90) * (Math.PI / 180);
    const radius = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + radius * Math.cos(rad)).toFixed(1)},${(cy + radius * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function renderDiamondSparkle(cx: number, cy: number, r: number, fill = '#fffbeb', opacity = 0.9): string {
  const ir = (r * 0.28).toFixed(1);
  return `<path d="M ${cx} ${cy - r} Q ${cx + Number(ir)} ${cy - Number(ir)} ${cx + r} ${cy} Q ${cx + Number(ir)} ${cy + Number(ir)} ${cx} ${cy + r} Q ${cx - Number(ir)} ${cy + Number(ir)} ${cx - r} ${cy} Q ${cx - Number(ir)} ${cy - Number(ir)} ${cx} ${cy - r} Z" fill="${fill}" opacity="${opacity}"/>`;
}

export const moon_bunnyTheme: ClockThemeRenderer = {
  name: 'moon_bunny',
  description: 'Dreamy pastel twilight watch with a chubby floppy-eared mochi bunny curled on a glowing golden crescent moon among cream clouds and star garlands, rose-pearl bezel, and star-wand hands',
  defaultColors: {
    face: '#4a2c5a',
    dialBorder: '#f3b8c8',
    hourTicks: '#fde68a',
    minuteTicks: '#fbcfe8',
    numbers: '#fff5f8',
    hourHand: '#fde68a',
    minuteHand: '#fff1f2',
    secondHand: '#f472b6',
    accent: '#fbbf24',
    centerCap: '#f9a8d4',
    subdialBg: '#351f45'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 12 Rose-Pearl Bezel Beads
    let bezelPearls = '';
    for (let i = 0; i < 12; i++) {
      bezelPearls += `<circle cx="150" cy="6.2" r="2.2" fill="#fff5f8" stroke="#d896ad" stroke-width="0.6" transform="rotate(${i * 30} 150 150)"/>`;
    }

    // 60 Celestial Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="${starPoints(150, 20, 4.2, 1.9)}" fill="${colors.hourTicks}" stroke="#701a75" stroke-width="0.35" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<circle cx="150" cy="20" r="0.9" fill="${colors.minuteTicks}" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#351f45" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Dangling Golden Star Garlands
    const garlandStars = [
      { x: 64, y: 74, drop: 14, r: 4.5 },
      { x: 86, y: 80, drop: 20, r: 5.2 },
      { x: 108, y: 72, drop: 12, r: 4.0 },
      { x: 192, y: 72, drop: 13, r: 4.2 },
      { x: 214, y: 80, drop: 20, r: 5.2 },
      { x: 236, y: 74, drop: 14, r: 4.5 }
    ];
    let garlandsMarkup = `
      <path d="M 46 58 Q 84 94 120 62" fill="none" stroke="#fde68a" stroke-width="1.2" opacity="0.8"/>
      <path d="M 180 62 Q 216 94 254 58" fill="none" stroke="#fde68a" stroke-width="1.2" opacity="0.8"/>
    `;
    for (const gs of garlandStars) {
      garlandsMarkup += `
        <line x1="${gs.x}" y1="${gs.y}" x2="${gs.x}" y2="${gs.y + gs.drop}" stroke="#fde68a" stroke-width="0.9" opacity="0.85"/>
        <circle cx="${gs.x}" cy="${gs.y + gs.drop * 0.45}" r="1.4" fill="#fff5f8"/>
        <polygon points="${starPoints(gs.x, gs.y + gs.drop, gs.r, gs.r * 0.44)}" fill="#fde047" stroke="#d97706" stroke-width="0.5"/>
      `;
    }

    const labelText = options.label || 'CELESTIAL · MOCHI BUNNY';

    return `
      <defs>
        <clipPath id="moon_bunny_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="moon_bunny_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#28123b" flood-opacity="0.55"/>
        </filter>
        <filter id="moon_bunny_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="moon_bunny_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fdf2f8"/>
          <stop offset="35%" stop-color="#f3b8c8"/>
          <stop offset="70%" stop-color="#d58ba3"/>
          <stop offset="100%" stop-color="#fce7f3"/>
        </linearGradient>
        <linearGradient id="moon_bunny_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2e1f4d"/>
          <stop offset="40%" stop-color="#5a376f"/>
          <stop offset="76%" stop-color="#a25f8c"/>
          <stop offset="100%" stop-color="#efb3c2"/>
        </linearGradient>
        <linearGradient id="moon_bunny_moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="50%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <linearGradient id="moon_bunny_cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#fdf2f8"/>
          <stop offset="100%" stop-color="#f2d7e5"/>
        </linearGradient>
        <radialGradient id="moon_bunny_mochi" cx="45%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#fef5fa"/>
          <stop offset="100%" stop-color="#ead7e5"/>
        </radialGradient>
      </defs>

      <!-- Rose-Pearl Pastel Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#moon_bunny_bezel)" stroke="#7a3e5a" stroke-width="1.5"/>
      ${bezelPearls}
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped Dreamy Twilight Sky & Mochi Bunny Scene -->
      <g clip-path="url(#moon_bunny_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#moon_bunny_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Twinkling Twilight Sparkles -->
        ${renderDiamondSparkle(150, 52, 4.5, '#fffbeb', 0.9)}
        ${renderDiamondSparkle(74, 134, 3.6, '#fbcfe8', 0.85)}
        ${renderDiamondSparkle(226, 132, 3.8, '#fde68a', 0.85)}
        ${renderDiamondSparkle(98, 162, 2.8, '#fffbeb', 0.7)}
        ${renderDiamondSparkle(208, 160, 3.2, '#fffbeb', 0.78)}

        <!-- Dangling Golden Star Garlands -->
        <g filter="url(#moon_bunny_glow)">
          ${garlandsMarkup}
        </g>

        <!-- Glowing Golden Crescent Moon -->
        <g filter="url(#moon_bunny_glow)">
          <circle cx="146" cy="144" r="56" fill="#fde047" opacity="0.16"/>
          <path d="M 116 88 A 56 56 0 1 0 198 166 A 44 44 0 1 1 116 88 Z" fill="url(#moon_bunny_moon)" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="102" cy="136" r="3.4" fill="#f59e0b" opacity="0.45"/>
          <circle cx="114" cy="164" r="2.2" fill="#f59e0b" opacity="0.4"/>
        </g>

        <!-- Chubby Soft White Floppy-Eared Mochi Bunny -->
        <g filter="url(#moon_bunny_shadow)">
          <!-- Floppy Left & Right Ears -->
          <path d="M 129 112 C 110 108 106 130 116 136 C 123 139 128 128 131 118 Z" fill="url(#moon_bunny_mochi)" stroke="#b38ca6" stroke-width="0.8"/>
          <path d="M 124 117 C 115 117 113 128 118 131 C 122 132 125 125 126 119 Z" fill="#fbcfe8"/>
          <path d="M 162 110 C 174 96 184 106 177 119 C 172 127 166 122 162 116 Z" fill="url(#moon_bunny_mochi)" stroke="#b38ca6" stroke-width="0.8"/>
          <path d="M 166 111 C 172 103 177 108 173 116 C 170 120 167 117 166 113 Z" fill="#fbcfe8"/>

          <!-- Plump Curled Mochi Body & Cotton Puff Tail -->
          <circle cx="122" cy="162" r="7.5" fill="#ffffff" stroke="#b38ca6" stroke-width="0.7"/>
          <ellipse cx="146" cy="152" rx="22" ry="18" fill="url(#moon_bunny_mochi)" stroke="#b38ca6" stroke-width="0.8"/>

          <!-- Squishy Round Bunny Head (above center pivot) -->
          <ellipse cx="146" cy="122" rx="21" ry="17" fill="url(#moon_bunny_mochi)" stroke="#b38ca6" stroke-width="0.8"/>

          <!-- Sweet Sleepy-Happy Eyes, Rosy Cheeks & Tiny Mouth -->
          <path d="M 135 120 Q 138 116.5 141 120" fill="none" stroke="#5b3359" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M 151 120 Q 154 116.5 157 120" fill="none" stroke="#5b3359" stroke-width="1.6" stroke-linecap="round"/>
          <ellipse cx="131.5" cy="125" rx="4.2" ry="2.5" fill="#f9a8d4" opacity="0.7"/>
          <ellipse cx="160.5" cy="125" rx="4.2" ry="2.5" fill="#f9a8d4" opacity="0.7"/>
          <ellipse cx="146" cy="123" rx="1.6" ry="1.2" fill="#f472b6"/>
          <path d="M 143 125.5 Q 144.5 127.5 146 125.2 Q 147.5 127.5 149 125.5" fill="none" stroke="#5b3359" stroke-width="1.1" stroke-linecap="round"/>

          <!-- Tucked Paws Holding Glowing Star Wand -->
          <ellipse cx="136" cy="144" rx="5.5" ry="4" fill="#ffffff" stroke="#b38ca6" stroke-width="0.7"/>
          <ellipse cx="161" cy="144" rx="5.5" ry="4" fill="#ffffff" stroke="#b38ca6" stroke-width="0.7"/>
          <line x1="160" y1="145" x2="186" y2="117" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
          <g filter="url(#moon_bunny_glow)">
            <polygon points="${starPoints(187, 115, 7.5, 3.4)}" fill="#fde047" stroke="#f59e0b" stroke-width="0.7"/>
            <circle cx="187" cy="115" r="2.1" fill="#fffbeb"/>
          </g>
        </g>

        <!-- Fluffy Layered Cream Clouds -->
        <g opacity="0.88">
          <path d="M 20 218 Q 42 192 70 205 Q 92 184 122 200 Q 150 184 180 202 Q 210 186 236 205 Q 260 194 280 216 L 280 280 L 20 280 Z" fill="#f5dbe8"/>
        </g>
        <path d="M 20 228 Q 46 204 78 214 Q 108 194 142 208 Q 174 192 206 210 Q 236 196 280 222 L 280 280 L 20 280 Z" fill="url(#moon_bunny_cloud)"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Pastel Twilight Plaque -->
      <rect x="82" y="220" width="136" height="15" rx="7.5" fill="#3b2254" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="230.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="#fff5f8" letter-spacing="0.9">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Golden Star-Wand Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#moon_bunny_shadow)">
        <rect x="148.2" y="90" width="3.6" height="62" rx="1.8" fill="${colors.hourHand}" stroke="#78350f" stroke-width="0.7"/>
        <polygon points="${starPoints(150, 84, 8.2, 3.6)}" fill="${colors.hourHand}" stroke="#78350f" stroke-width="0.7"/>
        <circle cx="150" cy="84" r="2.4" fill="${colors.accent}"/>
      </g>

      <!-- Pearl-Star Wand Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#moon_bunny_shadow)">
        <rect x="148.4" y="48" width="3.2" height="106" rx="1.6" fill="${colors.minuteHand}" stroke="#7a3e5a" stroke-width="0.7"/>
        <polygon points="${starPoints(150, 42, 7.2, 3.2)}" fill="${colors.minuteHand}" stroke="#7a3e5a" stroke-width="0.7"/>
        <circle cx="150" cy="42" r="2.2" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Shooting-Star Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="${starPoints(150, 29, 4.5, 2)}" fill="${colors.accent}" stroke="${colors.secondHand}" stroke-width="0.6"/>
        <path d="M 150 166 A 6 6 0 1 0 154 176 A 4.5 4.5 0 1 1 150 166 Z" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Rose-Pearl Cabochon Center Cap -->
      <circle cx="150" cy="150" r="7" fill="#fff5f8" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.secondHand}"/>
    `;
  }
};
