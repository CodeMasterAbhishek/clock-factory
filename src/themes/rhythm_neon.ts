import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const rhythm_neonTheme: ClockThemeRenderer = {
  name: 'rhythm_neon',
  description: 'Neon rhythm arcade 4-lane highway clock with glowing cyan/magenta/amber/lime receptor rings, streaming diamond note gems, speakers, and drumstick hands',
  defaultColors: {
    face: '#09061a',
    dialBorder: '#c084fc',
    hourTicks: '#22d3ee',
    minuteTicks: '#f472b6',
    numbers: '#ffffff',
    hourHand: '#22d3ee',
    minuteHand: '#f472b6',
    secondHand: '#facc15',
    accent: '#a3e635',
    centerCap: '#facc15',
    subdialBg: '#1e1b4b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<circle cx="150" cy="18.5" r="2" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#09061a" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'PERFECT × 128 COMBO';

    return `
      <defs>
        <clipPath id="rhythm_neon_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="rhythm_neon_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="rhythm_neon_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="rhythm_neon_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22d3ee"/>
          <stop offset="50%" stop-color="#ec4899"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
      </defs>

      <!-- Glossy Neon-Spectrum Rhythm Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#rhythm_neon_bezel)" stroke="#05030e" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#rhythm_neon_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Equalizer Stage Speakers Left & Right -->
        <g opacity="0.65">
          <circle cx="62" cy="150" r="18" fill="#1e1b4b" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="62" cy="150" r="10" fill="#09061a" stroke="#ec4899" stroke-width="1.2"/>
          <circle cx="238" cy="150" r="18" fill="#1e1b4b" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="238" cy="150" r="10" fill="#09061a" stroke="#22d3ee" stroke-width="1.2"/>
        </g>

        <!-- Perspective 4-Lane Rhythm Highway -->
        <polygon points="122,52 178,52 214,218 86,218" fill="#130d2e" stroke="#a855f7" stroke-width="1.5"/>
        <!-- Highway Lane Dividers -->
        <g stroke="#6366f1" stroke-width="1" opacity="0.7">
          <line x1="136" y1="52" x2="118" y2="218"/>
          <line x1="150" y1="52" x2="150" y2="218"/>
          <line x1="164" y1="52" x2="182" y2="218"/>
        </g>

        <!-- Incoming Diamond Note Gems on Highway -->
        <g filter="url(#rhythm_neon_glow)">
          <polygon points="128,96 135,103 128,110 121,103" fill="#22d3ee" stroke="#ffffff" stroke-width="0.9"/>
          <polygon points="164,126 172,134 164,142 156,134" fill="#facc15" stroke="#ffffff" stroke-width="0.9"/>
          <polygon points="142,158 150,166 142,174 134,166" fill="#f472b6" stroke="#ffffff" stroke-width="0.9"/>
          <polygon points="180,174 189,183 180,192 171,183" fill="#a3e635" stroke="#ffffff" stroke-width="0.9"/>
        </g>

        <!-- 4 Bottom Strike Receptor Targets -->
        <g>
          <ellipse cx="102" cy="206" rx="10" ry="5" fill="#09061a" stroke="#22d3ee" stroke-width="2"/>
          <ellipse cx="134" cy="206" rx="10" ry="5" fill="#09061a" stroke="#f472b6" stroke-width="2"/>
          <ellipse cx="166" cy="206" rx="10" ry="5" fill="#09061a" stroke="#facc15" stroke-width="2"/>
          <ellipse cx="198" cy="206" rx="10" ry="5" fill="#09061a" stroke="#a3e635" stroke-width="2"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="82" y="222" width="136" height="14" rx="7" fill="#09061a" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="231.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="700" fill="#ffffff" letter-spacing="0.9">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Glowing Cyan Drumstick Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#rhythm_neon_shadow)">
        <polygon points="150,76 146,144 150,153 154,144" fill="${colors.hourHand}" stroke="#09061a" stroke-width="0.9"/>
        <circle cx="150" cy="78" r="4" fill="#ffffff"/>
      </g>

      <!-- Electric Pink Rhythm Guitar Neck Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#rhythm_neon_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#09061a" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Golden Beat-Metronome Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <polygon points="150,165 146,175 150,182 154,175" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Disco Vinyl Hub -->
      <circle cx="150" cy="150" r="7" fill="#1e1b4b" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="#ffffff"/>
    `;
  }
};
