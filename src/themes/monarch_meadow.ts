import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderMonarchButterfly(cx: number, cy: number, scale: number, rotDeg: number): string {
  const spots = [
    [-12.5, -10.5], [-14.2, -7.8], [-14.8, -4.8], [-14.2, -1.6],
    [12.5, -10.5], [14.2, -7.8], [14.8, -4.8], [14.2, -1.6],
    [-10.8, 5.4], [-9.2, 8.2], [-6.8, 10.2],
    [10.8, 5.4], [9.2, 8.2], [6.8, 10.2]
  ]
    .map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.65" fill="#ffffff"/>`)
    .join('');

  return `
    <g transform="translate(${cx}, ${cy}) rotate(${rotDeg}) scale(${scale})">
      <!-- Forewings -->
      <path d="M -1.2 -1 C -7 -12 -16 -13 -16.5 -6 C -17 0 -10 2 -1.2 1 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.35"/>
      <path d="M 1.2 -1 C 7 -12 16 -13 16.5 -6 C 17 0 10 2 1.2 1 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.35"/>
      <!-- Hindwings -->
      <path d="M -1.2 1 C -8 1.5 -13 5 -11 9.5 C -8.5 13.5 -2.5 11 -1 2 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.25"/>
      <path d="M 1.2 1 C 8 1.5 13 5 11 9.5 C 8.5 13.5 2.5 11 1 2 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.25"/>
      <!-- Black Wing Veins -->
      <path d="M -2 -1 L -13 -8 M -2 -0.5 L -14 -4.5 M -2 0.5 L -12 -1 M -1.5 1.8 L -9.5 7.5 M -1.2 2 L -6 9.5" stroke="#111827" stroke-width="0.75" fill="none"/>
      <path d="M 2 -1 L 13 -8 M 2 -0.5 L 14 -4.5 M 2 0.5 L 12 -1 M 1.5 1.8 L 9.5 7.5 M 1.2 2 L 6 9.5" stroke="#111827" stroke-width="0.75" fill="none"/>
      <!-- White Marginal Spots -->
      ${spots}
      <!-- Thorax, Abdomen & Antennae -->
      <ellipse cx="0" cy="1.2" rx="1.35" ry="5.5" fill="#111827"/>
      <path d="M -0.6 -3.8 Q -2.5 -7.5 -4.2 -8.2 M 0.6 -3.8 Q 2.5 -7.5 4.2 -8.2" stroke="#111827" stroke-width="0.65" fill="none"/>
      <circle cx="-4.2" cy="-8.2" r="0.65" fill="#111827"/>
      <circle cx="4.2" cy="-8.2" r="0.65" fill="#111827"/>
    </g>
  `;
}

function renderConeflower(cx: number, cy: number, stemBotX: number, stemBotY: number, scale: number, petalAccent: string): string {
  let petals = '';
  for (let i = -3; i <= 3; i++) {
    const a = i * 24;
    petals += `<ellipse cx="0" cy="6.8" rx="1.9" ry="6.2" transform="rotate(${a})" fill="url(#monarch_meadow_coneflower)" stroke="${petalAccent}" stroke-width="0.35"/>`;
  }
  return `
    <g>
      <path d="M ${stemBotX} ${stemBotY} Q ${((stemBotX + cx) * 0.5 - 4).toFixed(1)} ${((stemBotY + cy) * 0.5).toFixed(1)} ${cx} ${cy}" fill="none" stroke="#3f6212" stroke-width="1.5"/>
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        ${petals}
        <ellipse cx="0" cy="-1.2" rx="3.8" ry="3.2" fill="#7c2d12" stroke="#451a03" stroke-width="0.5"/>
        <circle cx="-1.2" cy="-1.8" r="0.6" fill="#fbbf24"/>
        <circle cx="1.2" cy="-1.6" r="0.6" fill="#fbbf24"/>
        <circle cx="0" cy="-2.8" r="0.6" fill="#fde047"/>
      </g>
    </g>
  `;
}

function renderPoppy(cx: number, cy: number, stemBotX: number, stemBotY: number, scale: number): string {
  return `
    <g>
      <path d="M ${stemBotX} ${stemBotY} Q ${((stemBotX + cx) * 0.5 + 3).toFixed(1)} ${((stemBotY + cy) * 0.5).toFixed(1)} ${cx} ${cy}" fill="none" stroke="#4d7c0f" stroke-width="1.4"/>
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <path d="M 0 2 C -7 -1 -8 -8 -2 -9 C 0 -5 0 -2 0 2 Z" fill="url(#monarch_meadow_poppy)" stroke="#c2410c" stroke-width="0.4"/>
        <path d="M 0 2 C 7 -1 8 -8 2 -9 C 0 -5 0 -2 0 2 Z" fill="url(#monarch_meadow_poppy)" stroke="#c2410c" stroke-width="0.4"/>
        <path d="M -3 1 C -4 -5 0 -10 3 -5 C 4 0 0 2 -3 1 Z" fill="#fb923c" opacity="0.88"/>
        <circle cx="0" cy="-2.2" r="1.8" fill="#291509"/>
        <circle cx="0" cy="-2.2" r="0.8" fill="#fde047"/>
      </g>
    </g>
  `;
}

export const monarch_meadowTheme: ClockThemeRenderer = {
  name: 'monarch_meadow',
  description: 'Monarch Wildflower Meadow watch with golden-hour amber-emerald meadow, swaying purple coneflowers, orange-gold poppies, glowing pollen bokeh, three veined Monarch butterflies, honey-gold bezel, and petal-tipped hands',
  defaultColors: {
    face: '#1e3318',
    dialBorder: '#f59e0b',
    hourTicks: '#fef08a',
    minuteTicks: '#fcd34d',
    numbers: '#fffbeb',
    hourHand: '#fef3c7',
    minuteHand: '#fde68a',
    secondHand: '#f97316',
    accent: '#c084fc',
    centerCap: '#fbbf24',
    subdialBg: '#13220f'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          if (i % 15 === 0) {
            ticks += `<path d="M 150 128.5 C 147.6 132 147.6 136 150 139.2 C 152.4 136 152.4 132 150 128.5 Z" fill="${colors.accent}" stroke="${colors.hourTicks}" stroke-width="0.5" transform="rotate(${angle} 150 150)"/>`;
          } else {
            ticks += `<line x1="150" y1="130" x2="150" y2="138.5" stroke="${colors.hourTicks}" stroke-width="2" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
          }
        } else {
          ticks += `<circle cx="150" cy="134.5" r="0.85" fill="${colors.minuteTicks}" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 112 * Math.cos(rad);
        const ry = 150 + 112 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#162611" stroke-width="1.6" paint-order="stroke">${txt}</text>`;
      }
    }

    // Glowing golden-hour pollen bokeh circles
    const bokeh = [
      [78, 72, 11, 0.22], [122, 54, 15, 0.26], [164, 68, 9, 0.2],
      [212, 82, 13, 0.18], [58, 128, 8, 0.24], [234, 122, 10, 0.2],
      [138, 118, 6.5, 0.25], [104, 146, 5, 0.28], [188, 142, 7.5, 0.22]
    ]
      .map(([bx, by, br, op]) => `<circle cx="${bx}" cy="${by}" r="${br}" fill="#fef08a" opacity="${op}"/>`)
      .join('');

    // Delicate swaying meadow grass blades
    let grassBlades = '';
    for (let i = 0; i < 24; i++) {
      const gx = 36 + i * 9.5;
      const gh = 38 + (i % 4) * 14;
      const sway = (i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 4);
      const col = i % 3 === 0 ? '#65a30d' : i % 3 === 1 ? '#3f6212' : '#166534';
      grassBlades += `<path d="M ${gx} 262 Q ${(gx + sway * 0.5).toFixed(1)} ${(262 - gh * 0.55).toFixed(1)} ${(gx + sway).toFixed(1)} ${(262 - gh).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.35" stroke-linecap="round" opacity="0.82"/>`;
    }

    const labelText = options.label || 'MONARCH MEADOW';

    return `
      <defs>
        <clipPath id="monarch_meadow_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="monarch_meadow_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#111d0d" flood-opacity="0.72"/>
        </filter>
        <filter id="monarch_meadow_bokeh_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.4"/>
        </filter>
        <linearGradient id="monarch_meadow_honey_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#f59e0b"/>
          <stop offset="70%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="28%" stop-color="#f59e0b"/>
          <stop offset="56%" stop-color="#65a30d"/>
          <stop offset="100%" stop-color="#143318"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="45%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_poppy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_coneflower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e9d5ff"/>
          <stop offset="55%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#6b21a8"/>
        </linearGradient>
      </defs>

      <!-- Honey-Gold Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#monarch_meadow_honey_bezel)" stroke="#451a03" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142.5" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <!-- Clipped Golden-Hour Botanical Meadow Scene -->
      <g clip-path="url(#monarch_meadow_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#monarch_meadow_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Golden-Hour Sun Halo -->
        <circle cx="122" cy="76" r="46" fill="#fef08a" opacity="0.25"/>
        <circle cx="122" cy="76" r="22" fill="#fffbeb" opacity="0.32"/>

        <!-- Glowing Meadow Pollen Bokeh Circles -->
        <g filter="url(#monarch_meadow_bokeh_glow)">${bokeh}</g>

        <!-- Rolling Amber-Emerald Meadow Hills -->
        <path d="M 15 186 Q 92 160 170 182 Q 230 166 285 184 L 285 280 L 15 280 Z" fill="#365314" opacity="0.72"/>
        <path d="M 15 204 Q 108 188 186 206 Q 242 192 285 208 L 285 280 L 15 280 Z" fill="#1a3a1a"/>

        <!-- Swaying Meadow Grass Blades -->
        ${grassBlades}

        <!-- Swaying Purple Coneflowers & Orange-Gold Poppies -->
        ${renderConeflower(74, 174, 68, 252, 1.0, colors.accent)}
        ${renderConeflower(222, 170, 228, 252, 0.96, colors.accent)}
        ${renderConeflower(112, 206, 108, 260, 0.82, colors.accent)}
        ${renderPoppy(188, 186, 194, 256, 1.05)}
        ${renderPoppy(62, 208, 58, 262, 0.88)}
        ${renderPoppy(236, 204, 240, 262, 0.86)}
        ${renderPoppy(148, 210, 146, 262, 0.82)}

        <!-- Three Intricately Patterned Monarch Butterflies Mid-Flight -->
        ${renderMonarchButterfly(184, 92, 0.98, -22)}
        ${renderMonarchButterfly(94, 108, 0.78, 24)}
        ${renderMonarchButterfly(214, 146, 0.64, -36)}

        <!-- Warm Meadow Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#13220f" stroke-width="14" opacity="0.32"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Honey-Gold Meadow Plaque -->
      <rect x="89" y="216" width="122" height="15" rx="7.5" fill="#13220f" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#fffbeb" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Botanical Petal-Tipped Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#monarch_meadow_shadow)">
        <path d="M 150 74 C 145 86 144.8 98 147.6 108 L 147.4 148 L 152.6 148 L 152.4 108 C 155.2 98 155 86 150 74 Z"
              fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <ellipse cx="150" cy="92" rx="1.9" ry="7.5" fill="${colors.accent}" opacity="0.85"/>
      </g>

      <!-- Botanical Petal-Tipped Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#monarch_meadow_shadow)">
        <path d="M 150 38 C 146.6 50 146.4 62 148 70 L 147.6 150 L 152.4 150 L 152 70 C 153.6 62 153.4 50 150 38 Z"
              fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.1"/>
      </g>

      ${showSeconds ? `
      <!-- Monarch Nectar Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,168 147.2,175 150,182 152.8,175" fill="${colors.secondHand}"/>
        <circle cx="150" cy="31" r="2.2" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Golden Nectar Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#13220f" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.secondHand}"/>
    `;
  }
};
