import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderRedwoodTrunk(cx: number, halfW: number, topY: number, botY: number, isForeground: boolean): string {
  const fill = isForeground ? 'url(#redwood_mist_bark_fg)' : 'url(#redwood_mist_bark_bg)';
  const stroke = isForeground ? '#240c06' : 'none';
  let fluting = '';
  if (isForeground) {
    const ridges = [-0.58, -0.22, 0.16, 0.52];
    for (let i = 0; i < ridges.length; i++) {
      const rx = cx + ridges[i] * halfW;
      const ridgeCol = i % 2 === 0 ? '#240b05' : '#b85c38';
      const op = i % 2 === 0 ? '0.68' : '0.45';
      fluting += `<line x1="${rx.toFixed(1)}" y1="${topY}" x2="${(rx + (ridges[i] * 1.6)).toFixed(1)}" y2="${botY}" stroke="${ridgeCol}" stroke-width="${i % 2 === 0 ? '1.3' : '0.9'}" opacity="${op}"/>`;
    }
  }
  const flare = isForeground ? halfW * 0.34 : halfW * 0.16;
  return `
    <g opacity="${isForeground ? '1' : '0.68'}">
      <path d="M ${(cx - halfW * 0.84).toFixed(1)} ${topY} L ${(cx + halfW * 0.84).toFixed(1)} ${topY} L ${(cx + halfW).toFixed(1)} ${(botY - 24).toFixed(1)} Q ${(cx + halfW + flare * 0.4).toFixed(1)} ${(botY - 6).toFixed(1)} ${(cx + halfW + flare).toFixed(1)} ${botY} L ${(cx - halfW - flare).toFixed(1)} ${botY} Q ${(cx - halfW - flare * 0.4).toFixed(1)} ${(botY - 6).toFixed(1)} ${(cx - halfW).toFixed(1)} ${(botY - 24).toFixed(1)} Z"
            fill="${fill}" stroke="${stroke}" stroke-width="0.6"/>
      ${fluting}
    </g>
  `;
}

function renderSwordFern(baseX: number, baseY: number, length: number, tiltDeg: number, frondColor: string, highlightColor: string): string {
  let leaflets = '';
  const pairs = 9;
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 1);
    const y = -t * length;
    const span = (1 - t * 0.65) * 9.5;
    leaflets += `
      <path d="M 0 ${y.toFixed(1)} Q ${(-span * 0.55).toFixed(1)} ${(y - 2.6).toFixed(1)} ${(-span).toFixed(1)} ${(y - 1.2).toFixed(1)} Q ${(-span * 0.5).toFixed(1)} ${(y + 1.2).toFixed(1)} 0 ${y.toFixed(1)} Z" fill="${frondColor}"/>
      <path d="M 0 ${y.toFixed(1)} Q ${(span * 0.55).toFixed(1)} ${(y - 2.6).toFixed(1)} ${span.toFixed(1)} ${(y - 1.2).toFixed(1)} Q ${(span * 0.5).toFixed(1)} ${(y + 1.2).toFixed(1)} 0 ${y.toFixed(1)} Z" fill="${i % 2 === 0 ? highlightColor : frondColor}"/>
    `;
  }
  return `
    <g transform="translate(${baseX}, ${baseY}) rotate(${tiltDeg})">
      <path d="M 0 0 Q 2 ${(-length * 0.5).toFixed(1)} 0 ${(-length).toFixed(1)}" fill="none" stroke="${highlightColor}" stroke-width="1.2" stroke-linecap="round"/>
      ${leaflets}
    </g>
  `;
}

export const redwood_mistTheme: ClockThemeRenderer = {
  name: 'redwood_mist',
  description: 'Ancient Redwood Cathedral watch with towering fluted cinnamon-bark trunks ascending into morning fog, golden god-rays, sword-fern fronds, bronze woodland bezel with leaf markers, and carved cedar-needle hands',
  defaultColors: {
    face: '#162619',
    dialBorder: '#cd8c52',
    hourTicks: '#a3e635',
    minuteTicks: '#d6b384',
    numbers: '#fef3c7',
    hourHand: '#fde68a',
    minuteHand: '#fef3c7',
    secondHand: '#ea580c',
    accent: '#84cc16',
    centerCap: '#cd8c52',
    subdialBg: '#0f1a11'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          // Botanical leaf hour marker on woodland bezel
          ticks += `
            <g transform="rotate(${angle} 150 150)">
              <path d="M 150 128.5 C 147.6 132 147.6 136 150 139.2 C 152.4 136 152.4 132 150 128.5 Z"
                    fill="${i % 15 === 0 ? colors.accent : colors.hourTicks}" stroke="#162619" stroke-width="0.5"/>
            </g>
          `;
        } else {
          ticks += `<line x1="150" y1="132" x2="150" y2="136.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.8" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 112 * Math.cos(rad);
        const ry = 150 + 112 * Math.sin(rad) + 3.6;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="${useArabic ? '10.5' : '9.4'}" font-weight="700" fill="${colors.numbers}" stroke="#0e1911" stroke-width="1.6" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'REDWOOD CATHEDRAL';

    return `
      <defs>
        <clipPath id="redwood_mist_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="redwood_mist_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#0a120c" flood-opacity="0.72"/>
        </filter>
        <filter id="redwood_mist_fog_blur" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.5"/>
        </filter>
        <linearGradient id="redwood_mist_bronze_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3c995"/>
          <stop offset="35%" stop-color="#a16236"/>
          <stop offset="70%" stop-color="#4a2815"/>
          <stop offset="100%" stop-color="#d2945e"/>
        </linearGradient>
        <linearGradient id="redwood_mist_canopy_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#13251a"/>
          <stop offset="32%" stop-color="#354f3d"/>
          <stop offset="68%" stop-color="#768d75"/>
          <stop offset="100%" stop-color="#1c2f21"/>
        </linearGradient>
        <linearGradient id="redwood_mist_godray" x1="0" y1="0" x2="0.45" y2="1">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.38"/>
          <stop offset="60%" stop-color="#fde047" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#84cc16" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="redwood_mist_bark_fg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2e1109"/>
          <stop offset="32%" stop-color="#7c331d"/>
          <stop offset="62%" stop-color="#a24829"/>
          <stop offset="100%" stop-color="#36140b"/>
        </linearGradient>
        <linearGradient id="redwood_mist_bark_bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2d3b31"/>
          <stop offset="55%" stop-color="#48574a"/>
          <stop offset="100%" stop-color="#263229"/>
        </linearGradient>
      </defs>

      <!-- Warm Bronze Woodland Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#redwood_mist_bronze_bezel)" stroke="#2e160a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142.5" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.3"/>

      <!-- Clipped Ancient Redwood Cathedral Scene -->
      <g clip-path="url(#redwood_mist_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#redwood_mist_canopy_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Distant Misty Redwood Trunks (y=20..240) -->
        ${renderRedwoodTrunk(82, 5.5, 20, 236, false)}
        ${renderRedwoodTrunk(124, 6.2, 20, 236, false)}
        ${renderRedwoodTrunk(162, 5.8, 20, 236, false)}
        ${renderRedwoodTrunk(188, 4.8, 20, 236, false)}
        ${renderRedwoodTrunk(222, 6.4, 20, 236, false)}

        <!-- Atmospheric Canopy Fog Layers (y=20..120) -->
        <ellipse cx="150" cy="48" rx="115" ry="26" fill="#d9e5d6" opacity="0.26" filter="url(#redwood_mist_fog_blur)"/>
        <ellipse cx="148" cy="108" rx="120" ry="18" fill="#cbd8c7" opacity="0.24" filter="url(#redwood_mist_fog_blur)"/>

        <!-- Diagonal Golden Morning God-Rays Slicing Through Mist -->
        <polygon points="48,22 76,22 158,238 118,238" fill="url(#redwood_mist_godray)"/>
        <polygon points="94,22 128,22 222,238 176,238" fill="url(#redwood_mist_godray)"/>
        <polygon points="142,22 162,22 254,224 230,224" fill="url(#redwood_mist_godray)"/>

        <!-- Towering Foreground Fluted Cinnamon-Bark Redwood Trunks (y=20..260) -->
        ${renderRedwoodTrunk(50, 12.5, 20, 260, true)}
        ${renderRedwoodTrunk(98, 9.2, 20, 255, true)}
        ${renderRedwoodTrunk(204, 10.2, 20, 255, true)}
        ${renderRedwoodTrunk(252, 13.0, 20, 260, true)}

        <!-- Mid-Height Fog Bank Weaving Behind Ferns -->
        <ellipse cx="150" cy="184" rx="118" ry="16" fill="#e2ece0" opacity="0.22" filter="url(#redwood_mist_fog_blur)"/>

        <!-- Mossy Forest Floor & Fallen Redwood Nurse Log -->
        <path d="M 15 224 Q 84 208 150 220 Q 218 230 285 214 L 285 280 L 15 280 Z" fill="#172c1a"/>
        <path d="M 15 234 Q 108 220 198 232 Q 248 238 285 228 L 285 280 L 15 280 Z" fill="#0d1a10"/>
        <path d="M 88 226 Q 148 219 208 225" stroke="#4d7c0f" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.65"/>

        <!-- Lush Cascading Sword-Fern Fronds -->
        ${renderSwordFern(58, 240, 56, -24, '#3f6212', colors.accent)}
        ${renderSwordFern(76, 242, 48, 12, '#4d7c0f', '#a3e635')}
        ${renderSwordFern(112, 244, 38, -14, '#365314', '#65a30d')}
        ${renderSwordFern(190, 244, 40, 16, '#365314', '#65a30d')}
        ${renderSwordFern(226, 242, 50, -10, '#4d7c0f', '#a3e635')}
        ${renderSwordFern(244, 240, 58, 26, '#3f6212', colors.accent)}

        <!-- Subtle Woodland Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#09120b" stroke-width="14" opacity="0.35"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Cathedral Timber Plaque -->
      <rect x="87" y="216" width="126" height="15" rx="7.5" fill="#101d13" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#fef3c7" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Carved Cedar-Needle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#redwood_mist_shadow)">
        <path d="M 150 74 C 145.5 92 144.8 118 147.2 148 L 152.8 148 C 155.2 118 154.5 92 150 74 Z" fill="${colors.hourHand}" stroke="#4a2815" stroke-width="0.9"/>
        <path d="M 150 84 L 148 114 L 150 124 L 152 114 Z" fill="${colors.accent}" opacity="0.85"/>
      </g>

      <!-- Carved Cedar-Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#redwood_mist_shadow)">
        <polygon points="150,38 146.5,146 150,152 153.5,146" fill="${colors.minuteHand}" stroke="#4a2815" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="138" stroke="${colors.accent}" stroke-width="1.2"/>
      </g>

      ${showSeconds ? `
      <!-- Copper-Amber Resin Second Needle -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 150 167 L 147.2 182 L 150 179 L 152.8 182 Z" fill="${colors.secondHand}"/>
        <circle cx="150" cy="31" r="2.1" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Bronze Woodland Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#162619" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.secondHand}"/>
    `;
  }
};
