import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const mecha_cockpitTheme: ClockThemeRenderer = {
  name: 'mecha_cockpit',
  description: 'Titan Mech Hangar Telemetry HUD with chamfered steel bulkhead plates, hazard caution stripes, glowing hex energy lattice, hydraulic gauge arcs, and V-fin hands',
  defaultColors: {
    face: '#0f172a',
    dialBorder: '#f59e0b',
    hourTicks: '#38bdf8',
    minuteTicks: '#94a3b8',
    numbers: '#f8fafc',
    hourHand: '#e2e8f0',
    minuteHand: '#38bdf8',
    secondHand: '#f97316',
    accent: '#f59e0b',
    centerCap: '#ef4444',
    subdialBg: '#1e293b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Tactical aerospace & hydraulic ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `
            <g transform="rotate(${angle} 150 150)">
              <polygon points="147.5,14 152.5,14 151.5,24 148.5,24" fill="${colors.hourTicks}"/>
              ${i % 15 === 0 ? `<rect x="148.2" y="26" width="3.6" height="4" fill="${colors.accent}"/>` : ''}
            </g>
          `;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="21.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#090d16" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    // Perimeter Titanium Hangar Rivets (8 bolts)
    let bolts = '';
    for (let i = 0; i < 8; i++) {
      const angle = i * 45 + 22.5;
      bolts += `
        <g transform="rotate(${angle} 150 150)">
          <circle cx="150" cy="11" r="2.8" fill="#475569" stroke="#0f172a" stroke-width="0.7"/>
          <line x1="148.4" y1="11" x2="151.6" y2="11" stroke="#cbd5e1" stroke-width="0.6"/>
        </g>
      `;
    }

    // Hexagonal A-T Forcefield Honeycomb Ring at Center
    const hexRows = [
      [130, 128], [150, 128], [170, 128],
      [120, 145], [140, 145], [160, 145], [180, 145],
      [130, 162], [150, 162], [170, 162]
    ];
    let hexLattice = '';
    for (const [hx, hy] of hexRows) {
      hexLattice += `<polygon points="${hx},${hy - 8} ${hx + 7},${hy - 4} ${hx + 7},${hy + 4} ${hx},${hy + 8} ${hx - 7},${hy + 4} ${hx - 7},${hy - 4}" fill="#f97316" fill-opacity="0.1" stroke="#fb923c" stroke-width="0.8" opacity="0.75"/>`;
    }

    const labelText = options.label || 'UNIT-01 · HANGAR HUD';

    return `
      <defs>
        <clipPath id="mecha_cockpit_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <pattern id="mecha_cockpit_hazard" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="12" fill="#f59e0b"/>
          <rect x="6" width="6" height="12" fill="#111827"/>
        </pattern>
        <filter id="mecha_cockpit_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="mecha_cockpit_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="mecha_cockpit_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="35%" stop-color="#1e293b"/>
          <stop offset="70%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <radialGradient id="mecha_cockpit_core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb923c" stop-opacity="0.45"/>
          <stop offset="60%" stop-color="#1e3a8a" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Industrial Cobalt-Titanium Riveted Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#mecha_cockpit_bezel)" stroke="#020617" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      ${bolts}

      <!-- Clipped Armored Cockpit Hangar Interior -->
      <g clip-path="url(#mecha_cockpit_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        <circle cx="150" cy="150" r="118" fill="url(#mecha_cockpit_core)"/>

        <!-- Left & Right Chamfered Titanium Bulkhead Armor Plates -->
        <polygon points="20,52 68,78 68,222 20,248" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
        <polygon points="280,52 232,78 232,222 280,248" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>

        <!-- Top & Bottom Hazard Caution Stripes Bars -->
        <rect x="86" y="42" width="128" height="7" rx="2" fill="url(#mecha_cockpit_hazard)" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="86" y="246" width="128" height="7" rx="2" fill="url(#mecha_cockpit_hazard)" stroke="#0f172a" stroke-width="0.8"/>

        <!-- Hydraulic Pressure & Sync Gauge Arcs -->
        <path d="M 52 150 A 98 98 0 0 1 112 60" fill="none" stroke="${colors.hourTicks}" stroke-width="3" stroke-dasharray="6 3" opacity="0.75"/>
        <path d="M 188 60 A 98 98 0 0 1 248 150" fill="none" stroke="${colors.accent}" stroke-width="3" stroke-dasharray="10 3" opacity="0.8"/>
        <path d="M 70 198 A 94 94 0 0 0 230 198" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="4 4" opacity="0.65"/>

        <!-- Central Hexagonal Forcefield Energy Lattice -->
        <g filter="url(#mecha_cockpit_glow)">${hexLattice}</g>

        <!-- Concentric Target Reticle Rings -->
        <circle cx="150" cy="150" r="62" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="14 6 3 6" opacity="0.7"/>
        <circle cx="150" cy="150" r="44" fill="none" stroke="#f59e0b" stroke-width="1.2" opacity="0.75"/>

        <!-- Telemetry Micro-Brackets -->
        <path d="M 96 122 L 88 122 L 88 178 L 96 178" fill="none" stroke="#38bdf8" stroke-width="1.2"/>
        <path d="M 204 122 L 212 122 L 212 178 L 204 178" fill="none" stroke="#38bdf8" stroke-width="1.2"/>
      </g>

      <circle cx="150" cy="150" r="126" fill="none" stroke="${colors.dialBorder}" stroke-width="1.1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Cockpit Telemetry Badge -->
      <rect x="86" y="218" width="128" height="15" rx="2" fill="#0f172a" fill-opacity="0.9" stroke="${colors.accent}" stroke-width="0.9"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.3" font-weight="700" fill="#f8fafc" letter-spacing="1.2">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Angular Mecha V-Fin Hour Blade -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#mecha_cockpit_shadow)">
        <polygon points="150,74 142,102 146,144 154,144 158,102" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="1"/>
        <polygon points="150,82 148,140 152,140" fill="${colors.accent}"/>
      </g>

      <!-- Angular Mecha Sensor Lance Minute Blade -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#mecha_cockpit_shadow)">
        <polygon points="150,38 145,58 147.5,146 152.5,146 155,58" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="1"/>
        <line x1="150" y1="48" x2="150" y2="142" stroke="#f8fafc" stroke-width="1.1"/>
      </g>

      ${showSeconds ? `
      <!-- Plasma Telemetry Sweeper -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <polygon points="150,166 146.5,176 150,183 153.5,176" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.6"/>
        <circle cx="150" cy="30" r="2.2" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Armored Core Hub -->
      <polygon points="150,141 158,145.5 158,154.5 150,159 142,154.5 142,145.5" fill="#1e293b" stroke="${colors.accent}" stroke-width="1.8"/>
      <circle cx="150" cy="150" r="3.2" fill="${colors.centerCap}"/>
    `;
  }
};
