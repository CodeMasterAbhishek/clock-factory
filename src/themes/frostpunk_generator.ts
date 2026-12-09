import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const frostpunk_generatorTheme: ClockThemeRenderer = {
  name: 'frostpunk_generator',
  description: 'Frozen wasteland Victorian coal-steam generator tower clock with glowing furnace grates, encroaching perimeter frost spikes, and valve-wrench hands',
  defaultColors: {
    face: '#0f1d2e',
    dialBorder: '#bae6fd',
    hourTicks: '#e0f2fe',
    minuteTicks: '#7dd3fc',
    numbers: '#ffffff',
    hourHand: '#fde68a',
    minuteHand: '#e0f2fe',
    secondHand: '#f97316',
    accent: '#f59e0b',
    centerCap: '#f97316',
    subdialBg: '#1e293b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="14" x2="150" y2="23" stroke="${colors.hourTicks}" stroke-width="2" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useRoman ? '9.5' : '10.5'}" font-weight="bold" fill="${colors.numbers}" stroke="#09121e" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    // Encroaching Glacial Ice Spikes Around Dial Perimeter
    let iceSpikes = '';
    for (let s = 0; s < 16; s++) {
      const deg = s * 22.5;
      iceSpikes += `<polygon points="150,48 145,22 155,22" fill="#e0f2fe" opacity="0.35" transform="rotate(${deg} 150 150)"/>`;
    }

    const labelText = options.label || 'OVERDRIVE · -40°C';

    return `
      <defs>
        <clipPath id="frostpunk_generator_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="frostpunk_generator_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="frostpunk_generator_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="frostpunk_generator_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="45%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
        <radialGradient id="frostpunk_generator_heat" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stop-color="#f97316" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#b45309" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#0f1d2e" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Ice-Crusted Brass Boiler Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#frostpunk_generator_bezel)" stroke="#09121e" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#frostpunk_generator_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        ${iceSpikes}
        <circle cx="150" cy="166" r="105" fill="url(#frostpunk_generator_heat)"/>

        <!-- Snow-Buried Crater City Rim -->
        <path d="M 20 198 Q 150 180 280 198 L 280 280 L 20 280 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>

        <!-- Colossal Steam Generator Core Tower -->
        <g>
          <!-- Chimney Stack Plume -->
          <path d="M 140 82 Q 134 58 148 42 Q 162 56 160 82 Z" fill="#f1f5f9" opacity="0.25"/>
          <!-- Main Boiler Tower -->
          <polygon points="122,196 130,82 170,82 178,196" fill="#292524" stroke="#78716c" stroke-width="1.2"/>
          <rect x="126" y="76" width="48" height="8" rx="1.5" fill="#78350f" stroke="#d97706" stroke-width="0.7"/>
          <!-- Molten Glowing Furnace Grates -->
          <g filter="url(#frostpunk_generator_glow)">
            <rect x="132" y="142" width="10" height="28" rx="2" fill="#f97316"/>
            <rect x="145" y="138" width="10" height="32" rx="2" fill="#fef08a"/>
            <rect x="158" y="142" width="10" height="28" rx="2" fill="#f97316"/>
          </g>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="84" y="218" width="132" height="14" rx="7" fill="#09121e" fill-opacity="0.92" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#e0f2fe" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Brass Steam Valve-Wrench Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#frostpunk_generator_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#92400e" stroke-width="1.2"/>
      </g>

      <!-- Glacial Icicle Lancet Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#frostpunk_generator_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#09121e" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Overdrive Ember Gauge Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#09121e" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Boiler Furnace Core Hub -->
      <circle cx="150" cy="150" r="7" fill="#292524" stroke="${colors.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
