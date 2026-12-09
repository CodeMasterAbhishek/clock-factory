import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const abandoned_asylumTheme: ClockThemeRenderer = {
  name: 'abandoned_asylum',
  description: 'Survival horror corridor clock lit by a diagonal tactical flashlight beam revealing tiled hallway, emergency red light, chalk tally marks, and rusted key hands',
  defaultColors: {
    face: '#090b0e',
    dialBorder: '#57534e',
    hourTicks: '#fef08a',
    minuteTicks: '#78716c',
    numbers: '#f5f5f4',
    hourHand: '#d6d3d1',
    minuteHand: '#fef9c3',
    secondHand: '#ef4444',
    accent: '#ef4444',
    centerCap: '#d6d3d1',
    subdialBg: '#1c1917'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="14.5" x2="150" y2="23" stroke="${colors.hourTicks}" stroke-width="2" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.55" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabic ? '10' : '9'}" font-weight="bold" fill="${colors.numbers}" stroke="#020304" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'WARD 07 · NO SIGNAL';

    return `
      <defs>
        <clipPath id="abandoned_asylum_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="abandoned_asylum_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="abandoned_asylum_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
        <linearGradient id="abandoned_asylum_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#57534e"/>
          <stop offset="50%" stop-color="#292524"/>
          <stop offset="100%" stop-color="#0c0a09"/>
        </linearGradient>
        <linearGradient id="abandoned_asylum_beam" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.85"/>
          <stop offset="45%" stop-color="#fef08a" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#090b0e" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Oxidized Rusted Iron Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#abandoned_asylum_bezel)" stroke="#050608" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#abandoned_asylum_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Dark Perspective Corridor Walls & Broken Ceiling Beams -->
        <polygon points="20,20 112,96 112,196 20,270" fill="#17191c" stroke="#27272a" stroke-width="0.9"/>
        <polygon points="280,20 188,96 188,196 280,270" fill="#17191c" stroke="#27272a" stroke-width="0.9"/>
        <rect x="112" y="96" width="76" height="100" fill="#0d0e11" stroke="#27272a" stroke-width="1"/>
        <!-- Half-Open Rust Corridor Steel Door -->
        <polygon points="130,188 130,114 156,118 156,184" fill="#292524" stroke="#57534e" stroke-width="0.8"/>

        <!-- Diagonal Sweeping Tactical Flashlight Cone Beam -->
        <polygon points="62,232 238,54 274,116 74,244" fill="url(#abandoned_asylum_beam)"/>

        <!-- Hanging Steel Chain & Flickering Red Exit Strobe inside Beam -->
        <line x1="168" y1="62" x2="168" y2="96" stroke="#78716c" stroke-width="1.5" stroke-dasharray="3 2"/>
        <rect x="158" y="82" width="18" height="8" rx="1" fill="#7f1d1d" stroke="#ef4444" stroke-width="0.8" filter="url(#abandoned_asylum_glow)"/>
        <circle cx="167" cy="86" r="2.2" fill="#fca5a5"/>

        <!-- Cryptic Chalk Tally Marks Scratched on Wall (Five Tallies) -->
        <g stroke="#e7e5e4" stroke-width="1.2" opacity="0.55" stroke-linecap="round">
          <line x1="88" y1="154" x2="88" y2="168"/>
          <line x1="93" y1="154" x2="93" y2="168"/>
          <line x1="98" y1="154" x2="98" y2="168"/>
          <line x1="103" y1="154" x2="103" y2="168"/>
          <line x1="85" y1="165" x2="106" y2="157"/>
        </g>

        <!-- Heavy Shadows Darkness Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#000000" stroke-width="22" opacity="0.55"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="84" y="218" width="132" height="14" rx="2" fill="#090b0e" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fca5a5" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Rusted Iron Crowbar Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#abandoned_asylum_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#1c1917" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#7f1d1d" stroke-width="1.2"/>
      </g>

      <!-- Tactical Flashlight Beam Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#abandoned_asylum_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#1c1917" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Emergency Alert Pulse Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#090b0e" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Tarnished Keyhole Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#1c1917" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.accent}"/>
    `;
  }
};
