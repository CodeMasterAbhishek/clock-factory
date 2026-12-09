import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const polyhedral_diceTheme: ClockThemeRenderer = {
  name: 'polyhedral_dice',
  description: 'Tabletop RPG Critical D20 Dice battle-mat clock with velvet hex grid, faceted 20-sided icosahedron die, D4/D8/D12 relics, and sword-and-quill hands',
  defaultColors: {
    face: '#0d2930',
    dialBorder: '#d4af37',
    hourTicks: '#fde047',
    minuteTicks: '#5eead4',
    numbers: '#fefce8',
    hourHand: '#fef9c3',
    minuteHand: '#99f6e4',
    secondHand: '#f43f5e',
    accent: '#14b8a6',
    centerCap: '#d4af37',
    subdialBg: '#091f24'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14.5" width="3" height="8" rx="0.8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16.5" x2="150" y2="20.5" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${useArabicFont(useRoman)}" font-weight="bold" fill="${colors.numbers}" stroke="#061619" stroke-width="1" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'CRITICAL · NAT 20';

    return `
      <defs>
        <clipPath id="polyhedral_dice_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <pattern id="polyhedral_dice_hex" width="24" height="20.8" patternUnits="userSpaceOnUse">
          <polygon points="6,0 18,0 24,10.4 18,20.8 6,20.8 0,10.4" fill="none" stroke="#2dd4bf" stroke-width="0.45" opacity="0.2"/>
        </pattern>
        <filter id="polyhedral_dice_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="polyhedral_dice_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="45%" stop-color="#926b25"/>
          <stop offset="100%" stop-color="#d4af37"/>
        </linearGradient>
        <linearGradient id="polyhedral_dice_gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f766e"/>
          <stop offset="50%" stop-color="#115e59"/>
          <stop offset="100%" stop-color="#042f2e"/>
        </linearGradient>
      </defs>

      <!-- Brass Filigree Rulebook Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#polyhedral_dice_bezel)" stroke="#061619" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#polyhedral_dice_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        <rect x="20" y="20" width="260" height="260" fill="url(#polyhedral_dice_hex)"/>

        <!-- Miniature Polyhedral Dice Silhouettes around Axis (D4, D8, D12) -->
        <!-- D4 Pyramid at Top Left -->
        <g transform="translate(88, 92)">
          <polygon points="0,-11 -10,8 10,8" fill="#7c2d12" stroke="#fde047" stroke-width="0.8"/>
          <line x1="0" y1="-11" x2="2" y2="8" stroke="#fde047" stroke-width="0.6"/>
        </g>
        <!-- D8 Octahedron at Top Right -->
        <g transform="translate(212, 92)">
          <polygon points="0,-11 10,0 0,11 -10,0" fill="#1e3a8a" stroke="#fde047" stroke-width="0.8"/>
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#fde047" stroke-width="0.6"/>
        </g>
        <!-- D6 Cube at Bottom Left -->
        <g transform="translate(88, 198)">
          <rect x="-8" y="-8" width="16" height="16" rx="2.5" fill="#991b1b" stroke="#fde047" stroke-width="0.8"/>
          <circle cx="-3.5" cy="-3.5" r="1.4" fill="#fef9c3"/>
          <circle cx="3.5" cy="3.5" r="1.4" fill="#fef9c3"/>
          <circle cx="0" cy="0" r="1.4" fill="#fef9c3"/>
        </g>
        <!-- D12 Pentagon at Bottom Right -->
        <g transform="translate(212, 198)">
          <polygon points="0,-10 9.5,-3 6,8 -6,8 -9.5,-3" fill="#581c87" stroke="#fde047" stroke-width="0.8"/>
          <polygon points="0,-5 4.8,-1.5 3,4 -3,4 -4.8,-1.5" fill="none" stroke="#fde047" stroke-width="0.5"/>
        </g>

        <!-- Centerpiece Faceted 20-Sided Icosahedron (D20) -->
        <g>
          <!-- Outer Decagon Bounding Polygon (radius 58) -->
          <polygon points="150,92 184,104 202,135 202,165 184,196 150,208 116,196 98,165 98,135 116,104" fill="url(#polyhedral_dice_gem)" stroke="#fde047" stroke-width="1.3"/>
          <!-- Internal Icosahedron Triangular Facet Network -->
          <polygon points="150,110 116,166 184,166" fill="#0d9488" fill-opacity="0.65" stroke="#fde047" stroke-width="1.2"/>
          <g stroke="#d4af37" stroke-width="0.8" opacity="0.85">
            <line x1="150" y1="92" x2="150" y2="110"/>
            <line x1="116" y1="104" x2="150" y2="110"/>
            <line x1="184" y1="104" x2="150" y2="110"/>
            <line x1="98" y1="135" x2="116" y2="166"/>
            <line x1="116" y1="104" x2="116" y2="166"/>
            <line x1="202" y1="135" x2="184" y2="166"/>
            <line x1="184" y1="104" x2="184" y2="166"/>
            <line x1="98" y1="165" x2="116" y2="166"/>
            <line x1="116" y1="196" x2="116" y2="166"/>
            <line x1="150" y1="208" x2="116" y2="166"/>
            <line x1="150" y1="208" x2="184" y2="166"/>
            <line x1="184" y1="196" x2="184" y2="166"/>
            <line x1="202" y1="165" x2="184" y2="166"/>
          </g>
          <text x="150" y="137" text-anchor="middle" font-family="'Times New Roman', serif" font-size="11" font-weight="bold" fill="#fef08a">20</text>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#091f24" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fefce8" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Longsword Tabletop Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#polyhedral_dice_shadow)">
        <polygon points="150,74 145,104 146.5,142 140,145 160,145 153.5,142 155,104" fill="${colors.hourHand}" stroke="#061619" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${colors.accent}" stroke-width="1.2"/>
      </g>

      <!-- Feather Quill & Spear Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#polyhedral_dice_shadow)">
        <polygon points="150,38 146.8,146 150,154 153.2,146" fill="${colors.minuteHand}" stroke="#061619" stroke-width="0.9"/>
      </g>

      ${showSeconds ? `
      <!-- Critical Crimson Hit Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.6"/>
        <polygon points="150,165 146.2,175 150,182 153.8,175" fill="${colors.accent}" stroke="#fefce8" stroke-width="0.6"/>
        <circle cx="150" cy="30" r="2.1" fill="${colors.hourTicks}"/>
      </g>
      ` : ''}

      <!-- D20 Brass Center Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#091f24" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.accent}"/>
    `;
  }
};

function useArabicFont(isRoman: boolean): string {
  return isRoman ? '9.5' : '10.5';
}
