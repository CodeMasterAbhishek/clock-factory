import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const cartridge_synthTheme: ClockThemeRenderer = {
  name: 'cartridge_synth',
  description: '16-bit chiptune FM-synth cartridge dial with gold-finger PCB connector pins, glowing spectrum equalizer bars, sine wave trace, and grip-rib bezel',
  defaultColors: {
    face: '#18181b',
    dialBorder: '#a855f7',
    hourTicks: '#e879f9',
    minuteTicks: '#a1a1aa',
    numbers: '#fafafa',
    hourHand: '#f8fafc',
    minuteHand: '#38bdf8',
    secondHand: '#facc15',
    accent: '#c084fc',
    centerCap: '#facc15',
    subdialBg: '#27272a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="15" width="3" height="8" rx="0.8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="21" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${useRoman ? '9' : '10'}" font-weight="800" fill="${colors.numbers}" stroke="#09090b" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    // Cartridge edge gold-finger PCB connector pins along bottom recess
    let pcbPins = '';
    for (let p = 0; p < 14; p++) {
      const px = 98 + p * 7.6;
      pcbPins += `<rect x="${px.toFixed(1)}" y="247" width="4.2" height="17" rx="0.8" fill="url(#cartridge_synth_gold)" stroke="#422006" stroke-width="0.4"/>`;
    }

    // Animated-looking EQ frequency bars responsive slightly to time.seconds
    const eqHeights = [4, 7, 10, 6, 12, 8, 5, 11, 7, 4];
    let eqBars = '';
    for (let b = 0; b < eqHeights.length; b++) {
      const shift = (time.seconds + b * 3) % 4;
      const h = eqHeights[b] + shift * 2;
      const bx = 102 + b * 9.8;
      const barColor = h > 11 ? '#f43f5e' : h > 8 ? '#facc15' : '#34d399';
      eqBars += `<rect x="${bx.toFixed(1)}" y="${(196 - h).toFixed(1)}" width="6.5" height="${h}" rx="1" fill="${barColor}" opacity="0.9"/>`;
    }

    const labelText = options.label || 'FM-16 · CHIPTUNE ROM';

    return `
      <defs>
        <clipPath id="cartridge_synth_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="cartridge_synth_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="cartridge_synth_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#52525b"/>
          <stop offset="50%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <linearGradient id="cartridge_synth_gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
        <linearGradient id="cartridge_synth_artwork" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b0764"/>
          <stop offset="50%" stop-color="#7e22ce"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>

      <!-- Gunmetal Cartridge Bezel Housing -->
      <circle cx="150" cy="150" r="148" fill="url(#cartridge_synth_bezel)" stroke="#09090b" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#cartridge_synth_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>

        <!-- Molded Cartridge Grip Ribs along Left & Right -->
        <g stroke="#3f3f46" stroke-width="3">
          <line x1="34" y1="74" x2="66" y2="74"/>
          <line x1="34" y1="84" x2="66" y2="84"/>
          <line x1="34" y1="94" x2="66" y2="94"/>
          <line x1="234" y1="74" x2="266" y2="74"/>
          <line x1="234" y1="84" x2="266" y2="84"/>
          <line x1="234" y1="94" x2="266" y2="94"/>
        </g>

        <!-- Glossy ROM Sticker Label Frame -->
        <rect x="70" y="54" width="160" height="156" rx="10" fill="url(#cartridge_synth_artwork)" stroke="#e4e4e7" stroke-width="1.4"/>
        <rect x="76" y="60" width="148" height="144" rx="6" fill="#09090b" fill-opacity="0.45"/>

        <!-- Chiptune FM Sine / Square Wave Oscilloscope Trace -->
        <path d="M 84 114 L 98 114 L 98 96 L 112 96 L 112 132 L 128 132 L 128 96 L 144 96 L 144 132 L 160 132 L 160 96 L 176 96 L 176 132 L 192 132 L 192 114 L 216 114" fill="none" stroke="#38bdf8" stroke-width="1.8" opacity="0.85"/>
        <path d="M 84 126 Q 104 94 124 126 T 164 126 T 204 126" fill="none" stroke="#e879f9" stroke-width="1.5" opacity="0.8"/>

        <!-- Spectrum Equalizer Bars -->
        <rect x="94" y="172" width="112" height="28" rx="3" fill="#09090b" fill-opacity="0.85" stroke="#52525b" stroke-width="0.8"/>
        ${eqBars}

        <!-- Recessed Bottom Green PCB Board with Gold Contact Fingers -->
        <rect x="86" y="238" width="128" height="32" rx="3" fill="#064e3b" stroke="#022c22" stroke-width="1.2"/>
        ${pcbPins}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Cartridge Header Plaque -->
      <rect x="86" y="212" width="128" height="14" rx="4" fill="#18181b" stroke="${colors.accent}" stroke-width="0.8"/>
      <text x="150" y="221.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fafafa" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Synth Waveform Baton Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#cartridge_synth_shadow)">
        <rect x="145.8" y="78" width="8.4" height="72" rx="2.5" fill="${colors.hourHand}" stroke="#09090b" stroke-width="0.9"/>
        <rect x="148.2" y="84" width="3.6" height="44" rx="1" fill="${colors.accent}"/>
      </g>

      <!-- FM Tuning Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#cartridge_synth_shadow)">
        <polygon points="150,40 146.8,146 150,154 153.2,146" fill="${colors.minuteHand}" stroke="#09090b" stroke-width="0.8"/>
      </g>

      ${showSeconds ? `
      <!-- Gold Contact Pin Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#09090b" stroke-width="0.7"/>
        <rect x="148.2" y="25" width="3.6" height="8" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Cassette Spool Center Hub -->
      <circle cx="150" cy="150" r="7.5" fill="#18181b" stroke="${colors.centerCap}" stroke-width="2"/>
      <polygon points="150,145.5 154,150 150,154.5 146,150" fill="${colors.accent}"/>
    `;
  }
};
