import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const chrono_reactorTheme: ClockThemeRenderer = {
  name: 'chrono_reactor',
  description: 'Chrono Plasma Reactor tokamak fusion containment dial with electric-cyan magnetic plasma core, copper electromagnetic stator coils, steel cooling fins, riveted bulkhead armor, 8-bolt titanium bezel, and mechanical caliper hands',
  defaultColors: {
    face: '#11161d',
    dialBorder: '#64748b',
    hourTicks: '#f59e0b',
    minuteTicks: '#94a3b8',
    numbers: '#e2e8f0',
    hourHand: '#cbd5e1',
    minuteHand: '#e2e8f0',
    secondHand: '#22d3ee',
    accent: '#22d3ee',
    centerCap: '#06b6d4',
    subdialBg: '#090d12',
    glow: '#22d3ee',
    shadow: '#020617'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 8 Perimeter Hex Bolts around Heavy Industrial Titanium Bezel
    let hexBolts = '';
    for (let i = 0; i < 8; i++) {
      const angle = i * 45 + 22.5;
      hexBolts += `
        <g transform="rotate(${angle} 150 150)">
          <circle cx="150" cy="8.8" r="5" fill="#0f172a" stroke="#475569" stroke-width="0.7"/>
          <polygon points="150,4.8 153.5,6.8 153.5,10.8 150,12.8 146.5,10.8 146.5,6.8" fill="url(#chrono_reactor_titanium_grad)" stroke="#94a3b8" stroke-width="0.5"/>
          <line x1="148" y1="8.8" x2="152" y2="8.8" stroke="#090d12" stroke-width="1.1"/>
        </g>
      `;
    }

    // 24 Radial Steel Cooling Fins inside Reactor Chamber
    let coolingFins = '';
    for (let i = 0; i < 24; i++) {
      const angle = i * 15;
      coolingFins += `
        <g transform="rotate(${angle} 150 150)">
          <rect x="148.2" y="25" width="3.6" height="58" fill="url(#chrono_reactor_steel_grad)" stroke="#090d12" stroke-width="0.4"/>
          <line x1="148.6" y1="26" x2="148.6" y2="82" stroke="#64748b" stroke-width="0.5" opacity="0.55"/>
        </g>
      `;
    }

    // 12 Copper Electromagnetic Stator Coils encircling the Plasma Core
    let statorCoils = '';
    for (let i = 0; i < 12; i++) {
      const angle = i * 30;
      statorCoils += `
        <g transform="rotate(${angle} 150 150)">
          <rect x="142.5" y="73" width="15" height="23" rx="2.5" fill="url(#chrono_reactor_copper_grad)" stroke="#271406" stroke-width="0.9"/>
          <line x1="143.5" y1="77.5" x2="156.5" y2="77.5" stroke="#451a03" stroke-width="0.8"/>
          <line x1="143.5" y1="82" x2="156.5" y2="82" stroke="#451a03" stroke-width="0.8"/>
          <line x1="143.5" y1="86.5" x2="156.5" y2="86.5" stroke="#451a03" stroke-width="0.8"/>
          <line x1="143.5" y1="91" x2="156.5" y2="91" stroke="#451a03" stroke-width="0.8"/>
          <circle cx="150" cy="96.5" r="1.6" fill="${colors.accent}" opacity="0.9"/>
        </g>
      `;
    }

    // Riveted Armored Bulkhead Segments (4 curved outer shields)
    let bulkheads = '';
    for (const angle of [45, 135, 225, 315]) {
      bulkheads += `
        <g transform="rotate(${angle} 150 150)">
          <path d="M 122 33 Q 150 27 178 33 L 173 46 Q 150 41 127 46 Z" fill="#1e293b" stroke="#475569" stroke-width="0.8"/>
          <circle cx="127" cy="36.5" r="1.2" fill="#94a3b8"/>
          <circle cx="173" cy="36.5" r="1.2" fill="#94a3b8"/>
          <circle cx="131" cy="42.5" r="1.1" fill="#64748b"/>
          <circle cx="169" cy="42.5" r="1.1" fill="#64748b"/>
        </g>
      `;
    }

    // Warning Chevron Accents (Top & Bottom Hazard Gates)
    let hazardChevrons = '';
    for (let x = 124; x <= 172; x += 8) {
      hazardChevrons += `<polygon points="${x},55 ${x + 4},55 ${x + 2},60 ${x - 2},60" fill="${colors.hourTicks}"/>`;
      hazardChevrons += `<polygon points="${x},240 ${x + 4},240 ${x + 2},245 ${x - 2},245" fill="${colors.hourTicks}"/>`;
    }

    // Turbine Scale Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.2" y="20" width="3.6" height="9" rx="0.8" fill="${colors.hourTicks}" stroke="#090d12" stroke-width="0.5" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="21.5" x2="150" y2="26.5" stroke="${colors.minuteTicks}" stroke-width="1.1" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Industrial Stencil Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 111 * Math.cos(rad);
        const ry = 150 + 111 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#090d12" stroke-width="1.3" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'CHRONO PLASMA REACTOR';

    return `
      <defs>
        <clipPath id="chrono_reactor_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="chrono_reactor_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.78"/>
        </filter>
        <filter id="chrono_reactor_plasma_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="chrono_reactor_titanium_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="30%" stop-color="#334155"/>
          <stop offset="55%" stop-color="#1e293b"/>
          <stop offset="80%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="chrono_reactor_steel_grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="50%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="chrono_reactor_copper_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fcd34d"/>
          <stop offset="35%" stop-color="#d97706"/>
          <stop offset="70%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <radialGradient id="chrono_reactor_plasma_grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ecfeff" stop-opacity="0.9"/>
          <stop offset="40%" stop-color="${colors.accent}" stop-opacity="0.85"/>
          <stop offset="72%" stop-color="#0891b2" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#082f49" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Heavy Industrial Titanium Bezel with 8 Hex Bolts -->
      <circle cx="150" cy="150" r="148" fill="url(#chrono_reactor_titanium_grad)" stroke="#020617" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="134" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <g class="reactor-bolts">${hexBolts}</g>

      <!-- Clipped Tokamak Reactor Chamber -->
      <g clip-path="url(#chrono_reactor_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.subdialBg}"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Radial Steel Cooling Fins -->
        <g class="cooling-fins">${coolingFins}</g>

        <!-- Riveted Armored Bulkhead Segments & Hazard Warning Chevrons -->
        <g class="bulkheads">${bulkheads}</g>
        <rect x="118" y="53" width="64" height="9" rx="1.5" fill="#090d12" stroke="#475569" stroke-width="0.6"/>
        <rect x="118" y="238" width="64" height="9" rx="1.5" fill="#090d12" stroke="#475569" stroke-width="0.6"/>
        ${hazardChevrons}

        <!-- Copper Electromagnetic Stator Coils -->
        <circle cx="150" cy="150" r="78" fill="none" stroke="#334155" stroke-width="4"/>
        <g class="stator-coils">${statorCoils}</g>

        <!-- Magnetic Tokamak Containment Torus & Glowing Electric-Cyan Plasma Core -->
        <circle cx="150" cy="150" r="53" fill="#04101a" stroke="#475569" stroke-width="1.6"/>
        <circle cx="150" cy="150" r="46" fill="url(#chrono_reactor_plasma_grad)"/>
        <circle cx="150" cy="150" r="35" fill="none" stroke="${colors.accent}" stroke-width="3.6" opacity="0.88" filter="url(#chrono_reactor_plasma_glow)"/>
        <circle cx="150" cy="150" r="24" fill="none" stroke="#ecfeff" stroke-width="1.4" stroke-dasharray="18 8 10 8" opacity="0.85"/>
        <path d="M 118 150 A 32 16 -25 0 1 182 150" fill="none" stroke="${colors.accent}" stroke-width="1" opacity="0.7"/>
        <path d="M 118 150 A 32 16 25 0 0 182 150" fill="none" stroke="#ecfeff" stroke-width="0.9" opacity="0.65"/>

        <!-- Subtle Chamber Vignette -->
        <circle cx="150" cy="150" r="120" fill="none" stroke="#020617" stroke-width="14" opacity="0.45"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Armored Reactor Label Nameplate -->
      <rect x="78" y="213" width="144" height="15" rx="2.5" fill="#090d12" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <circle cx="83" cy="220.5" r="1.2" fill="#94a3b8"/>
      <circle cx="217" cy="220.5" r="1.2" fill="#94a3b8"/>
      <text x="150" y="223" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="800" fill="${colors.numbers}" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Articulated Mechanical Caliper Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#chrono_reactor_shadow)">
        <polygon points="150,74 143,92 145.5,148 154.5,148 157,92" fill="${colors.hourHand}" stroke="#090d12" stroke-width="0.9"/>
        <rect x="148.4" y="102" width="3.2" height="28" rx="1" fill="#090d12"/>
        <circle cx="150" cy="94" r="2.2" fill="${colors.accent}"/>
        <polygon points="150,76 147.6,87 152.4,87" fill="${colors.accent}"/>
      </g>

      <!-- Articulated Vernier Caliper Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#chrono_reactor_shadow)">
        <polygon points="150,37 145.2,60 147.2,148 152.8,148 154.8,60" fill="${colors.minuteHand}" stroke="#090d12" stroke-width="0.9"/>
        <rect x="144" y="96" width="12" height="6" rx="1" fill="#334155" stroke="#090d12" stroke-width="0.7"/>
        <line x1="150" y1="48" x2="150" y2="132" stroke="#090d12" stroke-width="1.3"/>
        <circle cx="150" cy="99" r="1.6" fill="${colors.accent}"/>
        <polygon points="150,39 148,53 152,53" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Electric-Cyan Plasma Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="26" stroke="${colors.secondHand}" stroke-width="1.7" filter="url(#chrono_reactor_plasma_glow)"/>
        <circle cx="150" cy="171" r="4.5" fill="#090d12" stroke="${colors.secondHand}" stroke-width="1.5"/>
        <circle cx="150" cy="31" r="2" fill="#ecfeff"/>
      </g>
      ` : ''}

      <!-- Bolted Magnetic Containment Center Cap -->
      <circle cx="150" cy="150" r="8" fill="#1e293b" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <polygon points="150,145.5 153.9,147.8 153.9,152.2 150,154.5 146.1,152.2 146.1,147.8" fill="${colors.accent}"/>
      <circle cx="150" cy="150" r="1.6" fill="#090d12"/>
    `;
  }
};
