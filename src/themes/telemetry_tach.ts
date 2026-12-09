import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const telemetry_tachTheme: ClockThemeRenderer = {
  name: 'telemetry_tach',
  description: 'Carbon Motorsport RPM Tachometer with diagonal woven carbon-fiber dial, 1-12 x1000 RPM instrument arc, glowing 9-12 redline zone, checkered-flag gear aperture, and 6-bolt titanium bezel',
  defaultColors: {
    face: '#11141a',
    dialBorder: '#475569',
    hourTicks: '#f8fafc',
    minuteTicks: '#64748b',
    numbers: '#f1f5f9',
    hourHand: '#dc2626',
    minuteHand: '#ef4444',
    secondHand: '#fb923c',
    accent: '#ef4444',
    centerCap: '#cbd5e1',
    subdialBg: '#090b0f'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    // 60 Precision tachometer calibration ticks (redline highlight on 9..12 sector: i >= 45 or i === 0)
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        const inRedline = i >= 45 || i === 0;
        if (i % 5 === 0) {
          const strokeColor = inRedline ? '#fb923c' : colors.hourTicks;
          ticks += `<line x1="150" y1="25" x2="150" y2="37" stroke="${strokeColor}" stroke-width="2.4" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
        } else {
          const strokeColor = inRedline ? colors.accent : colors.minuteTicks;
          ticks += `<line x1="150" y1="27" x2="150" y2="33" stroke="${strokeColor}" stroke-width="1.1" opacity="${inRedline ? '0.92' : '0.8'}" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Calibrated 1..12 x1000 RPM numerals (Roman or Arabic)
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 95 * Math.cos(rad);
        const ry = 150 + 95 * Math.sin(rad) + 4.2;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        const inRedline = i === 0 || i >= 9;
        const fillCol = inRedline ? '#fca5a5' : colors.numbers;
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '10.5' : '12.5'}" font-weight="800" fill="${fillCol}" stroke="#06080b" stroke-width="1.1" paint-order="stroke">${txt}</text>`;
      }
    }

    // 6 Bolted Hex Screws around anodized titanium bezel
    let hexBolts = '';
    for (let i = 0; i < 6; i++) {
      const deg = i * 60 + 30;
      const rad = (deg - 90) * (Math.PI / 180);
      const bx = 150 + 138 * Math.cos(rad);
      const by = 150 + 138 * Math.sin(rad);
      const hexPts: string[] = [];
      for (let v = 0; v < 6; v++) {
        const va = (v * 60 + deg) * (Math.PI / 180);
        hexPts.push(`${(bx + 4.4 * Math.cos(va)).toFixed(1)},${(by + 4.4 * Math.sin(va)).toFixed(1)}`);
      }
      hexBolts += `
        <g>
          <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5.6" fill="#090b0f" stroke="#475569" stroke-width="0.6"/>
          <polygon points="${hexPts.join(' ')}" fill="url(#telemetry_tach_hex_grad)" stroke="#0f172a" stroke-width="0.6"/>
          <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="1.9" fill="#0b0e14"/>
        </g>
      `;
    }

    // Outer bezel tachymeter index grooves every 30 deg
    let bezelNotches = '';
    for (let i = 0; i < 12; i++) {
      const a = i * 30;
      bezelNotches += `<line x1="150" y1="3.5" x2="150" y2="8.5" stroke="#94a3b8" stroke-width="1.2" opacity="0.55" transform="rotate(${a} 150 150)"/>`;
    }

    // Tiny Checkered-Flag Emblem (6x3 racing grid) at 6 o'clock above gear/date window
    let checkeredCells = '';
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        const isLight = (row + col) % 2 === 0;
        const cx = 138 + col * 4;
        const cy = 176 + row * 3.5;
        const waveOffset = Math.sin(col * 0.85) * 0.9;
        checkeredCells += `<rect x="${cx}" y="${(cy + waveOffset).toFixed(1)}" width="4" height="3.5" fill="${isLight ? '#f8fafc' : '#0f172a'}"/>`;
      }
    }

    const gearValue = typeof time.date === 'number' && !Number.isNaN(time.date) ? time.date : 12;
    const gearDisplay = String(gearValue).padStart(2, '0');
    const labelText = options.label || 'CARBON RPM · TELEMETRY';

    return `
      <defs>
        <clipPath id="telemetry_tach_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="telemetry_tach_hand_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.72"/>
        </filter>
        <filter id="telemetry_tach_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="telemetry_tach_weave_a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c3340"/>
          <stop offset="55%" stop-color="#1a1f28"/>
          <stop offset="100%" stop-color="#0f1318"/>
        </linearGradient>
        <linearGradient id="telemetry_tach_weave_b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#232934"/>
          <stop offset="60%" stop-color="#141820"/>
          <stop offset="100%" stop-color="#0b0d12"/>
        </linearGradient>
        <pattern id="telemetry_tach_carbon" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#0d1015"/>
          <rect x="0" y="0" width="4" height="4" fill="url(#telemetry_tach_weave_a)"/>
          <rect x="4" y="4" width="4" height="4" fill="url(#telemetry_tach_weave_a)"/>
          <rect x="4" y="0" width="4" height="4" fill="url(#telemetry_tach_weave_b)"/>
          <rect x="0" y="4" width="4" height="4" fill="url(#telemetry_tach_weave_b)"/>
          <line x1="0" y1="0" x2="4" y2="0" stroke="#3b4454" stroke-width="0.45" opacity="0.55"/>
          <line x1="4" y1="4" x2="8" y2="4" stroke="#3b4454" stroke-width="0.45" opacity="0.55"/>
        </pattern>
        <linearGradient id="telemetry_tach_bezel_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#525b68"/>
          <stop offset="30%" stop-color="#1e232b"/>
          <stop offset="62%" stop-color="#3e4652"/>
          <stop offset="100%" stop-color="#14181f"/>
        </linearGradient>
        <radialGradient id="telemetry_tach_vignette" cx="50%" cy="50%" r="52%">
          <stop offset="45%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="88%" stop-color="#05070a" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#020305" stop-opacity="0.72"/>
        </radialGradient>
        <linearGradient id="telemetry_tach_redline_grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="45%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#dc2626"/>
        </linearGradient>
        <linearGradient id="telemetry_tach_hex_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="50%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
      </defs>

      <!-- Anodized Dark Titanium Bezel & Chamfered Outer Rim -->
      <circle cx="150" cy="150" r="148" fill="url(#telemetry_tach_bezel_grad)" stroke="#090b0f" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="none" stroke="${colors.dialBorder}" stroke-width="1.3" opacity="0.85"/>
      <circle cx="150" cy="150" r="131" fill="#0b0d12" stroke="#334155" stroke-width="1.4"/>
      <g class="bezel-notches">${bezelNotches}</g>
      <g class="hex-bolts">${hexBolts}</g>

      <!-- Clipped Carbon-Fiber Cockpit Dial -->
      <g clip-path="url(#telemetry_tach_dial_clip)">
        <circle cx="150" cy="150" r="127" fill="${colors.face}"/>
        <rect x="20" y="20" width="260" height="260" fill="url(#telemetry_tach_carbon)" opacity="0.9"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>
        <circle cx="150" cy="150" r="127" fill="url(#telemetry_tach_vignette)"/>

        <!-- Calibrated 1..12 Instrument Arc & Inner Sub-Ring -->
        <circle cx="150" cy="150" r="109" fill="none" stroke="#475569" stroke-width="1.2" opacity="0.75"/>
        <circle cx="150" cy="150" r="78" fill="none" stroke="#334155" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.6"/>

        <!-- Glowing Crimson-Orange Redline Danger Zone (9..12 Sector) -->
        <path d="M 37 150 A 113 113 0 0 1 150 37" fill="none" stroke="url(#telemetry_tach_redline_grad)" stroke-width="13" opacity="0.34" filter="url(#telemetry_tach_glow)"/>
        <path d="M 32 150 A 118 118 0 0 1 150 32" fill="none" stroke="url(#telemetry_tach_redline_grad)" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M 41 150 A 109 109 0 0 1 150 41" fill="none" stroke="#fb923c" stroke-width="1.6" stroke-dasharray="4 2.5"/>

        <!-- Checkered Flag Emblem & Live Gear/Date Aperture at 6 o'clock -->
        <g class="checkered-emblem">
          <rect x="136.5" y="174.5" width="27" height="13.5" rx="1.5" fill="#090b0f" stroke="#64748b" stroke-width="0.8"/>
          ${checkeredCells}
        </g>

        <g class="gear-aperture">
          <rect x="129" y="193" width="42" height="21" rx="3.5" fill="#06080b" stroke="#64748b" stroke-width="1.2"/>
          <rect x="131.5" y="195.5" width="37" height="16" rx="2" fill="#12090c" stroke="#334155" stroke-width="0.6"/>
          <text x="150" y="207.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11.5" font-weight="800" fill="#fb7185" letter-spacing="1.2">${gearDisplay}</text>
          <text x="150" y="222" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.2" font-weight="700" fill="#94a3b8" letter-spacing="1.5">GEAR · DATE</text>
        </g>
      </g>

      <!-- Perimeter Dial Trim, Calibrated Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Upper Motorsport Telemetry Legend -->
      <text x="150" y="88" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="800" fill="${colors.accent}" letter-spacing="1.6">x1000 RPM · REDLINE</text>
      <rect x="92" y="96" width="116" height="14" rx="7" fill="#090b0f" fill-opacity="0.82" stroke="#334155" stroke-width="0.8"/>
      <text x="150" y="105.6" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#e2e8f0" letter-spacing="1.3">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Crimson Racing Needle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#telemetry_tach_hand_shadow)">
        <polygon points="150,74 144.2,146 147.2,168 152.8,168 155.8,146" fill="${colors.hourHand}" stroke="#0b0e14" stroke-width="1"/>
        <polygon points="150,84 148.5,142 151.5,142" fill="#090b0f" opacity="0.6"/>
        <polygon points="150,74 147.8,84 152.2,84" fill="#fef2f2"/>
      </g>

      <!-- Crimson Racing Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#telemetry_tach_hand_shadow)">
        <polygon points="150,36 145.6,146 147.8,172 152.2,172 154.4,146" fill="${colors.minuteHand}" stroke="#0b0e14" stroke-width="0.9"/>
        <line x1="150" y1="54" x2="150" y2="142" stroke="#090b0f" stroke-width="1.6" opacity="0.65"/>
        <polygon points="150,36 148.2,48 151.8,48" fill="#fef2f2"/>
      </g>

      ${showSeconds ? `
      <!-- Telemetry Sweep Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="184" x2="150" y2="25" stroke="${colors.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="150,188 147.2,171 152.8,171" fill="${colors.secondHand}" stroke="#090b0f" stroke-width="0.6"/>
        <circle cx="150" cy="36" r="2.2" fill="#ffffff"/>
      </g>
      ` : ''}

      <!-- Anodized Rotor Center Cap -->
      <circle cx="150" cy="150" r="8.5" fill="${colors.centerCap}" stroke="#090b0f" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="4.5" fill="${colors.accent}" stroke="#1e293b" stroke-width="0.9"/>
      <circle cx="150" cy="150" r="1.6" fill="#f8fafc"/>
    `;
  }
};
