import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderArcaneRune(index: number): string {
  const angle = index * 30;
  // Original geometric alchemical line sigils (zero external trademarks)
  const paths = [
    'M 0 -4 L 0 4 M -2.5 -1.5 L 0 -4 L 2.5 -1.5',
    'M -2.5 -3.5 L 2.5 3.5 M 2.5 -3.5 L -2.5 3.5 M -2.5 0 L 2.5 0',
    'M 0 -4 L 3 0 L 0 4 L -3 0 Z',
    'M -2.5 -4 L -2.5 4 M -2.5 -1 L 2.5 -3.5 M -2.5 1 L 2.5 3.5',
    'M -2.5 3.5 L 0 -4 L 2.5 3.5 M -1.6 1 L 1.6 1',
    'M -2.5 -3.5 L 2.5 -3.5 L -2.5 3.5 L 2.5 3.5'
  ];
  const d = paths[index % paths.length];
  return `
    <g transform="rotate(${angle} 150 150) translate(150 11)">
      <path d="${d}" fill="none" stroke="#451a03" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#fef08a" stroke-width="0.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
    </g>
  `;
}

function renderCornerFiligree(angleDeg: number): string {
  return `
    <g transform="rotate(${angleDeg} 150 150)">
      <path d="M 150 28 C 142 33 136 39 138 46 C 140 50 146 48 145 43 C 144 40 140 41 141 44" fill="none" stroke="#d97706" stroke-width="1.2" opacity="0.85"/>
      <path d="M 150 28 C 158 33 164 39 162 46 C 160 50 154 48 155 43 C 156 40 160 41 159 44" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.85"/>
      <path d="M 134 36 Q 150 46 166 36" fill="none" stroke="#b45309" stroke-width="0.9" opacity="0.75"/>
      <circle cx="150" cy="34" r="1.8" fill="#fef08a" stroke="#78350f" stroke-width="0.6"/>
      <circle cx="139" cy="40" r="1.1" fill="#f59e0b"/>
      <circle cx="161" cy="40" r="1.1" fill="#f59e0b"/>
    </g>
  `;
}

function renderCardinalManaGem(angleDeg: number, lightHex: string, midHex: string, darkHex: string): string {
  return `
    <g transform="rotate(${angleDeg} 150 150)">
      <!-- Glowing Mana Aura -->
      <circle cx="150" cy="30" r="9.5" fill="${midHex}" opacity="0.32" filter="url(#fantasy_grimoire_glow)"/>
      <!-- Antique Brass Claw Bezel Mount -->
      <polygon points="150,21 156.5,25.5 156.5,34.5 150,39 143.5,34.5 143.5,25.5" fill="#78350f" stroke="#fbbf24" stroke-width="1"/>
      <!-- Faceted Hexagonal Crystal Gem -->
      <polygon points="150,23 154.8,26.5 154.8,33.5 150,37 145.2,33.5 145.2,26.5" fill="${midHex}" stroke="#0f172a" stroke-width="0.6"/>
      <polygon points="150,23 154.8,26.5 150,30 145.2,26.5" fill="${lightHex}"/>
      <polygon points="150,30 154.8,26.5 154.8,33.5 150,37" fill="${darkHex}"/>
      <polygon points="150,25.5 152.2,28.5 150,33.5 147.8,28.5" fill="#ffffff" opacity="0.55"/>
    </g>
  `;
}

export const fantasy_grimoireTheme: ClockThemeRenderer = {
  name: 'fantasy_grimoire',
  description: 'Arcane Mana Grimoire enchanted spellbook compass with obsidian stone dial, aged brass summoning circles, cyan & amethyst cardinal mana gems, ornate runic bezel, and wizard-staff hands',
  defaultColors: {
    face: '#1e1035',
    dialBorder: '#d97706',
    hourTicks: '#fbbf24',
    minuteTicks: '#a78bfa',
    numbers: '#fef3c7',
    hourHand: '#fbbf24',
    minuteHand: '#fde68a',
    secondHand: '#22d3ee',
    accent: '#a855f7',
    centerCap: '#d97706',
    subdialBg: '#0c0818'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 24 Hammered Bezel Notches + 12 Engraved Runic Glyphs on Gold Rim
    let bezelRunes = '';
    for (let i = 0; i < 12; i++) {
      bezelRunes += renderArcaneRune(i);
    }
    let bezelRidges = '';
    for (let i = 0; i < 24; i++) {
      bezelRidges += `<line x1="150" y1="2.5" x2="150" y2="6" stroke="#451a03" stroke-width="1" opacity="0.45" transform="rotate(${i * 15} 150 150)"/>`;
    }

    // 12 Inner Summoning Circle Orbital Sigils
    let orbitalSigils = '';
    for (let i = 0; i < 12; i++) {
      const angle = i * 30 + 15;
      orbitalSigils += `
        <g transform="rotate(${angle} 150 150)">
          <circle cx="150" cy="78" r="3.4" fill="none" stroke="#d97706" stroke-width="0.7" opacity="0.75"/>
          <polygon points="150,75.5 152,78 150,80.5 148,78" fill="${i % 2 === 0 ? '#22d3ee' : '#c084fc'}" opacity="0.8"/>
        </g>
      `;
    }

    // 60 Precision Astrolabe Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          if (i % 15 !== 0) {
            ticks += `<polygon points="150,24 147.5,31 152.5,31" fill="${colors.hourTicks}" stroke="#451a03" stroke-width="0.5" transform="rotate(${angle} 150 150)"/>`;
          }
        } else {
          ticks += `<circle cx="150" cy="27.5" r="0.95" fill="${colors.minuteTicks}" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals (default Roman for Grimoire, or Arabic if requested)
    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 101 * Math.cos(rad);
        const ry = 150 + 101 * Math.sin(rad) + 3.5;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="${useArabic ? '10.5' : '9.5'}" font-weight="700" fill="${colors.numbers}" stroke="#090514" stroke-width="1.8" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'ARCANE MANA GRIMOIRE';

    return `
      <defs>
        <clipPath id="fantasy_grimoire_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="fantasy_grimoire_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="fantasy_grimoire_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="fantasy_grimoire_gold_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="28%" stop-color="#d97706"/>
          <stop offset="65%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <radialGradient id="fantasy_grimoire_obsidian" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#2e1065"/>
          <stop offset="50%" stop-color="#130926"/>
          <stop offset="100%" stop-color="#06040d"/>
        </radialGradient>
        <radialGradient id="fantasy_grimoire_core_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.95"/>
          <stop offset="55%" stop-color="#a855f7" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#06040d" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Ornate Engraved Antique Gold Runic Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#fantasy_grimoire_gold_bezel)" stroke="#2e1005" stroke-width="1.8"/>
      ${bezelRidges}
      ${bezelRunes}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.8"/>
      <circle cx="150" cy="150" r="128.5" fill="#090514" stroke="#fbbf24" stroke-width="0.9"/>

      <!-- Clipped Obsidian Spellbook & Arcane Summoning Geometry -->
      <g clip-path="url(#fantasy_grimoire_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#fantasy_grimoire_obsidian)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Intricate Corner Scroll Filigree (4 Diagonal Quadrants) -->
        ${renderCornerFiligree(45)}
        ${renderCornerFiligree(135)}
        ${renderCornerFiligree(225)}
        ${renderCornerFiligree(315)}

        <!-- Outer & Inner Aged Brass Arcane Summoning Circles -->
        <circle cx="150" cy="150" r="90" fill="none" stroke="#d97706" stroke-width="1.1" opacity="0.65"/>
        <circle cx="150" cy="150" r="85" fill="none" stroke="#fbbf24" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.7"/>
        <circle cx="150" cy="150" r="72" fill="none" stroke="#b45309" stroke-width="0.9" opacity="0.65"/>
        <circle cx="150" cy="150" r="58" fill="none" stroke="#22d3ee" stroke-width="0.7" opacity="0.45"/>
        <circle cx="150" cy="150" r="38" fill="none" stroke="#fbbf24" stroke-width="1" opacity="0.7"/>

        <!-- Etched Octagram & Hexagram Summoning Star Polygons -->
        <rect x="108" y="108" width="84" height="84" fill="none" stroke="#d97706" stroke-width="0.9" opacity="0.6"/>
        <rect x="108" y="108" width="84" height="84" fill="none" stroke="#fbbf24" stroke-width="0.9" opacity="0.6" transform="rotate(45 150 150)"/>
        <polygon points="150,84 207,183 93,183" fill="none" stroke="#a855f7" stroke-width="0.8" opacity="0.55"/>
        <polygon points="150,216 207,117 93,117" fill="none" stroke="#22d3ee" stroke-width="0.8" opacity="0.55"/>

        ${orbitalSigils}

        <!-- Center Mana Crystal Core Aura & Faceted Circle -->
        <circle cx="150" cy="150" r="32" fill="url(#fantasy_grimoire_core_glow)" filter="url(#fantasy_grimoire_glow)"/>
        <polygon points="150,124 168,132 176,150 168,168 150,176 132,168 124,150 132,132" fill="#0c0818" fill-opacity="0.75" stroke="#fbbf24" stroke-width="1"/>
        <polygon points="150,130 164,136 170,150 164,164 150,170 136,164 130,150 136,136" fill="none" stroke="#67e8f9" stroke-width="0.8" opacity="0.7"/>

        <!-- Subtle Vignette Ring -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#040208" stroke-width="20" opacity="0.35"/>
      </g>

      <!-- Ticks, Numerals & Cardinal Socketed Mana Crystal Gems -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>
      ${renderCardinalManaGem(0, '#a5f3fc', '#06b6d4', '#164e63')}
      ${renderCardinalManaGem(90, '#f5d0fe', '#a855f7', '#581c87')}
      ${renderCardinalManaGem(180, '#a5f3fc', '#06b6d4', '#164e63')}
      ${renderCardinalManaGem(270, '#f5d0fe', '#a855f7', '#581c87')}

      <!-- Engraved Brass Grimoire Scroll Plaque -->
      <rect x="82" y="213" width="136" height="15" rx="7.5" fill="#0c0818" fill-opacity="0.88" stroke="${colors.dialBorder}" stroke-width="1"/>
      <text x="150" y="223.2" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="7.2" font-weight="700" fill="#fef3c7" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Enchanted Gold Wizard-Staff Hour Hand (Crescent Orb Scepter) -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#fantasy_grimoire_shadow)">
        <polygon points="150,90 147,145 150,164 153,145" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <path d="M 142 136 Q 150 128 158 136" fill="none" stroke="${colors.hourHand}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 142 84 A 9 9 0 1 0 158 84 A 7 7 0 1 1 142 84 Z" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <circle cx="150" cy="80" r="4.5" fill="${colors.accent}" stroke="#fef08a" stroke-width="0.9"/>
        <circle cx="148.6" cy="78.6" r="1.4" fill="#ffffff" opacity="0.85"/>
      </g>

      <!-- Enchanted Gold Archmage Rune-Staff Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#fantasy_grimoire_shadow)">
        <polygon points="150,48 147.2,146 150,162 152.8,146" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
        <polygon points="150,36 144,49 150,56 156,49" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <polygon points="150,40 147,48.5 150,53 153,48.5" fill="${colors.accent}"/>
        <line x1="143.5" y1="54" x2="156.5" y2="54" stroke="${colors.minuteHand}" stroke-width="2" stroke-linecap="round"/>
        <line x1="150" y1="62" x2="150" y2="140" stroke="#78350f" stroke-width="0.9" opacity="0.6"/>
      </g>

      ${showSeconds ? `
      <!-- Astral Mana Filament Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="29" stroke="${colors.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <polygon points="150,24 147.5,31 150,35 152.5,31" fill="${colors.secondHand}" stroke="#ffffff" stroke-width="0.5"/>
        <circle cx="150" cy="172" r="4.2" fill="none" stroke="${colors.secondHand}" stroke-width="1.3"/>
      </g>
      ` : ''}

      <!-- Socketed Center Arcane Seal -->
      <circle cx="150" cy="150" r="7.5" fill="#1e1035" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <polygon points="150,145.5 154,150 150,154.5 146,150" fill="${colors.accent}" stroke="#fef08a" stroke-width="0.6"/>
    `;
  }
};
