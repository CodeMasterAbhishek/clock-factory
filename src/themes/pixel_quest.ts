import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderPixelCloud(x: number, y: number, px: number): string {
  return `
    <g>
      <rect x="${x + px * 2}" y="${y}" width="${px * 5}" height="${px}" fill="#ffffff"/>
      <rect x="${x + px}" y="${y + px}" width="${px * 7}" height="${px}" fill="#ffffff"/>
      <rect x="${x}" y="${y + px * 2}" width="${px * 9}" height="${px}" fill="#f8fafc"/>
      <rect x="${x + px}" y="${y + px * 3}" width="${px * 7}" height="${px}" fill="#bae6fd"/>
    </g>
  `;
}

function renderPixelPine(x: number, baseY: number, px: number): string {
  return `
    <g>
      <rect x="${x - px * 0.5}" y="${baseY - px * 3}" width="${px}" height="${px * 3}" fill="#78350f"/>
      <rect x="${x - px * 2.5}" y="${baseY - px * 5}" width="${px * 5}" height="${px * 2}" fill="#15803d"/>
      <rect x="${x - px * 2}" y="${baseY - px * 7}" width="${px * 4}" height="${px * 2}" fill="#16a34a"/>
      <rect x="${x - px * 1.5}" y="${baseY - px * 9}" width="${px * 3}" height="${px * 2}" fill="#22c55e"/>
      <rect x="${x - px * 0.5}" y="${baseY - px * 10}" width="${px}" height="${px}" fill="#4ade80"/>
    </g>
  `;
}

function renderPixelHeart(cx: number, cy: number, px: number): string {
  const rows: Array<[number, number, string]> = [
    [-2.5, -2, '#18181b'], [-1.5, -2, '#18181b'], [0.5, -2, '#18181b'], [1.5, -2, '#18181b'],
    [-3.5, -1, '#18181b'], [-2.5, -1, '#ef4444'], [-1.5, -1, '#fca5a5'], [-0.5, -1, '#18181b'], [0.5, -1, '#ef4444'], [1.5, -1, '#ef4444'], [2.5, -1, '#18181b'],
    [-3.5, 0, '#18181b'], [-2.5, 0, '#ffffff'], [-1.5, 0, '#ef4444'], [-0.5, 0, '#ef4444'], [0.5, 0, '#ef4444'], [1.5, 0, '#dc2626'], [2.5, 0, '#18181b'],
    [-2.5, 1, '#18181b'], [-1.5, 1, '#ef4444'], [-0.5, 1, '#ef4444'], [0.5, 1, '#dc2626'], [1.5, 1, '#18181b'],
    [-1.5, 2, '#18181b'], [-0.5, 2, '#dc2626'], [0.5, 2, '#18181b'],
    [-0.5, 3, '#18181b']
  ];
  let blocks = `<circle cx="${cx}" cy="${cy + px * 0.4}" r="${px * 4.5}" fill="#ef4444" opacity="0.22"/>`;
  for (const [rx, ry, fill] of rows) {
    blocks += `<rect x="${(cx + rx * px).toFixed(1)}" y="${(cy + ry * px).toFixed(1)}" width="${px + 0.15}" height="${px + 0.15}" fill="${fill}"/>`;
  }
  return `<g>${blocks}</g>`;
}

function renderBrickCourse(x: number, y: number, cols: number, rows: number, w: number, h: number): string {
  let bricks = '';
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : w * 0.5;
    for (let c = 0; c < cols; c++) {
      const bx = x + c * w + offset;
      if (bx + w <= x + cols * w + 1) {
        const shade = (r + c) % 3 === 0 ? '#cbd5e1' : (r + c) % 2 === 0 ? '#94a3b8' : '#64748b';
        bricks += `<rect x="${bx.toFixed(1)}" y="${(y + r * h).toFixed(1)}" width="${(w - 0.8).toFixed(1)}" height="${(h - 0.8).toFixed(1)}" fill="${shade}"/>`;
      }
    }
  }
  return bricks;
}

export const pixel_questTheme: ClockThemeRenderer = {
  name: 'pixel_quest',
  description: '8-Bit Castle Quest retro RPG dungeon & overworld scene with sunlit pixel castle towers, emerald hillside, wooden treasure chest, heart containers, and cartridge bezel',
  defaultColors: {
    face: '#1d4ed8',
    dialBorder: '#9ca3af',
    hourTicks: '#fde047',
    minuteTicks: '#cbd5e1',
    numbers: '#f8fafc',
    hourHand: '#e2e8f0',
    minuteHand: '#cbd5e1',
    secondHand: '#38bdf8',
    accent: '#ef4444',
    centerCap: '#fbbf24',
    subdialBg: '#0f172a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Cartridge grip ribs along outer bezel edge
    let gripNotches = '';
    for (let i = 0; i < 16; i++) {
      const angle = i * 22.5;
      if (i % 4 !== 0) {
        gripNotches += `<rect x="147.5" y="2.5" width="5" height="4" fill="#4b5563" stroke="#1f2937" stroke-width="0.6" transform="rotate(${angle} 150 150)"/>`;
      }
    }

    // 4 Corner cartridge screws
    let screws = '';
    for (const deg of [45, 135, 225, 315]) {
      const rad = (deg * Math.PI) / 180;
      const sx = (150 + 139 * Math.cos(rad)).toFixed(1);
      const sy = (150 + 139 * Math.sin(rad)).toFixed(1);
      screws += `
        <g>
          <circle cx="${sx}" cy="${sy}" r="3.4" fill="#6b7280" stroke="#1f2937" stroke-width="0.9"/>
          <line x1="${Number(sx) - 1.8}" y1="${sy}" x2="${Number(sx) + 1.8}" y2="${sy}" stroke="#1f2937" stroke-width="1"/>
          <line x1="${sx}" y1="${Number(sy) - 1.8}" x2="${sx}" y2="${Number(sy) + 1.8}" stroke="#1f2937" stroke-width="1"/>
        </g>
      `;
    }

    // 60 Crisp pixel ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          const isCard = i % 15 === 0;
          ticks += `<rect x="${isCard ? '147.8' : '148.3'}" y="25.5" width="${isCard ? '4.4' : '3.4'}" height="${isCard ? '6.5' : '5'}" fill="${colors.hourTicks}" stroke="#0f172a" stroke-width="0.6" transform="rotate(${angle} 150 150)"/>`;
          if (isCard) {
            ticks += `<rect x="149" y="27.2" width="2" height="2.4" fill="${colors.accent}" transform="rotate(${angle} 150 150)"/>`;
          }
        } else {
          ticks += `<rect x="149" y="26.5" width="2" height="2.5" fill="${colors.minuteTicks}" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 111 * Math.cos(rad);
        const ry = 150 + 111 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#0f172a" stroke-width="2.2" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || '8-BIT CASTLE QUEST';

    return `
      <defs>
        <clipPath id="pixel_quest_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="pixel_quest_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.5" flood-color="#09090b" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="pixel_quest_bezel_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e5e7eb"/>
          <stop offset="35%" stop-color="#9ca3af"/>
          <stop offset="70%" stop-color="#6b7280"/>
          <stop offset="100%" stop-color="#a1a1aa"/>
        </linearGradient>
        <linearGradient id="pixel_quest_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="45%" stop-color="#2563eb"/>
          <stop offset="82%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>

      <!-- Retro Grey Bevelled Game Cartridge Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#pixel_quest_bezel_grad)" stroke="#1f2937" stroke-width="2"/>
      <circle cx="150" cy="150" r="142" fill="none" stroke="#d4d4d8" stroke-width="1.2" opacity="0.65"/>
      ${gripNotches}
      ${screws}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="127" fill="#0f172a" stroke="#18181b" stroke-width="2"/>

      <!-- Clipped 8-Bit Overworld & Castle Scene -->
      <g clip-path="url(#pixel_quest_dial_clip)">
        <!-- Retro Sky Gradient + Face Color Tint -->
        <rect x="24" y="24" width="252" height="252" fill="url(#pixel_quest_sky)"/>
        <rect x="24" y="24" width="252" height="252" fill="${colors.face}" opacity="0.22"/>

        <!-- Pixel Sun & 8-Bit Twinkling Stars -->
        <g>
          <rect x="68" y="60" width="16" height="16" fill="#fde047"/>
          <rect x="72" y="56" width="8" height="24" fill="#fde047"/>
          <rect x="64" y="64" width="24" height="8" fill="#fde047"/>
          <rect x="70" y="62" width="12" height="12" fill="#fef08a"/>
        </g>
        <rect x="114" y="48" width="3" height="3" fill="#fef08a"/>
        <rect x="184" y="52" width="3" height="3" fill="#ffffff"/>
        <rect x="218" y="64" width="3" height="3" fill="#fef08a"/>

        <!-- Stepped Distant Pixel Mountains -->
        <polygon points="24,156 54,122 86,156" fill="#312e81"/>
        <polygon points="62,156 96,118 130,156" fill="#3730a3"/>
        <polygon points="172,156 208,116 244,156" fill="#312e81"/>
        <polygon points="214,156 248,124 278,156" fill="#3730a3"/>

        <!-- Original Stepped Pixel Clouds -->
        ${renderPixelCloud(56, 82, 3.2)}
        ${renderPixelCloud(196, 72, 3.4)}

        <!-- Sunlit Pixel Castle Keep & Towers -->
        <g>
          <!-- Connecting Brick Parapet Wall -->
          <rect x="112" y="124" width="76" height="32" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          ${renderBrickCourse(113, 125, 9, 6, 8.2, 5.2)}
          <!-- Parapet Battlements -->
          <rect x="116" y="119" width="7" height="5" fill="#cbd5e1"/>
          <rect x="128" y="119" width="7" height="5" fill="#cbd5e1"/>
          <rect x="165" y="119" width="7" height="5" fill="#cbd5e1"/>
          <rect x="177" y="119" width="7" height="5" fill="#cbd5e1"/>

          <!-- Left Watchtower -->
          <rect x="92" y="104" width="22" height="52" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          ${renderBrickCourse(93, 105, 3, 9, 6.8, 5.5)}
          <rect x="90" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="100" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="110" y="99" width="6" height="5" fill="#94a3b8"/>
          <rect x="101" y="114" width="4" height="8" fill="#fbbf24"/>
          <rect x="102" y="88" width="2" height="11" fill="#1e293b"/>
          <rect x="104" y="88" width="9" height="5" fill="${colors.accent}"/>

          <!-- Right Watchtower -->
          <rect x="186" y="104" width="22" height="52" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          ${renderBrickCourse(187, 105, 3, 9, 6.8, 5.5)}
          <rect x="184" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="194" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="204" y="99" width="6" height="5" fill="#94a3b8"/>
          <rect x="195" y="114" width="4" height="8" fill="#fbbf24"/>
          <rect x="196" y="88" width="2" height="11" fill="#1e293b"/>
          <rect x="198" y="88" width="9" height="5" fill="${colors.accent}"/>

          <!-- Central Grand Keep Tower -->
          <rect x="132" y="88" width="36" height="68" fill="#334155" stroke="#1e293b" stroke-width="1"/>
          ${renderBrickCourse(133, 89, 5, 11, 6.8, 5.8)}
          <rect x="130" y="82" width="7" height="6" fill="#e2e8f0"/>
          <rect x="141" y="82" width="7" height="6" fill="#e2e8f0"/>
          <rect x="152" y="82" width="7" height="6" fill="#cbd5e1"/>
          <rect x="163" y="82" width="7" height="6" fill="#94a3b8"/>
          <rect x="149" y="67" width="2" height="15" fill="#1e293b"/>
          <rect x="151" y="67" width="12" height="6" fill="${colors.accent}"/>
          <rect x="151" y="73" width="8" height="2" fill="#fde047"/>
          <rect x="142" y="100" width="5" height="9" fill="#fde047"/>
          <rect x="153" y="100" width="5" height="9" fill="#fde047"/>

          <!-- Castle Portcullis Gate & Gatehouse Sconces -->
          <rect x="140" y="132" width="20" height="24" fill="#1e1b4b"/>
          <rect x="142" y="134" width="16" height="22" fill="#78350f"/>
          <rect x="145" y="134" width="2" height="22" fill="#1e293b"/>
          <rect x="153" y="134" width="2" height="22" fill="#1e293b"/>
          <rect x="142" y="141" width="16" height="2" fill="#1e293b"/>
          <rect x="133" y="136" width="4" height="5" fill="#f97316"/>
          <rect x="134" y="133" width="2.5" height="3" fill="#fde047"/>
          <rect x="163" y="136" width="4" height="5" fill="#f97316"/>
          <rect x="163.5" y="133" width="2.5" height="3" fill="#fde047"/>
        </g>

        <!-- Stepped Pixel Pine Trees -->
        ${renderPixelPine(72, 158, 3.2)}
        ${renderPixelPine(226, 158, 3.2)}

        <!-- Emerald Stepped Hillside & Dungeon Earth Foundation -->
        <rect x="24" y="156" width="252" height="120" fill="#78350f"/>
        <rect x="24" y="156" width="252" height="8" fill="#4ade80"/>
        <rect x="24" y="164" width="252" height="8" fill="#22c55e"/>
        <rect x="34" y="172" width="232" height="8" fill="#15803d"/>
        <rect x="24" y="180" width="90" height="10" fill="#92400e"/>
        <rect x="182" y="180" width="94" height="10" fill="#92400e"/>
        <rect x="44" y="190" width="212" height="90" fill="#451a03" opacity="0.6"/>

        <!-- Stepped Pixel Cobblestone Road from Castle Gate -->
        <rect x="140" y="156" width="20" height="8" fill="#cbd5e1"/>
        <rect x="136" y="164" width="24" height="8" fill="#94a3b8"/>
        <rect x="132" y="172" width="28" height="8" fill="#cbd5e1"/>
        <rect x="128" y="180" width="32" height="8" fill="#64748b"/>

        <!-- Tiny Wooden Pixel Treasure Chest with Gold Clasp -->
        <g transform="translate(184, 159)">
          <rect x="0" y="0" width="24" height="18" fill="#1c1917"/>
          <rect x="2" y="2" width="20" height="6" fill="#b45309"/>
          <rect x="2" y="8" width="20" height="2" fill="#f59e0b"/>
          <rect x="2" y="10" width="20" height="6" fill="#92400e"/>
          <rect x="4" y="2" width="2.5" height="14" fill="#334155"/>
          <rect x="17.5" y="2" width="2.5" height="14" fill="#334155"/>
          <rect x="10" y="7" width="4" height="5" fill="#fde047"/>
          <rect x="11" y="8" width="2" height="3" fill="#78350f"/>
          <rect x="20" y="-3" width="3" height="3" fill="#fef08a"/>
        </g>

        <!-- 3 Glowing Pixel Heart Containers Along Lower Dial -->
        ${renderPixelHeart(126, 198, 2.3)}
        ${renderPixelHeart(150, 198, 2.3)}
        ${renderPixelHeart(174, 198, 2.3)}

        <!-- Subtle Vignette Ring for Crisp Numerals -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#09090b" stroke-width="20" opacity="0.32"/>
      </g>

      <!-- Crisp Chapter Rim, Pixel Ticks & Numerals -->
      <circle cx="150" cy="150" r="126" fill="none" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Retro RPG Dialog Label Plaque -->
      <rect x="86" y="218" width="128" height="16" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="84" y="216" width="132" height="20" fill="none" stroke="#09090b" stroke-width="1.2"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="7.5" font-weight="800" fill="#fef08a" letter-spacing="1.1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Stepped Pixel Broadsword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#pixel_quest_shadow)">
        <rect x="148" y="74" width="4" height="5" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.6"/>
        <rect x="146" y="79" width="8" height="52" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="149" y="81" width="2" height="46" fill="#ffffff" opacity="0.45"/>
        <rect x="139" y="131" width="22" height="5" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="147.5" y="136" width="5" height="18" fill="#78350f" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="145.5" y="154" width="9" height="5" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.7"/>
      </g>

      <!-- Stepped Pixel Torch Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#pixel_quest_shadow)">
        <rect x="147.5" y="55" width="5" height="104" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="145.5" y="51" width="9" height="5" fill="#475569" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="145" y="42" width="10" height="9" fill="#f97316"/>
        <rect x="146.5" y="38" width="7" height="8" fill="${colors.accent}"/>
        <rect x="148.5" y="34" width="3" height="8" fill="#fde047"/>
        <rect x="148.5" y="43" width="3" height="5" fill="#fef08a"/>
      </g>

      ${showSeconds ? `
      <!-- Stepped Pixel Magic Bolt Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <rect x="149" y="32" width="2" height="142" fill="${colors.secondHand}"/>
        <rect x="147.5" y="28" width="5" height="5" fill="${colors.secondHand}" stroke="#0f172a" stroke-width="0.6"/>
        <rect x="147" y="170" width="6" height="6" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Pixel Shield Center Cap -->
      <rect x="143.5" y="143.5" width="13" height="13" fill="#18181b" stroke="#f8fafc" stroke-width="1"/>
      <rect x="145.5" y="145.5" width="9" height="9" fill="${colors.centerCap}"/>
      <rect x="148" y="148" width="4" height="4" fill="${colors.accent}"/>
    `;
  }
};
