import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderBobaPearl(cx: number, cy: number, r: number): string {
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#boba_panda_boba)" stroke="#140702" stroke-width="0.5"/>
      <ellipse cx="${(cx - r * 0.34).toFixed(1)}" cy="${(cy - r * 0.34).toFixed(1)}" rx="${(r * 0.28).toFixed(1)}" ry="${(r * 0.18).toFixed(1)}" fill="#fef3c7" opacity="0.75" transform="rotate(-35 ${cx} ${cy})"/>
    </g>
  `;
}

export const boba_pandaTheme: ClockThemeRenderer = {
  name: 'boba_panda',
  description: 'Pastel strawberry-cream and taro-lavender bubble-tea watch with glossy brown sugar boba pearls, a chubby panda cub wearing a strawberry beret, strawberry-gold bezel, and striped straw-pearl hands',
  defaultColors: {
    face: '#f3e8ff',
    dialBorder: '#f4a2b8',
    hourTicks: '#db2777',
    minuteTicks: '#a855f7',
    numbers: '#4a2538',
    hourHand: '#ec4899',
    minuteHand: '#7c3aed',
    secondHand: '#92400e',
    accent: '#fbbf24',
    centerCap: '#f472b6',
    subdialBg: '#fdf2f8'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Alternating Strawberry-Gold & Pearl Studs on Bezel
    let bezelStuds = '';
    for (let i = 0; i < 12; i++) {
      bezelStuds += `<circle cx="150" cy="6.2" r="2.1" fill="${i % 2 === 0 ? '#fff1f5' : '#fde68a'}" stroke="#be185d" stroke-width="0.45" transform="rotate(${i * 30} 150 150)"/>`;
    }

    // 60 Bubble-Tea Chapter Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<circle cx="150" cy="19.5" r="2.7" fill="${colors.hourTicks}" stroke="#fff1f5" stroke-width="0.6" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<circle cx="150" cy="19.5" r="1" fill="${colors.minuteTicks}" opacity="0.8" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.6'}" font-weight="800" fill="${colors.numbers}" stroke="#fff8fb" stroke-width="1.4" paint-order="stroke">${txt}</text>`;
      }
    }

    // Glossy Brown Sugar Boba Pearls Layered Along Cup Base
    const pearlCoords = [
      [78, 212, 8], [94, 216, 8.5], [112, 212, 8.2], [130, 214, 8.5], [150, 213, 8.8], [170, 214, 8.4], [188, 212, 8.5], [206, 216, 8.2], [222, 211, 7.8],
      [86, 240, 8.5], [104, 244, 9], [123, 242, 8.8], [142, 244, 9], [160, 243, 8.8], [179, 244, 9], [198, 242, 8.5], [216, 238, 8],
      [115, 260, 8.8], [134, 263, 9.2], [152, 264, 9.2], [170, 262, 9], [188, 258, 8.6]
    ];
    let bobaPearls = '';
    for (const [px, py, pr] of pearlCoords) {
      bobaPearls += renderBobaPearl(px, py, pr);
    }

    const labelText = options.label || 'HONEY BOBA · PANDA';

    return `
      <defs>
        <clipPath id="boba_panda_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="boba_panda_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#4a1d35" flood-opacity="0.4"/>
        </filter>
        <linearGradient id="boba_panda_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="32%" stop-color="#fbcfe8"/>
          <stop offset="68%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#f9a8d4"/>
        </linearGradient>
        <linearGradient id="boba_panda_tea_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff1f5"/>
          <stop offset="32%" stop-color="#fbcfe8"/>
          <stop offset="68%" stop-color="#e9d5ff"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
        <linearGradient id="boba_panda_honey" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#fbbf24"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <linearGradient id="boba_panda_caramel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="55%" stop-color="#5c280b"/>
          <stop offset="100%" stop-color="#3b1704"/>
        </linearGradient>
        <radialGradient id="boba_panda_boba" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="45%" stop-color="#3b1704"/>
          <stop offset="100%" stop-color="#140702"/>
        </radialGradient>
      </defs>

      <!-- Pastel Strawberry-Gold Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#boba_panda_bezel)" stroke="#831843" stroke-width="1.5"/>
      ${bezelStuds}
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped Bubble-Tea Cup Interior & Panda Cub -->
      <g clip-path="url(#boba_panda_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#boba_panda_tea_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Translucent Milk-Tea Ice Cubes -->
        <g opacity="0.38">
          <rect x="64" y="114" width="22" height="22" rx="4" fill="#ffffff" stroke="#e9d5ff" stroke-width="1" transform="rotate(-14 75 125)"/>
          <rect x="212" y="118" width="20" height="20" rx="4" fill="#ffffff" stroke="#fbcfe8" stroke-width="1" transform="rotate(18 222 128)"/>
          <rect x="78" y="156" width="16" height="16" rx="3" fill="#ffffff" transform="rotate(12 86 164)"/>
        </g>

        <!-- Whipped Cream & Golden Honey Swirl Wave -->
        <path d="M 20 80 Q 48 64 78 78 Q 112 60 150 74 Q 188 60 222 78 Q 252 64 280 80 L 280 20 L 20 20 Z" fill="#fffdf9" opacity="0.92"/>
        <path d="M 20 82 Q 52 96 86 82 Q 118 68 150 84 Q 182 98 214 82 Q 248 68 280 84 L 280 96 Q 248 82 214 96 Q 182 110 150 96 Q 118 82 86 96 Q 52 108 20 94 Z" fill="url(#boba_panda_honey)" opacity="0.88"/>

        <!-- Brown Sugar Caramel Syrup Base Wave -->
        <path d="M 20 198 Q 62 184 106 196 Q 150 208 196 194 Q 238 182 280 198 L 280 280 L 20 280 Z" fill="url(#boba_panda_caramel)" opacity="0.92"/>
        <path d="M 52 196 Q 60 212 68 197 M 92 194 Q 100 214 108 196 M 192 195 Q 200 214 208 194 M 234 192 Q 242 210 250 196" fill="none" stroke="#78350f" stroke-width="4.5" stroke-linecap="round" opacity="0.75"/>

        <!-- Glossy Dark Brown Sugar Boba Pearls -->
        ${bobaPearls}

        <!-- Adorable Chubby Panda Cub Peeking From Center -->
        <g filter="url(#boba_panda_shadow)">
          <!-- Plump White Panda Body & Chubby Dark Paws (centered neatly below chin) -->
          <ellipse cx="150" cy="164" rx="28" ry="20" fill="#ffffff" stroke="#4a2538" stroke-width="0.9"/>
          <ellipse cx="122" cy="158" rx="8.5" ry="7.2" fill="#2e1f27" stroke="#1f1219" stroke-width="0.7"/>
          <ellipse cx="178" cy="158" rx="8.5" ry="7.2" fill="#2e1f27" stroke="#1f1219" stroke-width="0.7"/>
          <circle cx="122" cy="158" r="2.8" fill="#fda4af"/>
          <circle cx="178" cy="158" r="2.8" fill="#fda4af"/>

          <!-- Round Dark Panda Ears -->
          <circle cx="122" cy="102" r="10.5" fill="#2e1f27"/>
          <circle cx="178" cy="102" r="10.5" fill="#2e1f27"/>

          <!-- Chubby Panda Head -->
          <ellipse cx="150" cy="124" rx="33" ry="26.5" fill="#ffffff" stroke="#4a2538" stroke-width="0.9"/>

          <!-- Tiny Strawberry Beret (tilted playfully atop panda head) -->
          <g transform="translate(154, 96) rotate(8)">
            <ellipse cx="0" cy="2" rx="16.5" ry="9" fill="#fb7185" stroke="#be123c" stroke-width="0.8"/>
            <path d="M -8 0 Q 0 -5 8 0" fill="none" stroke="#fecdd3" stroke-width="1" opacity="0.7"/>
            <circle cx="-7" cy="1.5" r="0.9" fill="#fde68a"/>
            <circle cx="0" cy="3.5" r="0.9" fill="#fde68a"/>
            <circle cx="7" cy="1.5" r="0.9" fill="#fde68a"/>
            <circle cx="-3" cy="-2" r="0.9" fill="#fde68a"/>
            <circle cx="4" cy="-2" r="0.9" fill="#fde68a"/>
            <path d="M -4 -6 L 0 -10 L 4 -6 L 1.5 -5 L 0 -2 L -1.5 -5 Z" fill="#22c55e" stroke="#15803d" stroke-width="0.5"/>
          </g>

          <!-- Cute Dark Panda Eye Patches & Big Sparkling Eyes -->
          <ellipse cx="136" cy="123" rx="8.5" ry="10.2" fill="#2e1f27" transform="rotate(-14 136 123)"/>
          <ellipse cx="164" cy="123" rx="8.5" ry="10.2" fill="#2e1f27" transform="rotate(14 164 123)"/>
          <circle cx="137" cy="122" r="3.4" fill="#ffffff"/>
          <circle cx="163" cy="122" r="3.4" fill="#ffffff"/>
          <circle cx="137.5" cy="122.5" r="1.9" fill="#1f1219"/>
          <circle cx="162.5" cy="122.5" r="1.9" fill="#1f1219"/>
          <circle cx="138.6" cy="121.2" r="1" fill="#ffffff"/>
          <circle cx="163.6" cy="121.2" r="1" fill="#ffffff"/>

          <!-- Rosy Strawberry Cheeks, Nose & Happy Smile -->
          <ellipse cx="126.5" cy="132.5" rx="5.2" ry="3" fill="#fda4af" opacity="0.78"/>
          <ellipse cx="173.5" cy="132.5" rx="5.2" ry="3" fill="#fda4af" opacity="0.78"/>
          <ellipse cx="150" cy="129.5" rx="3.2" ry="2.1" fill="#2e1f27"/>
          <path d="M 145.5 133 Q 148 136 150 132.2 Q 152 136 154.5 133" fill="none" stroke="#2e1f27" stroke-width="1.3" stroke-linecap="round"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Brown Sugar Bubble-Tea Plaque -->
      <rect x="84" y="221" width="132" height="15" rx="7.5" fill="#3b1704" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="231.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="#fff1f5" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Honey Boba Skewer Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#boba_panda_shadow)">
        <rect x="147.6" y="92" width="4.8" height="60" rx="2.4" fill="${colors.hourHand}" stroke="#4a2538" stroke-width="0.7"/>
        <line x1="148" y1="104" x2="152" y2="100" stroke="#fff1f5" stroke-width="1.3" opacity="0.85"/>
        <line x1="148" y1="118" x2="152" y2="114" stroke="#fff1f5" stroke-width="1.3" opacity="0.85"/>
        <line x1="148" y1="132" x2="152" y2="128" stroke="#fff1f5" stroke-width="1.3" opacity="0.85"/>
        <circle cx="150" cy="86" r="5.4" fill="${colors.accent}" stroke="#4a2538" stroke-width="0.8"/>
        <circle cx="148.4" cy="84.4" r="1.4" fill="#fffbeb" opacity="0.8"/>
      </g>

      <!-- Wide Striped Boba-Straw Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#boba_panda_shadow)">
        <polygon points="147,44 153,38 153,154 147,154" fill="${colors.minuteHand}" stroke="#4a2538" stroke-width="0.7"/>
        <line x1="147.2" y1="56" x2="152.8" y2="50" stroke="#fff1f5" stroke-width="2" opacity="0.85"/>
        <line x1="147.2" y1="74" x2="152.8" y2="68" stroke="#fff1f5" stroke-width="2" opacity="0.85"/>
        <line x1="147.2" y1="92" x2="152.8" y2="86" stroke="#fff1f5" stroke-width="2" opacity="0.85"/>
        <line x1="147.2" y1="110" x2="152.8" y2="104" stroke="#fff1f5" stroke-width="2" opacity="0.85"/>
        <line x1="147.2" y1="128" x2="152.8" y2="122" stroke="#fff1f5" stroke-width="2" opacity="0.85"/>
        <circle cx="150" cy="43" r="1.8" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Brown Sugar Boba-Pearl Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="150" cy="172" r="4.4" fill="${colors.secondHand}" stroke="#fff1f5" stroke-width="0.7"/>
        <circle cx="148.6" cy="170.5" r="1.2" fill="#fef3c7" opacity="0.8"/>
        <circle cx="150" cy="29" r="2.3" fill="${colors.accent}" stroke="${colors.secondHand}" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Pastel Strawberry-Gold Center Cap -->
      <circle cx="150" cy="150" r="7" fill="#fff1f5" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.secondHand}"/>
    `;
  }
};
