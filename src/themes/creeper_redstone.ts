import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** Renders the stepped Deepslate & Mossy Stone bezel with inlaid Emerald & Redstone ore pixels. */
function renderMossyOreBezel(): string {
  const stoneShades = ['#334155', '#475569', '#1e293b', '#3f4f46', '#334155'];
  let blocks = '';
  for (let i = 0; i < 36; i++) {
    const deg = i * 10;
    const fill = stoneShades[i % stoneShades.length];
    const mossAccent = i % 3 === 0 ? `<rect x="147.2" y="4" width="5.2" height="3.2" fill="#15803d"/>` : '';
    const oreSpeck =
      i % 6 === 1
        ? `<rect x="147.5" y="10.2" width="3.5" height="3.2" fill="#10b981" stroke="#064e3b" stroke-width="0.4"/>`
        : i % 6 === 4
          ? `<rect x="148" y="10.5" width="3.2" height="2.8" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.4"/>`
          : '';
    blocks += `
      <g transform="rotate(${deg} 150 150)">
        <rect x="145.6" y="2.5" width="8.8" height="13" fill="${fill}" stroke="#090d16" stroke-width="0.65"/>
        <rect x="146.5" y="3.5" width="3.5" height="2" fill="#64748b" opacity="0.5"/>
        ${mossAccent}
        ${oreSpeck}
      </g>
    `;
  }
  return blocks;
}

/** Builds a 32x32 SVG pattern cell encoding an authentic 8x8 pixel-mosaic Creeper camo tile. */
function buildCreeperCamoPattern(): string {
  const greens = ['#15803d', '#16a34a', '#22c55e', '#14532d', '#4ade80', '#166534'];
  let cells = '<rect width="32" height="32" fill="#16a34a"/>';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const hash = ((row * 43 + col * 19) ^ (row * col * 7)) & 255;
      const shade = greens[hash % greens.length];
      if (shade !== '#16a34a') {
        cells += `<rect x="${col * 4}" y="${row * 4}" width="4" height="4" fill="${shade}"/>`;
      }
    }
  }
  return `
    <pattern id="creeper_redstone_camo_pat" width="32" height="32" patternUnits="userSpaceOnUse">
      ${cells}
    </pattern>
  `;
}

/** Renders the iconic 8x8 Creeper face matrix centered above the hub for unmistakable silhouette clarity. */
function renderCreeperPortrait(): string {
  const px = 12.5;
  const x0 = 150 - px * 4;
  const y0 = 72;

  // Classic 8x8 Creeper facial feature blocks
  const darkCells: Array<[number, number]> = [
    [1, 2], [2, 2], [5, 2], [6, 2],
    [1, 3], [2, 3], [5, 3], [6, 3],
    [3, 4], [4, 4],
    [2, 5], [3, 5], [4, 5], [5, 5],
    [2, 6], [3, 6], [4, 6], [5, 6],
    [2, 7], [5, 7]
  ];

  let pixels = `
    <!-- Stepped Head Border Framing inside Camo -->
    <rect x="${x0 - 2}" y="${y0 - 2}" width="${px * 8 + 4}" height="${px * 8 + 4}" fill="none" stroke="#052e16" stroke-width="2" opacity="0.45"/>
  `;
  for (const [cx, cy] of darkCells) {
    const bx = (x0 + cx * px).toFixed(1);
    const by = (y0 + cy * px).toFixed(1);
    pixels += `
      <rect x="${bx}" y="${by}" width="${px + 0.2}" height="${px + 0.2}" fill="#09090b"/>
      <rect x="${(Number(bx) + 2).toFixed(1)}" y="${(Number(by) + 2).toFixed(1)}" width="${(px - 4).toFixed(1)}" height="${(px - 4).toFixed(1)}" fill="#18181b" opacity="0.7"/>
    `;
  }
  return pixels;
}

/** Renders glowing Redstone circuit traces, 12-hour Redstone Lamps, a TNT crate, and Repeater. */
function renderRedstoneEngineering(activeHour: number, accentColor: string): string {
  // Stepped 90-degree Redstone Dust Circuit Bus Lines wiring into the perimeter Redstone Lamps
  const traces = `
    <g fill="none" stroke-linecap="square" stroke-linejoin="miter">
      <!-- 12, 3, 9, 6 Cardinal Buses -->
      <line x1="150" y1="150" x2="150" y2="54" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="150" y2="54" stroke="${accentColor}" stroke-width="1.4"/>
      <line x1="150" y1="150" x2="246" y2="150" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="246" y2="150" stroke="${accentColor}" stroke-width="1.4"/>
      <line x1="150" y1="150" x2="54" y2="150" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="54" y2="150" stroke="${accentColor}" stroke-width="1.4"/>
      <line x1="150" y1="150" x2="150" y2="246" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="150" y2="246" stroke="#f87171" stroke-width="1.4"/>
      <!-- Stepped Traces to 1, 11, 5, 7 o'clock Redstone Lamps -->
      <polyline points="150,92 200,92 200,67" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,92 200,92 200,67" stroke="${accentColor}" stroke-width="1.3"/>
      <polyline points="150,92 100,92 100,67" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,92 100,92 100,67" stroke="${accentColor}" stroke-width="1.3"/>
      <polyline points="150,174 200,174 200,233" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,174 200,174 200,233" stroke="${accentColor}" stroke-width="1.3"/>
      <polyline points="150,174 100,174 100,233" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,174 100,174 100,233" stroke="${accentColor}" stroke-width="1.3"/>
      <!-- Redstone Signal Junction Nodes -->
      <rect x="148" y="90" width="4" height="4" fill="#fca5a5"/>
      <rect x="148" y="172" width="4" height="4" fill="#fca5a5"/>
    </g>
  `;

  // 12 Hour Redstone Lamps (live active hour glows golden-amber)
  let lamps = '';
  for (let h = 0; h < 12; h++) {
    const deg = h * 30;
    const isLit = h === activeHour % 12;
    const bodyFill = isLit ? '#fde047' : '#451a03';
    const coreFill = isLit ? '#fef9c3' : '#78350f';
    const rimFill = isLit ? '#f97316' : '#271203';
    const glowFilter = isLit ? `filter="url(#creeper_redstone_glow)"` : '';
    lamps += `
      <g transform="rotate(${deg} 150 150)" ${glowFilter}>
        <rect x="145.5" y="45" width="9" height="9" fill="${rimFill}" stroke="#09090b" stroke-width="0.75"/>
        <rect x="146.7" y="46.2" width="6.6" height="6.6" fill="${bodyFill}"/>
        <rect x="148.2" y="47.7" width="3.6" height="3.6" fill="${coreFill}"/>
      </g>
    `;
  }

  // TNT Block Badge at 6 o'clock (138, 186)
  const tntCrate = `
    <g transform="translate(139, 185)">
      <rect x="0" y="0" width="22" height="22" fill="#dc2626" stroke="#09090b" stroke-width="1"/>
      <rect x="1" y="1" width="4" height="20" fill="#b91c1c"/>
      <rect x="17" y="1" width="4" height="20" fill="#991b1b"/>
      <rect x="0.5" y="7" width="21" height="8" fill="#f8fafc" stroke="#18181b" stroke-width="0.6"/>
      <text x="11" y="13.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="900" fill="#09090b" letter-spacing="0.4">TNT</text>
    </g>
  `;

  return traces + lamps + tntCrate;
}

export const creeper_redstoneTheme: ClockThemeRenderer = {
  name: 'creeper_redstone',
  description: 'Creeper & Redstone Circuit Watch featuring mossy emerald-ore stone bezel, 16x16 pixel Creeper camo mosaic, classic 8x8 Creeper face, live lit hour Redstone Lamps, TNT block, and battleaxe/blade hands',
  defaultColors: {
    face: '#16a34a',
    dialBorder: '#22c55e',
    hourTicks: '#ef4444',
    minuteTicks: '#86efac',
    numbers: '#f8fafc',
    hourHand: '#e2e8f0',
    minuteHand: '#4ade80',
    secondHand: '#ef4444',
    accent: '#ef4444',
    centerCap: '#dc2626',
    subdialBg: '#09090b'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    // 60 Redstone & Emerald Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.1" y="23.8" width="3.8" height="5.5" fill="${colors.hourTicks}" stroke="#09090b" stroke-width="0.7" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<rect x="149.1" y="25.2" width="1.8" height="2.4" fill="${colors.minuteTicks}" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Crisp Pixel Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 112 * Math.cos(rad);
        const ry = 150 + 112 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.6'}" font-weight="900" fill="${colors.numbers}" stroke="#052e16" stroke-width="2.6" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label !== undefined ? options.label : 'CREEPER REDSTONE';

    return `
      <defs>
        <clipPath id="creeper_redstone_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="creeper_redstone_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="creeper_redstone_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.6" flood-color="#050505" flood-opacity="0.8"/>
        </filter>
        ${buildCreeperCamoPattern()}
      </defs>

      <!-- Mossy Deepslate & Ore-Studded Bezel -->
      <circle cx="150" cy="150" r="148.5" fill="#1e293b" stroke="#09090b" stroke-width="1.6"/>
      ${renderMossyOreBezel()}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#09090b" stroke="#052e16" stroke-width="1.4"/>

      <!-- Clipped Creeper Mosaic + Portrait + Redstone Circuitry -->
      <g clip-path="url(#creeper_redstone_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#creeper_redstone_camo_pat)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.28"/>

        <!-- Redstone Bus Traces, Live Hour Lamps & TNT Block -->
        ${renderRedstoneEngineering(time.hours, colors.accent)}

        <!-- Classic 8x8 Pixel Creeper Face Portrait -->
        ${renderCreeperPortrait()}

        <!-- Obsidian Outer Chapter Track Shadow -->
        <circle cx="150" cy="150" r="116" fill="none" stroke="#050806" stroke-width="21" opacity="0.58"/>
      </g>

      <!-- Frame, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Obsidian Redstone Label Plaque -->
      <rect x="86" y="218" width="128" height="15.5" fill="#09090b" stroke="${colors.accent}" stroke-width="1.3"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="6.8" font-weight="800" fill="#fca5a5" letter-spacing="0.9">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Stepped Pixel Iron Battleaxe Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#creeper_redstone_shadow)">
        <rect x="148" y="84" width="4" height="72" fill="#78350f" stroke="#1c1917" stroke-width="0.7"/>
        <polygon points="150,76 136,83 136,96 144,98 148,92 152,92 156,98 164,96 164,83" fill="${colors.hourHand}" stroke="#09090b" stroke-width="0.8"/>
        <rect x="138" y="85" width="3" height="9" fill="#ffffff" opacity="0.55"/>
        <rect x="159" y="85" width="3" height="9" fill="#94a3b8" opacity="0.55"/>
        <rect x="148" y="82" width="4" height="9" fill="${colors.accent}"/>
      </g>

      <!-- Emerald Pixel Greatsword Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#creeper_redstone_shadow)">
        <rect x="148.5" y="42" width="3" height="4" fill="${colors.minuteHand}" stroke="#052e16" stroke-width="0.6"/>
        <rect x="147.2" y="46" width="5.6" height="86" fill="${colors.minuteHand}" stroke="#052e16" stroke-width="0.8"/>
        <rect x="149" y="47" width="1.8" height="82" fill="#dcfce7" opacity="0.65"/>
        <rect x="141.5" y="132" width="17" height="4.2" fill="#ef4444" stroke="#09090b" stroke-width="0.7"/>
        <rect x="148" y="136.2" width="4" height="17" fill="#57534e" stroke="#09090b" stroke-width="0.7"/>
      </g>

      ${showSeconds ? `
      <!-- Live Redstone Spark Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <rect x="149.1" y="34" width="1.8" height="140" fill="${colors.secondHand}"/>
        <rect x="147" y="29" width="6" height="6" fill="${colors.secondHand}" stroke="#450a0a" stroke-width="0.6"/>
        <rect x="148.5" y="30.5" width="3" height="3" fill="#fef08a"/>
        <rect x="147.5" y="170" width="5" height="6" fill="${colors.accent}" stroke="#09090b" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Glowing Redstone Block Center Hub -->
      <rect x="143" y="143" width="14" height="14" fill="#09090b" stroke="#f87171" stroke-width="1"/>
      <rect x="145" y="145" width="10" height="10" fill="${colors.centerCap}"/>
      <rect x="147.5" y="147.5" width="5" height="5" fill="#fef08a"/>
    `;
  }
};
