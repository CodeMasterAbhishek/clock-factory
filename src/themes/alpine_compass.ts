import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const alpine_compassTheme: ClockThemeRenderer = {
  name: 'alpine_compass',
  description: 'Summit Alpinist Expedition Field Chrono with curved topographic elevation contours, snow-peak emblem, inner compass azimuth ring, and syringe hands',
  defaultColors: {
    face: '#1f2d27',
    dialBorder: '#d6b370',
    hourTicks: '#f4e3b8',
    minuteTicks: '#9ca3af',
    numbers: '#fefce8',
    hourHand: '#fef9c3',
    minuteHand: '#f8fafc',
    secondHand: '#ef4444',
    accent: '#d6b370',
    centerCap: '#ef4444',
    subdialBg: '#16201c'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Precision field compass degree ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="14" x2="150" y2="23" stroke="${colors.hourTicks}" stroke-width="2.2" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Internal Bidirectional Compass Azimuth Markings (N, NE, E, SE, S, SW, W, NW)
    const compassPts = [
      { txt: 'N', deg: 0, red: true },
      { txt: 'NE', deg: 45, red: false },
      { txt: 'E', deg: 90, red: false },
      { txt: 'SE', deg: 135, red: false },
      { txt: 'S', deg: 180, red: false },
      { txt: 'SW', deg: 225, red: false },
      { txt: 'W', deg: 270, red: false },
      { txt: 'NW', deg: 315, red: false }
    ];
    let compassRing = '';
    for (const pt of compassPts) {
      const rad = (pt.deg - 90) * (Math.PI / 180);
      const x = 150 + 91 * Math.cos(rad);
      const y = 150 + 91 * Math.sin(rad) + 3;
      compassRing += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${pt.txt.length === 1 ? '8.5' : '6.8'}" font-weight="800" fill="${pt.red ? colors.secondHand : colors.accent}" opacity="0.92">${pt.txt}</text>`;
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '9.5' : '10.5'}" font-weight="800" fill="${colors.numbers}">${txt}</text>`;
      }
    }

    const labelText = options.label || 'SUMMIT · 4810M EXPEDITION';

    return `
      <defs>
        <clipPath id="alpine_compass_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="alpine_compass_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="alpine_compass_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="35%" stop-color="#334155"/>
          <stop offset="70%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <radialGradient id="alpine_compass_dial_bg" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#2c3e35"/>
          <stop offset="100%" stop-color="#141e1a"/>
        </radialGradient>
      </defs>

      <!-- Rugged Titanium Field Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#alpine_compass_bezel)" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <!-- Clipped Topographic Expedition Dial -->
      <g clip-path="url(#alpine_compass_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#alpine_compass_dial_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.35"/>

        <!-- Curved Topographic Elevation Contour Lines -->
        <g fill="none" stroke="${colors.accent}" stroke-width="0.9" opacity="0.28">
          <path d="M 35 128 Q 92 64 162 84 T 264 118"/>
          <path d="M 30 156 Q 96 86 158 106 T 270 144"/>
          <path d="M 42 184 Q 108 112 166 130 T 258 176"/>
          <path d="M 54 210 Q 114 140 168 158 T 248 206"/>
          <path d="M 74 232 Q 124 172 170 186 T 232 228"/>
          <ellipse cx="144" cy="142" rx="42" ry="30" transform="rotate(-18 144 142)"/>
          <ellipse cx="144" cy="142" rx="26" ry="18" transform="rotate(-18 144 142)"/>
        </g>

        <!-- Snowy Summit Mountain Peak Emblem above Center -->
        <polygon points="150,62 126,96 174,96" fill="#475569" stroke="#f8fafc" stroke-width="0.7" opacity="0.85"/>
        <polygon points="150,62 139,77 146,74 150,80 155,74 161,77" fill="#f8fafc"/>
        <polygon points="168,72 154,96 184,96" fill="#334155" opacity="0.85"/>

        <!-- Internal Compass Azimuth Chapter Track -->
        <circle cx="150" cy="150" r="102" fill="none" stroke="${colors.dialBorder}" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.65"/>
        <circle cx="150" cy="150" r="80" fill="none" stroke="${colors.dialBorder}" stroke-width="0.8" opacity="0.45"/>
        <polygon points="150,42 146.5,50 153.5,50" fill="${colors.secondHand}"/>
        ${compassRing}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Expedition Elevation Label -->
      <rect x="86" y="206" width="128" height="14" rx="7" fill="#16201c" fill-opacity="0.9" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="215.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef9c3" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Expedition Cathedral / Syringe Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#alpine_compass_shadow)">
        <polygon points="150,75 144.8,96 146.5,146 153.5,146 155.2,96" fill="${colors.hourHand}" stroke="#141e1a" stroke-width="0.9"/>
        <circle cx="150" cy="108" r="2.2" fill="#1f2d27" stroke="${colors.accent}" stroke-width="0.9"/>
      </g>

      <!-- Syringe-Tip Expedition Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#alpine_compass_shadow)">
        <polygon points="150,39 147,54 147.8,146 152.2,146 153,54" fill="${colors.minuteHand}" stroke="#141e1a" stroke-width="0.9"/>
        <line x1="150" y1="54" x2="150" y2="132" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      ${showSeconds ? `
      <!-- Magnetic Compass Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7" stroke-linecap="round"/>
        <polygon points="150,165 146.5,176 150,183 153.5,176" fill="${colors.accent}" stroke="#141e1a" stroke-width="0.6"/>
        <polygon points="150,24 147.6,33 152.4,33" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Field Brass Center Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#16201c" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
