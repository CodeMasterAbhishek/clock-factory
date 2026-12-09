import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const great_wallTheme: ClockThemeRenderer = {
  name: 'great_wall',
  description: 'Great Wall of China winding across misty shan-shui mountain peaks with fortified Ming watchtowers, lantern beacons, and jade-bronze bezel',
  defaultColors: {
    face: '#0f292e',
    dialBorder: '#d4af37',
    hourTicks: '#fcd34d',
    minuteTicks: '#a7f3d0',
    numbers: '#fef3c7',
    hourHand: '#fef9c3',
    minuteHand: '#e2e8f0',
    secondHand: '#dc2626',
    accent: '#10b981',
    centerCap: '#d4af37',
    subdialBg: '#0b1e22'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Imperial minute & cardinal mountain bezel markers
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="15" width="3" height="9.5" rx="0.8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
          if (i % 15 === 0) {
            ticks += `<circle cx="150" cy="20" r="1.8" fill="${colors.accent}" transform="rotate(${angle} 150 150)"/>`;
          }
        } else {
          ticks += `<line x1="150" y1="17" x2="150" y2="22" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.7" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '9.5' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#091a1d" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Procedurally place crenellated parapet merlons along the winding foreground Great Wall spine
    // Hero foreground wall drops from watchtower (106, 158) across ridge to lower-right (260, 234)
    let foregroundMerlons = '';
    const pts: Array<[number, number]> = [
      [114, 157], [124, 161], [134, 165], [144, 170], [155, 175],
      [166, 181], [177, 187], [188, 193], [200, 199], [212, 206],
      [224, 213], [236, 220], [248, 227]
    ];
    for (const [mx, my] of pts) {
      foregroundMerlons += `<rect x="${mx}" y="${my - 4.5}" width="5.5" height="4.5" fill="#e2e8f0" stroke="#334155" stroke-width="0.5"/>`;
    }

    // Mid-ridge winding merlons from mid watchtower (188, 114) to hero watchtower (96, 134)
    let midMerlons = '';
    const midPts: Array<[number, number]> = [
      [120, 146], [129, 142], [138, 138], [147, 134], [156, 130], [166, 126], [176, 122], [185, 118]
    ];
    for (const [mx, my] of midPts) {
      midMerlons += `<rect x="${mx}" y="${my - 3.2}" width="4" height="3.2" fill="#cbd5e1" stroke="#334155" stroke-width="0.4"/>`;
    }

    const labelText = options.label || 'CHINA · GREAT WALL';

    return `
      <defs>
        <clipPath id="great_wall_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="great_wall_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="great_wall_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="great_wall_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="35%" stop-color="#b45309"/>
          <stop offset="70%" stop-color="#065f46"/>
          <stop offset="100%" stop-color="#d4af37"/>
        </linearGradient>
        <linearGradient id="great_wall_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="45%" stop-color="#334155"/>
          <stop offset="80%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>
        <linearGradient id="great_wall_mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fed7aa" stop-opacity="0"/>
          <stop offset="50%" stop-color="#fef3c7" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#1e293b" stop-opacity="0.05"/>
        </linearGradient>
        <linearGradient id="great_wall_brick" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="55%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>

      <!-- Jade & Antiqued Imperial Bronze Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#great_wall_bezel)" stroke="#091a1d" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.5"/>

      <!-- Clipped Misty Mountain Shan-Shui Scene -->
      <g clip-path="url(#great_wall_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#great_wall_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Rising Golden Dawn Sun Disc -->
        <circle cx="212" cy="84" r="24" fill="#fde047" opacity="0.22"/>
        <circle cx="212" cy="84" r="14" fill="#fef3c7" opacity="0.6"/>

        <!-- Distant Karst Mountain Peaks Layer 1 & 2 -->
        <path d="M 20 126 Q 55 74 96 106 Q 134 62 172 98 Q 214 76 254 108 L 285 120 L 285 180 L 20 180 Z" fill="#475569" opacity="0.72"/>
        <path d="M 20 144 Q 68 96 116 124 Q 162 88 214 114 Q 248 94 285 124 L 285 210 L 20 210 Z" fill="#334155"/>

        <!-- Drifting Valley Morning Mist -->
        <rect x="20" y="106" width="260" height="44" fill="url(#great_wall_mist)"/>

        <!-- Far Winding Wall Spur climbing toward Upper-Right Saddle -->
        <path d="M 192 118 Q 214 104 238 106 L 238 113 Q 214 111 192 126 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="0.6"/>
        <!-- Mid-Ground Beacon Watchtower -->
        <g>
          <polygon points="184,122 198,122 200,104 182,104" fill="url(#great_wall_brick)" stroke="#1e293b" stroke-width="0.6"/>
          <polygon points="179,104 191,96 203,104" fill="#991b1b" stroke="#450a0a" stroke-width="0.5"/>
          <rect x="187" y="109" width="2.5" height="4" rx="1.2" fill="#1e293b"/>
          <rect x="192.5" y="109" width="2.5" height="4" rx="1.2" fill="#1e293b"/>
        </g>

        <!-- Mid-Ridge Wall Sweeping Down Leftward to Foreground Hero Ridge -->
        <path d="M 116 148 Q 152 132 188 118 L 188 128 Q 152 142 116 160 Z" fill="#64748b" stroke="#1e293b" stroke-width="0.7"/>
        <path d="M 116 146 Q 152 130 188 116" stroke="#e2e8f0" stroke-width="1.8" fill="none"/>
        ${midMerlons}

        <!-- Foreground Steep Emerald-Slate Mountain Spine -->
        <path d="M 20 176 Q 74 142 128 158 Q 186 178 265 232 L 285 285 L 20 285 Z" fill="#0f241f"/>
        <path d="M 20 194 Q 82 158 138 182 Q 198 206 254 248 L 285 285 L 20 285 Z" fill="#081715"/>

        <!-- Sweeping Hero Great Wall Foreground Ribbon (3D Rampart + Stone Walkway) -->
        <path d="M 96 156 Q 154 170 256 232 L 246 256 Q 144 192 86 174 Z" fill="url(#great_wall_brick)" stroke="#1e293b" stroke-width="0.9"/>
        <!-- Shaded Masonry Side Wall -->
        <path d="M 86 174 Q 144 192 246 256 L 238 272 Q 136 206 78 186 Z" fill="#475569" stroke="#1e293b" stroke-width="0.8"/>
        <!-- Stone Stairway Course Dividers along Walkway -->
        <path d="M 118 162 L 112 174 M 142 170 L 136 182 M 168 180 L 162 192 M 194 194 L 188 206 M 220 209 L 214 221" stroke="#64748b" stroke-width="0.9"/>
        ${foregroundMerlons}

        <!-- Hero Ming Watchtower perched on Left Ridge Crest (x=96, y=132) -->
        <g>
          <!-- Battered Masonry Base -->
          <polygon points="78,168 116,168 112,138 82,138" fill="url(#great_wall_brick)" stroke="#1e293b" stroke-width="0.8"/>
          <line x1="81" y1="149" x2="113" y2="149" stroke="#64748b" stroke-width="0.6"/>
          <line x1="80" y1="158" x2="114" y2="158" stroke="#64748b" stroke-width="0.6"/>
          <!-- Tower Top Parapet Battlements -->
          <rect x="81" y="133" width="5" height="5" fill="#e2e8f0" stroke="#334155" stroke-width="0.5"/>
          <rect x="89" y="133" width="5" height="5" fill="#e2e8f0" stroke="#334155" stroke-width="0.5"/>
          <rect x="97" y="133" width="5" height="5" fill="#e2e8f0" stroke="#334155" stroke-width="0.5"/>
          <rect x="105" y="133" width="5" height="5" fill="#e2e8f0" stroke="#334155" stroke-width="0.5"/>
          <!-- Three Arched Embrasure Windows with Beacon Torchlight -->
          <path d="M 86 154 L 86 146 A 2.5 2.5 0 0 1 91 146 L 91 154 Z" fill="#1e293b"/>
          <path d="M 94.5 154 L 94.5 145 A 2.5 2.5 0 0 1 99.5 145 L 99.5 154 Z" fill="#1e293b"/>
          <path d="M 103 154 L 103 146 A 2.5 2.5 0 0 1 108 146 L 108 154 Z" fill="#1e293b"/>
          <circle cx="97" cy="150" r="2.2" fill="#f59e0b" filter="url(#great_wall_glow)"/>

          <!-- Upper Timber Pavilion & Swept Curved Terracotta Roof -->
          <rect x="86" y="122" width="22" height="11" fill="#7c2d12" stroke="#1e293b" stroke-width="0.6"/>
          <path d="M 78 124 Q 97 118 116 124 Q 106 114 97 110 Q 88 114 78 124 Z" fill="#b91c1c" stroke="#450a0a" stroke-width="0.7"/>
          <!-- Glowing Red Silk Beacon Lantern hanging under eaves -->
          <circle cx="97" cy="128" r="2.3" fill="#ef4444" stroke="#fde047" stroke-width="0.6"/>
        </g>

        <!-- Twisted Huangshan Cliff Pine Silhouettes -->
        <path d="M 50 186 Q 56 170 62 162 M 46 164 Q 60 158 70 163 M 50 157 Q 62 153 72 158" stroke="#06291f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M 244 176 Q 238 160 232 152 M 224 154 Q 238 148 248 154" stroke="#06291f" stroke-width="2" fill="none" stroke-linecap="round"/>

        <!-- Dark Framing Vignette Ring -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#071316" stroke-width="18" opacity="0.4"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Carved Heritage Label Plaque -->
      <rect x="88" y="219" width="124" height="15" rx="7.5" fill="#091a1d" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="229.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700" fill="#fef3c7" letter-spacing="1.2">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Ming Imperial Jian-Sword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#great_wall_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#1e293b" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="144" stroke="${colors.accent}" stroke-width="1.4"/>
      </g>

      <!-- Celadon-Spine Jade Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#great_wall_shadow)">
        <polygon points="150,40 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#1e293b" stroke-width="0.9"/>
        <line x1="150" y1="50" x2="150" y2="142" stroke="${colors.accent}" stroke-width="1.2"/>
      </g>

      ${showSeconds ? `
      <!-- Vermilion Silk-Lantern Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.7" stroke-linecap="round"/>
        <rect x="147.2" y="166" width="5.6" height="9" rx="2.5" fill="${colors.secondHand}" stroke="#fcd34d" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.1" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Bronze & Jade Imperial Hub -->
      <circle cx="150" cy="150" r="7" fill="#091a1d" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.accent}"/>
    `;
  }
};
