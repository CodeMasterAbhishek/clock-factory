import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** Renders the stepped Cobblestone & Deepslate bezel inlaid with Diamond, Gold & Redstone specks. */
function renderOreCavernBezel(): string {
  const slates = ['#334155', '#475569', '#1e293b', '#3b4a61', '#263244'];
  let blocks = '';
  for (let i = 0; i < 36; i++) {
    const deg = i * 10;
    const shade = slates[i % slates.length];
    let ore = '';
    if (i % 5 === 1) {
      ore = `<rect x="147.2" y="5.5" width="4" height="3.2" fill="#22d3ee" stroke="#083344" stroke-width="0.4"/>`;
    } else if (i % 7 === 3) {
      ore = `<rect x="148" y="9.5" width="3.5" height="3" fill="#facc15" stroke="#713f12" stroke-width="0.4"/>`;
    } else if (i % 6 === 4) {
      ore = `<rect x="147.8" y="6" width="3.4" height="3" fill="#a855f7" stroke="#3b0764" stroke-width="0.4"/>`;
    }
    blocks += `
      <g transform="rotate(${deg} 150 150)">
        <rect x="145.6" y="2.5" width="8.8" height="13" fill="${shade}" stroke="#090d16" stroke-width="0.65"/>
        <rect x="146.5" y="3.5" width="3.2" height="2" fill="#94a3b8" opacity="0.4"/>
        ${ore}
      </g>
    `;
  }
  return blocks;
}

/** Renders an authentic Minecraft-style 16x16 inspired ore block with clustered gem pixels. */
function renderOreBlock(x: number, y: number, s: number, gemCol: string, hiCol: string): string {
  const p = s / 6;
  return `
    <g>
      <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#334155" stroke="#0f172a" stroke-width="0.8"/>
      <rect x="${x + p * 0.6}" y="${y + p * 0.6}" width="${p * 1.4}" height="${p * 1.2}" fill="#1e293b"/>
      <rect x="${x + p * 3.6}" y="${y + p * 3.8}" width="${p * 1.6}" height="${p * 1.4}" fill="#1e293b"/>
      <!-- Ore Gem Inclusions -->
      <rect x="${x + p}" y="${y + p}" width="${p * 1.5}" height="${p * 1.3}" fill="${gemCol}"/>
      <rect x="${x + p}" y="${y + p}" width="${p * 0.7}" height="${p * 0.7}" fill="${hiCol}"/>
      <rect x="${x + p * 3.4}" y="${y + p * 1.8}" width="${p * 1.6}" height="${p * 1.4}" fill="${gemCol}"/>
      <rect x="${x + p * 3.6}" y="${y + p * 2}" width="${p * 0.7}" height="${p * 0.7}" fill="${hiCol}"/>
      <rect x="${x + p * 1.8}" y="${y + p * 3.5}" width="${p * 1.7}" height="${p * 1.3}" fill="${gemCol}"/>
    </g>
  `;
}

/** Renders Deepslate cavern pattern walls, carved mineshaft void, timber support & warm oak torches. */
function renderCavernAndMineshaft(): string {
  return `
    <rect x="20" y="20" width="260" height="260" fill="url(#diamond_cave_deepslate_pat)"/>
    <!-- Carved Subterranean Cavern Arch Void -->
    <rect x="86" y="80" width="128" height="104" fill="#090d16" stroke="#020617" stroke-width="1.2"/>
    <rect x="92" y="86" width="116" height="94" fill="#0f172a" opacity="0.6"/>
    <!-- Timber Oak Mineshaft Support Frame -->
    <g>
      <rect x="76" y="76" width="10" height="106" fill="#78350f" stroke="#1c1917" stroke-width="0.8"/>
      <rect x="78" y="78" width="3" height="102" fill="#92400e"/>
      <rect x="214" y="76" width="10" height="106" fill="#78350f" stroke="#1c1917" stroke-width="0.8"/>
      <rect x="216" y="78" width="3" height="102" fill="#92400e"/>
      <rect x="74" y="72" width="152" height="10" fill="#92400e" stroke="#1c1917" stroke-width="0.8"/>
      <rect x="76" y="74" width="148" height="3" fill="#b45309"/>
    </g>

    <!-- Warm Oak Wall Torches -->
    <g>
      <circle cx="92" cy="112" r="22" fill="#fb923c" opacity="0.22" filter="url(#diamond_cave_glow)"/>
      <rect x="90" y="114" width="4" height="12" fill="#78350f"/>
      <rect x="89" y="108" width="6" height="6" fill="#f97316"/>
      <rect x="90.5" y="109.5" width="3" height="3" fill="#fef08a"/>

      <circle cx="208" cy="112" r="22" fill="#fb923c" opacity="0.22" filter="url(#diamond_cave_glow)"/>
      <rect x="206" y="114" width="4" height="12" fill="#78350f"/>
      <rect x="205" y="108" width="6" height="6" fill="#f97316"/>
      <rect x="206.5" y="109.5" width="3" height="3" fill="#fef08a"/>
    </g>
  `;
}

/** Renders the Amethyst Geode Cluster, Exposed Ore Seam & Diamond-Loaded Minecart at 6 o'clock. */
function renderOresGeodeAndMinecart(accentColor: string): string {
  return `
    <!-- Exposed Diamond, Emerald & Redstone Ore Vein -->
    ${renderOreBlock(46, 134, 18, '#22d3ee', '#cffafe')}
    ${renderOreBlock(46, 152, 18, '#22d3ee', '#cffafe')}
    ${renderOreBlock(64, 152, 18, '#10b981', '#a7f3d0')}
    ${renderOreBlock(228, 152, 18, '#ef4444', '#fecaca')}

    <!-- Sparkling Amethyst Crystal Geode Cluster (Upper Right Wall) -->
    <g transform="translate(182, 86)" filter="url(#diamond_cave_glow)">
      <polygon points="10,22 14,4 22,22" fill="#a855f7" stroke="#3b0764" stroke-width="0.7"/>
      <polygon points="18,22 25,8 30,22" fill="#c084fc" stroke="#3b0764" stroke-width="0.7"/>
      <polygon points="4,22 8,11 13,22" fill="#9333ea" stroke="#3b0764" stroke-width="0.7"/>
      <rect x="14.5" y="9" width="2.2" height="7" fill="#f3e8ff" opacity="0.8"/>
      <rect x="23" y="12" width="2" height="6" fill="#f3e8ff" opacity="0.8"/>
      <rect x="2" y="21" width="30" height="6" fill="#581c87" stroke="#1e1b4b" stroke-width="0.7"/>
    </g>

    <!-- Iron Rails & Oak Minecart Filled with Diamonds at 6 o'clock -->
    <g transform="translate(120, 178)">
      <!-- Iron Rails & Wooden Ties -->
      <rect x="-12" y="18" width="84" height="2.4" fill="#94a3b8"/>
      <rect x="-8" y="20.4" width="6" height="3" fill="#78350f"/>
      <rect x="8" y="20.4" width="6" height="3" fill="#78350f"/>
      <rect x="24" y="20.4" width="6" height="3" fill="#78350f"/>
      <rect x="40" y="20.4" width="6" height="3" fill="#78350f"/>
      <rect x="56" y="20.4" width="6" height="3" fill="#78350f"/>
      <!-- Sparkling Diamonds Inside Cart -->
      <polygon points="18,5 23,0 28,5 23,9" fill="${accentColor}" stroke="#083344" stroke-width="0.6"/>
      <polygon points="29,6 34,1 39,6 34,10" fill="#67e8f9" stroke="#083344" stroke-width="0.6"/>
      <polygon points="24,8 28,4 32,8 28,11" fill="#a5f3fc"/>
      <!-- Pixel Steel Minecart Body & Wheels -->
      <polygon points="12,5 48,5 45,16 15,16" fill="#64748b" stroke="#0f172a" stroke-width="1"/>
      <rect x="14" y="7" width="32" height="3.2" fill="#94a3b8"/>
      <circle cx="19" cy="17.5" r="2.8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.9"/>
      <circle cx="41" cy="17.5" r="2.8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.9"/>
    </g>
  `;
}

export const diamond_caveTheme: ClockThemeRenderer = {
  name: 'diamond_cave',
  description: 'Deepslate Diamond & Amethyst Mine Watch featuring ore-studded stone bezel, timber mineshaft torches, exposed diamond & emerald ores, crystal amethyst geode, minecart on rails, and diamond pickaxe hands',
  defaultColors: {
    face: '#0f172a',
    dialBorder: '#22d3ee',
    hourTicks: '#67e8f9',
    minuteTicks: '#94a3b8',
    numbers: '#ecfeff',
    hourHand: '#22d3ee',
    minuteHand: '#cbd5e1',
    secondHand: '#f97316',
    accent: '#22d3ee',
    centerCap: '#06b6d4',
    subdialBg: '#090d16'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Diamond & Slate Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.1" y="23.8" width="3.8" height="5.5" fill="${colors.hourTicks}" stroke="#083344" stroke-width="0.7" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<rect x="149.1" y="25.2" width="1.8" height="2.4" fill="${colors.minuteTicks}" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Crisp Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 112 * Math.cos(rad);
        const ry = 150 + 112 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.6'}" font-weight="900" fill="${colors.numbers}" stroke="#090d16" stroke-width="2.6" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label !== undefined ? options.label : 'DEEPSLATE DIAMOND';

    return `
      <defs>
        <clipPath id="diamond_cave_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="diamond_cave_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="diamond_cave_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.6" flood-color="#04070d" flood-opacity="0.8"/>
        </filter>
        <pattern id="diamond_cave_deepslate_pat" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#1e293b"/>
          <rect x="0" y="0" width="12" height="6" fill="#334155" stroke="#090d16" stroke-width="0.6"/>
          <rect x="12" y="0" width="12" height="6" fill="#172033" stroke="#090d16" stroke-width="0.6"/>
          <rect x="6" y="6" width="12" height="6" fill="#0f172a" stroke="#020617" stroke-width="0.6"/>
          <rect x="0" y="12" width="12" height="6" fill="#273549" stroke="#090d16" stroke-width="0.6"/>
          <rect x="12" y="12" width="12" height="6" fill="#1e293b" stroke="#090d16" stroke-width="0.6"/>
          <rect x="6" y="18" width="12" height="6" fill="#334155" stroke="#090d16" stroke-width="0.6"/>
        </pattern>
      </defs>

      <!-- Ore-Studded Cobble & Deepslate Bezel -->
      <circle cx="150" cy="150" r="148.5" fill="#1e293b" stroke="#090d16" stroke-width="1.6"/>
      ${renderOreCavernBezel()}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#090d16" stroke="#1e293b" stroke-width="1.4"/>

      <!-- Clipped Underground Mine & Crystal Geode Scene -->
      <g clip-path="url(#diamond_cave_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="#090d16"/>
        ${renderCavernAndMineshaft()}
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.28"/>
        ${renderOresGeodeAndMinecart(colors.accent)}

        <!-- Outer Vignette Ring for Crisp Chapter Legibility -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#04070d" stroke-width="20" opacity="0.5"/>
      </g>

      <!-- Rim, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Deepslate Mine Plaque -->
      <rect x="86" y="218" width="128" height="15.5" fill="#090d16" stroke="${colors.accent}" stroke-width="1.3"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="6.8" font-weight="800" fill="#a5f3fc" letter-spacing="0.9">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Iconic Stepped Pixel Diamond Pickaxe Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#diamond_cave_shadow)">
        <rect x="148" y="83" width="4" height="72" fill="#92400e" stroke="#1c1917" stroke-width="0.7"/>
        <rect x="145.5" y="79" width="9" height="7" fill="${colors.hourHand}" stroke="#083344" stroke-width="0.8"/>
        <polygon points="133,91 139,82 145.5,80 145.5,85.5 140.5,87.5 137,93" fill="${colors.hourHand}" stroke="#083344" stroke-width="0.75"/>
        <polygon points="167,91 161,82 154.5,80 154.5,85.5 159.5,87.5 163,93" fill="${colors.hourHand}" stroke="#083344" stroke-width="0.75"/>
        <rect x="148" y="80.5" width="4" height="3.5" fill="#cffafe"/>
        <rect x="136.5" y="87" width="3" height="2.8" fill="#e0f2fe"/>
      </g>

      <!-- Sleek Diamond-Steel Sword/Shovel Lance Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#diamond_cave_shadow)">
        <rect x="148.5" y="42" width="3" height="4" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.6"/>
        <rect x="147.2" y="46" width="5.6" height="86" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="149" y="47" width="1.8" height="82" fill="#ffffff" opacity="0.72"/>
        <rect x="142" y="132" width="16" height="4.2" fill="${colors.accent}" stroke="#083344" stroke-width="0.7"/>
        <rect x="148" y="136.2" width="4" height="17" fill="#78350f" stroke="#1c1917" stroke-width="0.7"/>
      </g>

      ${showSeconds ? `
      <!-- Glowing Oak-Torch Spark Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <rect x="149.1" y="34" width="1.8" height="140" fill="${colors.secondHand}"/>
        <rect x="147" y="29" width="6" height="6" fill="${colors.secondHand}" stroke="#451a03" stroke-width="0.6"/>
        <rect x="148.5" y="30.5" width="3" height="3" fill="#fef08a"/>
        <rect x="147.5" y="170" width="5" height="6" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Cut Diamond Block Center Cap -->
      <rect x="143" y="143" width="14" height="14" fill="#083344" stroke="#cffafe" stroke-width="1"/>
      <rect x="145" y="145" width="10" height="10" fill="${colors.centerCap}"/>
      <rect x="146.5" y="146.5" width="4" height="4" fill="#cffafe"/>
    `;
  }
};
