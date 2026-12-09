import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const tactical_radarTheme: ClockThemeRenderer = {
  name: 'tactical_radar',
  description: 'Spec-Ops Night Vision thermal radar dial with sweeping phosphor sonar wedge, mil-dot ballistic rangefinder ladder, target blips, and NVG reticle hands',
  defaultColors: {
    face: '#061a0e',
    dialBorder: '#4ade80',
    hourTicks: '#86efac',
    minuteTicks: '#22c55e',
    numbers: '#bbf7d0',
    hourHand: '#bbf7d0',
    minuteHand: '#4ade80',
    secondHand: '#f59e0b',
    accent: '#22c55e',
    centerCap: '#f59e0b',
    subdialBg: '#030f08'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="14" x2="150" y2="23" stroke="${colors.hourTicks}" stroke-width="2" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="19.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}">${txt}</text>`;
      }
    }

    // Mil-dot rangefinder dots along X & Y crosshairs
    let milDots = '';
    for (const offset of [-75, -55, -35, 35, 55, 75]) {
      milDots += `<circle cx="${150 + offset}" cy="150" r="1.4" fill="${colors.hourTicks}" opacity="0.75"/>`;
      milDots += `<circle cx="150" cy="${150 + offset}" r="1.4" fill="${colors.hourTicks}" opacity="0.75"/>`;
    }

    const labelText = options.label || 'NVG-4 · BRAVO ZERO';

    return `
      <defs>
        <clipPath id="tactical_radar_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="tactical_radar_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="tactical_radar_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="tactical_radar_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="tactical_radar_sweep_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4ade80" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#061a0e" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Knotted Matte Titanium Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#tactical_radar_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.1"/>

      <g clip-path="url(#tactical_radar_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Concentric NVG Range Rings -->
        <circle cx="150" cy="150" r="96" fill="none" stroke="${colors.accent}" stroke-width="0.8" opacity="0.4"/>
        <circle cx="150" cy="150" r="66" fill="none" stroke="${colors.accent}" stroke-width="0.8" opacity="0.45"/>
        <circle cx="150" cy="150" r="34" fill="none" stroke="${colors.accent}" stroke-width="0.8" opacity="0.55"/>

        <!-- Crosshair Axis & Ballistic Mil-Dots -->
        <line x1="40" y1="150" x2="260" y2="150" stroke="${colors.accent}" stroke-width="0.6" opacity="0.4"/>
        <line x1="150" y1="40" x2="150" y2="260" stroke="${colors.accent}" stroke-width="0.6" opacity="0.4"/>
        ${milDots}

        <!-- Live Rotating Radar Sweep Cone Sector following Second Hand -->
        <g transform="rotate(${time.secondAngle} 150 150)">
          <path d="M 150 150 L 150 42 A 108 108 0 0 0 88 64 Z" fill="url(#tactical_radar_sweep_grad)"/>
        </g>

        <!-- Thermal Amber Hostile Target Pings -->
        <g filter="url(#tactical_radar_glow)">
          <circle cx="188" cy="108" r="3.5" fill="#f59e0b"/>
          <circle cx="188" cy="108" r="7" fill="none" stroke="#f59e0b" stroke-width="0.8" opacity="0.7"/>
          <circle cx="108" cy="184" r="3" fill="#ef4444"/>
          <circle cx="114" cy="102" r="2.6" fill="#4ade80"/>
        </g>

        <!-- Quad-Tube NVG Corner Framing Shadows -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#020a04" stroke-width="20" opacity="0.45"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#030f08" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#bbf7d0" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Tactical NVG Crosshair Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#tactical_radar_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#061a0e" stroke-width="1.2"/>
      </g>

      <!-- Precision Rangefinder Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#tactical_radar_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#020617" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Radar Sweep Beam Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#020617" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.2" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Thermal Target Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#030f08" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
