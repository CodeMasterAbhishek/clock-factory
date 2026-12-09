import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const guilloche_emeraldTheme: ClockThemeRenderer = {
  name: 'guilloche_emerald',
  description: 'Imperial emerald sunburst watch with clous-de-paris diamond guilloche medallion, ivory-gold pearl railway ring, 18k Roman numerals, and Dauphine hands',
  defaultColors: {
    face: '#064e3b',
    dialBorder: '#eab308',
    hourTicks: '#fde047',
    minuteTicks: '#fef3c7',
    numbers: '#fde68a',
    hourHand: '#fde047',
    minuteHand: '#fef08a',
    secondHand: '#f59e0b',
    accent: '#fbbf24',
    centerCap: '#fde047',
    subdialBg: '#022c22'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Ivory-gold beaded pearl railway ring (r=120..127)
    let pearlTrack = '';
    if (options.showTicks !== false) {
      pearlTrack += `<circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="0.8" opacity="0.85"/>`;
      pearlTrack += `<circle cx="150" cy="150" r="119.5" fill="none" stroke="${colors.dialBorder}" stroke-width="0.8" opacity="0.85"/>`;
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        const isFive = i % 5 === 0;
        const rDot = isFive ? 1.85 : 1.05;
        pearlTrack += `<circle cx="150" cy="26.8" r="${rDot}" fill="${isFive ? colors.hourTicks : colors.minuteTicks}" stroke="#451a03" stroke-width="0.3" transform="rotate(${angle} 150 150)"/>`;
      }
    }

    // Faceted 18k yellow-gold obelisk markers at all 12 hours
    let obeliskMarkers = '';
    for (let i = 0; i < 12; i++) {
      const deg = i * 30;
      obeliskMarkers += `
        <g transform="rotate(${deg} 150 150)" filter="url(#guilloche_emerald_soft_shadow)">
          <polygon points="150,41 147.6,32.5 150,31 152.4,32.5" fill="${colors.hourTicks}" stroke="#78350f" stroke-width="0.45"/>
          <polygon points="150,41 150,31 152.4,32.5" fill="#78350f" opacity="0.32"/>
        </g>
      `;
    }

    // Applied brushed 18k yellow-gold sculpted numerals (Roman by default, Arabic when 'arabic')
    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 97.5 * Math.cos(rad);
        const ry = 150 + 97.5 * Math.sin(rad) + 3.5;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="${useArabic ? '10.6' : '9.6'}" font-weight="700" fill="${colors.numbers}" stroke="#022c22" stroke-width="1.1" paint-order="stroke" letter-spacing="0.4">${txt}</text>`;
      }
    }

    // Subtle radial sunburst metallic shimmer rays across dial
    let sunburstRays = '';
    for (let i = 0; i < 36; i++) {
      const deg = i * 10;
      const op = i % 2 === 0 ? '0.13' : '0.04';
      sunburstRays += `<polygon points="150,150 144,20 156,20" fill="#fde68a" opacity="${op}" transform="rotate(${deg} 150 150)"/>`;
    }

    const labelText = options.label || 'IMPERIAL EMERALD CLOUS DE PARIS';

    return `
      <defs>
        <clipPath id="guilloche_emerald_dial_clip">
          <circle cx="150" cy="150" r="130"/>
        </clipPath>
        <clipPath id="guilloche_emerald_medallion_clip">
          <circle cx="150" cy="150" r="83"/>
        </clipPath>
        <filter id="guilloche_emerald_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <filter id="guilloche_emerald_soft_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="1.1" stdDeviation="1" flood-color="#011c15" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="guilloche_emerald_gold_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="28%" stop-color="#eab308"/>
          <stop offset="58%" stop-color="#854d0e"/>
          <stop offset="85%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
        <radialGradient id="guilloche_emerald_sunburst_vignette" cx="48%" cy="44%" r="60%">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#064e3b" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#011c15" stop-opacity="0.68"/>
        </radialGradient>
        <pattern id="guilloche_emerald_hobnail" width="8" height="8" patternUnits="userSpaceOnUse">
          <polygon points="0,0 8,0 4,4" fill="#6ee7b7" opacity="0.2"/>
          <polygon points="0,0 4,4 0,8" fill="#10b981" opacity="0.14"/>
          <polygon points="8,0 8,8 4,4" fill="#022c22" opacity="0.36"/>
          <polygon points="0,8 4,4 8,8" fill="#011711" opacity="0.52"/>
          <line x1="0" y1="0" x2="8" y2="8" stroke="#a7f3d0" stroke-width="0.35" opacity="0.16"/>
          <line x1="8" y1="0" x2="0" y2="8" stroke="#011711" stroke-width="0.4" opacity="0.4"/>
        </pattern>
      </defs>

      <!-- Gleaming Stepped 18k Yellow-Gold Case & Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#guilloche_emerald_gold_bezel)" stroke="#422006" stroke-width="1.2"/>
      <circle cx="150" cy="150" r="141.5" fill="none" stroke="#fef9c3" stroke-width="0.9" opacity="0.65"/>
      <circle cx="150" cy="150" r="136.5" fill="url(#guilloche_emerald_gold_bezel)" stroke="${colors.dialBorder}" stroke-width="1.3"/>
      <circle cx="150" cy="150" r="132" fill="#022c22" stroke="#fde047" stroke-width="0.7"/>

      <!-- Clipped Rich Forest-Emerald Sunburst & Clous de Paris Medallion -->
      <g clip-path="url(#guilloche_emerald_dial_clip)">
        <!-- Deep Forest-Emerald Base & Sunburst Shading -->
        <rect x="18" y="18" width="264" height="264" fill="${colors.face}"/>
        ${sunburstRays}
        <rect x="18" y="18" width="264" height="264" fill="url(#guilloche_emerald_sunburst_vignette)"/>

        <!-- Satin Ivory-Gold Pearl Railway Chapter Backdrop -->
        <circle cx="150" cy="150" r="123.2" fill="none" stroke="#fef3c7" stroke-width="7.2" opacity="0.12"/>

        <!-- Inner Clous-de-Paris Geometric Diamond Guilloche Medallion -->
        <g clip-path="url(#guilloche_emerald_medallion_clip)">
          <circle cx="150" cy="150" r="83" fill="${colors.subdialBg || '#022c22'}" opacity="0.35"/>
          <rect x="65" y="65" width="170" height="170" fill="url(#guilloche_emerald_hobnail)"/>
          ${sunburstRays}
        </g>

        <!-- Double 18k Gold Medallion Frame Ring -->
        <circle cx="150" cy="150" r="84" fill="none" stroke="url(#guilloche_emerald_gold_bezel)" stroke-width="1.8"/>
        <circle cx="150" cy="150" r="81.2" fill="none" stroke="#fef08a" stroke-width="0.55" opacity="0.75"/>

        <!-- Applied 18k Gold Heraldic Fleuron Crest & Signature at 12 o'clock -->
        <g transform="translate(150, 91)" filter="url(#guilloche_emerald_soft_shadow)">
          <path d="M 0 -7 C -1.8 -3 -1.8 0 0 2 C 1.8 0 1.8 -3 0 -7 Z" fill="${colors.accent}"/>
          <path d="M 0 2 C -4.5 0 -5.5 -4.5 -3 -5 C -1.5 -2.5 -0.8 0 0 2 Z" fill="${colors.accent}"/>
          <path d="M 0 2 C 4.5 0 5.5 -4.5 3 -5 C 1.5 -2.5 0.8 0 0 2 Z" fill="${colors.accent}"/>
          <rect x="-4" y="2.6" width="8" height="1.3" rx="0.6" fill="#fef08a"/>
        </g>
        <text x="150" y="106" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="6.2" font-weight="700" fill="#fef3c7" letter-spacing="1.9">MANUFACTURE</text>

        <!-- Chamfered Emerald & 18k Gold Cartouche Plaque at 6 o'clock -->
        <g filter="url(#guilloche_emerald_soft_shadow)">
          <rect x="77" y="196" width="146" height="15" rx="7.5" fill="#022c22" fill-opacity="0.92" stroke="url(#guilloche_emerald_gold_bezel)" stroke-width="1"/>
          <text x="150" y="205.8" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="${colors.numbers}" letter-spacing="0.8">${labelText}</text>
        </g>
      </g>

      <!-- Outer Pearl Railway Ring, Faceted Obelisk Markers & Roman Numerals -->
      <g class="ticks">${pearlTrack}</g>
      <g class="markers">${obeliskMarkers}</g>
      <g class="numerals">${numerals}</g>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Razor-Sharp Faceted 18k Gold Dauphine Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#guilloche_emerald_shadow)">
        <polygon points="150,72 144.2,146 147.8,162 152.2,162 155.8,146" fill="${colors.hourHand}" stroke="#422006" stroke-width="0.6" stroke-linejoin="round"/>
        <polygon points="150,72 150,162 152.2,162 155.8,146" fill="#78350f" opacity="0.38"/>
        <line x1="150" y1="73" x2="150" y2="160" stroke="#fef9c3" stroke-width="0.65" opacity="0.75"/>
      </g>

      <!-- Razor-Sharp Faceted 18k Gold Dauphine Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#guilloche_emerald_shadow)">
        <polygon points="150,33 145.5,146 148.2,166 151.8,166 154.5,146" fill="${colors.minuteHand}" stroke="#422006" stroke-width="0.6" stroke-linejoin="round"/>
        <polygon points="150,33 150,166 151.8,166 154.5,146" fill="#78350f" opacity="0.38"/>
        <line x1="150" y1="34" x2="150" y2="164" stroke="#fef9c3" stroke-width="0.65" opacity="0.8"/>
      </g>

      ${showSeconds ? `
      <!-- Slender Gold Sweep Second Hand with Faceted Diamond Counterweight -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)" filter="url(#guilloche_emerald_shadow)">
        <line x1="150" y1="27" x2="150" y2="178" stroke="${colors.secondHand}" stroke-width="1.25" stroke-linecap="round"/>
        <polygon points="150,170 146.8,178 150,185 153.2,178" fill="${colors.secondHand}" stroke="#422006" stroke-width="0.5"/>
      </g>
      ` : ''}

      <!-- Multi-Tiered 18k Yellow-Gold Center Cap -->
      <circle cx="150" cy="150" r="6" fill="${colors.centerCap}" stroke="#422006" stroke-width="0.8"/>
      <circle cx="150" cy="150" r="2.6" fill="#fef9c3" stroke="#854d0e" stroke-width="0.5"/>
    `;
  }
};
