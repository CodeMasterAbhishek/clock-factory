import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const drift_tougeTheme: ClockThemeRenderer = {
  name: 'drift_touge',
  description: 'Midnight mountain drift gauge clock with perspective touge switchback highway, red tail-light trails, digital turbo boost arc, and redline needle hands',
  defaultColors: {
    face: '#090d16',
    dialBorder: '#dc2626',
    hourTicks: '#f8fafc',
    minuteTicks: '#94a3b8',
    numbers: '#ffffff',
    hourHand: '#ffffff',
    minuteHand: '#facc15',
    secondHand: '#ef4444',
    accent: '#ef4444',
    centerCap: '#ef4444',
    subdialBg: '#111827'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          const isRedline = i >= 45 || i <= 5;
          ticks += `<rect x="148.5" y="14" width="3" height="9" fill="${isRedline ? colors.accent : colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#020617" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    // Turbo boost segmented LED meter bars (left arc)
    let boostBars = '';
    for (let b = 0; b < 7; b++) {
      const deg = 225 + b * 11;
      const barCol = b >= 5 ? '#ef4444' : b >= 3 ? '#f59e0b' : '#38bdf8';
      boostBars += `<rect x="147.5" y="66" width="5" height="9" rx="1" fill="${barCol}" transform="rotate(${deg} 150 150)"/>`;
    }

    const labelText = options.label || 'TOUGE · 1.8 BAR';

    return `
      <defs>
        <clipPath id="drift_touge_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="drift_touge_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="drift_touge_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="drift_touge_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="45%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- Crimson Anodized JDM Gunmetal Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#drift_touge_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#drift_touge_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Midnight Mountain Ridge Silhouettes -->
        <polygon points="20,126 66,86 122,118 176,82 238,116 280,96 280,152 20,152" fill="#1e293b" opacity="0.7"/>
        <circle cx="206" cy="72" r="9" fill="#fef3c7" opacity="0.85"/>

        <!-- Sweeping Switchback Touge Asphalt Hairpin Highway -->
        <path d="M 136 128 Q 92 146 154 174 Q 218 202 110 264 L 184 274 Q 254 206 184 166 Q 116 138 148 128 Z" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
        <path d="M 142 128 Q 106 146 168 172 Q 222 198 148 264" fill="none" stroke="#facc15" stroke-width="1.2" stroke-dasharray="6 5"/>

        <!-- Glowing Twin Crimson Drift Tail-Light Trails -->
        <g filter="url(#drift_touge_glow)">
          <path d="M 138 144 Q 102 156 162 184 Q 204 204 162 246" fill="none" stroke="#ef4444" stroke-width="2.4"/>
          <path d="M 150 140 Q 118 154 176 180 Q 216 200 176 244" fill="none" stroke="#f87171" stroke-width="2"/>
        </g>

        <!-- White Drift Smoke Wisps & Boost Arc -->
        <circle cx="152" cy="186" r="8" fill="#f8fafc" opacity="0.18"/>
        <circle cx="164" cy="196" r="11" fill="#f8fafc" opacity="0.14"/>
        ${boostBars}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#090d16" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.9"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#f8fafc" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Redline JDM Gauge Hour Needle -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#drift_touge_shadow)">
        <polygon points="150,74 145,144 150,154 155,144" fill="${colors.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      <!-- Boost-Gauge Amber Minute Needle -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#drift_touge_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#020617" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Crimson Tachometer Sweeper -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4.2" fill="${colors.accent}" stroke="#ffffff" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Alloy Wheel Lug Center Cap -->
      <circle cx="150" cy="150" r="7" fill="#111827" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#ffffff"/>
    `;
  }
};
