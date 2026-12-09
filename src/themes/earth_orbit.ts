import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const earth_orbitTheme: ClockThemeRenderer = {
  name: 'earth_orbit',
  description: 'Orbital Blue Marble Earth viewed from low-Earth orbit with cyan atmospheric rim glow, cyclone cloud bands, golden satellite telemetry orbit, and titanium aerospace bezel',
  defaultColors: {
    face: '#071429',
    dialBorder: '#38bdf8',
    hourTicks: '#e0f2fe',
    minuteTicks: '#64748b',
    numbers: '#f0f9ff',
    hourHand: '#f1f5f9',
    minuteHand: '#e2e8f0',
    secondHand: '#fbbf24',
    accent: '#38bdf8',
    centerCap: '#fbbf24',
    subdialBg: '#040b18'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Precision Titanium Aerospace Telemetry Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.8" y="15" width="2.4" height="9" rx="0.8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="21.5" stroke="${colors.minuteTicks}" stroke-width="0.95" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals (default Arabic, Roman when 'roman')
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 113 * Math.cos(rad);
        const ry = 150 + 113 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="700" fill="${colors.numbers}" stroke="#030916" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Crisp Starry Space Backdrop Coordinates
    const stars: ReadonlyArray<[number, number, number]> = [
      [44, 72, 0.9], [66, 48, 0.7], [88, 36, 1.0], [218, 42, 0.8],
      [244, 68, 1.0], [258, 108, 0.7], [38, 132, 0.6], [42, 188, 0.8],
      [64, 224, 1.0], [238, 220, 0.9], [258, 184, 0.7], [198, 256, 0.8],
      [104, 254, 0.7], [156, 34, 0.7], [228, 152, 0.6], [70, 148, 0.6]
    ];
    let starMarkup = '';
    for (const [sx, sy, sr] of stars) {
      starMarkup += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#e0f2fe" opacity="0.82"/>`;
    }

    const labelText = options.label || 'ORBITAL BLUE MARBLE';

    return `
      <defs>
        <clipPath id="earth_orbit_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <clipPath id="earth_orbit_globe_clip">
          <circle cx="150" cy="150" r="76"/>
        </clipPath>
        <filter id="earth_orbit_atmo_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.8" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="earth_orbit_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="earth_orbit_titanium" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="30%" stop-color="#64748b"/>
          <stop offset="65%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <radialGradient id="earth_orbit_space" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#0b1a36"/>
          <stop offset="65%" stop-color="#040a18"/>
          <stop offset="100%" stop-color="#02050d"/>
        </radialGradient>
        <radialGradient id="earth_orbit_ocean" cx="36%" cy="34%" r="68%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="38%" stop-color="#0284c7"/>
          <stop offset="72%" stop-color="#1e40af"/>
          <stop offset="100%" stop-color="#0b1736"/>
        </radialGradient>
        <radialGradient id="earth_orbit_rim_halo" cx="50%" cy="50%" r="54%">
          <stop offset="70%" stop-color="#22d3ee" stop-opacity="0.72"/>
          <stop offset="86%" stop-color="#38bdf8" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="earth_orbit_land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="55%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>
        <radialGradient id="earth_orbit_terminator" cx="32%" cy="30%" r="74%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
          <stop offset="56%" stop-color="#020617" stop-opacity="0"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="0.62"/>
        </radialGradient>
      </defs>

      <!-- Brushed Titanium Aerospace Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#earth_orbit_titanium)" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="134" fill="none" stroke="${colors.accent}" stroke-width="0.6" stroke-dasharray="1.5 3.5" opacity="0.5"/>

      <!-- Clipped Orbital Space & Earth Globe Scene -->
      <g clip-path="url(#earth_orbit_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#earth_orbit_space)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>
        ${starMarkup}

        <!-- Back Half of Orbiting Telemetry Ring Path -->
        <g transform="rotate(-24 150 150)">
          <path d="M 46 150 A 104 40 0 0 1 254 150" fill="none" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>
        </g>

        <!-- Iridescent Cyan Atmospheric Horizon Rim Glow -->
        <circle cx="150" cy="150" r="85" fill="url(#earth_orbit_rim_halo)" filter="url(#earth_orbit_atmo_glow)"/>
        <circle cx="150" cy="150" r="76" fill="url(#earth_orbit_ocean)"/>

        <!-- Earth Continents, Polar Ice & Cloud Systems -->
        <g clip-path="url(#earth_orbit_globe_clip)">
          <!-- Orbital Lat/Lon Graticule -->
          <ellipse cx="150" cy="150" rx="76" ry="22" fill="none" stroke="#bae6fd" stroke-width="0.45" opacity="0.16"/>
          <ellipse cx="150" cy="150" rx="34" ry="76" fill="none" stroke="#bae6fd" stroke-width="0.45" opacity="0.16"/>

          <!-- Greenland & Arctic Ice Cap -->
          <path d="M 118 74 Q 150 84 184 74 L 184 82 Q 148 92 116 82 Z" fill="#e0f2fe" opacity="0.88"/>

          <!-- North & Central America Silhouette -->
          <path d="M 78 104 C 94 94, 114 96, 124 108 C 128 118, 116 128, 108 134 C 102 140, 106 146, 114 152 L 106 158 C 92 150, 80 134, 76 118 Z" fill="url(#earth_orbit_land)" opacity="0.9"/>

          <!-- South America Silhouette -->
          <path d="M 114 156 C 128 156, 144 166, 144 182 C 142 198, 126 218, 114 222 C 108 214, 108 188, 110 170 Z" fill="url(#earth_orbit_land)" opacity="0.9"/>

          <!-- Europe & Africa-Atlantic Rim -->
          <path d="M 182 96 C 198 92, 214 102, 218 116 C 210 124, 194 126, 184 122 C 176 116, 176 102, 182 96 Z" fill="#22c55e" opacity="0.85"/>
          <path d="M 176 128 C 196 124, 220 132, 224 152 C 222 174, 206 202, 192 208 C 184 198, 184 176, 178 162 C 166 154, 166 136, 176 128 Z" fill="url(#earth_orbit_land)" opacity="0.92"/>
          <!-- Saharan Golden Dust Wash -->
          <ellipse cx="196" cy="142" rx="16" ry="8" fill="#eab308" opacity="0.45"/>

          <!-- Swirling Tropical Cyclone & Trade-Wind Cloud Bands -->
          <path d="M 88 122 Q 134 114 190 124" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.42"/>
          <path d="M 98 184 Q 148 176 204 188" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.38"/>
          <path d="M 118 98 Q 162 94 202 104" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" opacity="0.35"/>
          <!-- Swirling Tropical Cyclone Spiral over Atlantic -->
          <g transform="translate(148, 144)">
            <circle cx="0" cy="0" r="2.2" fill="#e0f2fe" opacity="0.8"/>
            <path d="M -2 -2 C 5 -9, 14 -4, 12 4 M 2 2 C -5 9, -14 4, -12 -4" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
            <path d="M -8 -8 C 4 -15, 19 -6, 16 9" fill="none" stroke="#f1f5f9" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>
          </g>

          <!-- Day/Night Terminator Shading -->
          <circle cx="150" cy="150" r="76" fill="url(#earth_orbit_terminator)"/>
        </g>

        <!-- Crisp Iridescent Cyan Rim Highlight -->
        <circle cx="150" cy="150" r="76" fill="none" stroke="#67e8f9" stroke-width="1.6" opacity="0.88"/>

        <!-- Front Half of Golden Telemetry Orbit & Micro-Satellite Icon -->
        <g transform="rotate(-24 150 150)">
          <path d="M 46 150 A 104 40 0 0 0 254 150" fill="none" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 3" opacity="0.92"/>
          <g transform="translate(212, 178) rotate(18)">
            <!-- Golden Telemetry Satellite Micro-Icon -->
            <rect x="-11" y="-2.5" width="7" height="5" fill="#fbbf24" stroke="#78350f" stroke-width="0.5"/>
            <rect x="4" y="-2.5" width="7" height="5" fill="#fbbf24" stroke="#78350f" stroke-width="0.5"/>
            <rect x="-2.5" y="-3.5" width="5" height="7" rx="1" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.5"/>
            <circle cx="0" cy="0" r="1.1" fill="#38bdf8"/>
          </g>
        </g>

        <circle cx="150" cy="150" r="118" fill="none" stroke="#020617" stroke-width="18" opacity="0.34"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Orbital Telemetry Label Plaque -->
      <rect x="82" y="219" width="136" height="14.5" rx="7.25" fill="#040c1a" fill-opacity="0.86" stroke="${colors.dialBorder}" stroke-width="0.85"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.9" font-weight="700" fill="${colors.numbers}" letter-spacing="1.0">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Aerospace Orbital-Needle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#earth_orbit_shadow)">
        <polygon points="150,74 154,144 150,154 146,144" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.85"/>
        <line x1="150" y1="84" x2="150" y2="128" stroke="${colors.accent}" stroke-width="1.5" stroke-linecap="round"/>
      </g>

      <!-- Aerospace Orbital-Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#earth_orbit_shadow)">
        <polygon points="150,38 153.2,146 150,155 146.8,146" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="132" stroke="${colors.accent}" stroke-width="1.3" stroke-linecap="round"/>
      </g>

      ${showSeconds ? `
      <!-- Telemetry Orbit Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="25" stroke="${colors.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="150" cy="171" r="4.5" fill="none" stroke="${colors.secondHand}" stroke-width="1.3"/>
        <circle cx="150" cy="34" r="2.2" fill="${colors.accent}" stroke="${colors.secondHand}" stroke-width="0.9"/>
      </g>
      ` : ''}

      <!-- Titanium Telemetry Center Hub -->
      <circle cx="150" cy="150" r="7" fill="#081326" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.accent}"/>
    `;
  }
};
