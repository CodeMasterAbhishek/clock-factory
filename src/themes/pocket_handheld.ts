import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const pocket_handheldTheme: ClockThemeRenderer = {
  name: 'pocket_handheld',
  description: '90s dot-matrix pocket handheld console clock with olive-pea LCD pixel screen, D-pad & A/B buttons, battery LED, and stepped pixel hands',
  defaultColors: {
    face: '#8bac0f',
    dialBorder: '#475569',
    hourTicks: '#0f380f',
    minuteTicks: '#306230',
    numbers: '#0f380f',
    hourHand: '#0f380f',
    minuteHand: '#306230',
    secondHand: '#be123c',
    accent: '#9f1239',
    centerCap: '#0f380f',
    subdialBg: '#9bbc0f'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    // 60 Stepped LCD Screen Perimeter Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="42" width="3" height="7" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<rect x="149.4" y="43.5" width="1.2" height="3.5" fill="${colors.minuteTicks}" opacity="0.7" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 91 * Math.cos(rad);
        const ry = 150 + 91 * Math.sin(rad) + 3.2;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '8' : '9'}" font-weight="900" fill="${colors.numbers}">${txt}</text>`;
      }
    }

    // Speaker grill diagonal vents near bottom right
    let vents = '';
    for (let v = 0; v < 4; v++) {
      const vx = 186 + v * 6.5;
      vents += `<line x1="${vx}" y1="262" x2="${vx + 7}" y2="251" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>`;
    }

    const labelText = options.label || 'DMG-90 · DOT MATRIX';
    const secStr = String(time.seconds).padStart(2, '0');

    return `
      <defs>
        <clipPath id="pocket_handheld_dial_clip">
          <circle cx="150" cy="150" r="140"/>
        </clipPath>
        <clipPath id="pocket_handheld_lcd_clip">
          <rect x="74" y="64" width="152" height="148" rx="6"/>
        </clipPath>
        <pattern id="pocket_handheld_lcd_grid" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="3.5" height="3.5" fill="none" stroke="#306230" stroke-width="0.35" opacity="0.22"/>
        </pattern>
        <filter id="pocket_handheld_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1" flood-color="#0f380f" flood-opacity="0.35"/>
        </filter>
        <linearGradient id="pocket_handheld_shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f5f3ea"/>
          <stop offset="50%" stop-color="#dfd9c8"/>
          <stop offset="100%" stop-color="#b5ae99"/>
        </linearGradient>
        <linearGradient id="pocket_handheld_lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#525a6b"/>
          <stop offset="100%" stop-color="#363d4a"/>
        </linearGradient>
      </defs>

      <!-- Warm Cream Console Casing Outer Shell -->
      <circle cx="150" cy="150" r="148" fill="url(#pocket_handheld_shell)" stroke="#64748b" stroke-width="1.6"/>

      <g clip-path="url(#pocket_handheld_dial_clip)">
        <rect x="8" y="8" width="284" height="284" fill="url(#pocket_handheld_shell)"/>

        <!-- Recessed Slate Screen Bezel -->
        <rect x="52" y="42" width="196" height="184" rx="14" ry="14" fill="url(#pocket_handheld_lens)" stroke="#1e293b" stroke-width="1.5"/>
        <path d="M 60 51 H 130 M 176 51 H 238" stroke="#9f1239" stroke-width="1.5"/>
        <path d="M 60 54 H 130 M 176 54 H 238" stroke="#1e3a8a" stroke-width="1.5"/>
        <text x="153" y="54.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="800" fill="#e2e8f0" letter-spacing="0.8">STEREO</text>

        <!-- Glowing Red BATTERY LED Indicator -->
        <circle cx="62" cy="110" r="3.4" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.8"/>
        <circle cx="61" cy="109" r="1.2" fill="#fca5a5"/>
        <text x="62" y="121" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="4.4" font-weight="800" fill="#cbd5e1">BATT</text>

        <!-- Olive-Pea Dot-Matrix LCD Display Window -->
        <rect x="74" y="64" width="152" height="148" rx="6" fill="${colors.face}" stroke="#0f380f" stroke-width="1.6"/>
        <g clip-path="url(#pocket_handheld_lcd_clip)">
          <rect x="74" y="64" width="152" height="148" fill="url(#pocket_handheld_lcd_grid)"/>
          <!-- Subtle Pixel Sprite Clouds & Brick Floor inside LCD -->
          <rect x="82" y="196" width="136" height="12" fill="#306230" opacity="0.22"/>
          <rect x="88" y="80" width="22" height="6" fill="#306230" opacity="0.25"/>
          <rect x="92" y="75" width="14" height="5" fill="#306230" opacity="0.25"/>
          <text x="218" y="77" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="900" fill="#0f380f" opacity="0.65">SEC:${secStr}</text>
        </g>

        <!-- Tactile Grey D-Pad at Left & A/B Burgundy Buttons at Right -->
        <g transform="translate(30, 148)">
          <rect x="-10" y="-3.5" width="20" height="7" rx="1.5" fill="#1f2937" stroke="#0f172a" stroke-width="0.6"/>
          <rect x="-3.5" y="-10" width="7" height="20" rx="1.5" fill="#1f2937" stroke="#0f172a" stroke-width="0.6"/>
          <circle cx="0" cy="0" r="2.2" fill="#374151"/>
        </g>

        <g transform="translate(270, 146) rotate(-22)">
          <circle cx="-6" cy="5" r="5.5" fill="${colors.accent}" stroke="#4c0519" stroke-width="0.8"/>
          <circle cx="7" cy="-3" r="5.5" fill="${colors.accent}" stroke="#4c0519" stroke-width="0.8"/>
          <text x="-6" y="15" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5" font-weight="900" fill="#1e3a8a">B</text>
          <text x="7" y="7" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5" font-weight="900" fill="#1e3a8a">A</text>
        </g>

        <!-- Select / Start Angled Pill Buttons at Lower Center -->
        <g transform="translate(132, 248) rotate(-25)">
          <rect x="-8" y="-2.5" width="16" height="5" rx="2.5" fill="#475569" stroke="#1e293b" stroke-width="0.6"/>
          <text x="0" y="9" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="4.4" font-weight="800" fill="#1e3a8a">SELECT</text>
        </g>
        <g transform="translate(158, 248) rotate(-25)">
          <rect x="-8" y="-2.5" width="16" height="5" rx="2.5" fill="#475569" stroke="#1e293b" stroke-width="0.6"/>
          <text x="0" y="9" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="4.4" font-weight="800" fill="#1e3a8a">START</text>
        </g>

        <!-- Slanted Speaker Grille -->
        ${vents}
      </g>

      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Bottom Bezel Inscription -->
      <text x="150" y="221.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="800" fill="#cbd5e1" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Stepped 8-Bit LCD Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#pocket_handheld_shadow)">
        <rect x="146" y="88" width="8" height="62" fill="${colors.hourHand}"/>
        <rect x="147.8" y="83" width="4.4" height="5" fill="${colors.hourHand}"/>
        <rect x="148.5" y="94" width="3" height="44" fill="#9bbc0f" opacity="0.4"/>
      </g>

      <!-- Crisp Dot-Matrix LCD Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#pocket_handheld_shadow)">
        <rect x="147.5" y="56" width="5" height="94" fill="${colors.minuteHand}"/>
        <rect x="148.8" y="51" width="2.4" height="5" fill="${colors.minuteHand}"/>
      </g>

      ${showSeconds ? `
      <!-- Red Battery-Pulse Pixel Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="176" x2="150" y2="48" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <rect x="147.5" y="166" width="5" height="9" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Square Pixel Center Hub -->
      <rect x="144.5" y="144.5" width="11" height="11" rx="2" fill="#306230" stroke="${colors.centerCap}" stroke-width="1.5"/>
      <rect x="148" y="148" width="4" height="4" fill="#9bbc0f"/>
    `;
  }
};
