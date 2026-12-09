import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

const TACHYMETER_MARKS: ReadonlyArray<{ val: number; deg: number }> = [
  { val: 60, deg: 0 },
  { val: 400, deg: 54 },
  { val: 300, deg: 72 },
  { val: 240, deg: 90 },
  { val: 200, deg: 108 },
  { val: 180, deg: 120 },
  { val: 160, deg: 135 },
  { val: 140, deg: 154.3 },
  { val: 120, deg: 180 },
  { val: 110, deg: 196.4 },
  { val: 100, deg: 216 },
  { val: 90, deg: 240 },
  { val: 85, deg: 254.1 },
  { val: 80, deg: 270 },
  { val: 75, deg: 288 },
  { val: 70, deg: 308.6 },
  { val: 65, deg: 332.3 }
];

function renderSubdialTicks(cx: number, cy: number, r: number, count: number, accentColor: string): string {
  let out = '';
  for (let i = 0; i < count; i++) {
    const deg = (i * 360) / count;
    const isMajor = count === 60 ? i % 15 === 0 : i % 5 === 0;
    const len = isMajor ? 5.2 : 3.0;
    const stroke = count === 30 && isMajor && i % 10 !== 0 ? accentColor : '#e2e8f0';
    out += `<line x1="${cx}" y1="${(cy - r + 1.5).toFixed(1)}" x2="${cx}" y2="${(cy - r + 1.5 + len).toFixed(1)}" stroke="${stroke}" stroke-width="${isMajor ? '1.15' : '0.65'}" opacity="${isMajor ? '0.95' : '0.65'}" transform="rotate(${deg} ${cx} ${cy})"/>`;
  }
  return out;
}

export const chronograph_pandaTheme: ClockThemeRenderer = {
  name: 'chronograph_panda',
  description: 'Bi-compax Panda racing chronometer with silver-white sunburst dial, black ceramic tachymeter bezel, twin obsidian sub-dials, and live date window',
  defaultColors: {
    face: '#edf0f3',
    dialBorder: '#16181d',
    hourTicks: '#1e293b',
    minuteTicks: '#334155',
    numbers: '#111827',
    hourHand: '#1f2937',
    minuteHand: '#334155',
    secondHand: '#dc2626',
    accent: '#dc2626',
    centerCap: '#e2e8f0',
    subdialBg: '#0e1014'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    // Matte-black ceramic tachymeter bezel scale (400..60)
    let tachyScale = '';
    for (const mark of TACHYMETER_MARKS) {
      const rad = (mark.deg - 90) * (Math.PI / 180);
      const tx = 150 + 136.2 * Math.cos(rad);
      const ty = 150 + 136.2 * Math.sin(rad) + 2.2;
      tachyScale += `<circle cx="150" cy="21" r="1.1" fill="#f8fafc" transform="rotate(${mark.deg} 150 150)"/>`;
      tachyScale += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.2" font-weight="700" fill="#f8fafc">${mark.val}</text>`;
    }

    // 1/5th-second precision racing chapter track
    let minuteTicks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 120; i++) {
        const angle = i * 3;
        if (i % 10 === 0) {
          minuteTicks += `<line x1="150" y1="27" x2="150" y2="33" stroke="${colors.hourTicks}" stroke-width="1.6" transform="rotate(${angle} 150 150)"/>`;
        } else if (i % 2 === 0) {
          minuteTicks += `<line x1="150" y1="27" x2="150" y2="31.5" stroke="${colors.minuteTicks}" stroke-width="0.95" transform="rotate(${angle} 150 150)"/>`;
        } else {
          minuteTicks += `<line x1="150" y1="27" x2="150" y2="29.8" stroke="${colors.minuteTicks}" stroke-width="0.55" opacity="0.7" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Faceted baton hour markers with luminous strips
    let hourBatons = '';
    for (let i = 0; i < 12; i++) {
      const angle = i * 30;
      const isDouble12 = i === 0;
      const isQuarter = i === 3 || i === 6 || i === 9;
      if (isDouble12) {
        hourBatons += `
          <g transform="rotate(0 150 150)">
            <rect x="145.6" y="34" width="3.7" height="12.5" rx="0.8" fill="url(#chronograph_panda_steel_marker)" stroke="${colors.hourTicks}" stroke-width="0.55"/>
            <rect x="150.7" y="34" width="3.7" height="12.5" rx="0.8" fill="url(#chronograph_panda_steel_marker)" stroke="${colors.hourTicks}" stroke-width="0.55"/>
            <rect x="146.7" y="35.6" width="1.5" height="9.2" rx="0.4" fill="#f8fafc"/>
            <rect x="151.8" y="35.6" width="1.5" height="9.2" rx="0.4" fill="#f8fafc"/>
          </g>
        `;
      } else {
        const len = isQuarter ? 8.5 : 11.5;
        hourBatons += `
          <g transform="rotate(${angle} 150 150)">
            <rect x="147.8" y="34" width="4.4" height="${len}" rx="0.9" fill="url(#chronograph_panda_steel_marker)" stroke="${colors.hourTicks}" stroke-width="0.55"/>
            <rect x="149" y="35.4" width="2" height="${len - 2.8}" rx="0.4" fill="#f8fafc"/>
          </g>
        `;
      }
    }

    // Optional chapter numerals (clear of twin sub-dials and 6 o'clock date window)
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 95 * Math.cos(rad);
        const ry = 150 + 95 * Math.sin(rad) + 3.2;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '8.2' : '9.2'}" font-weight="800" fill="${colors.numbers}">${txt}</text>`;
      }
    }

    // Concentric azurage grooves for 9 o'clock and 3 o'clock sub-dials
    let azurageLeft = '';
    let azurageRight = '';
    for (let r = 6; r <= 23; r += 3.2) {
      azurageLeft += `<circle cx="100" cy="150" r="${r}" fill="none" stroke="#334155" stroke-width="0.45" opacity="0.48"/>`;
      azurageRight += `<circle cx="200" cy="150" r="${r}" fill="none" stroke="#334155" stroke-width="0.45" opacity="0.48"/>`;
    }

    // Subtle radial sunburst sheen lines
    let sunburstRays = '';
    for (let i = 0; i < 48; i++) {
      const deg = i * 7.5;
      const op = i % 2 === 0 ? '0.11' : '0.04';
      sunburstRays += `<polygon points="150,150 144,24 156,24" fill="#ffffff" opacity="${op}" transform="rotate(${deg} 150 150)"/>`;
    }

    const dateNum = time.date ?? 12;
    const labelText = options.label || 'BI-COMPAX PANDA CHRONOMETER';

    return `
      <defs>
        <clipPath id="chronograph_panda_dial_clip">
          <circle cx="150" cy="150" r="124"/>
        </clipPath>
        <path id="chronograph_panda_tachy_arc" d="M 173 16.5 A 135.5 135.5 0 0 1 243 51"/>
        <filter id="chronograph_panda_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.8" flood-color="#000000" flood-opacity="0.45"/>
        </filter>
        <linearGradient id="chronograph_panda_steel_case" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="30%" stop-color="#94a3b8"/>
          <stop offset="65%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="chronograph_panda_ceramic_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#272a33"/>
          <stop offset="50%" stop-color="#0d0f13"/>
          <stop offset="100%" stop-color="#1f232b"/>
        </linearGradient>
        <linearGradient id="chronograph_panda_steel_marker" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="50%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <radialGradient id="chronograph_panda_dial_sheen" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42"/>
          <stop offset="72%" stop-color="#cbd5e1" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#475569" stop-opacity="0.28"/>
        </radialGradient>
      </defs>

      <!-- Steel Outer Case & Matte-Black Ceramic Tachymeter Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#chronograph_panda_steel_case)" stroke="#1e293b" stroke-width="1"/>
      <circle cx="150" cy="150" r="144.5" fill="url(#chronograph_panda_ceramic_bezel)" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="127" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <g class="tachymeter-scale">
        ${tachyScale}
        <text font-family="'JetBrains Mono', monospace" font-size="6.1" font-weight="800" fill="#e2e8f0" letter-spacing="1.1">
          <textPath href="#chronograph_panda_tachy_arc" startOffset="50%" text-anchor="middle">TACHYMETER</textPath>
        </text>
      </g>

      <!-- Clipped Silver-White Sunburst Panda Dial -->
      <g clip-path="url(#chronograph_panda_dial_clip)">
        <rect x="24" y="24" width="252" height="252" fill="${colors.face}"/>
        ${sunburstRays}
        <rect x="24" y="24" width="252" height="252" fill="url(#chronograph_panda_dial_sheen)"/>

        <!-- Outer Minute Track Circle -->
        <circle cx="150" cy="150" r="117" fill="none" stroke="${colors.minuteTicks}" stroke-width="0.6" opacity="0.45"/>

        <!-- Upper Chronometer Inscription -->
        <text x="150" y="83" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.6" font-weight="800" fill="${colors.numbers}" letter-spacing="1.8">AUTOMATIC</text>
        <text x="150" y="92" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.4" font-weight="700" fill="${colors.accent}" letter-spacing="1.1">CHRONOMETER</text>

        <!-- 9 o'clock Recessed Matte-Obsidian Running Seconds Sub-Dial -->
        <g>
          <circle cx="100" cy="150" r="28.2" fill="url(#chronograph_panda_steel_case)"/>
          <circle cx="100" cy="150" r="26.5" fill="${colors.subdialBg || '#0e1014'}" stroke="#000000" stroke-width="0.9"/>
          ${azurageLeft}
          ${renderSubdialTicks(100, 150, 26, 60, colors.accent)}
          <text x="100" y="133.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="#f8fafc">60</text>
          <text x="117" y="152" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="700" fill="#cbd5e1">15</text>
          <text x="100" y="170.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="#f8fafc">30</text>
          <text x="83" y="152" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="700" fill="#cbd5e1">45</text>
        </g>

        <!-- 3 o'clock Recessed Matte-Obsidian 30-Minute Counter Sub-Dial -->
        <g>
          <circle cx="200" cy="150" r="28.2" fill="url(#chronograph_panda_steel_case)"/>
          <circle cx="200" cy="150" r="26.5" fill="${colors.subdialBg || '#0e1014'}" stroke="#000000" stroke-width="0.9"/>
          ${azurageRight}
          ${renderSubdialTicks(200, 150, 26, 30, colors.accent)}
          <text x="200" y="133.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="#f8fafc">30</text>
          <text x="216.5" y="160.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="#cbd5e1">10</text>
          <text x="183.5" y="160.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="#cbd5e1">20</text>
        </g>

        <!-- Lower Signature Label -->
        <text x="150" y="189" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="${colors.numbers}" letter-spacing="0.8">${labelText}</text>

        <!-- Live Bevelled Date Window at 6 o'clock -->
        <g>
          <rect x="136.5" y="199" width="27" height="21" rx="2.5" fill="url(#chronograph_panda_steel_case)" stroke="#334155" stroke-width="0.7"/>
          <rect x="139" y="201.5" width="22" height="16" rx="1.2" fill="#f8fafc" stroke="#64748b" stroke-width="0.6"/>
          <text x="150" y="213" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10.2" font-weight="800" fill="#0f172a">${dateNum}</text>
        </g>
      </g>

      <!-- Dial Edge, Precision Ticks, Faceted Batons & Numerals -->
      <circle cx="150" cy="150" r="124" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${minuteTicks}</g>
      <g class="markers">${hourBatons}</g>
      <g class="numerals">${numerals}</g>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    const min30Angle = ((time.minutes % 30) + time.seconds / 60) * 12;

    return `
      <!-- Live 9 o'clock Small Seconds Sub-Dial Hand -->
      <g class="subdial-hand-left" transform="rotate(${time.secondAngle} 100 150)">
        <polygon points="100,127 98.7,151 100,156 101.3,151" fill="#f8fafc" stroke="#0f172a" stroke-width="0.35"/>
        <circle cx="100" cy="150" r="2.6" fill="#cbd5e1" stroke="#0f172a" stroke-width="0.5"/>
      </g>

      <!-- Live 3 o'clock 30-Minute Counter Sub-Dial Hand -->
      <g class="subdial-hand-right" transform="rotate(${min30Angle.toFixed(2)} 200 150)">
        <polygon points="200,127 198.7,151 200,156 201.3,151" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.35"/>
        <circle cx="200" cy="150" r="2.6" fill="#cbd5e1" stroke="#0f172a" stroke-width="0.5"/>
      </g>

      <!-- Faceted Baton Hour Hand with Lume Inlay & Crimson Tip -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#chronograph_panda_shadow)">
        <polygon points="146.8,76 150,70 153.2,76 153.6,158 146.4,158" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="150,70 153.2,76 153.6,158 150,158" fill="#000000" opacity="0.22"/>
        <rect x="148.9" y="83" width="2.2" height="54" rx="0.8" fill="#f8fafc"/>
        <polygon points="147.8,76 150,70 152.2,76" fill="${colors.accent}"/>
      </g>

      <!-- Faceted Baton Minute Hand with Lume Inlay & Crimson Tip -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#chronograph_panda_shadow)">
        <polygon points="147.4,40 150,33 152.6,40 153,160 147,160" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="150,33 152.6,40 153,160 150,160" fill="#000000" opacity="0.22"/>
        <rect x="149" y="47" width="2" height="88" rx="0.7" fill="#f8fafc"/>
        <polygon points="148.1,40 150,33 151.9,40" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Crimson-Tip Central Chronograph Sweep Seconds Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)" filter="url(#chronograph_panda_shadow)">
        <line x1="150" y1="30" x2="150" y2="176" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,24 147.2,35 152.8,35" fill="${colors.secondHand}"/>
        <ellipse cx="150" cy="176" rx="3" ry="5.5" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Polished Steel Center Pinion Cap -->
      <circle cx="150" cy="150" r="6" fill="${colors.centerCap}" stroke="#0f172a" stroke-width="0.8"/>
      <circle cx="150" cy="150" r="2.5" fill="#475569"/>
    `;
  }
};
