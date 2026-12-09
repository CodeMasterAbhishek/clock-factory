import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** Renders the Netherrack & Gilded Blackstone pixel bezel studded with gold nuggets. */
function renderNetherrackGoldBezel(): string {
  const netherrack = ['#450a0a', '#7f1d1d', '#5c1414', '#2c0b0e', '#691313'];
  let blocks = '';
  for (let i = 0; i < 36; i++) {
    const deg = i * 10;
    const shade = netherrack[i % netherrack.length];
    const goldOre =
      i % 4 === 1
        ? `<rect x="147.2" y="5.5" width="4" height="3.2" fill="#facc15" stroke="#713f12" stroke-width="0.4"/>
           <rect x="149.8" y="10.2" width="3" height="2.8" fill="#eab308"/>`
        : i % 5 === 3
          ? `<rect x="147.8" y="9.5" width="4.2" height="3" fill="#a855f7" opacity="0.7"/>`
          : '';
    blocks += `
      <g transform="rotate(${deg} 150 150)">
        <rect x="145.6" y="2.5" width="8.8" height="13" fill="${shade}" stroke="#140404" stroke-width="0.65"/>
        <rect x="146.4" y="3.5" width="3.2" height="2" fill="#991b1b" opacity="0.5"/>
        ${goldOre}
      </g>
    `;
  }
  return blocks;
}

/** Renders a single pixel-mottled Obsidian block tile. */
function renderObsidianBlock(x: number, y: number, w: number, h: number, seed: number): string {
  const shade = seed % 2 === 0 ? '#1e1b4b' : '#312e81';
  const fleck = seed % 3 === 0 ? '#7e22ce' : '#581c87';
  return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#09090b" stroke="#020617" stroke-width="0.55"/>
      <rect x="${x + 1.5}" y="${y + 1.5}" width="${(w * 0.48).toFixed(1)}" height="${(h * 0.45).toFixed(1)}" fill="${shade}"/>
      <rect x="${(x + w * 0.54).toFixed(1)}" y="${(y + h * 0.5).toFixed(1)}" width="${(w * 0.34).toFixed(1)}" height="${(h * 0.34).toFixed(1)}" fill="${fleck}"/>
      <rect x="${x + 2}" y="${(y + h * 0.65).toFixed(1)}" width="2.4" height="2.2" fill="#a855f7" opacity="0.55"/>
    </g>
  `;
}

/** Renders hanging Glowstone cluster + blocky floating Nether Ghast. */
function renderCavernUpperDetails(): string {
  return `
    <!-- Hanging Ceiling Glowstone Cluster (Upper Right) -->
    <g transform="translate(198, 54)">
      <rect x="4" y="0" width="12" height="10" fill="#78350f" stroke="#451a03" stroke-width="0.6"/>
      <rect x="0" y="9" width="10" height="10" fill="#f59e0b" stroke="#78350f" stroke-width="0.6"/>
      <rect x="10" y="9" width="10" height="10" fill="#eab308" stroke="#78350f" stroke-width="0.6"/>
      <rect x="5" y="18" width="10" height="9" fill="#fef08a" stroke="#b45309" stroke-width="0.6"/>
      <rect x="2" y="11" width="4" height="4" fill="#fef9c3"/>
      <rect x="12" y="12" width="4" height="4" fill="#fef08a"/>
    </g>

    <!-- Floating Blocky White Nether Ghast (Upper Left) -->
    <g transform="translate(74, 78)">
      <rect x="0" y="0" width="18" height="18" fill="#f1f5f9" stroke="#475569" stroke-width="0.7"/>
      <rect x="1.5" y="1.5" width="15" height="4" fill="#ffffff"/>
      <rect x="3" y="6.5" width="4" height="2.2" fill="#0f172a"/>
      <rect x="11" y="6.5" width="4" height="2.2" fill="#0f172a"/>
      <rect x="4.5" y="8.7" width="1.8" height="2.2" fill="#38bdf8"/>
      <rect x="12.5" y="8.7" width="1.8" height="2.2" fill="#38bdf8"/>
      <rect x="6.5" y="11" width="5" height="4" fill="#7f1d1d"/>
      <rect x="7.5" y="11.8" width="3" height="2.4" fill="#dc2626"/>
      <!-- Tentacles -->
      <rect x="2" y="18" width="2.2" height="8" fill="#cbd5e1"/>
      <rect x="6.5" y="18" width="2.2" height="10" fill="#e2e8f0"/>
      <rect x="11" y="18" width="2.2" height="7" fill="#cbd5e1"/>
      <rect x="14.5" y="18" width="2.2" height="9" fill="#94a3b8"/>
    </g>
  `;
}

/** Renders the Obsidian Nether Portal Frame grounded on a Nether Brick pedestal + Swirling Portal Vortex. */
function renderObsidianPortalFrame(): string {
  // 4 columns wide (17px each -> 68px), 5 rows tall (17px each -> 85px), grounded on Nether Brick stairs (y=163..173)
  const x0 = 116;
  const y0 = 78;
  const s = 17;
  let frame = '';
  for (let col = 0; col < 4; col++) {
    frame += renderObsidianBlock(x0 + col * s, y0, s, s, col + 1);
    frame += renderObsidianBlock(x0 + col * s, y0 + 4 * s, s, s, col + 5);
  }
  for (let row = 1; row < 4; row++) {
    frame += renderObsidianBlock(x0, y0 + row * s, s, s, row * 2);
    frame += renderObsidianBlock(x0 + 3 * s, y0 + row * s, s, s, row * 3 + 1);
  }

  return `
    <g>
      <!-- Stepped Nether Brick Altar Plinth Grounding Portal to Magma Floor -->
      <rect x="108" y="162" width="84" height="6" fill="#45141b" stroke="#1a0507" stroke-width="0.8"/>
      <rect x="102" y="168" width="96" height="6" fill="#311015" stroke="#1a0507" stroke-width="0.8"/>
      <!-- Swirling Nether Portal Aperture -->
      <rect x="${x0 + s}" y="${y0 + s}" width="${s * 2}" height="${s * 3}" fill="url(#nether_portal_vortex)"/>
      <g filter="url(#nether_portal_glow)" opacity="0.88">
        <rect x="${x0 + s + 4}" y="${y0 + s + 5}" width="10" height="15" fill="#e879f9" opacity="0.45"/>
        <rect x="${x0 + s + 17}" y="${y0 + s + 14}" width="12" height="17" fill="#c084fc" opacity="0.5"/>
        <rect x="${x0 + s + 7}" y="${y0 + s + 31}" width="16" height="12" fill="#f5d0fe" opacity="0.38"/>
        <rect x="${x0 + s + 6}" y="${y0 + s + 10}" width="3.5" height="3.5" fill="#fae8ff"/>
        <rect x="${x0 + s + 25}" y="${y0 + s + 36}" width="3.5" height="3.5" fill="#e879f9"/>
      </g>
      ${frame}
    </g>
  `;
}

/** Renders Nether Brick Fortress pillars, hanging cyan Soul Lanterns, and cracked Magma & Lava base. */
function renderFortressAndMagmaBase(): string {
  return `
    <!-- Flanking Nether Brick Pillars -->
    <g>
      <rect x="64" y="114" width="18" height="72" fill="#311015" stroke="#1a0507" stroke-width="0.9"/>
      <rect x="218" y="114" width="18" height="72" fill="#311015" stroke="#1a0507" stroke-width="0.9"/>
      <!-- Hanging Soul Fire Lanterns -->
      <line x1="88" y1="114" x2="88" y2="128" stroke="#64748b" stroke-width="1.2"/>
      <rect x="83" y="128" width="10" height="12" fill="#1e293b" stroke="#0f172a" stroke-width="0.8"/>
      <rect x="85" y="131" width="6" height="7" fill="#22d3ee" filter="url(#nether_portal_glow)"/>
      <rect x="86.5" y="132" width="3" height="4" fill="#cffafe"/>

      <line x1="212" y1="114" x2="212" y2="128" stroke="#64748b" stroke-width="1.2"/>
      <rect x="207" y="128" width="10" height="12" fill="#1e293b" stroke="#0f172a" stroke-width="0.8"/>
      <rect x="209" y="131" width="6" height="7" fill="#22d3ee" filter="url(#nether_portal_glow)"/>
      <rect x="210.5" y="132" width="3" height="4" fill="#cffafe"/>
    </g>

    <!-- Cascading Molten Lava Fall & Cracked Magma Terrain -->
    <g>
      <rect x="40" y="170" width="220" height="110" fill="#2a0808"/>
      <!-- Glowing Lava Stream on Left & Pool -->
      <rect x="46" y="134" width="12" height="58" fill="#ea580c"/>
      <rect x="49" y="134" width="5" height="58" fill="#facc15"/>
      <rect x="40" y="176" width="220" height="14" fill="#dc2626" opacity="0.85"/>
      <rect x="52" y="178" width="62" height="6" fill="#f97316"/>
      <rect x="184" y="178" width="62" height="6" fill="#fb923c"/>
      <!-- Cracked Magma & Netherrack Blocks at Base -->
      <rect x="40" y="190" width="220" height="90" fill="#450a0a"/>
      <rect x="92" y="192" width="14" height="10" fill="#ea580c" stroke="#1c1917" stroke-width="0.8"/>
      <rect x="95" y="195" width="7" height="4" fill="#fef08a"/>
      <rect x="194" y="192" width="14" height="10" fill="#ea580c" stroke="#1c1917" stroke-width="0.8"/>
      <rect x="197" y="195" width="7" height="4" fill="#fde047"/>
    </g>
  `;
}

export const nether_portalTheme: ClockThemeRenderer = {
  name: 'nether_portal',
  description: 'Nether Obsidian Portal Watch with gilded blackstone bezel, swirling amethyst obsidian portal, floating Ghast, cyan soul lanterns, lava falls, magma terrain, and Blaze/Netherite blade hands',
  defaultColors: {
    face: '#7f1d1d',
    dialBorder: '#a855f7',
    hourTicks: '#facc15',
    minuteTicks: '#fca5a5',
    numbers: '#fef2f2',
    hourHand: '#fbbf24',
    minuteHand: '#cbd5e1',
    secondHand: '#e879f9',
    accent: '#a855f7',
    centerCap: '#9333ea',
    subdialBg: '#1c0404'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Nether Gold & Fire Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.1" y="23.8" width="3.8" height="5.5" fill="${colors.hourTicks}" stroke="#140404" stroke-width="0.7" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.6'}" font-weight="900" fill="${colors.numbers}" stroke="#1a0404" stroke-width="2.6" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label !== undefined ? options.label : 'NETHER OBSIDIAN';

    return `
      <defs>
        <clipPath id="nether_portal_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="nether_portal_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.8" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="nether_portal_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.7" flood-color="#050205" flood-opacity="0.82"/>
        </filter>
        <linearGradient id="nether_portal_cavern" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c0505"/>
          <stop offset="55%" stop-color="#7f1d1d"/>
          <stop offset="100%" stop-color="#1c0404"/>
        </linearGradient>
        <linearGradient id="nether_portal_vortex" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6b21a8"/>
          <stop offset="50%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>
      </defs>

      <!-- Netherrack & Gilded Blackstone Bezel -->
      <circle cx="150" cy="150" r="148.5" fill="#2c0b0e" stroke="#090304" stroke-width="1.6"/>
      ${renderNetherrackGoldBezel()}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#140404" stroke="#3b0764" stroke-width="1.4"/>

      <!-- Clipped Nether Fortress & Obsidian Portal Scene -->
      <g clip-path="url(#nether_portal_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#nether_portal_cavern)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.3"/>

        ${renderCavernUpperDetails()}
        ${renderFortressAndMagmaBase()}
        ${renderObsidianPortalFrame()}

        <!-- Edge Vignette Ring for Crisp Numerals -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#090204" stroke-width="20" opacity="0.48"/>
      </g>

      <!-- Rim, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Obsidian Dimension Plaque -->
      <rect x="86" y="218" width="128" height="15.5" fill="#09040e" stroke="${colors.accent}" stroke-width="1.3"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="6.8" font-weight="800" fill="#e9d5ff" letter-spacing="0.9">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Glowing Golden Blaze-Rod Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#nether_portal_shadow)">
        <rect x="147.2" y="76" width="5.6" height="80" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <rect x="148.5" y="78" width="2.4" height="74" fill="#fef08a"/>
        <rect x="145.5" y="84" width="9" height="4" fill="#ea580c" stroke="#451a03" stroke-width="0.6"/>
        <rect x="145.5" y="102" width="9" height="4" fill="#ea580c" stroke="#451a03" stroke-width="0.6"/>
        <rect x="145.5" y="120" width="9" height="4" fill="#ea580c" stroke="#451a03" stroke-width="0.6"/>
      </g>

      <!-- Enchanted Netherite Greatsword Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#nether_portal_shadow)">
        <rect x="148.5" y="42" width="3" height="4" fill="${colors.minuteHand}" stroke="#09090b" stroke-width="0.6"/>
        <rect x="147" y="46" width="6" height="86" fill="${colors.minuteHand}" stroke="#09090b" stroke-width="0.8"/>
        <rect x="149" y="47" width="2" height="82" fill="#e9d5ff" opacity="0.65"/>
        <rect x="141" y="132" width="18" height="4.4" fill="${colors.accent}" stroke="#09090b" stroke-width="0.7"/>
        <rect x="148" y="136.4" width="4" height="17" fill="#3f3f46" stroke="#09090b" stroke-width="0.7"/>
      </g>

      ${showSeconds ? `
      <!-- Glowing Ender-Fire Charge Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <rect x="149.1" y="34" width="1.8" height="140" fill="${colors.secondHand}"/>
        <rect x="147" y="29" width="6" height="6" fill="${colors.secondHand}" stroke="#3b0764" stroke-width="0.6"/>
        <rect x="148.5" y="30.5" width="3" height="3" fill="#fef08a"/>
        <rect x="147.5" y="170" width="5" height="6" fill="${colors.accent}" stroke="#09090b" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Crying Obsidian & Amethyst Center Cabochon -->
      <rect x="143" y="143" width="14" height="14" fill="#09090b" stroke="#c084fc" stroke-width="1"/>
      <rect x="145" y="145" width="10" height="10" fill="${colors.centerCap}"/>
      <rect x="147" y="147" width="4" height="4" fill="#f5d0fe"/>
    `;
  }
};
