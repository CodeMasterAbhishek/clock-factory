import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderKhmerPrang(cx: number, topY: number, baseY: number, halfWidth: number, isReflection = false): string {
  const height = baseY - topY;
  const tiers = 5;
  let markup = '';
  const fill = isReflection ? '#1b1124' : 'url(#angkor_stone_grad)';
  const stroke = isReflection ? 'none' : '#180d16';

  for (let i = 0; i < tiers; i++) {
    const fracTop = i / tiers;
    const fracBot = (i + 1) / tiers;
    const ty = isReflection ? baseY + height * (1 - fracTop) : topY + fracTop * height;
    const by = isReflection ? baseY + height * (1 - fracBot) : topY + fracBot * height;
    const wTop = halfWidth * (0.28 + fracTop * 0.62);
    const wBot = halfWidth * (0.42 + fracBot * 0.58);
    const y1 = ty;
    const y2 = by;
    markup += `
      <polygon
        points="${(cx - wTop).toFixed(1)},${y1.toFixed(1)} ${(cx + wTop).toFixed(1)},${y1.toFixed(1)} ${(cx + wBot).toFixed(1)},${y2.toFixed(1)} ${(cx - wBot).toFixed(1)},${y2.toFixed(1)}"
        fill="${fill}" stroke="${stroke}" stroke-width="0.45"
      />
    `;
  }

  // Finial lotus bud tip
  const spireTip = isReflection ? baseY + height + 7 : topY - 7;
  const spireBase = isReflection ? baseY + height - 1 : topY + 1;
  markup += `<polygon points="${cx},${spireTip} ${(cx - 2.2).toFixed(1)},${spireBase} ${(cx + 2.2).toFixed(1)},${spireBase}" fill="${fill}"/>`;
  return markup;
}

function renderLotusBloom(cx: number, cy: number, scale: number): string {
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      <ellipse cx="0" cy="3.5" rx="11" ry="3.2" fill="#14532d" stroke="#22c55e" stroke-width="0.5" opacity="0.9"/>
      <path d="M 0 -7 C -3 -2 -3 1 0 3 C 3 1 3 -2 0 -7 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="0.4"/>
      <path d="M 0 3 C -6 1 -7 -4 -4 -5 C -2 -2 -1 1 0 3 Z" fill="#f472b6" stroke="#9d174d" stroke-width="0.4"/>
      <path d="M 0 3 C 6 1 7 -4 4 -5 C 2 -2 1 1 0 3 Z" fill="#f472b6" stroke="#9d174d" stroke-width="0.4"/>
      <circle cx="0" cy="-1.5" r="1.1" fill="#fde047"/>
    </g>
  `;
}

export const angkor_watTheme: ClockThemeRenderer = {
  name: 'angkor_wat',
  description: 'Angkor Wat five lotus-bud Khmer towers mirrored in the sacred reflection moat at saffron-violet sunrise with lotus-petal gold bezel',
  defaultColors: {
    face: '#311b47',
    dialBorder: '#fbbf24',
    hourTicks: '#fde68a',
    minuteTicks: '#f9a8d4',
    numbers: '#fef3c7',
    hourHand: '#fef3c7',
    minuteHand: '#fde047',
    secondHand: '#f472b6',
    accent: '#f59e0b',
    centerCap: '#fbbf24',
    subdialBg: '#1e1030'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 24 Hammered Khmer Lotus Petals around inner bezel rim
    let bezelPetals = '';
    for (let i = 0; i < 24; i++) {
      const angle = i * 15;
      bezelPetals += `
        <path
          d="M 145 14 Q 150 6 155 14 Q 150 18 145 14 Z"
          fill="${i % 2 === 0 ? '#f59e0b' : '#b45309'}"
          opacity="0.72"
          transform="rotate(${angle} 150 150)"
        />
      `;
    }

    // 60 Precision ticks
    let minuteTicks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          minuteTicks += `<polygon points="150,24 147.8,16.5 152.2,16.5" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          minuteTicks += `<circle cx="150" cy="20" r="0.85" fill="${colors.minuteTicks}" opacity="0.75" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.5' : '10.5'}" font-weight="700" fill="${colors.numbers}" stroke="#1e1030" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    // Dawn Sunbeams radiating behind Central Sanctuary Tower
    let dawnRays = '';
    for (let i = -5; i <= 5; i++) {
      const angle = i * 14;
      dawnRays += `<line x1="150" y1="158" x2="150" y2="34" stroke="#fde047" stroke-width="1.8" opacity="0.14" transform="rotate(${angle} 150 158)"/>`;
    }

    // Five Iconic Angkor Wat Prang Towers + Mirror Reflection
    const towers = [
      renderKhmerPrang(88, 108, 148, 8.5),
      renderKhmerPrang(118, 92, 148, 10.5),
      renderKhmerPrang(150, 74, 148, 13.5),
      renderKhmerPrang(182, 92, 148, 10.5),
      renderKhmerPrang(212, 108, 148, 8.5),
    ].join('');

    const reflectedTowers = [
      renderKhmerPrang(88, 128, 168, 8.5, true),
      renderKhmerPrang(118, 114, 168, 10.5, true),
      renderKhmerPrang(150, 96, 168, 13.5, true),
      renderKhmerPrang(182, 114, 168, 10.5, true),
      renderKhmerPrang(212, 128, 168, 8.5, true),
    ].join('');

    // Shimmering reflection ripples across the moat
    let waterRipples = '';
    const rippleRows = [174, 181, 189, 198, 208, 219, 232];
    for (let r = 0; r < rippleRows.length; r++) {
      const ry = rippleRows[r];
      const halfSpan = 74 - r * 5;
      waterRipples += `<line x1="${150 - halfSpan}" y1="${ry}" x2="${150 + halfSpan}" y2="${ry}" stroke="#fde047" stroke-width="0.9" stroke-dasharray="${8 + r * 2} ${5 + r}" opacity="${(0.45 - r * 0.04).toFixed(2)}"/>`;
    }

    const labelText = options.label || 'CAMBODIA · ANGKOR WAT';

    return `
      <defs>
        <clipPath id="angkor_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="angkor_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="angkor_gold_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="35%" stop-color="#d97706"/>
          <stop offset="70%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <linearGradient id="angkor_dawn_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="38%" stop-color="#6b21a8"/>
          <stop offset="72%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
        <linearGradient id="angkor_moat_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f97316"/>
          <stop offset="35%" stop-color="#7c2d12"/>
          <stop offset="75%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="angkor_stone_grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#180d16"/>
          <stop offset="60%" stop-color="#3b2630"/>
          <stop offset="100%" stop-color="#5c3d46"/>
        </linearGradient>
      </defs>

      <!-- Hammered Gold & Sacred Lotus Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#angkor_gold_bezel)" stroke="#2e1029" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.5"/>
      <g class="khmer-petals">${bezelPetals}</g>

      <!-- Clipped Sunrise & Sanctuary Reflection Scene -->
      <g clip-path="url(#angkor_dial_clip)">
        <!-- Upper Sunrise Sky (y=20..165) -->
        <rect x="20" y="20" width="260" height="145" fill="url(#angkor_dawn_sky)"/>
        <rect x="20" y="20" width="260" height="145" fill="${colors.face}" opacity="0.22"/>
        ${dawnRays}
        <circle cx="150" cy="150" r="46" fill="#fde047" opacity="0.28"/>

        <!-- Sacred Moat Water Pool (y=165..280) -->
        <rect x="20" y="165" width="260" height="115" fill="url(#angkor_moat_grad)"/>
        <rect x="20" y="165" width="260" height="115" fill="${colors.face}" opacity="0.2"/>

        <!-- Sugar Palm Silhouettes on Left & Right Causeway -->
        <path d="M 48 165 Q 50 132 54 108 M 54 108 Q 44 104 38 112 M 54 108 Q 48 98 54 96 M 54 108 Q 64 104 68 112" stroke="#180d16" stroke-width="1.6" fill="none"/>
        <path d="M 248 165 Q 246 136 242 114 M 242 114 Q 232 110 228 118 M 242 114 Q 242 104 247 104 M 242 114 Q 254 112 256 120" stroke="#180d16" stroke-width="1.5" fill="none"/>

        <!-- Temple Colonnade Galleries & Stepped Naga Waterfront Terrace -->
        <rect x="64" y="146" width="172" height="16" fill="#23141f" stroke="#4a2e38" stroke-width="0.6"/>
        <!-- Colonnade Gallery Pillars -->
        <path d="M 72 150 h 156 v 9 h -156 z" fill="#180d16"/>
        <path d="M 78 151 h 4 v 8 h -4 M 90 151 h 4 v 8 h -4 M 102 151 h 4 v 8 h -4 M 114 151 h 4 v 8 h -4 M 136 151 h 4 v 8 h -4 M 160 151 h 4 v 8 h -4 M 182 151 h 4 v 8 h -4 M 194 151 h 4 v 8 h -4 M 206 151 h 4 v 8 h -4 M 218 151 h 4 v 8 h -4" fill="#ea580c" opacity="0.35"/>
        <!-- Central Cruciform Entrance Gopura -->
        <polygon points="138,162 150,136 162,162" fill="#2e1b29" stroke="#fbbf24" stroke-width="0.4"/>
        <!-- Sandstone Retaining Embankment -->
        <rect x="34" y="162" width="232" height="4.5" fill="#1a0e18"/>
        <line x1="34" y1="162" x2="266" y2="162" stroke="#f59e0b" stroke-width="0.8" opacity="0.7"/>

        <!-- Five Standing Lotus-Bud Prang Towers -->
        ${towers}

        <!-- Mirrored Temple Silhouette Reflected in Sacred Moat -->
        <g opacity="0.48">
          <rect x="64" y="167" width="172" height="12" fill="#1b1124"/>
          ${reflectedTowers}
        </g>

        <!-- Water Reflection Shimmer Streaks -->
        ${waterRipples}

        <!-- Floating Pink Khmer Lotus Blossoms on Sacred Pond -->
        ${renderLotusBloom(78, 206, 0.9)}
        ${renderLotusBloom(218, 210, 0.95)}
        ${renderLotusBloom(108, 240, 0.85)}

        <!-- Subtle Vignette Ring -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#14091f" stroke-width="18" opacity="0.35"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${minuteTicks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Carved Heritage Label Plaque -->
      <rect x="86" y="219" width="128" height="15" rx="7.5" fill="#1e1030" fill-opacity="0.86" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="229.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.3" font-weight="700" fill="#fef3c7" letter-spacing="1.2">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Carved Khmer Lotus-Spire Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#angkor_shadow)">
        <path d="M 150 76 C 145 96 144 122 146.5 148 L 153.5 148 C 156 122 155 96 150 76 Z" fill="${colors.hourHand}" stroke="#78350f" stroke-width="0.9"/>
        <ellipse cx="150" cy="112" rx="2.2" ry="11" fill="${colors.accent}" opacity="0.85"/>
      </g>

      <!-- Khmer Spire Filigree Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#angkor_shadow)">
        <polygon points="150,39 146.8,146 150,154 153.2,146" fill="${colors.minuteHand}" stroke="#78350f" stroke-width="0.9"/>
        <line x1="150" y1="50" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.3"/>
      </g>

      ${showSeconds ? `
      <!-- Sacred Lotus Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 150 163 C 146 170 146 177 150 183 C 154 177 154 170 150 163 Z" fill="${colors.secondHand}" stroke="#fef3c7" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Golden Lotus Hub -->
      <circle cx="150" cy="150" r="7" fill="#1e1030" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.secondHand}"/>
    `;
  }
};
