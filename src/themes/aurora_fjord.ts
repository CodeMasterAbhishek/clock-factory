import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const aurora_fjordTheme: ClockThemeRenderer = {
  name: 'aurora_fjord',
  description: 'Arctic Fjord Aurora watch with polar starry night sky, glowing emerald-cyan-violet aurora curtains mirrored in icy fjord water, snow-dusted granite peaks, cabin glow, frosted polar-steel bezel, and ice-crystal spear hands',
  defaultColors: {
    face: '#081426',
    dialBorder: '#7dd3fc',
    hourTicks: '#bae6fd',
    minuteTicks: '#64748b',
    numbers: '#f0f9ff',
    hourHand: '#e0f2fe',
    minuteHand: '#f8fafc',
    secondHand: '#34d399',
    accent: '#a78bfa',
    centerCap: '#7dd3fc',
    subdialBg: '#050d1a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          if (i % 15 === 0) {
            ticks += `<polygon points="150,129 147.2,134.5 150,140 152.8,134.5" fill="${colors.accent}" stroke="${colors.hourTicks}" stroke-width="0.6" transform="rotate(${angle} 150 150)"/>`;
          } else {
            ticks += `<line x1="150" y1="130" x2="150" y2="138.5" stroke="${colors.hourTicks}" stroke-width="2" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
          }
        } else {
          ticks += `<line x1="150" y1="132.5" x2="150" y2="136.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.8" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#040c1a" stroke-width="1.6" paint-order="stroke">${txt}</text>`;
      }
    }

    // Polar starfield
    const stars = [
      [54, 72, 0.9], [72, 48, 1.2], [96, 62, 0.8], [116, 40, 1.0],
      [138, 52, 0.7], [164, 38, 1.3], [190, 48, 0.9], [218, 60, 1.1],
      [238, 82, 0.8], [62, 102, 0.7], [244, 106, 0.9], [148, 70, 0.8],
      [176, 74, 0.7], [104, 88, 0.85], [206, 86, 0.75]
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e0f2fe" opacity="${r > 1 ? '0.92' : '0.68'}"/>`)
      .join('');

    // Vertical ribbed aurora curtain streaks
    let auroraRibs = '';
    for (let i = 0; i < 26; i++) {
      const x = 44 + i * 8.2;
      const wave = Math.sin(i * 0.45) * 14;
      const topY = 52 + wave;
      const botY = 104 + wave * 0.6;
      const op = (0.24 + (i % 3) * 0.12).toFixed(2);
      auroraRibs += `<line x1="${x.toFixed(1)}" y1="${topY.toFixed(1)}" x2="${(x - 3).toFixed(1)}" y2="${botY.toFixed(1)}" stroke="url(#aurora_fjord_curtain_1)" stroke-width="3.4" opacity="${op}" stroke-linecap="round"/>`;
    }

    // Fjord water reflection ripples
    let waterRipples = '';
    for (let i = 0; i < 7; i++) {
      const y = 174 + i * 9;
      const span = 62 - i * 4;
      waterRipples += `<line x1="${150 - span}" y1="${y}" x2="${150 + span}" y2="${y}" stroke="${i % 2 === 0 ? '#34d399' : '#7dd3fc'}" stroke-width="1" stroke-dasharray="${7 + i * 2} ${5 + i}" opacity="${(0.38 - i * 0.04).toFixed(2)}"/>`;
    }

    const labelText = options.label || 'ARCTIC FJORD AURORA';

    return `
      <defs>
        <clipPath id="aurora_fjord_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="aurora_fjord_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#010612" flood-opacity="0.75"/>
        </filter>
        <filter id="aurora_fjord_aurora_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.2"/>
        </filter>
        <filter id="aurora_fjord_cabin_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2"/>
        </filter>
        <linearGradient id="aurora_fjord_steel_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="32%" stop-color="#94a3b8"/>
          <stop offset="68%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="aurora_fjord_night_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="48%" stop-color="#0b1a36"/>
          <stop offset="100%" stop-color="#132d4f"/>
        </linearGradient>
        <linearGradient id="aurora_fjord_water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0c2640"/>
          <stop offset="45%" stop-color="#07182c"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="aurora_fjord_curtain_1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.1"/>
          <stop offset="35%" stop-color="#a78bfa" stop-opacity="0.68"/>
          <stop offset="68%" stop-color="#22d3ee" stop-opacity="0.82"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="aurora_fjord_curtain_2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a78bfa" stop-opacity="0"/>
          <stop offset="50%" stop-color="#22d3ee" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0.9"/>
        </linearGradient>
        <linearGradient id="aurora_fjord_granite" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="55%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#090f1d"/>
        </linearGradient>
      </defs>

      <!-- Frosted Polar-Steel Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#aurora_fjord_steel_bezel)" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142.5" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <!-- Clipped Arctic Fjord Aurora Scene -->
      <g clip-path="url(#aurora_fjord_dial_clip)">
        <!-- Upper Polar Starry Night Sky -->
        <rect x="20" y="20" width="260" height="142" fill="url(#aurora_fjord_night_sky)"/>
        <!-- Lower Icy Fjord Water -->
        <rect x="20" y="160" width="260" height="120" fill="url(#aurora_fjord_water)"/>
        <!-- Face Color Tint Overlay -->
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        ${stars}
        <!-- Polaris 4-Point Sparkle -->
        <path d="M 150 38 L 151.2 42.8 L 156 44 L 151.2 45.2 L 150 50 L 148.8 45.2 L 144 44 L 148.8 42.8 Z" fill="#f0f9ff" opacity="0.92"/>

        <!-- Flowing Ribbed Curtains of Aurora Borealis -->
        <g filter="url(#aurora_fjord_aurora_glow)">
          <path d="M 32 96 Q 82 54 136 86 Q 194 114 256 64 L 256 102 Q 194 132 136 108 Q 82 82 32 118 Z"
                fill="url(#aurora_fjord_curtain_2)" opacity="0.72"/>
          <path d="M 42 74 Q 98 44 152 72 Q 204 96 254 52 L 254 84 Q 204 112 152 90 Q 98 68 42 96 Z"
                fill="url(#aurora_fjord_curtain_1)" opacity="0.78"/>
          ${auroraRibs}
        </g>

        <!-- Mirrored Aurora Shimmer Across Calm Fjord Water -->
        <g opacity="0.38" filter="url(#aurora_fjord_aurora_glow)">
          <ellipse cx="148" cy="186" rx="58" ry="18" fill="#34d399"/>
          <ellipse cx="164" cy="196" rx="44" ry="14" fill="#22d3ee"/>
          <ellipse cx="132" cy="204" rx="38" ry="10" fill="${colors.accent}"/>
        </g>

        <!-- Distant Central Fjord Snowy Saddle -->
        <polygon points="104,162 136,136 154,146 172,134 202,162" fill="#1e293b"/>
        <polygon points="136,136 144,143 132,147 125,145" fill="#e2e8f0" opacity="0.78"/>
        <polygon points="172,134 180,144 166,146 161,142" fill="#e2e8f0" opacity="0.75"/>

        <!-- Jagged Left & Right Snow-Dusted Granite Peaks -->
        <polygon points="18,162 54,104 82,132 100,116 128,162" fill="url(#aurora_fjord_granite)" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="54,104 68,128 54,132 45,119" fill="#f1f5f9" opacity="0.82"/>
        <polygon points="100,116 112,136 98,139 92,126" fill="#e2e8f0" opacity="0.75"/>

        <polygon points="174,162 204,114 224,130 248,98 282,162" fill="url(#aurora_fjord_granite)" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="248,98 258,126 244,130 236,114" fill="#f1f5f9" opacity="0.84"/>
        <polygon points="204,114 214,132 202,136 196,125" fill="#e2e8f0" opacity="0.74"/>

        <!-- Mirrored Mountain Silhouettes in Fjord Water -->
        <g opacity="0.46">
          <polygon points="18,162 54,202 82,182 100,196 128,162" fill="#091322"/>
          <polygon points="174,162 204,196 224,184 248,204 282,162" fill="#091322"/>
        </g>

        <!-- Tiny Fjord Cabin & Warm Window Glow + Water Reflection -->
        <ellipse cx="204" cy="156" rx="8" ry="6" fill="#fbbf24" opacity="0.45" filter="url(#aurora_fjord_cabin_glow)"/>
        <rect x="198" y="153" width="12" height="8" fill="#1e1b18"/>
        <polygon points="196.5,153.5 204,148.5 211.5,153.5" fill="#e2e8f0"/>
        <rect x="202" y="155" width="4" height="3.5" fill="#fde047"/>
        <line x1="204" y1="163" x2="204" y2="178" stroke="#fbbf24" stroke-width="1.5" opacity="0.55" stroke-dasharray="3 2"/>

        <!-- Drifting Ice Floes & Water Ripples -->
        <polygon points="74,172 90,171 86,174 72,174" fill="#bae6fd" opacity="0.45"/>
        <polygon points="182,184 198,183 195,186 180,186" fill="#bae6fd" opacity="0.38"/>
        ${waterRipples}

        <!-- Subtle Polar Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#020617" stroke-width="14" opacity="0.32"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Polar Steel Label Plaque -->
      <rect x="86" y="216" width="128" height="15" rx="7.5" fill="#050d1a" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#f0f9ff" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Ice-Crystal Spear Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#aurora_fjord_shadow)">
        <polygon points="150,74 144.8,108 147.2,148 152.8,148 155.2,108" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.8"/>
        <polygon points="150,74 150,148 155.2,108" fill="${colors.accent}" opacity="0.45"/>
      </g>

      <!-- Ice-Crystal Spear Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#aurora_fjord_shadow)">
        <polygon points="150,38 146.5,112 147.6,150 152.4,150 153.5,112" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.8"/>
        <line x1="150" y1="45" x2="150" y2="142" stroke="${colors.accent}" stroke-width="1.2" opacity="0.85"/>
      </g>

      ${showSeconds ? `
      <!-- Aurora-Beam Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,168 147.2,175 150,182 152.8,175" fill="${colors.secondHand}" stroke="#f0f9ff" stroke-width="0.5"/>
        <circle cx="150" cy="31" r="2.2" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Polar Crystal Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#050d1a" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.secondHand}"/>
    `;
  }
};
