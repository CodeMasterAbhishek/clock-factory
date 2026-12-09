import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const regatta_yachtTheme: ClockThemeRenderer = {
  name: 'regatta_yacht',
  description: 'Regatta Countdown Chronograph with brushed cobalt-blue and teak wood-planked dial, 5-minute circular start ports, wind-rose watermark, and compass-degree steel bezel',
  defaultColors: {
    face: '#0f2d5c',
    dialBorder: '#cbd5e1',
    hourTicks: '#f8fafc',
    minuteTicks: '#93c5fd',
    numbers: '#f8fafc',
    hourHand: '#ffffff',
    minuteHand: '#f97316',
    secondHand: '#ef4444',
    accent: '#f97316',
    centerCap: '#e2e8f0',
    subdialBg: '#784421'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Compass-Degree Stainless Steel Bezel Markings (0..330 deg)
    let bezelDegrees = '';
    for (let deg = 0; deg < 360; deg += 5) {
      const isMajor = deg % 30 === 0;
      const isMid = deg % 15 === 0;
      const y2 = isMajor ? 14 : isMid ? 12 : 9.5;
      bezelDegrees += `<line x1="150" y1="5" x2="150" y2="${y2}" stroke="#1e293b" stroke-width="${isMajor ? '1.5' : '0.8'}" opacity="0.8" transform="rotate(${deg} 150 150)"/>`;
      if (isMajor) {
        const rad = (deg - 90) * (Math.PI / 180);
        const lx = 150 + 135.5 * Math.cos(rad);
        const ly = 150 + 135.5 * Math.sin(rad) + 2.6;
        bezelDegrees += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', sans-serif" font-size="7.2" font-weight="800" fill="#0f172a" transform="rotate(${deg} ${lx.toFixed(1)} ${ly.toFixed(1)})">${deg}°</text>`;
      }
    }

    // 60 Nautical Chapter Ring Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.2" y="25.5" width="3.6" height="9" rx="1" fill="${colors.hourTicks}" stroke="#091529" stroke-width="0.5" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="26.5" x2="150" y2="31" stroke="${colors.minuteTicks}" stroke-width="1" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals around Nautical Chapter Ring
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 105 * Math.cos(rad);
        const ry = 150 + 105 * Math.sin(rad) + 3.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="${useRoman ? "'Times New Roman', serif" : "'Plus Jakarta Sans', sans-serif"}" font-size="${useRoman ? '10.5' : '11.5'}" font-weight="800" fill="${colors.numbers}" stroke="#071630" stroke-width="0.9" paint-order="stroke">${txt}</text>`;
      }
    }

    // Five Bold Circular Regatta 5-Minute Start Countdown Aperture Ports (#ef4444 / #3b82f6 / #f8fafc)
    const portColors = ['#ef4444', '#3b82f6', '#f8fafc', '#ef4444', '#3b82f6'];
    const portAngles = [-48, -24, 0, 24, 48];
    let regattaPorts = '';
    for (let idx = 0; idx < 5; idx++) {
      const rad = (portAngles[idx] - 90) * (Math.PI / 180);
      const px = 150 + 74 * Math.cos(rad);
      const py = 150 + 74 * Math.sin(rad);
      const pCol = portColors[idx];
      const txtCol = pCol === '#f8fafc' ? '#0f172a' : '#ffffff';
      const countNum = 5 - idx;
      regattaPorts += `
        <g>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9.8" fill="url(#regatta_yacht_steel_bezel)" stroke="#071426" stroke-width="0.8"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7.4" fill="${pCol}" stroke="#0f172a" stroke-width="0.6"/>
          <path d="M ${(px - 5.2).toFixed(1)} ${(py - 2.5).toFixed(1)} A 6 6 0 0 1 ${(px + 5.2).toFixed(1)} ${(py - 2.5).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.45"/>
          <text x="${px.toFixed(1)}" y="${(py + 2.8).toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="800" fill="${txtCol}">${countNum}</text>
        </g>
      `;
    }

    // Warm Teak Wood-Planked Lower Inlay Caulking Seams
    let teakPlanks = '';
    const plankXs = [45, 75, 105, 135, 165, 195, 225, 255];
    for (const px of plankXs) {
      teakPlanks += `<line x1="${px}" y1="168" x2="${px}" y2="282" stroke="#1c120d" stroke-width="1.6" opacity="0.88"/>`;
      teakPlanks += `<line x1="${px + 2}" y1="168" x2="${px + 2}" y2="282" stroke="#d99b66" stroke-width="0.5" opacity="0.35"/>`;
    }

    const labelText = options.label || 'REGATTA · START CHRONO';

    return `
      <defs>
        <clipPath id="regatta_yacht_dial_clip">
          <circle cx="150" cy="150" r="125"/>
        </clipPath>
        <clipPath id="regatta_yacht_teak_clip">
          <path d="M 20 174 Q 150 164 280 174 L 280 280 L 20 280 Z"/>
        </clipPath>
        <filter id="regatta_yacht_hand_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#041226" flood-opacity="0.62"/>
        </filter>
        <linearGradient id="regatta_yacht_steel_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="28%" stop-color="#94a3b8"/>
          <stop offset="55%" stop-color="#e2e8f0"/>
          <stop offset="82%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <radialGradient id="regatta_yacht_cobalt" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#1d4ed8"/>
          <stop offset="58%" stop-color="#0f2d5c"/>
          <stop offset="100%" stop-color="#071630"/>
        </radialGradient>
        <linearGradient id="regatta_yacht_teak" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#8b4c23"/>
          <stop offset="35%" stop-color="#b46b37"/>
          <stop offset="68%" stop-color="#985427"/>
          <stop offset="100%" stop-color="#703b1a"/>
        </linearGradient>
        <pattern id="regatta_yacht_brushed" width="36" height="4" patternUnits="userSpaceOnUse">
          <line x1="0" y1="1" x2="36" y2="1" stroke="#ffffff" stroke-width="0.5" opacity="0.12"/>
          <line x1="0" y1="3" x2="36" y2="3" stroke="#020617" stroke-width="0.5" opacity="0.18"/>
        </pattern>
      </defs>

      <!-- Brushed Stainless Steel Compass-Degree Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#regatta_yacht_steel_bezel)" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="127" fill="#071426" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <g class="compass-bezel">${bezelDegrees}</g>

      <!-- Clipped Yacht-Deck Cobalt & Teak Dial -->
      <g clip-path="url(#regatta_yacht_dial_clip)">
        <circle cx="150" cy="150" r="125" fill="${colors.face}"/>
        <circle cx="150" cy="150" r="125" fill="url(#regatta_yacht_cobalt)" opacity="0.88"/>
        <rect x="20" y="20" width="260" height="260" fill="url(#regatta_yacht_brushed)"/>

        <!-- Warm Teak Wood-Planked Lower Inlay -->
        <g clip-path="url(#regatta_yacht_teak_clip)">
          <rect x="20" y="164" width="260" height="118" fill="url(#regatta_yacht_teak)"/>
          ${teakPlanks}
        </g>
        <path d="M 20 174 Q 150 164 280 174" fill="none" stroke="#e2e8f0" stroke-width="1.8" opacity="0.9"/>

        <!-- Subtle Face Color Override Tint -->
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Rose-Compass Star Watermark (N/E/S/W) -->
        <g class="wind-rose" opacity="0.34">
          <circle cx="150" cy="150" r="32" fill="none" stroke="#e2e8f0" stroke-width="0.9"/>
          <!-- Diagonal Ordinal Star Points -->
          <polygon points="150,150 132,132 145,145" fill="#cbd5e1"/>
          <polygon points="150,150 132,132 145,155" fill="#0f172a"/>
          <polygon points="150,150 168,132 155,145" fill="#cbd5e1"/>
          <polygon points="150,150 168,132 155,155" fill="#0f172a"/>
          <polygon points="150,150 168,168 155,155" fill="#cbd5e1"/>
          <polygon points="150,150 168,168 145,155" fill="#0f172a"/>
          <polygon points="150,150 132,168 145,155" fill="#cbd5e1"/>
          <polygon points="150,150 132,168 145,145" fill="#0f172a"/>
          <!-- Primary Cardinal Star Points -->
          <polygon points="150,111 144,144 150,150" fill="#ffffff"/>
          <polygon points="150,111 156,144 150,150" fill="#0f172a"/>
          <polygon points="189,150 156,144 150,150" fill="#ffffff"/>
          <polygon points="189,150 156,156 150,150" fill="#0f172a"/>
          <polygon points="150,189 156,156 150,150" fill="#ffffff"/>
          <polygon points="150,189 144,156 150,150" fill="#0f172a"/>
          <polygon points="111,150 144,156 150,150" fill="#ffffff"/>
          <polygon points="111,150 144,144 150,150" fill="#0f172a"/>
          <text x="150" y="106" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="800" fill="#f8fafc">N</text>
          <text x="197" y="153" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="800" fill="#f8fafc">E</text>
          <text x="150" y="198" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="800" fill="#f8fafc">S</text>
          <text x="103" y="153" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="800" fill="#f8fafc">W</text>
        </g>

        <!-- Five Regatta Start Countdown Aperture Ports -->
        <g class="regatta-ports">${regattaPorts}</g>
      </g>

      <!-- Nautical Chapter Ring Ticks & Numerals -->
      <circle cx="150" cy="150" r="125" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Teak Deck Marine Inscription Plaque -->
      <rect x="94" y="204" width="112" height="15" rx="7.5" fill="#071630" fill-opacity="0.86" stroke="#e2e8f0" stroke-width="0.8"/>
      <text x="150" y="214.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="800" fill="#f8fafc" letter-spacing="1.2">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Crisp White Nautical Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#regatta_yacht_hand_shadow)">
        <polygon points="150,74 143.5,144 150,155 156.5,144" fill="${colors.hourHand}" stroke="#071630" stroke-width="1"/>
        <line x1="150" y1="86" x2="150" y2="142" stroke="${colors.accent}" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- High-Visibility Racing Orange Nautical Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#regatta_yacht_hand_shadow)">
        <polygon points="150,38 145.2,145 150,156 154.8,145" fill="${colors.minuteHand}" stroke="#071630" stroke-width="0.9"/>
        <line x1="150" y1="50" x2="150" y2="142" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      </g>

      ${showSeconds ? `
      <!-- Regatta Sweep Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="184" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="150,188 146.5,172 153.5,172" fill="${colors.secondHand}" stroke="#ffffff" stroke-width="0.6"/>
        <circle cx="150" cy="48" r="3.5" fill="#ffffff" stroke="${colors.secondHand}" stroke-width="1.2"/>
      </g>
      ` : ''}

      <!-- Brushed Stainless Center Hub -->
      <circle cx="150" cy="150" r="7.5" fill="${colors.centerCap}" stroke="#071630" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="3.2" fill="${colors.accent}"/>
    `;
  }
};
