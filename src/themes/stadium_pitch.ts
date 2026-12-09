import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const stadium_pitchTheme: ClockThemeRenderer = {
  name: 'stadium_pitch',
  description: 'Night Floodlight Championship Pitch with mowed alternating emerald grass bands, crisp chalk lines, corner floodlight halos, and scoreboard hands',
  defaultColors: {
    face: '#14532d',
    dialBorder: '#e2e8f0',
    hourTicks: '#ffffff',
    minuteTicks: '#bef264',
    numbers: '#ffffff',
    hourHand: '#ffffff',
    minuteHand: '#bef264',
    secondHand: '#f97316',
    accent: '#22c55e',
    centerCap: '#ffffff',
    subdialBg: '#0f172a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Precision stadium track ticks & 5-minute match intervals
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="13" width="3" height="9" rx="1" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="15" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.85" opacity="0.7" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '9.5' : '11'}" font-weight="800" fill="${colors.numbers}" stroke="#052e16" stroke-width="1.5" paint-order="stroke">${txt}</text>`;
      }
    }

    // Mowed alternating emerald/lime stadium turf stripes across pitch
    let mowedStripes = '';
    for (let i = 0; i < 12; i++) {
      const y = 30 + i * 20;
      const shade = i % 2 === 0 ? '#166534' : '#15803d';
      mowedStripes += `<rect x="20" y="${y}" width="260" height="20" fill="${shade}" opacity="0.9"/>`;
    }

    const labelText = options.label || 'CHAMPIONSHIP PITCH · 90M';

    return `
      <defs>
        <clipPath id="stadium_pitch_dial_clip">
          <circle cx="150" cy="150" r="128"/>
        </clipPath>
        <filter id="stadium_pitch_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="8" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="stadium_pitch_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.6"/>
        </filter>
        <linearGradient id="stadium_pitch_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="40%" stop-color="#1e293b"/>
          <stop offset="75%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <radialGradient id="stadium_pitch_flood" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#166534" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Brushed Dark-Aluminum Arena Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#stadium_pitch_bezel)" stroke="#020617" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="#0f172a" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <!-- Clipped Top-Down Championship Turf -->
      <g clip-path="url(#stadium_pitch_dial_clip)">
        ${mowedStripes}
        <!-- Face Color Overlay Customization Wash -->
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.28"/>

        <!-- Crisp White Chalk Stadium Pitch Markings -->
        <g stroke="#ffffff" stroke-width="1.6" fill="none" opacity="0.9">
          <!-- Outer Touchline & Goal Lines -->
          <rect x="66" y="42" width="168" height="216"/>
          <!-- Halfway Line & Center Circle -->
          <line x1="66" y1="150" x2="234" y2="150"/>
          <circle cx="150" cy="150" r="34"/>
          <circle cx="150" cy="150" r="2.8" fill="#ffffff"/>
          <!-- Top Penalty Box & 6-Yard Goal Area -->
          <rect x="104" y="42" width="92" height="34"/>
          <rect x="128" y="42" width="44" height="14"/>
          <path d="M 134 76 A 20 20 0 0 0 166 76"/>
          <!-- Bottom Penalty Box & 6-Yard Goal Area -->
          <rect x="104" y="224" width="92" height="34"/>
          <rect x="128" y="244" width="44" height="14"/>
          <path d="M 134 224 A 20 20 0 0 1 166 224"/>
          <!-- Corner Flag Arcs -->
          <path d="M 66 50 A 8 8 0 0 0 74 42"/>
          <path d="M 226 42 A 8 8 0 0 0 234 50"/>
          <path d="M 66 250 A 8 8 0 0 1 74 258"/>
          <path d="M 226 258 A 8 8 0 0 1 234 250"/>
        </g>

        <!-- Four Night Floodlight Halos at Stadium Corners -->
        <circle cx="52" cy="52" r="48" fill="url(#stadium_pitch_flood)" filter="url(#stadium_pitch_glow)"/>
        <circle cx="248" cy="52" r="48" fill="url(#stadium_pitch_flood)" filter="url(#stadium_pitch_glow)"/>
        <circle cx="52" cy="248" r="48" fill="url(#stadium_pitch_flood)" filter="url(#stadium_pitch_glow)"/>
        <circle cx="248" cy="248" r="48" fill="url(#stadium_pitch_flood)" filter="url(#stadium_pitch_glow)"/>
      </g>

      <circle cx="150" cy="150" r="128" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Broadcast Scoreboard Plaque -->
      <rect x="86" y="196" width="128" height="15" rx="3" fill="#0f172a" fill-opacity="0.9" stroke="${colors.accent}" stroke-width="0.9"/>
      <text x="150" y="206.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="#f8fafc" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- High-Contrast Stadium Baton Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#stadium_pitch_shadow)">
        <rect x="145.5" y="78" width="9" height="72" rx="3.5" fill="${colors.hourHand}" stroke="#052e16" stroke-width="0.9"/>
        <rect x="148" y="84" width="4" height="36" rx="1.5" fill="${colors.accent}"/>
      </g>

      <!-- Luminous Pitch Line Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#stadium_pitch_shadow)">
        <rect x="146.8" y="42" width="6.4" height="108" rx="3" fill="${colors.minuteHand}" stroke="#052e16" stroke-width="0.9"/>
        <line x1="150" y1="50" x2="150" y2="122" stroke="#ffffff" stroke-width="1.2"/>
      </g>

      ${showSeconds ? `
      <!-- Match Whistle Orange Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="150" cy="172" r="4.2" fill="${colors.secondHand}" stroke="#ffffff" stroke-width="0.8"/>
      </g>
      ` : ''}

      <!-- Classic Match Ball Center Hub -->
      <circle cx="150" cy="150" r="7.2" fill="#0f172a" stroke="${colors.centerCap}" stroke-width="2"/>
      <polygon points="150,146.5 153.2,148.8 152,152.6 148,152.6 146.8,148.8" fill="${colors.centerCap}"/>
    `;
  }
};
