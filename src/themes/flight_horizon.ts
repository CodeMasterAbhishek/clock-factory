import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const flight_horizonTheme: ClockThemeRenderer = {
  name: 'flight_horizon',
  description: 'Stealth fighter HUD glass canopy clock with emerald vector artificial-horizon pitch ladder, bank angle arc, airspeed/altitude brackets, and pitch-chevron hands',
  defaultColors: {
    face: '#051f18',
    dialBorder: '#10b981',
    hourTicks: '#34d399',
    minuteTicks: '#6ee7b7',
    numbers: '#d1fae5',
    hourHand: '#a7f3d0',
    minuteHand: '#34d399',
    secondHand: '#f59e0b',
    accent: '#10b981',
    centerCap: '#34d399',
    subdialBg: '#02120d'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="14" x2="150" y2="23" stroke="${colors.hourTicks}" stroke-width="2" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="19.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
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

    const labelText = options.label || 'MACH 1.4 · FL320';

    return `
      <defs>
        <clipPath id="flight_horizon_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="flight_horizon_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="flight_horizon_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- Stealth Matte Cockpit Instrument Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#flight_horizon_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#flight_horizon_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Bank Angle Roll Scale Arc Overhead -->
        <path d="M 94 76 A 92 92 0 0 1 206 76" fill="none" stroke="${colors.hourTicks}" stroke-width="1.2" opacity="0.75"/>
        <polygon points="150,62 146,54 154,54" fill="${colors.hourTicks}"/>

        <!-- Vector Artificial Horizon Line & Pitch Ladder Bars -->
        <g stroke="${colors.hourTicks}" stroke-width="1.3" opacity="0.85">
          <!-- Main 0-Degree Horizon -->
          <line x1="78" y1="150" x2="132" y2="150"/>
          <line x1="168" y1="150" x2="222" y2="150"/>
          <!-- +10 Pitch Bar -->
          <path d="M 116 122 L 138 122 L 138 126 M 184 122 L 162 122 L 162 126" fill="none"/>
          <!-- -10 Dashed Pitch Bar -->
          <path d="M 116 178 L 138 178 L 138 174 M 184 178 L 162 178 L 162 174" fill="none" stroke-dasharray="4 3"/>
        </g>

        <!-- Airspeed (Left) & Altitude (Right) Digital Ladder Brackets -->
        <g stroke="${colors.minuteTicks}" stroke-width="1.1" opacity="0.8">
          <path d="M 68 106 L 76 106 L 76 194 L 68 194" fill="none"/>
          <path d="M 232 106 L 224 106 L 224 194 L 232 194" fill="none"/>
        </g>
        <text x="56" y="153" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="800" fill="#a7f3d0">540</text>
        <text x="244" y="153" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="800" fill="#a7f3d0">32K</text>

        <!-- Flight Path Vector Winged Aircraft Marker -->
        <circle cx="150" cy="150" r="7.5" fill="none" stroke="#34d399" stroke-width="1.4"/>
        <line x1="136" y1="150" x2="142.5" y2="150" stroke="#34d399" stroke-width="1.4"/>
        <line x1="157.5" y1="150" x2="164" y2="150" stroke="#34d399" stroke-width="1.4"/>
        <line x1="150" y1="142.5" x2="150" y2="136" stroke="#34d399" stroke-width="1.4"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#02120d" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#d1fae5" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- HUD Vector Chevron Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#flight_horizon_shadow)">
        <polygon points="150,75 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#02120d" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#051f18" stroke-width="1.2"/>
      </g>

      <!-- Afterburner Guidance Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#flight_horizon_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#02120d" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Amber Target-Lock Vector Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#02120d" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Boresight Center Pip -->
      <circle cx="150" cy="150" r="6.8" fill="#02120d" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.secondHand}"/>
    `;
  }
};
