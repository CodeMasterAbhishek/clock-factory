import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function diskHalfBand(rxOut: number, ryOut: number, rxIn: number, ryIn: number, isFront: boolean): string {
  const outerSweep = isFront ? 0 : 1;
  const innerSweep = isFront ? 1 : 0;
  return `M ${(150 - rxOut).toFixed(1)} 150 A ${rxOut} ${ryOut} 0 0 ${outerSweep} ${(150 + rxOut).toFixed(1)} 150 L ${(150 + rxIn).toFixed(1)} 150 A ${rxIn} ${ryIn} 0 0 ${innerSweep} ${(150 - rxIn).toFixed(1)} 150 Z`;
}

export const black_holeTheme: ClockThemeRenderer = {
  name: 'black_hole',
  description: 'Event Horizon Accretion supermassive black hole singularity with gold-amber photon ring, warped gravitational-lensing halo arches, Doppler-beamed plasma disk, and gunmetal tungsten bezel',
  defaultColors: {
    face: '#0a0714',
    dialBorder: '#94a3b8',
    hourTicks: '#fde68a',
    minuteTicks: '#64748b',
    numbers: '#f8fafc',
    hourHand: '#e2e8f0',
    minuteHand: '#f8fafc',
    secondHand: '#f97316',
    accent: '#fbbf24',
    centerCap: '#fbbf24',
    subdialBg: '#040308'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Spacetime Curvature Markers & Precision Relativistic Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `
            <g transform="rotate(${angle} 150 150)">
              <line x1="150" y1="15" x2="150" y2="24" stroke="${colors.hourTicks}" stroke-width="2" stroke-linecap="round"/>
              <path d="M 145 14 Q 150 19 155 14" fill="none" stroke="${colors.accent}" stroke-width="0.9" opacity="0.8"/>
            </g>
          `;
        } else {
          ticks += `<line x1="150" y1="17" x2="150" y2="21.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.75" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Geodesic Bezel Notch Engravings
    let curvatureArcs = '';
    for (let i = 0; i < 12; i++) {
      const angle = i * 30;
      curvatureArcs += `<path d="M 141 7 Q 150 13 159 7" fill="none" stroke="${colors.dialBorder}" stroke-width="0.8" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
    }

    // Optional Numerals (default Arabic, Roman when 'roman')
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9.2' : '10.2'}" font-weight="700" fill="${colors.numbers}" stroke="#020206" stroke-width="1.3" paint-order="stroke">${txt}</text>`;
      }
    }

    // Gravitationally Lensed Background Starfield
    const stars: ReadonlyArray<[number, number, number]> = [
      [44, 70, 0.8], [68, 46, 0.9], [96, 36, 0.6], [208, 38, 0.8],
      [246, 66, 0.9], [260, 114, 0.7], [38, 126, 0.6], [42, 194, 0.8],
      [70, 232, 0.9], [234, 224, 0.8], [254, 184, 0.6], [194, 256, 0.7]
    ];
    let starfield = '';
    for (const [sx, sy, sr] of stars) {
      starfield += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#e2e8f0" opacity="0.72"/>`;
    }

    const labelText = options.label || 'EVENT HORIZON ACCRETION';

    return `
      <defs>
        <clipPath id="black_hole_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="black_hole_plasma_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="black_hole_soft_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="7.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="black_hole_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
        <linearGradient id="black_hole_tungsten" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="28%" stop-color="#334155"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="85%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <radialGradient id="black_hole_void" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#170c26"/>
          <stop offset="55%" stop-color="#06040d"/>
          <stop offset="100%" stop-color="#010104"/>
        </radialGradient>
        <radialGradient id="black_hole_photon_halo" cx="50%" cy="50%" r="50%">
          <stop offset="65%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="78%" stop-color="#fde047" stop-opacity="0.9"/>
          <stop offset="88%" stop-color="#ea580c" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#4c1d95" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="black_hole_doppler_disk" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.15"/>
          <stop offset="14%" stop-color="#fffbeb"/>
          <stop offset="28%" stop-color="#fde047"/>
          <stop offset="48%" stop-color="#f97316"/>
          <stop offset="72%" stop-color="#dc2626"/>
          <stop offset="88%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#4c1d95" stop-opacity="0.15"/>
        </linearGradient>
        <linearGradient id="black_hole_lensing_arch" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="32%" stop-color="#fbbf24"/>
          <stop offset="68%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9333ea"/>
        </linearGradient>
      </defs>

      <!-- Gunmetal Tungsten Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#black_hole_tungsten)" stroke="#020617" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <g class="spacetime-arcs">${curvatureArcs}</g>

      <!-- Clipped Relativistic Event Horizon & Lensing Accretion Scene -->
      <g clip-path="url(#black_hole_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#black_hole_void)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>
        ${starfield}

        <!-- Subtle Spacetime Curvature Geodesic Rings -->
        <circle cx="150" cy="150" r="88" fill="none" stroke="#6366f1" stroke-width="0.45" stroke-dasharray="2 5" opacity="0.28"/>
        <circle cx="150" cy="150" r="66" fill="none" stroke="#f97316" stroke-width="0.45" stroke-dasharray="3 4" opacity="0.25"/>

        <!-- Tilted Relativistic Singularity System (-14 deg) -->
        <g transform="rotate(-14 150 150)">
          <!-- Soft Outer Relativistic Plasma Corona -->
          <ellipse cx="150" cy="150" rx="108" ry="28" fill="#ea580c" opacity="0.16" filter="url(#black_hole_soft_glow)"/>
          <circle cx="150" cy="150" r="52" fill="url(#black_hole_photon_halo)" filter="url(#black_hole_plasma_glow)"/>

          <!-- Warped Upper & Lower Gravitational-Lensing Halo Arches (Behind Shadow) -->
          <g filter="url(#black_hole_plasma_glow)">
            <!-- Upper lensed disk arch -->
            <path d="M 96 150 A 54 52 0 0 1 204 150 L 185 150 A 35 34 0 0 0 115 150 Z" fill="url(#black_hole_lensing_arch)" opacity="0.88"/>
            <path d="M 103 150 A 47 45 0 0 1 197 150" fill="none" stroke="#fffbeb" stroke-width="1.3" opacity="0.72"/>
            <!-- Lower lensed secondary arch -->
            <path d="M 106 150 A 44 41 0 0 0 194 150 L 183 150 A 33 32 0 0 1 117 150 Z" fill="url(#black_hole_lensing_arch)" opacity="0.68"/>
          </g>

          <!-- Back Outer Accretion Disk Wings -->
          <path d="${diskHalfBand(108, 17, 46, 8, false)}" fill="url(#black_hole_doppler_disk)" opacity="0.58"/>

          <!-- Pitch-Black Singularity Shadow Sphere & Glowing Gold-Amber Photon Ring -->
          <circle cx="150" cy="150" r="34.5" fill="none" stroke="#fbbf24" stroke-width="3.0" filter="url(#black_hole_plasma_glow)" opacity="0.92"/>
          <circle cx="150" cy="150" r="33.2" fill="#000000"/>
          <circle cx="150" cy="150" r="33.8" fill="none" stroke="#fef08a" stroke-width="1.3"/>
          <circle cx="150" cy="150" r="33.2" fill="none" stroke="#ffffff" stroke-width="0.65" opacity="0.85"/>

          <!-- Foreground Doppler-Beamed Plasma Accretion Disk Cutting Over Equator -->
          <path d="${diskHalfBand(112, 22, 32.5, 6.2, true)}" fill="url(#black_hole_doppler_disk)" opacity="0.94" filter="url(#black_hole_plasma_glow)"/>
          <path d="${diskHalfBand(98, 17.5, 33.5, 6.5, true)}" fill="url(#black_hole_doppler_disk)" opacity="0.92"/>

          <!-- Glowing Relativistic Orbital Plasma Streaks -->
          <path d="M 46 150 A 104 19.5 0 0 0 248 154" fill="none" stroke="#fef08a" stroke-width="1.1" stroke-dasharray="28 14 16 22" opacity="0.82"/>
          <path d="M 56 151 A 94 15.5 0 0 0 232 153" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="18 24 22 18" opacity="0.78"/>
          <path d="M 164 155 A 74 12.5 0 0 0 242 151" fill="none" stroke="#c084fc" stroke-width="1.1" stroke-dasharray="16 10" opacity="0.75"/>
        </g>

        <circle cx="150" cy="150" r="118" fill="none" stroke="#010104" stroke-width="18" opacity="0.34"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Relativistic Observatory Plaque -->
      <rect x="76" y="219" width="148" height="14.5" rx="7.25" fill="#06040d" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="0.85"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="${colors.numbers}" letter-spacing="1.0">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Relativistic Needle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#black_hole_shadow)">
        <polygon points="150,72 153.5,144 150,158 146.5,144" fill="${colors.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="150" y1="80" x2="150" y2="128" stroke="${colors.accent}" stroke-width="1.5" stroke-linecap="round"/>
      </g>

      <!-- Relativistic Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#black_hole_shadow)">
        <polygon points="150,36 152.8,145 150,159 147.2,145" fill="${colors.minuteHand}" stroke="#020617" stroke-width="0.8"/>
        <line x1="150" y1="44" x2="150" y2="132" stroke="${colors.accent}" stroke-width="1.2" stroke-linecap="round"/>
      </g>

      ${showSeconds ? `
      <!-- Event Horizon Laser Second Needle -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="23" stroke="${colors.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="150" cy="171" r="4.5" fill="#000000" stroke="${colors.secondHand}" stroke-width="1.4"/>
        <circle cx="150" cy="30" r="1.8" fill="#fffbeb"/>
      </g>
      ` : ''}

      <!-- Singularity Event-Horizon Center Boss -->
      <circle cx="150" cy="150" r="7.5" fill="#000000" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.accent}"/>
    `;
  }
};
