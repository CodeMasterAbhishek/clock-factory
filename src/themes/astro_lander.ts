import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const astro_landerTheme: ClockThemeRenderer = {
  name: 'astro_lander',
  description: 'Retro vector Lunar Lander simulation clock with gold-foil descent module firing thruster flame over jagged moon craters and floating Earthrise marble',
  defaultColors: {
    face: '#050814',
    dialBorder: '#cbd5e1',
    hourTicks: '#f8fafc',
    minuteTicks: '#94a3b8',
    numbers: '#f8fafc',
    hourHand: '#fde047',
    minuteHand: '#f8fafc',
    secondHand: '#38bdf8',
    accent: '#eab308',
    centerCap: '#38bdf8',
    subdialBg: '#0f172a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="14" x2="150" y2="23" stroke="${colors.hourTicks}" stroke-width="2" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}">${txt}</text>`;
      }
    }

    const labelText = options.label || 'LUNAR SIM · DELTA-V';

    return `
      <defs>
        <clipPath id="astro_lander_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="astro_lander_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="astro_lander_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="astro_lander_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="50%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
      </defs>

      <!-- Brushed Astronaut Titanium Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#astro_lander_bezel)" stroke="#050814" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#astro_lander_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Floating Blue Earthrise Sphere in Deep Space -->
        <circle cx="204" cy="76" r="14" fill="#0284c7" stroke="#7dd3fc" stroke-width="1"/>
        <path d="M 194 74 Q 202 68 212 76 Q 204 84 196 80 Z" fill="#22c55e" opacity="0.75"/>

        <!-- Crisp Starfield Specks -->
        <circle cx="78" cy="64" r="1.2" fill="#ffffff" opacity="0.8"/>
        <circle cx="112" cy="52" r="1" fill="#ffffff" opacity="0.7"/>
        <circle cx="164" cy="48" r="1.3" fill="#ffffff" opacity="0.85"/>
        <circle cx="236" cy="108" r="1.1" fill="#ffffff" opacity="0.75"/>

        <!-- Gold-Foil Spider-Legged Lunar Lander Descending -->
        <g transform="translate(150, 128)">
          <!-- Thruster Flame Plume -->
          <polygon points="-5,14 5,14 0,34" fill="#f97316" filter="url(#astro_lander_glow)"/>
          <polygon points="-2.5,14 2.5,14 0,24" fill="#fef08a"/>
          <!-- Landing Legs -->
          <line x1="-10" y1="10" x2="-20" y2="24" stroke="#e2e8f0" stroke-width="1.6"/>
          <line x1="10" y1="10" x2="20" y2="24" stroke="#e2e8f0" stroke-width="1.6"/>
          <line x1="-24" y1="24" x2="-16" y2="24" stroke="#e2e8f0" stroke-width="1.8"/>
          <line x1="16" y1="24" x2="24" y2="24" stroke="#e2e8f0" stroke-width="1.8"/>
          <!-- Descent Gold Foil Base -->
          <polygon points="-14,0 14,0 10,12 -10,12" fill="#eab308" stroke="#713f12" stroke-width="0.9"/>
          <!-- Ascent Crew Cabin -->
          <polygon points="-10,-14 10,-14 12,0 -12,0" fill="#cbd5e1" stroke="#334155" stroke-width="0.9"/>
          <polygon points="-5,-9 5,-9 3,-3 -3,-3" fill="#0f172a"/>
        </g>

        <!-- Vector Wireframe Lunar Horizon Craters & Flat Landing Zone Pad -->
        <path d="M 20 184 L 58 172 L 94 192 L 122 192 L 178 192 L 204 176 L 244 190 L 280 174 L 280 280 L 20 280 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
        <line x1="126" y1="190" x2="174" y2="190" stroke="#22c55e" stroke-width="2.2"/>
        <ellipse cx="78" cy="212" rx="18" ry="5" fill="#0f172a" stroke="#64748b" stroke-width="0.9"/>
        <ellipse cx="216" cy="216" rx="16" ry="4.5" fill="#0f172a" stroke="#64748b" stroke-width="0.9"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="220" width="128" height="14" rx="7" fill="#050814" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="229.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#f8fafc" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Gold Foil Telemetry Vector Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#astro_lander_shadow)">
        <polygon points="150,75 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#050814" stroke-width="0.9"/>
      </g>

      <!-- Astronaut Silver Guidance Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#astro_lander_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#050814" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Orbital Trajectory Cyan Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#050814" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Apollo Gimbal Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#0f172a" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.centerCap}"/>
    `;
  }
};
