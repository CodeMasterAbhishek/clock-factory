import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderFish(cx: number, cy: number, scale: number, flipX: number, bodyColor: string, finColor: string): string {
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale * flipX}, ${scale})">
      <path d="M -8 0 Q -2 -4.8 6 0 Q -2 4.8 -8 0 Z" fill="${bodyColor}"/>
      <polygon points="5,0 10.5,-3.8 8.8,0 10.5,3.8" fill="${finColor}"/>
      <path d="M -2 -3.2 L 1.5 -5.8 L 3 -2.2 Z" fill="${finColor}" opacity="0.85"/>
      <circle cx="-4.2" cy="-0.6" r="0.7" fill="#042f42"/>
    </g>
  `;
}

function renderSeaFan(baseX: number, baseY: number, scale: number, tiltDeg: number, strokeColor: string): string {
  const branches = [
    'M 0 0 Q -4 -18 -14 -34 M -8 -22 Q -18 -26 -24 -36 M -11 -28 Q -12 -38 -15 -44',
    'M 0 0 Q 2 -22 0 -46 M 1 -20 Q 12 -28 18 -40 M 1 -32 Q 8 -38 11 -46',
    'M 0 0 Q -2 -14 -6 -24 M -4 -14 Q 6 -18 12 -26'
  ]
    .map((d) => `<path d="${d}" fill="none" stroke="${strokeColor}" stroke-width="1.35" stroke-linecap="round"/>`)
    .join('');
  return `<g transform="translate(${baseX}, ${baseY}) rotate(${tiltDeg}) scale(${scale})" opacity="0.88">${branches}</g>`;
}

export const coral_lagoonTheme: ClockThemeRenderer = {
  name: 'coral_lagoon',
  description: 'Living Reef Lagoon watch with turquoise-to-cobalt water depth, sunlit surface caustic rays, staghorn and brain corals, sea fans, tropical fish, mother-of-pearl aqua bezel, and trident hands',
  defaultColors: {
    face: '#064e63',
    dialBorder: '#5eead4',
    hourTicks: '#ccfbf1',
    minuteTicks: '#67e8f9',
    numbers: '#f0fdfa',
    hourHand: '#e0f2fe',
    minuteHand: '#f0fdfa',
    secondHand: '#fb7185',
    accent: '#f97316',
    centerCap: '#5eead4',
    subdialBg: '#042f42'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          if (i % 15 === 0) {
            ticks += `<polygon points="150,129 147.5,138 152.5,138" fill="${colors.accent}" stroke="${colors.hourTicks}" stroke-width="0.6" transform="rotate(${angle} 150 150)"/>`;
          } else {
            ticks += `<line x1="150" y1="130" x2="150" y2="138.5" stroke="${colors.hourTicks}" stroke-width="2" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
          }
        } else {
          ticks += `<line x1="150" y1="132.5" x2="150" y2="136.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.78" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 112 * Math.cos(rad);
        const ry = 150 + 112 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#042f42" stroke-width="1.5" paint-order="stroke">${txt}</text>`;
      }
    }

    // Rising translucent air bubbles
    const bubbles = [
      { x: 66, y: 152, r: 2.8 },
      { x: 72, y: 132, r: 1.9 },
      { x: 62, y: 112, r: 2.3 },
      { x: 75, y: 90, r: 1.5 },
      { x: 186, y: 168, r: 2.6 },
      { x: 194, y: 146, r: 1.8 },
      { x: 182, y: 120, r: 2.9 },
      { x: 190, y: 94, r: 1.6 },
      { x: 132, y: 184, r: 2.1 },
      { x: 140, y: 160, r: 1.4 }
    ]
      .map(
        (b) => `
          <circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="#ecfeff" fill-opacity="0.16" stroke="#a5f3fc" stroke-width="0.65" opacity="0.8"/>
          <circle cx="${(b.x - b.r * 0.35).toFixed(1)}" cy="${(b.y - b.r * 0.35).toFixed(1)}" r="${(b.r * 0.28).toFixed(1)}" fill="#ffffff" opacity="0.85"/>
        `
      )
      .join('');

    const school = [
      renderFish(98, 96, 1.05, 1, '#fde047', colors.accent),
      renderFish(118, 108, 0.85, 1, '#7dd3fc', '#38bdf8'),
      renderFish(84, 114, 0.75, 1, '#fda4af', '#fb7185'),
      renderFish(198, 88, 0.95, -1, '#fef08a', colors.accent),
      renderFish(216, 102, 0.78, -1, '#93c5fd', '#38bdf8'),
      renderFish(166, 134, 0.88, 1, '#fdba74', '#f97316')
    ].join('');

    const labelText = options.label || 'LIVING REEF LAGOON';

    return `
      <defs>
        <clipPath id="coral_lagoon_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="coral_lagoon_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#021824" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="coral_lagoon_bezel_aqua" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ecfeff"/>
          <stop offset="30%" stop-color="#5eead4"/>
          <stop offset="68%" stop-color="#0e7490"/>
          <stop offset="100%" stop-color="#a5f3fc"/>
        </linearGradient>
        <radialGradient id="coral_lagoon_mop" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stop-color="#f0fdfa"/>
          <stop offset="45%" stop-color="#99f6e4"/>
          <stop offset="78%" stop-color="#2dd4bf"/>
          <stop offset="100%" stop-color="#155e75"/>
        </radialGradient>
        <linearGradient id="coral_lagoon_water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2dd4bf"/>
          <stop offset="28%" stop-color="#0891b2"/>
          <stop offset="68%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#0b1e3b"/>
        </linearGradient>
        <linearGradient id="coral_lagoon_ray" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#ecfeff" stop-opacity="0.42"/>
          <stop offset="55%" stop-color="#67e8f9" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#0891b2" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="coral_lagoon_sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="45%" stop-color="#d4b06a"/>
          <stop offset="100%" stop-color="#6e5735"/>
        </linearGradient>
        <linearGradient id="coral_lagoon_staghorn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fdba74"/>
          <stop offset="48%" stop-color="#fb7185"/>
          <stop offset="100%" stop-color="#9f1239"/>
        </linearGradient>
      </defs>

      <!-- Mother-of-Pearl & Aqua Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#coral_lagoon_bezel_aqua)" stroke="#083344" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="142.5" fill="url(#coral_lagoon_mop)" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <circle cx="150" cy="150" r="142.5" fill="${colors.face}" opacity="0.45"/>
      <path d="M 36 82 A 136 136 0 0 1 118 22" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.38" stroke-linecap="round"/>

      <!-- Clipped Tropical Coral Lagoon Scene -->
      <g clip-path="url(#coral_lagoon_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#coral_lagoon_water)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Sunlit Surface Ripple Sheen -->
        <ellipse cx="145" cy="24" rx="88" ry="12" fill="#ccfbf1" opacity="0.42"/>
        <path d="M 48 36 Q 98 28 148 35 Q 198 41 252 33" fill="none" stroke="#ecfeff" stroke-width="1.2" opacity="0.55"/>

        <!-- Diagonal Sunlit Surface Caustic Light Rays -->
        <polygon points="74,22 96,22 152,228 118,228" fill="url(#coral_lagoon_ray)"/>
        <polygon points="116,22 146,22 214,228 176,228" fill="url(#coral_lagoon_ray)"/>
        <polygon points="164,22 184,22 258,218 230,218" fill="url(#coral_lagoon_ray)"/>
        <polygon points="40,36 58,26 106,220 78,220" fill="url(#coral_lagoon_ray)"/>

        <!-- Distant Lagoon Reef Silhouette -->
        <path d="M 15 204 Q 72 178 134 196 Q 192 178 285 204 L 285 276 L 15 276 Z" fill="#0c4a6e" opacity="0.65"/>

        <!-- Swaying Purple Sea Fans -->
        ${renderSeaFan(54, 212, 0.92, -8, '#c084fc')}
        ${renderSeaFan(244, 208, 0.95, 10, '#a855f7')}

        <!-- Sea-Floor Sand Ridges -->
        <path d="M 15 218 Q 84 202 156 216 Q 222 226 285 210 L 285 280 L 15 280 Z" fill="url(#coral_lagoon_sand)"/>
        <path d="M 38 232 Q 108 224 176 234 Q 228 240 268 230" fill="none" stroke="#fef3c7" stroke-width="1" opacity="0.42"/>
        <path d="M 52 246 Q 134 238 236 248" fill="none" stroke="#92400e" stroke-width="1" opacity="0.35"/>

        <!-- Left Branching Rose-Orange Staghorn Coral -->
        <path d="M 76 226 L 76 196 C 72 182 62 174 58 164 M 76 196 C 82 184 92 176 96 162 M 84 186 C 86 176 82 168 80 158 M 68 182 C 62 178 52 178 46 172"
              fill="none" stroke="url(#coral_lagoon_staghorn)" stroke-width="4.4" stroke-linecap="round"/>

        <!-- Right Branching Rose-Orange Staghorn Coral -->
        <path d="M 218 224 L 218 192 C 212 180 202 172 198 160 M 218 192 C 226 180 236 174 240 162 M 224 182 C 226 172 224 162 221 154"
              fill="none" stroke="url(#coral_lagoon_staghorn)" stroke-width="4.2" stroke-linecap="round"/>

        <!-- Brain Coral Dome with Labyrinthine Ridges -->
        <path d="M 104 222 A 22 18 0 0 1 148 222 Z" fill="#f59e0b" stroke="#92400e" stroke-width="0.7"/>
        <path d="M 110 218 Q 116 210 124 214 Q 130 218 136 212 Q 140 215 144 218 M 115 211 Q 124 206 134 210"
              fill="none" stroke="#fef3c7" stroke-width="1.1" stroke-linecap="round" opacity="0.85"/>

        <!-- Tropical Fish Silhouettes & Rising Air Bubbles -->
        ${school}
        ${bubbles}

        <!-- Subtle Deep-Lagoon Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#042436" stroke-width="14" opacity="0.32"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Lagoon Plaque -->
      <rect x="88" y="216" width="124" height="15" rx="7.5" fill="#042f42" fill-opacity="0.86" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#f0fdfa" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Sea-Trident Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#coral_lagoon_shadow)">
        <path d="M 150 74 L 147 92 L 143 86 L 144.5 104 L 147.2 106 L 147.2 148 L 152.8 148 L 152.8 106 L 155.5 104 L 157 86 L 153 92 Z"
              fill="${colors.hourHand}" stroke="#083344" stroke-width="0.8"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      <!-- Fin-Lance Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#coral_lagoon_shadow)">
        <path d="M 150 38 C 147.2 66 146 112 147.6 150 L 152.4 150 C 154 112 152.8 66 150 38 Z"
              fill="${colors.minuteHand}" stroke="#083344" stroke-width="0.8"/>
        <polygon points="150,48 148.2,110 151.8,110" fill="${colors.accent}" opacity="0.8"/>
      </g>

      ${showSeconds ? `
      <!-- Coral Harpoon Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,174 146,184 150,180 154,184" fill="${colors.secondHand}"/>
        <circle cx="150" cy="31" r="2.2" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Aqua Pearl Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#042f42" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.secondHand}"/>
    `;
  }
};
