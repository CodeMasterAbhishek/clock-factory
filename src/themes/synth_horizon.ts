import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const synth_horizonTheme: ClockThemeRenderer = {
  name: 'synth_horizon',
  description: 'Neon Grid Horizon 1984 retro-futuristic 80s sunset with horizontally sliced magenta-amber sun, wireframe mountains, converging cyan-magenta perspective grid floor, and chrome prism-laser hands',
  defaultColors: {
    face: '#120428',
    dialBorder: '#ec4899',
    hourTicks: '#22d3ee',
    minuteTicks: '#f472b6',
    numbers: '#fde047',
    hourHand: '#f8fafc',
    minuteHand: '#22d3ee',
    secondHand: '#ec4899',
    accent: '#22d3ee',
    centerCap: '#f43f5e',
    subdialBg: '#1a0633',
    glow: '#ec4899',
    shadow: '#090114'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Ticks around Brushed Chrome & Neon Ring
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,17.5 147.8,25.5 152.2,25.5" fill="${colors.hourTicks}" stroke="#090114" stroke-width="0.4" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="19" x2="150" y2="24" stroke="${colors.minuteTicks}" stroke-width="1.1" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 111 * Math.cos(rad);
        const ry = 150 + 111 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#120428" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Starry Violet-Navy Sky Stars
    const starCoords = [
      [78, 56, 1.1], [104, 44, 0.9], [132, 38, 1.3], [166, 40, 1.0], [198, 49, 1.2],
      [224, 66, 0.9], [66, 78, 1.0], [92, 82, 0.8], [208, 84, 1.1], [236, 94, 0.85],
      [56, 102, 1.2], [116, 62, 0.75], [184, 64, 0.8], [148, 52, 1.4]
    ];
    let stars = '';
    for (let s = 0; s < starCoords.length; s++) {
      const [sx, sy, sr] = starCoords[s];
      stars += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#f8fafc" opacity="${s % 3 === 0 ? '0.9' : '0.55'}"/>`;
      if (s % 4 === 0) {
        stars += `<path d="M ${sx - 3.5} ${sy} H ${sx + 3.5} M ${sx} ${sy - 3.5} V ${sy + 3.5}" stroke="${colors.accent}" stroke-width="0.6" opacity="0.8"/>`;
      }
    }

    // Horizontal Sun Scan-Slice Cutout Bands (revealing sky behind lower sun)
    const sliceBands = [
      { y: 118, h: 1.6 },
      { y: 126, h: 2.2 },
      { y: 134, h: 2.9 },
      { y: 142, h: 3.6 },
      { y: 150, h: 4.5 }
    ];
    let sunSlices = '';
    for (const b of sliceBands) {
      sunSlices += `<rect x="95" y="${b.y}" width="110" height="${b.h}" fill="url(#synth_horizon_sky_grad)"/>`;
    }

    // Converging Perspective Grid Floor (y=158..275) with Vanishing Point at (150, 158)
    let perspectiveRays = '';
    const floorTargets = [-160, -90, -35, 10, 48, 82, 116, 150, 184, 218, 252, 290, 335, 390, 460];
    for (let i = 0; i < floorTargets.length; i++) {
      const tx = floorTargets[i];
      const rayColor = i % 2 === 0 ? colors.accent : colors.dialBorder;
      perspectiveRays += `<line x1="150" y1="158" x2="${tx}" y2="277" stroke="${rayColor}" stroke-width="1" opacity="0.72"/>`;
    }

    const horizonRows = [161, 165, 171, 179, 190, 204, 222, 245, 272];
    let perspectiveRows = '';
    for (let r = 0; r < horizonRows.length; r++) {
      const ry = horizonRows[r];
      const rowColor = r % 2 === 0 ? colors.dialBorder : colors.accent;
      perspectiveRows += `<line x1="20" y1="${ry}" x2="280" y2="${ry}" stroke="${rowColor}" stroke-width="${(0.7 + r * 0.1).toFixed(2)}" opacity="${(0.55 + r * 0.04).toFixed(2)}"/>`;
    }

    const labelText = options.label || 'NEON HORIZON · 1984';

    return `
      <defs>
        <clipPath id="synth_horizon_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <clipPath id="synth_horizon_sun_clip">
          <circle cx="150" cy="126" r="46"/>
        </clipPath>
        <filter id="synth_horizon_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#05000d" flood-opacity="0.8"/>
        </filter>
        <filter id="synth_horizon_neon_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="synth_horizon_chrome_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="25%" stop-color="#64748b"/>
          <stop offset="50%" stop-color="#e2e8f0"/>
          <stop offset="75%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="synth_horizon_sky_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#070217"/>
          <stop offset="45%" stop-color="#1e053a"/>
          <stop offset="78%" stop-color="#581c87"/>
          <stop offset="100%" stop-color="#be185d"/>
        </linearGradient>
        <linearGradient id="synth_horizon_sun_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#fb923c"/>
          <stop offset="70%" stop-color="#f43f5e"/>
          <stop offset="100%" stop-color="#c026d3"/>
        </linearGradient>
        <linearGradient id="synth_horizon_floor_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2e0744"/>
          <stop offset="45%" stop-color="#130326"/>
          <stop offset="100%" stop-color="#060110"/>
        </linearGradient>
      </defs>

      <!-- Brushed Chrome & Neon Outer Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#synth_horizon_chrome_bezel)" stroke="#1e053a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.8"/>
      <circle cx="150" cy="150" r="131" fill="none" stroke="${colors.accent}" stroke-width="1" opacity="0.7"/>

      <!-- Clipped 1984 Synthwave Sunset & Grid Scene -->
      <g clip-path="url(#synth_horizon_dial_clip)">
        <!-- Violet-Navy Twilight Sky (y=20..158) -->
        <rect x="20" y="20" width="260" height="138" fill="url(#synth_horizon_sky_grad)"/>
        <rect x="20" y="20" width="260" height="138" fill="${colors.face}" opacity="0.22"/>
        ${stars}

        <!-- Sun Atmospheric Halo -->
        <circle cx="150" cy="126" r="60" fill="${colors.dialBorder}" opacity="0.24" filter="url(#synth_horizon_neon_glow)"/>

        <!-- Horizontally Sliced Retro Sun -->
        <g clip-path="url(#synth_horizon_sun_clip)">
          <rect x="100" y="76" width="100" height="100" fill="url(#synth_horizon_sun_grad)"/>
          ${sunSlices}
        </g>

        <!-- Jagged Purple Wireframe Mountain Silhouettes -->
        <polygon points="20,158 46,136 68,148 96,124 126,147 150,138 176,149 208,122 234,145 258,133 280,158" fill="#1b0536" stroke="#c026d3" stroke-width="1.1"/>
        <polyline points="46,136 52,158 68,148 96,124 88,158 96,124 114,158 126,147 150,138 144,158 208,122 198,158 208,122 222,158 258,133 252,158" fill="none" stroke="#e879f9" stroke-width="0.65" opacity="0.65"/>

        <!-- Converging Cyan-Magenta Perspective Grid Floor (y=158..275) -->
        <rect x="20" y="158" width="260" height="119" fill="url(#synth_horizon_floor_grad)"/>
        <rect x="20" y="158" width="260" height="119" fill="${colors.face}" opacity="0.2"/>
        ${perspectiveRays}
        ${perspectiveRows}

        <!-- Horizon Laser Glow Line -->
        <line x1="20" y1="158" x2="280" y2="158" stroke="${colors.accent}" stroke-width="2.2" filter="url(#synth_horizon_neon_glow)"/>
        <line x1="20" y1="158" x2="280" y2="158" stroke="#ffffff" stroke-width="0.8" opacity="0.9"/>

        <!-- Subtle Vignette Ring -->
        <circle cx="150" cy="150" r="120" fill="none" stroke="#070112" stroke-width="14" opacity="0.4"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Neon Cassette Label Plaque -->
      <rect x="82" y="216" width="136" height="16" rx="3" fill="#090114" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="1"/>
      <text x="150" y="227" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.3" font-weight="800" fill="${colors.accent}" letter-spacing="1.2">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Chrome Prism-Laser Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#synth_horizon_shadow)">
        <polygon points="150,74 143.5,146 150,155 156.5,146" fill="${colors.hourHand}" stroke="#090114" stroke-width="0.9"/>
        <polygon points="150,74 150,155 156.5,146" fill="#94a3b8" opacity="0.45"/>
        <line x1="150" y1="84" x2="150" y2="138" stroke="${colors.accent}" stroke-width="1.6"/>
      </g>

      <!-- Neon Prism-Laser Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#synth_horizon_shadow)">
        <polygon points="150,37 145,146 150,156 155,146" fill="${colors.minuteHand}" stroke="#090114" stroke-width="0.9"/>
        <polygon points="150,37 150,156 155,146" fill="#0e7490" opacity="0.4"/>
        <line x1="150" y1="47" x2="150" y2="140" stroke="#f8fafc" stroke-width="1.2"/>
      </g>

      ${showSeconds ? `
      <!-- Hot Laser Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="182" x2="150" y2="25" stroke="${colors.secondHand}" stroke-width="1.7" filter="url(#synth_horizon_neon_glow)"/>
        <polygon points="150,164 146.5,173 150,182 153.5,173" fill="${colors.secondHand}" stroke="#ffffff" stroke-width="0.6"/>
        <circle cx="150" cy="34" r="2.2" fill="#fde047"/>
      </g>
      ` : ''}

      <!-- Chrome & Neon Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#120428" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="3" fill="${colors.accent}"/>
    `;
  }
};
