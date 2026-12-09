import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** Renders the Stronghold End Portal Frame bezel socketed with 12 glowing Eyes of Ender at each hour mark. */
function renderEndPortalBezel(): string {
  const frameShades = ['#0f766e', '#115e59', '#134e4a', '#155e75'];
  let ring = '';
  for (let i = 0; i < 36; i++) {
    const deg = i * 10;
    const fill = frameShades[i % frameShades.length];
    ring += `
      <g transform="rotate(${deg} 150 150)">
        <rect x="145.6" y="2.5" width="8.8" height="13" fill="#eab308" stroke="#422006" stroke-width="0.6"/>
        <rect x="146.4" y="3.2" width="7.2" height="7.5" fill="${fill}" stroke="#042f2e" stroke-width="0.5"/>
      </g>
    `;
  }

  // 12 Socketed Eyes of Ender at each hour slot (0, 30, ..., 330 deg)
  let eyes = '';
  for (let h = 0; h < 12; h++) {
    const deg = h * 30;
    eyes += `
      <g transform="rotate(${deg} 150 150)">
        <rect x="143.8" y="3.2" width="12.4" height="12.4" fill="#0d9488" stroke="#042f2e" stroke-width="0.9"/>
        <rect x="145" y="4.4" width="10" height="10" fill="#0f766e" stroke="#fef08a" stroke-width="0.5"/>
        <rect x="146.2" y="5.6" width="7.6" height="7.6" fill="#10b981"/>
        <rect x="148.2" y="6.3" width="3.6" height="6.2" fill="#022c22"/>
        <rect x="146.8" y="6.2" width="1.8" height="1.8" fill="#ecfdf5"/>
      </g>
    `;
  }

  return ring + eyes;
}

/** Renders the stepped End Stone floating main island filled with patterned End Stone grain. */
function renderEndStoneIsland(): string {
  return `
    <g>
      <polygon points="48,166 252,166 252,196 228,196 228,224 196,224 196,256 104,256 104,224 72,224 72,196 48,196" fill="url(#end_stronghold_endstone_pat)" stroke="#a16207" stroke-width="1"/>
      <rect x="52" y="166" width="196" height="4" fill="#fef9c3" opacity="0.7"/>
      <rect x="72" y="196" width="156" height="4" fill="#ca8a04" opacity="0.45"/>
    </g>
  `;
}

/** Renders twin Obsidian End Pillars with End Crystals, a Purpur spire, and an Enderman silhouette. */
function renderEndPillarsAndStructures(accentColor: string): string {
  return `
    <!-- Floating Purpur End City Spire & Chorus Bloom (Far Left) -->
    <g transform="translate(52, 114)">
      <rect x="0" y="18" width="16" height="34" fill="#7e22ce" stroke="#2e1065" stroke-width="0.8"/>
      <rect x="2" y="20" width="6" height="6" fill="#a855f7"/>
      <rect x="8" y="26" width="6" height="6" fill="#c084fc"/>
      <rect x="2" y="34" width="6" height="6" fill="#a855f7"/>
      <rect x="-3" y="12" width="22" height="6" fill="#9333ea" stroke="#2e1065" stroke-width="0.8"/>
      <rect x="6" y="3" width="4" height="9" fill="#fef08a"/>
      <rect x="5" y="1" width="6" height="3" fill="#ffffff"/>
    </g>

    <!-- Twin Obsidian End Pillars + Floating Magenta End Crystals -->
    <g>
      <!-- Left Obsidian Pillar -->
      <rect x="82" y="118" width="16" height="52" fill="#09090b" stroke="#020617" stroke-width="0.9"/>
      <rect x="84" y="122" width="5" height="12" fill="#1e1b4b"/>
      <rect x="90" y="138" width="5" height="14" fill="#312e81"/>
      <rect x="83" y="114" width="14" height="4" fill="#3f3f46" stroke="#09090b" stroke-width="0.7"/>
      <!-- Left End Crystal -->
      <g transform="translate(90, 102)" filter="url(#end_stronghold_glow)">
        <polygon points="0,-9 7,0 0,9 -7,0" fill="#e879f9" stroke="#ffffff" stroke-width="0.8"/>
        <rect x="-2.5" y="-2.5" width="5" height="5" fill="#fae8ff"/>
      </g>

      <!-- Right Obsidian Pillar -->
      <rect x="202" y="112" width="18" height="58" fill="#09090b" stroke="#020617" stroke-width="0.9"/>
      <rect x="205" y="118" width="5" height="14" fill="#1e1b4b"/>
      <rect x="212" y="136" width="5" height="16" fill="#312e81"/>
      <rect x="203" y="108" width="16" height="4" fill="#3f3f46" stroke="#09090b" stroke-width="0.7"/>
      <!-- Right End Crystal -->
      <g transform="translate(211, 96)" filter="url(#end_stronghold_glow)">
        <polygon points="0,-9 7,0 0,9 -7,0" fill="${accentColor}" stroke="#ffffff" stroke-width="0.8"/>
        <rect x="-2.5" y="-2.5" width="5" height="5" fill="#fae8ff"/>
      </g>
    </g>

    <!-- Tall Pixel Enderman Silhouette on Right Island Plateau -->
    <g transform="translate(184, 134)">
      <rect x="3" y="0" width="8" height="8" fill="#09090b" stroke="#27272a" stroke-width="0.5"/>
      <rect x="4" y="3" width="2.2" height="1.6" fill="#f0abfc"/>
      <rect x="7.8" y="3" width="2.2" height="1.6" fill="#f0abfc"/>
      <rect x="4" y="8" width="6" height="11" fill="#09090b"/>
      <rect x="1.5" y="8" width="2.2" height="14" fill="#18181b"/>
      <rect x="10.3" y="8" width="2.2" height="14" fill="#18181b"/>
      <rect x="4.5" y="19" width="2" height="13" fill="#09090b"/>
      <rect x="7.5" y="19" width="2" height="13" fill="#09090b"/>
    </g>
  `;
}

/** Renders the soaring Voxel Ender Dragon silhouetted against the End sky. */
function renderEnderDragonSilhouette(): string {
  return `
    <g transform="translate(150, 86)">
      <!-- Left & Right Swept Voxel Dragon Wings -->
      <polygon points="-6,0 -34,-12 -44,2 -28,6 -12,4" fill="#18181b" stroke="#52525b" stroke-width="0.7"/>
      <polygon points="-14,-4 -30,-8 -22,2" fill="#27272a"/>
      <polygon points="6,0 34,-12 44,2 28,6 12,4" fill="#18181b" stroke="#52525b" stroke-width="0.7"/>
      <polygon points="14,-4 30,-8 22,2" fill="#27272a"/>
      <!-- Stepped Tail & Spinal Plates -->
      <rect x="-4" y="-3" width="8" height="16" fill="#09090b" stroke="#52525b" stroke-width="0.7"/>
      <rect x="-2" y="-1" width="4" height="3" fill="#71717a"/>
      <rect x="-2" y="4" width="4" height="3" fill="#71717a"/>
      <rect x="-2" y="9" width="4" height="3" fill="#71717a"/>
      <!-- Horned Dragon Head & Glowing Purple Eyes -->
      <rect x="-5.5" y="-12" width="11" height="9" fill="#09090b" stroke="#52525b" stroke-width="0.7"/>
      <rect x="-5" y="-15" width="2.5" height="3" fill="#71717a"/>
      <rect x="2.5" y="-15" width="2.5" height="3" fill="#71717a"/>
      <rect x="-3.8" y="-8" width="2.6" height="2" fill="#e879f9"/>
      <rect x="1.2" y="-8" width="2.6" height="2" fill="#e879f9"/>
    </g>
  `;
}

export const end_strongholdTheme: ClockThemeRenderer = {
  name: 'end_stronghold',
  description: 'End Dimension & Stronghold Portal Watch featuring 12 socketed Eyes of Ender hour markers, Ender Dragon silhouette, Purpur tower, Enderman, obsidian pillars with End Crystals, and Purpur/End Rod hands',
  defaultColors: {
    face: '#1e1b4b',
    dialBorder: '#14b8a6',
    hourTicks: '#34d399',
    minuteTicks: '#a78bfa',
    numbers: '#fef9c3',
    hourHand: '#c084fc',
    minuteHand: '#fef9c3',
    secondHand: '#e879f9',
    accent: '#e879f9',
    centerCap: '#10b981',
    subdialBg: '#05020d'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 End Portal & Chorus Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.1" y="23.8" width="3.8" height="5.5" fill="${colors.hourTicks}" stroke="#022c22" stroke-width="0.7" transform="rotate(${angle} 150 150)"/>`;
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
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.6'}" font-weight="900" fill="${colors.numbers}" stroke="#05020d" stroke-width="2.6" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label !== undefined ? options.label : 'END STRONGHOLD';

    return `
      <defs>
        <clipPath id="end_stronghold_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="end_stronghold_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="end_stronghold_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.7" flood-color="#030108" flood-opacity="0.85"/>
        </filter>
        <radialGradient id="end_stronghold_void" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stop-color="#2e1065"/>
          <stop offset="58%" stop-color="#0f0722"/>
          <stop offset="100%" stop-color="#05020d"/>
        </radialGradient>
        <pattern id="end_stronghold_endstone_pat" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#fde68a"/>
          <rect x="0" y="0" width="6" height="6" fill="#fef9c3"/>
          <rect x="12" y="2" width="6" height="6" fill="#eab308" opacity="0.65"/>
          <rect x="4" y="10" width="8" height="4" fill="#fef08a"/>
          <rect x="14" y="12" width="6" height="6" fill="#ca8a04" opacity="0.45"/>
          <rect x="2" y="16" width="6" height="6" fill="#eab308" opacity="0.5"/>
          <rect x="10" y="18" width="6" height="6" fill="#fef9c3"/>
        </pattern>
      </defs>

      <!-- Stronghold End Portal Frame & 12 Socketed Eyes of Ender Bezel -->
      <circle cx="150" cy="150" r="148.5" fill="#042f2e" stroke="#020617" stroke-width="1.6"/>
      ${renderEndPortalBezel()}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#05020d" stroke="#0f766e" stroke-width="1.4"/>

      <!-- Clipped End Dimension Void, Island, Pillars & Dragon -->
      <g clip-path="url(#end_stronghold_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#end_stronghold_void)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.28"/>

        <!-- Cosmic End Void Star Pixels & Drifting Sparks -->
        <rect x="66" y="72" width="2.5" height="2.5" fill="#34d399" opacity="0.8"/>
        <rect x="114" y="54" width="2.2" height="2.2" fill="#f5d0fe" opacity="0.85"/>
        <rect x="184" y="58" width="2.5" height="2.5" fill="#c084fc" opacity="0.8"/>
        <rect x="228" y="76" width="2.2" height="2.2" fill="#a7f3d0" opacity="0.75"/>
        <rect x="104" y="114" width="2" height="2" fill="#e879f9" opacity="0.7"/>
        <rect x="192" y="122" width="2" height="2" fill="#34d399" opacity="0.7"/>

        ${renderEndStoneIsland()}
        ${renderEndPillarsAndStructures(colors.accent)}
        ${renderEnderDragonSilhouette()}

        <!-- Cosmic Rim Vignette for Crisp Chapter Legibility -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#030108" stroke-width="20" opacity="0.48"/>
      </g>

      <!-- Frame, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- End Stone & Teal Portal Plaque -->
      <rect x="86" y="218" width="128" height="15.5" fill="#05020d" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="6.8" font-weight="800" fill="#a7f3d0" letter-spacing="0.9">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Enchanted Purpur Dragon-Scale Broadsword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#end_stronghold_shadow)">
        <rect x="148.2" y="72" width="3.6" height="4.5" fill="${colors.hourHand}" stroke="#2e1065" stroke-width="0.6"/>
        <rect x="146.5" y="76.5" width="7" height="54" fill="${colors.hourHand}" stroke="#2e1065" stroke-width="0.8"/>
        <rect x="148.5" y="78" width="2.2" height="50" fill="#fae8ff" opacity="0.72"/>
        <rect x="139.5" y="130" width="21" height="5" fill="#581c87" stroke="#09090b" stroke-width="0.8"/>
        <rect x="141.5" y="131.2" width="17" height="2.4" fill="${colors.accent}"/>
        <rect x="147.8" y="135" width="4.4" height="18" fill="#18181b" stroke="#09090b" stroke-width="0.7"/>
        <rect x="145.8" y="153" width="8.4" height="5" fill="${colors.dialBorder}" stroke="#022c22" stroke-width="0.7"/>
      </g>

      <!-- Luminous End Rod Spire Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#end_stronghold_shadow)">
        <rect x="147.8" y="42" width="4.4" height="90" fill="${colors.minuteHand}" stroke="#4c1d95" stroke-width="0.8"/>
        <rect x="149" y="44" width="2" height="86" fill="#ffffff"/>
        <rect x="145.2" y="130" width="9.6" height="9" fill="#6b21a8" stroke="#1e1b4b" stroke-width="0.8"/>
        <rect x="147.8" y="139" width="4.4" height="15" fill="#18181b" stroke="#09090b" stroke-width="0.7"/>
      </g>

      ${showSeconds ? `
      <!-- Orbiting Ender Pearl & Dragon Breath Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <rect x="149.1" y="34" width="1.8" height="140" fill="${colors.secondHand}"/>
        <rect x="147" y="29" width="6" height="6" fill="#0d9488" stroke="#022c22" stroke-width="0.6"/>
        <rect x="148.4" y="30.4" width="3.2" height="3.2" fill="#a7f3d0"/>
        <rect x="147.5" y="170" width="5" height="6" fill="${colors.accent}" stroke="#09090b" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Master Eye of Ender Center Cabochon -->
      <rect x="143" y="143" width="14" height="14" fill="#022c22" stroke="#34d399" stroke-width="1"/>
      <rect x="145" y="145" width="10" height="10" fill="${colors.centerCap}"/>
      <rect x="148.5" y="146" width="3" height="8" fill="#022c22"/>
      <rect x="146.5" y="146.5" width="2" height="2" fill="#a7f3d0"/>
    `;
  }
};
