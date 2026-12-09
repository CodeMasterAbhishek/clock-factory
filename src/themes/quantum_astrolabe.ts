import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const quantum_astrolabeTheme: ClockThemeRenderer = {
  name: 'quantum_astrolabe',
  description: 'Quantum Astrolabe Matrix fusion of ancient brass celestial mechanics and futuristic hologram with tilted cyan & gold orbital ellipses, ecliptic degree rings, Lissajous harmonic intersection nodes, sapphire nebula backdrop, and astrolabe pointer hands',
  defaultColors: {
    face: '#06102b',
    dialBorder: '#fbbf24',
    hourTicks: '#fde68a',
    minuteTicks: '#38bdf8',
    numbers: '#fef3c7',
    hourHand: '#fbbf24',
    minuteHand: '#fde68a',
    secondHand: '#22d3ee',
    accent: '#22d3ee',
    centerCap: '#fbbf24',
    subdialBg: '#09173b',
    glow: '#38bdf8',
    shadow: '#020617'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Engraved Brass Bezel Celestial Markers
    let bezelMarks = '';
    for (let i = 0; i < 24; i++) {
      const angle = i * 15;
      bezelMarks += `<line x1="150" y1="5" x2="150" y2="${i % 2 === 0 ? '11.5' : '9'}" stroke="#451a03" stroke-width="${i % 2 === 0 ? '1.3' : '0.8'}" transform="rotate(${angle} 150 150)"/>`;
    }

    // Engraved Vernier Scale Ticks (120 fine divisions + 60 min + 12 celestial diamond hour pips)
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 120; i++) {
        const angle = i * 3;
        if (i % 10 === 0) {
          ticks += `<polygon points="150,18 147.6,23 150,28 152.4,23" fill="${colors.hourTicks}" stroke="#451a03" stroke-width="0.5" transform="rotate(${angle} 150 150)"/>`;
        } else if (i % 2 === 0) {
          ticks += `<line x1="150" y1="19.5" x2="150" y2="25" stroke="${colors.minuteTicks}" stroke-width="0.95" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="21" x2="150" y2="24" stroke="${colors.hourTicks}" stroke-width="0.55" opacity="0.5" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals (supports Roman, Arabic, or default celestial)
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 111 * Math.cos(rad);
        const ry = 150 + 111 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9' : '10'}" font-weight="700" fill="${colors.numbers}" stroke="#06102b" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Deep Sapphire Nebula Starfield & Constellation Dust
    const stars = [
      [72, 68, 1.1], [94, 52, 0.8], [122, 46, 1.2], [184, 48, 1.0], [218, 70, 1.1],
      [62, 118, 0.9], [238, 122, 0.95], [76, 186, 1.0], [224, 190, 1.2], [116, 240, 0.85],
      [186, 238, 0.9], [108, 92, 0.75], [192, 94, 0.85], [134, 206, 0.8]
    ];
    let starfield = '';
    for (let s = 0; s < stars.length; s++) {
      const [sx, sy, sr] = stars[s];
      starfield += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#e0f2fe" opacity="${s % 2 === 0 ? '0.85' : '0.5'}"/>`;
    }

    // Geometric Lissajous Harmonic Curve (3:2 ratio) & Glowing Intersection Nodes
    let lissajousPts = '';
    const steps = 72;
    for (let k = 0; k <= steps; k++) {
      const t = (k / steps) * Math.PI * 2;
      const lx = 150 + 50 * Math.sin(3 * t + Math.PI / 4);
      const ly = 150 + 50 * Math.sin(2 * t);
      lissajousPts += `${lx.toFixed(1)},${ly.toFixed(1)} `;
    }
    const harmonicNodes = [
      [150, 150],
      [185.4, 150],
      [114.6, 150],
      [150, 185.4],
      [150, 114.6],
      [193.3, 125],
      [106.7, 175],
      [193.3, 175],
      [106.7, 125]
    ];
    let nodesMarkup = '';
    for (let n = 0; n < harmonicNodes.length; n++) {
      const [nx, ny] = harmonicNodes[n];
      const nodeFill = n % 2 === 0 ? colors.accent : colors.dialBorder;
      nodesMarkup += `<circle cx="${nx}" cy="${ny}" r="2.2" fill="${nodeFill}" filter="url(#quantum_astrolabe_glow)"/>`;
    }

    const labelText = options.label || 'QUANTUM ASTROLABE';

    return `
      <defs>
        <clipPath id="quantum_astrolabe_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="quantum_astrolabe_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#020617" flood-opacity="0.78"/>
        </filter>
        <filter id="quantum_astrolabe_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="quantum_astrolabe_brass_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="28%" stop-color="#d97706"/>
          <stop offset="56%" stop-color="#78350f"/>
          <stop offset="82%" stop-color="#fbbf24"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
        <radialGradient id="quantum_astrolabe_nebula_grad" cx="46%" cy="44%" r="58%">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="45%" stop-color="#0d1d4f"/>
          <stop offset="80%" stop-color="#06102b"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
      </defs>

      <!-- Antiqued Brass Astrolabe Outer Bezel & Throne Crown -->
      <circle cx="150" cy="150" r="148" fill="url(#quantum_astrolabe_brass_grad)" stroke="#2e1503" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="140" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <g class="bezel-divisions">${bezelMarks}</g>

      <!-- Clipped Sapphire Nebula & Celestial Matrix -->
      <g clip-path="url(#quantum_astrolabe_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#quantum_astrolabe_nebula_grad)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Sapphire Nebula Cloud Accents -->
        <ellipse cx="122" cy="118" rx="68" ry="42" fill="${colors.accent}" opacity="0.08" transform="rotate(-24 122 118)"/>
        <ellipse cx="182" cy="176" rx="64" ry="38" fill="${colors.dialBorder}" opacity="0.07" transform="rotate(32 182 176)"/>
        ${starfield}

        <!-- Ecliptic Degree Rings & Stereographic Projection Arcs -->
        <circle cx="150" cy="150" r="96" fill="none" stroke="${colors.dialBorder}" stroke-width="0.9" opacity="0.5"/>
        <circle cx="150" cy="136" r="68" fill="none" stroke="${colors.dialBorder}" stroke-width="1.1" stroke-dasharray="14 5" opacity="0.55"/>
        <circle cx="150" cy="150" r="72" fill="none" stroke="${colors.accent}" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.45"/>
        <circle cx="150" cy="150" r="44" fill="none" stroke="${colors.dialBorder}" stroke-width="0.85" opacity="0.6"/>

        <!-- Tilted Overlapping Cyan & Gold Orbital Ellipses -->
        <ellipse cx="150" cy="150" rx="94" ry="34" fill="none" stroke="${colors.accent}" stroke-width="1.2" opacity="0.72" transform="rotate(-35 150 150)"/>
        <ellipse cx="150" cy="150" rx="94" ry="34" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2" opacity="0.7" transform="rotate(25 150 150)"/>
        <ellipse cx="150" cy="150" rx="86" ry="26" fill="none" stroke="${colors.accent}" stroke-width="1" stroke-dasharray="10 5" opacity="0.62" transform="rotate(72 150 150)"/>
        <ellipse cx="150" cy="150" rx="86" ry="26" fill="none" stroke="${colors.dialBorder}" stroke-width="1" stroke-dasharray="8 6" opacity="0.58" transform="rotate(-78 150 150)"/>

        <!-- Lissajous Harmonic Matrix & Glowing Intersection Nodes -->
        <polyline points="${lissajousPts.trim()}" fill="none" stroke="${colors.accent}" stroke-width="0.95" opacity="0.55"/>
        <g class="harmonic-nodes">${nodesMarkup}</g>

        <!-- Deep Cosmos Vignette -->
        <circle cx="150" cy="150" r="120" fill="none" stroke="#020617" stroke-width="14" opacity="0.4"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Engraved Celestial Brass Label Cartouche -->
      <rect x="86" y="216" width="128" height="15" rx="7.5" fill="#06102b" fill-opacity="0.9" stroke="${colors.dialBorder}" stroke-width="0.95"/>
      <text x="150" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="${colors.numbers}" letter-spacing="1.2">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Celestial Astrolabe Alidade Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#quantum_astrolabe_shadow)">
        <path d="M 150 72 L 144.5 96 L 146.5 148 L 153.5 148 L 155.5 96 Z" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <circle cx="150" cy="108" r="6" fill="#06102b" stroke="${colors.hourHand}" stroke-width="1.6"/>
        <circle cx="150" cy="108" r="2.2" fill="${colors.accent}"/>
      </g>

      <!-- Gilded Astrolabe Star-Pointer Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#quantum_astrolabe_shadow)">
        <polygon points="150,36 146.2,146 150,156 153.8,146" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <line x1="150" y1="52" x2="150" y2="136" stroke="${colors.accent}" stroke-width="1.2"/>
        <polygon points="150,42 148,50 150,56 152,50" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Quantum Hologram Sweeping Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.4" filter="url(#quantum_astrolabe_glow)"/>
        <path d="M 145 170 A 6 6 0 1 0 155 170" fill="none" stroke="${colors.dialBorder}" stroke-width="1.4"/>
        <circle cx="150" cy="34" r="2" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Brass Astrolabe Horse-Pin Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#06102b" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.accent}"/>
    `;
  }
};
