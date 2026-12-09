import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const extraction_airlockTheme: ClockThemeRenderer = {
  name: 'extraction_airlock',
  description: 'Industrial orbital salvage airlock door clock with hydraulic locking pistons, red Mars dust storm viewport, pressure gauge, and wrench-laser hands',
  defaultColors: {
    face: '#334155',
    dialBorder: '#eab308',
    hourTicks: '#facc15',
    minuteTicks: '#cbd5e1',
    numbers: '#f8fafc',
    hourHand: '#facc15',
    minuteHand: '#e2e8f0',
    secondHand: '#ef4444',
    accent: '#f97316',
    centerCap: '#eab308',
    subdialBg: '#1e293b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14" width="3" height="8.5" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#0f172a" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'AIRLOCK 04 · SEALED';

    return `
      <defs>
        <clipPath id="extraction_airlock_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <pattern id="extraction_airlock_hazard" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="6" height="12" fill="#eab308"/>
          <rect x="6" width="6" height="12" fill="#0f172a"/>
        </pattern>
        <filter id="extraction_airlock_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="extraction_airlock_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ca8a04"/>
          <stop offset="45%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
        <linearGradient id="extraction_airlock_mars" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7c2d12"/>
          <stop offset="55%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#431407"/>
        </linearGradient>
      </defs>

      <!-- Heavy Scratched Steel Bulkhead Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#extraction_airlock_bezel)" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#extraction_airlock_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Heavy Split Industrial Door Seam & Diagonal Hazard Bars -->
        <rect x="20" y="20" width="260" height="130" fill="#1e293b" opacity="0.45"/>
        <line x1="20" y1="150" x2="280" y2="150" stroke="#0f172a" stroke-width="4"/>
        <rect x="84" y="48" width="132" height="9" rx="2" fill="url(#extraction_airlock_hazard)" stroke="#0f172a" stroke-width="0.9"/>
        <rect x="84" y="242" width="132" height="9" rx="2" fill="url(#extraction_airlock_hazard)" stroke="#0f172a" stroke-width="0.9"/>

        <!-- Hydraulic Locking Pistons at Left & Right -->
        <rect x="42" y="138" width="44" height="24" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.1"/>
        <rect x="52" y="143" width="26" height="14" fill="#eab308" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="214" y="138" width="44" height="24" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.1"/>
        <rect x="222" y="143" width="26" height="14" fill="#eab308" stroke="#0f172a" stroke-width="0.7"/>

        <!-- Reinforced Porthole Looking Out Onto Red Mars Dust Storm -->
        <circle cx="150" cy="116" r="32" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
        <circle cx="150" cy="116" r="28" fill="url(#extraction_airlock_mars)"/>
        <!-- Mars Horizon Dune Silhouette -->
        <path d="M 122 124 Q 142 114 162 122 L 178 120 L 178 144 L 122 144 Z" fill="#431407"/>
        <!-- Porthole Reinforcing Cross & Glass Glare -->
        <line x1="122" y1="116" x2="178" y2="116" stroke="#475569" stroke-width="2" opacity="0.65"/>
        <path d="M 132 100 L 146 92" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.4"/>

        <!-- Airlock PSI Pressure Indicator Window -->
        <rect x="122" y="166" width="56" height="22" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
        <text x="150" y="180" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="800" fill="#22c55e">14.7 PSI</text>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="216" width="128" height="14" rx="2" fill="#0f172a" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="225.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#facc15" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Industrial Torque-Wrench Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#extraction_airlock_shadow)">
        <rect x="145.5" y="76" width="9" height="72" rx="2" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.9"/>
        <rect x="148" y="84" width="4" height="44" fill="#0f172a" opacity="0.35"/>
      </g>

      <!-- Salvage Laser-Cutter Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#extraction_airlock_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Red Extraction Beacon Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4.2" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.2" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Valve Wheel Center Locking Hub -->
      <circle cx="150" cy="150" r="7.5" fill="#1e293b" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.accent}"/>
    `;
  }
};
