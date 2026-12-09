import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderWildDaisy(cx: number, cy: number, scale = 1): string {
  let petals = '';
  for (let i = 0; i < 8; i++) {
    petals += `<ellipse cx="0" cy="-5.2" rx="1.9" ry="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.35" transform="rotate(${i * 45})"/>`;
  }
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      ${petals}
      <circle cx="0" cy="0" r="2.6" fill="#facc15" stroke="#ca8a04" stroke-width="0.45"/>
    </g>
  `;
}

function renderSmokeHeart(cx: number, cy: number, scale = 1, opacity = 0.72): string {
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})" opacity="${opacity}">
      <path d="M 0 3.8 C -5.5 -0.8 -6.2 -6 -2.6 -7 C -0.8 -7.4 0 -5.2 0 -5.2 C 0 -5.2 0.8 -7.4 2.6 -7 C 6.2 -6 5.5 -0.8 0 3.8 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.4"/>
    </g>
  `;
}

export const mushroom_cottageTheme: ClockThemeRenderer = {
  name: 'mushroom_cottage',
  description: 'Fairytale enchanted woodland watch with a crimson-spotted toadstool cottage nestled in emerald moss, warm leaded-glass windows, curling smoke hearts, moss-brass bezel, and acorn-leaf hands',
  defaultColors: {
    face: '#193b2d',
    dialBorder: '#c9a65b',
    hourTicks: '#fde68a',
    minuteTicks: '#86efac',
    numbers: '#fef9c3',
    hourHand: '#c27d38',
    minuteHand: '#84cc16',
    secondHand: '#ef4444',
    accent: '#eab308',
    centerCap: '#d4a656',
    subdialBg: '#0f281e'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 12 Antique Moss-Brass Leaf Studs on Bezel
    let bezelStuds = '';
    for (let i = 0; i < 12; i++) {
      bezelStuds += `<circle cx="150" cy="6.2" r="1.9" fill="#fde68a" stroke="#4b5328" stroke-width="0.5" transform="rotate(${i * 30} 150 150)"/>`;
    }

    // 60 Enchanted Woodland Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<path d="M 150 24 C 147.5 20.5 147.8 17 150 15.5 C 152.2 17 152.5 20.5 150 24 Z" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="17.5" x2="150" y2="21.5" stroke="${colors.minuteTicks}" stroke-width="1" stroke-linecap="round" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#0f281e" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Organic Toadstool Cream Spots
    const spots = [
      [112, 108, 6.5, 4.8], [134, 92, 7.2, 5.4], [158, 104, 6.2, 4.6],
      [188, 112, 5.8, 4.5], [164, 86, 4.4, 3.4], [96, 120, 4.2, 3.2], [202, 122, 3.8, 3]
    ];
    let toadstoolSpots = '';
    for (const [sx, sy, rx, ry] of spots) {
      toadstoolSpots += `<ellipse cx="${sx}" cy="${sy}" rx="${rx}" ry="${ry}" fill="#fef9c3" opacity="0.92"/>`;
    }

    const labelText = options.label || 'TOADSTOOL · COTTAGE';

    return `
      <defs>
        <clipPath id="mushroom_cottage_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="mushroom_cottage_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#071a12" flood-opacity="0.65"/>
        </filter>
        <filter id="mushroom_cottage_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="mushroom_cottage_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d9be72"/>
          <stop offset="38%" stop-color="#8c7a3b"/>
          <stop offset="72%" stop-color="#4b5328"/>
          <stop offset="100%" stop-color="#b59a4c"/>
        </linearGradient>
        <linearGradient id="mushroom_cottage_forest_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f2921"/>
          <stop offset="52%" stop-color="#1e4d3a"/>
          <stop offset="100%" stop-color="#2e6b4a"/>
        </linearGradient>
        <linearGradient id="mushroom_cottage_cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="48%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>
        <linearGradient id="mushroom_cottage_stem" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e7d6b8"/>
          <stop offset="45%" stop-color="#fffbeb"/>
          <stop offset="100%" stop-color="#d6c19b"/>
        </linearGradient>
        <linearGradient id="mushroom_cottage_moss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="45%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>
        <radialGradient id="mushroom_cottage_window_glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="65%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
      </defs>

      <!-- Antique Moss-Brass Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#mushroom_cottage_bezel)" stroke="#263117" stroke-width="1.5"/>
      ${bezelStuds}
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped Enchanted Woodland Toadstool Cottage -->
      <g clip-path="url(#mushroom_cottage_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#mushroom_cottage_forest_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Misty Woodland Tree Trunks & Firefly Motes -->
        <g opacity="0.26" fill="#091a14">
          <rect x="44" y="34" width="16" height="175" rx="3"/>
          <rect x="74" y="48" width="10" height="165" rx="2"/>
          <rect x="216" y="44" width="12" height="170" rx="2"/>
          <rect x="238" y="30" width="18" height="180" rx="3"/>
        </g>
        <g fill="#fef08a" opacity="0.65">
          <circle cx="72" cy="96" r="1.4"/>
          <circle cx="90" cy="72" r="1.1"/>
          <circle cx="222" cy="106" r="1.3"/>
          <circle cx="236" cy="84" r="1.1"/>
        </g>

        <!-- Stone Chimney & Curling Smoke Hearts -->
        <path d="M 183 70 Q 194 62 189 52" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
        ${renderSmokeHeart(192, 54, 0.85, 0.72)}
        ${renderSmokeHeart(202, 42, 0.65, 0.56)}
        <rect x="176" y="72" width="14" height="28" rx="1.5" fill="#9ca3af" stroke="#374151" stroke-width="0.8"/>
        <rect x="174" y="70" width="18" height="4.5" rx="1.2" fill="#6b7280" stroke="#374151" stroke-width="0.7"/>
        <line x1="176" y1="80" x2="190" y2="80" stroke="#4b5563" stroke-width="0.7"/>
        <line x1="183" y1="74.5" x2="183" y2="80" stroke="#4b5563" stroke-width="0.7"/>
        <line x1="176" y1="87" x2="190" y2="87" stroke="#4b5563" stroke-width="0.7"/>

        <!-- Cottage Stem Plaster Wall -->
        <g filter="url(#mushroom_cottage_shadow)">
          <path d="M 112 126 Q 108 164 106 198 L 194 198 Q 192 164 188 126 Z" fill="url(#mushroom_cottage_stem)" stroke="#785e3a" stroke-width="0.9"/>
          <!-- Underside Gill Rim -->
          <ellipse cx="150" cy="130" rx="64" ry="11" fill="#e5d4b3" stroke="#785e3a" stroke-width="0.8"/>

          <!-- Crimson-Spotted Red-Cap Mushroom Roof -->
          <path d="M 80 129 C 80 68 220 68 220 129 Q 150 140 80 129 Z" fill="url(#mushroom_cottage_cap)" stroke="#7f1d1d" stroke-width="1"/>
          ${toadstoolSpots}

          <!-- Cozy Timber Crossbeam & Stone Trim -->
          <path d="M 111 136 Q 150 142 189 136" fill="none" stroke="#854d0e" stroke-width="2.2"/>

          <!-- Warm Amber-Glowing Round Leaded-Glass Windows (flanking center pivot) -->
          <g filter="url(#mushroom_cottage_glow)">
            <circle cx="127" cy="148" r="8.2" fill="url(#mushroom_cottage_window_glow)" stroke="#5c3317" stroke-width="1.4"/>
            <circle cx="173" cy="148" r="8.2" fill="url(#mushroom_cottage_window_glow)" stroke="#5c3317" stroke-width="1.4"/>
          </g>
          <g stroke="#5c3317" stroke-width="0.9">
            <line x1="127" y1="140" x2="127" y2="156"/>
            <line x1="119" y1="148" x2="135" y2="148"/>
            <line x1="173" y1="140" x2="173" y2="156"/>
            <line x1="165" y1="148" x2="181" y2="148"/>
          </g>

          <!-- Arched Honey-Oak Hobbit Door with Brass Handle -->
          <path d="M 137 198 L 137 174 A 13 13 0 0 1 163 174 L 163 198 Z" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
          <path d="M 140 198 L 140 175 A 10 10 0 0 1 160 175 L 160 198 Z" fill="#b45309" stroke="#5c2d0c" stroke-width="0.8"/>
          <line x1="146" y1="166" x2="146" y2="198" stroke="#78350f" stroke-width="0.7"/>
          <line x1="154" y1="166" x2="154" y2="198" stroke="#78350f" stroke-width="0.7"/>
          <circle cx="150" cy="176" r="3" fill="#fef08a" stroke="#451a03" stroke-width="0.7"/>
          <circle cx="156.5" cy="184" r="1.6" fill="#fbbf24" stroke="#78350f" stroke-width="0.4"/>
        </g>

        <!-- Curving Woodland Ferns -->
        <g stroke="#22c55e" stroke-width="1.8" fill="none" stroke-linecap="round">
          <path d="M 76 202 Q 66 184 74 168"/>
          <path d="M 82 204 Q 78 188 86 174"/>
          <path d="M 224 202 Q 234 184 226 168"/>
          <path d="M 218 204 Q 222 188 214 174"/>
        </g>

        <!-- Velvety Emerald Moss Hills -->
        <path d="M 20 206 Q 62 184 108 196 Q 150 206 196 193 Q 238 182 280 206 L 280 280 L 20 280 Z" fill="#15803d"/>
        <path d="M 20 218 Q 76 196 138 208 Q 198 196 280 218 L 280 280 L 20 280 Z" fill="url(#mushroom_cottage_moss)"/>

        <!-- Stepping Pebbles from Hobbit Door -->
        <ellipse cx="150" cy="204" rx="8.5" ry="2.8" fill="#cbd5e1" stroke="#64748b" stroke-width="0.5"/>
        <ellipse cx="147" cy="212" rx="10" ry="3.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.5"/>

        <!-- Wild Daisies & Tiny Red Ladybug -->
        ${renderWildDaisy(86, 207, 0.9)}
        ${renderWildDaisy(104, 214, 0.72)}
        ${renderWildDaisy(210, 206, 0.92)}
        <g transform="translate(190, 211) rotate(-20)">
          <circle cx="0" cy="-3.2" r="2.1" fill="#1f2937"/>
          <ellipse cx="0" cy="0.5" rx="3.4" ry="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.5"/>
          <line x1="0" y1="-3" x2="0" y2="4.4" stroke="#1f2937" stroke-width="0.6"/>
          <circle cx="-1.3" cy="-0.4" r="0.65" fill="#111827"/>
          <circle cx="1.3" cy="-0.4" r="0.65" fill="#111827"/>
          <circle cx="-1" cy="2" r="0.55" fill="#111827"/>
          <circle cx="1" cy="2" r="0.55" fill="#111827"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Moss-Brass Plaque -->
      <rect x="85" y="221" width="130" height="15" rx="7.5" fill="#0f281e" fill-opacity="0.9" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="231.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="#fef9c3" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Carved Woodland Acorn Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#mushroom_cottage_shadow)">
        <path d="M 148.2 150 L 147.8 98 L 152.2 98 L 151.8 150 Z" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.7"/>
        <ellipse cx="150" cy="86" rx="5.2" ry="6.8" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.7"/>
        <path d="M 144 92 C 144.4 97 155.6 97 156 92 C 154 88.5 146 88.5 144 92 Z" fill="${colors.accent}" stroke="#451a03" stroke-width="0.7"/>
      </g>

      <!-- Enchanted Leaf Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#mushroom_cottage_shadow)">
        <path d="M 148.6 154 L 148.9 76 L 151.1 76 L 151.4 154 Z" fill="${colors.hourHand}" stroke="#14532d" stroke-width="0.6"/>
        <path d="M 150 38 C 156 50 156.5 68 150 78 C 143.5 68 144 50 150 38 Z" fill="${colors.minuteHand}" stroke="#14532d" stroke-width="0.8"/>
        <line x1="150" y1="43" x2="150" y2="75" stroke="${colors.accent}" stroke-width="1" stroke-linecap="round"/>
      </g>

      ${showSeconds ? `
      <!-- Crimson Ladybug Twig Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="150" cy="172" r="3.6" fill="${colors.secondHand}" stroke="#1f2937" stroke-width="0.8"/>
        <circle cx="150" cy="30" r="2.1" fill="${colors.accent}" stroke="${colors.secondHand}" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Antique Moss-Brass Center Cap -->
      <circle cx="150" cy="150" r="7" fill="#193b2d" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.secondHand}"/>
    `;
  }
};
