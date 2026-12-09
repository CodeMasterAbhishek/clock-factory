import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const space_shmupTheme: ClockThemeRenderer = {
  name: 'space_shmup',
  description: 'Vertical bullet-hell arcade starfighter shmup clock with geometric plasma curtain orbits, boss dreadnought silhouette, delta starfighter, and wing-laser hands',
  defaultColors: {
    face: '#06081a',
    dialBorder: '#ec4899',
    hourTicks: '#22d3ee',
    minuteTicks: '#a855f7',
    numbers: '#f8fafc',
    hourHand: '#22d3ee',
    minuteHand: '#f8fafc',
    secondHand: '#f43f5e',
    accent: '#ec4899',
    centerCap: '#facc15',
    subdialBg: '#0f172a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,24 147.8,14 152.2,14" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<circle cx="150" cy="19" r="0.9" fill="${colors.minuteTicks}" opacity="0.7" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#06081a" stroke-width="1.2" paint-order="stroke">${txt}</text>`;
      }
    }

    // Concentric Spiraling Bullet-Hell Danmaku Rings (Magenta, Amber, Cyan)
    let danmaku = '';
    for (let i = 0; i < 18; i++) {
      const deg1 = i * 20;
      const rad1 = deg1 * (Math.PI / 180);
      const bx1 = 150 + 66 * Math.cos(rad1);
      const by1 = 150 + 66 * Math.sin(rad1);
      danmaku += `<circle cx="${bx1.toFixed(1)}" cy="${by1.toFixed(1)}" r="3.4" fill="#ffffff" stroke="${colors.accent}" stroke-width="1.6"/>`;

      const deg2 = deg1 + 10;
      const rad2 = deg2 * (Math.PI / 180);
      const bx2 = 150 + 46 * Math.cos(rad2);
      const by2 = 150 + 46 * Math.sin(rad2);
      danmaku += `<circle cx="${bx2.toFixed(1)}" cy="${by2.toFixed(1)}" r="2.6" fill="#fef08a" stroke="#f97316" stroke-width="1.3"/>`;
    }

    // Parallax Starfield Motion Streaks
    let starStreaks = '';
    const streakXs = [44, 62, 78, 96, 118, 182, 204, 222, 240, 256];
    for (let i = 0; i < streakXs.length; i++) {
      const sx = streakXs[i];
      const sy = 40 + ((i * 37) % 165);
      starStreaks += `<line x1="${sx}" y1="${sy}" x2="${sx}" y2="${sy + 14 + (i % 3) * 6}" stroke="#94a3b8" stroke-width="0.9" opacity="0.45"/>`;
    }

    const labelText = options.label || 'SHMUP · STAGE 05 BOSS';

    return `
      <defs>
        <clipPath id="space_shmup_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="space_shmup_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="space_shmup_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="space_shmup_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#be185d"/>
          <stop offset="45%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#0891b2"/>
        </linearGradient>
      </defs>

      <!-- Glossy Crimson & Cyan Coin-Op Shmup Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#space_shmup_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>

      <g clip-path="url(#space_shmup_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        ${starStreaks}

        <!-- Boss Mothership Dreadnought Descending from Upper Sector -->
        <g>
          <polygon points="94,76 120,62 180,62 206,76 194,92 150,104 106,92" fill="#312e81" stroke="#c084fc" stroke-width="1.2"/>
          <polygon points="126,68 174,68 164,88 136,88" fill="#1e1b4b" stroke="#22d3ee" stroke-width="0.9"/>
          <!-- Glowing Boss Core Cannon -->
          <circle cx="150" cy="92" r="6" fill="#f43f5e" filter="url(#space_shmup_glow)"/>
          <circle cx="150" cy="92" r="2.8" fill="#fef08a"/>
        </g>

        <!-- Glowing Twin Laser Beams from Player Fighter Upward -->
        <line x1="141" y1="194" x2="141" y2="104" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="10 6" opacity="0.7"/>
        <line x1="159" y1="194" x2="159" y2="104" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="10 6" opacity="0.7"/>

        <!-- Danmaku Geometric Bullet Spirals -->
        <g filter="url(#space_shmup_glow)">${danmaku}</g>

        <!-- Player Delta Starfighter at Lower Defense Line -->
        <g transform="translate(150, 206)">
          <polygon points="0,-16 -14,8 -5,4 0,10 5,4 14,8" fill="#e2e8f0" stroke="#22d3ee" stroke-width="1"/>
          <polygon points="0,-10 -3,2 3,2" fill="#f43f5e"/>
          <polygon points="-3,7 0,15 3,7" fill="#38bdf8"/>
        </g>

        <!-- Energy Shield Outer Orbit Ring -->
        <circle cx="150" cy="150" r="88" fill="none" stroke="${colors.hourTicks}" stroke-width="1" stroke-dasharray="16 8" opacity="0.5"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- High-Score Stage Badge -->
      <rect x="84" y="222" width="132" height="14" rx="7" fill="#06081a" fill-opacity="0.9" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="231.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#f8fafc" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Twin-Wing Starfighter Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#space_shmup_shadow)">
        <polygon points="150,74 143,108 146,144 154,144 157,108" fill="${colors.hourHand}" stroke="#06081a" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#ffffff" stroke-width="1.2"/>
      </g>

      <!-- Twin-Rail Plasma Laser Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#space_shmup_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#06081a" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="142" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      ${showSeconds ? `
      <!-- Danmaku Tracer Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="#ffffff" stroke="${colors.secondHand}" stroke-width="1.5"/>
        <polygon points="150,24 147.6,33 152.4,33" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Hitbox Reactor Core Center Pin -->
      <circle cx="150" cy="150" r="6.8" fill="#06081a" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
