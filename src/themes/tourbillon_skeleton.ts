import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderGearWheel(
  cx: number,
  cy: number,
  outerR: number,
  teeth: number,
  spokes: number,
  fillRef: string,
  rimStroke: string
): string {
  const circumference = 2 * Math.PI * (outerR - 1.2);
  const pitch = circumference / teeth;
  const toothLen = (pitch * 0.48).toFixed(2);
  const gapLen = (pitch * 0.52).toFixed(2);
  const innerRimR = outerR - 3.8;
  const hubR = Math.max(4.5, outerR * 0.22);

  let spokeMarkup = '';
  for (let s = 0; s < spokes; s++) {
    const deg = (s * 360) / spokes;
    spokeMarkup += `<rect x="${(cx - 1.1).toFixed(1)}" y="${(cy - innerRimR + 0.5).toFixed(1)}" width="2.2" height="${(innerRimR - hubR + 0.5).toFixed(1)}" fill="${fillRef}" stroke="${rimStroke}" stroke-width="0.35" transform="rotate(${deg.toFixed(1)} ${cx} ${cy})"/>`;
  }

  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${(outerR - 1.2).toFixed(1)}" fill="none" stroke="${fillRef}" stroke-width="3.2" stroke-dasharray="${toothLen} ${gapLen}"/>
      <circle cx="${cx}" cy="${cy}" r="${innerRimR.toFixed(1)}" fill="none" stroke="${fillRef}" stroke-width="2.6"/>
      <circle cx="${cx}" cy="${cy}" r="${(innerRimR + 1.2).toFixed(1)}" fill="none" stroke="${rimStroke}" stroke-width="0.45"/>
      <circle cx="${cx}" cy="${cy}" r="${(innerRimR - 1.2).toFixed(1)}" fill="none" stroke="${rimStroke}" stroke-width="0.45"/>
      ${spokeMarkup}
      <circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="${fillRef}" stroke="${rimStroke}" stroke-width="0.5"/>
    </g>
  `;
}

function renderRubyChaton(cx: number, cy: number, r: number, goldColor: string): string {
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${(r + 2.1).toFixed(1)}" fill="url(#tourbillon_skeleton_brass_grad)" stroke="${goldColor}" stroke-width="0.7"/>
      <circle cx="${cx}" cy="${cy}" r="${(r + 0.6).toFixed(1)}" fill="#450a0a"/>
      <circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="url(#tourbillon_skeleton_ruby_grad)"/>
      <circle cx="${(cx - r * 0.32).toFixed(1)}" cy="${(cy - r * 0.32).toFixed(1)}" r="${(r * 0.28).toFixed(1)}" fill="#fecdd3" opacity="0.9"/>
    </g>
  `;
}

function renderBluedScrew(cx: number, cy: number, r: number, slotDeg: number): string {
  return `
    <g transform="rotate(${slotDeg} ${cx} ${cy})">
      <circle cx="${cx}" cy="${cy}" r="${(r + 0.6).toFixed(1)}" fill="#0f172a"/>
      <circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="url(#tourbillon_skeleton_blued_steel)"/>
      <line x1="${(cx - r * 0.85).toFixed(1)}" y1="${cy}" x2="${(cx + r * 0.85).toFixed(1)}" y2="${cy}" stroke="#091534" stroke-width="0.9"/>
      <line x1="${(cx - r * 0.85).toFixed(1)}" y1="${(cy + 0.6).toFixed(1)}" x2="${(cx + r * 0.85).toFixed(1)}" y2="${(cy + 0.6).toFixed(1)}" stroke="#93c5fd" stroke-width="0.45" opacity="0.65"/>
    </g>
  `;
}

export const tourbillon_skeletonTheme: ClockThemeRenderer = {
  name: 'tourbillon_skeleton',
  description: 'Openworked flying tourbillon timepiece with rhodium Cotes de Geneve bridges, exposed brass gear train, ruby chatons, and royal-blued Breguet hands',
  defaultColors: {
    face: '#111622',
    dialBorder: '#d8dee9',
    hourTicks: '#f1f5f9',
    minuteTicks: '#94a3b8',
    numbers: '#e2e8f0',
    hourHand: '#2563eb',
    minuteHand: '#3b82f6',
    secondHand: '#60a5fa',
    accent: '#eab308',
    centerCap: '#3b82f6',
    subdialBg: '#1b2230'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // 60 Precision sapphire-ring minute ticks & mirror-beveled hour batons
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.6" y="18.5" width="2.8" height="10.5" rx="0.8" fill="${colors.hourTicks}" stroke="#0f172a" stroke-width="0.5" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="19" x2="150" y2="24" stroke="${colors.minuteTicks}" stroke-width="0.95" opacity="0.82" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals around brushed sapphire chapter track
    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.4;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="${useArabic ? '9.8' : '9.2'}" font-weight="700" fill="${colors.numbers}" stroke="#090d16" stroke-width="1.2" paint-order="stroke" letter-spacing="0.4">${txt}</text>`;
      }
    }

    // Openworked spiral mainspring coil inside 10 o'clock barrel
    let mainspringCoil = '';
    for (let r = 6; r <= 18; r += 3) {
      mainspringCoil += `<circle cx="102" cy="96" r="${r}" fill="none" stroke="#64748b" stroke-width="1.35" opacity="0.85"/>`;
    }

    // Engraved timing balance-rim screws around 6 o'clock tourbillon well
    let wellTicks = '';
    for (let i = 0; i < 24; i++) {
      const deg = i * 15;
      wellTicks += `<line x1="150" y1="173.5" x2="150" y2="176.5" stroke="${colors.minuteTicks}" stroke-width="0.7" opacity="0.55" transform="rotate(${deg} 150 204)"/>`;
    }

    const labelText = options.label || 'OPENWORKED FLYING TOURBILLON';

    return `
      <defs>
        <clipPath id="tourbillon_skeleton_dial_clip">
          <circle cx="150" cy="150" r="131"/>
        </clipPath>
        <filter id="tourbillon_skeleton_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <filter id="tourbillon_skeleton_soft_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#000000" flood-opacity="0.6"/>
        </filter>
        <linearGradient id="tourbillon_skeleton_platinum_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="28%" stop-color="#94a3b8"/>
          <stop offset="56%" stop-color="#e2e8f0"/>
          <stop offset="82%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <radialGradient id="tourbillon_skeleton_cavity_bg" cx="50%" cy="45%" r="58%">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#04070d"/>
        </radialGradient>
        <linearGradient id="tourbillon_skeleton_brass_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
        <linearGradient id="tourbillon_skeleton_rosegilt_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="50%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#5c2808"/>
        </linearGradient>
        <linearGradient id="tourbillon_skeleton_rhodium_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="50%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <radialGradient id="tourbillon_skeleton_ruby_grad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="45%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#6b0222"/>
        </radialGradient>
        <radialGradient id="tourbillon_skeleton_blued_steel" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#93c5fd"/>
          <stop offset="50%" stop-color="#1d4ed8"/>
          <stop offset="100%" stop-color="#0c1e4a"/>
        </radialGradient>
        <pattern id="tourbillon_skeleton_perlage" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="5.5" fill="none" stroke="#94a3b8" stroke-width="0.55" opacity="0.22"/>
          <circle cx="0" cy="0" r="5.5" fill="none" stroke="#cbd5e1" stroke-width="0.5" opacity="0.16"/>
          <circle cx="12" cy="0" r="5.5" fill="none" stroke="#cbd5e1" stroke-width="0.5" opacity="0.16"/>
          <circle cx="0" cy="12" r="5.5" fill="none" stroke="#cbd5e1" stroke-width="0.5" opacity="0.16"/>
          <circle cx="12" cy="12" r="5.5" fill="none" stroke="#cbd5e1" stroke-width="0.5" opacity="0.16"/>
        </pattern>
        <pattern id="tourbillon_skeleton_cotes" width="12" height="24" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="6" height="24" fill="#64748b" opacity="0.22"/>
          <rect x="6" y="0" width="6" height="24" fill="#334155" opacity="0.34"/>
          <line x1="0" y1="0" x2="0" y2="24" stroke="#e2e8f0" stroke-width="0.5" opacity="0.28"/>
        </pattern>
      </defs>

      <!-- Brushed Platinum Stepped Case & Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#tourbillon_skeleton_platinum_bezel)" stroke="#1e293b" stroke-width="1.2"/>
      <circle cx="150" cy="150" r="141" fill="none" stroke="#f8fafc" stroke-width="0.9" opacity="0.55"/>
      <circle cx="150" cy="150" r="136" fill="#1e293b" stroke="${colors.dialBorder}" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="132" fill="${colors.face}" stroke="#94a3b8" stroke-width="0.7"/>

      <!-- Clipped Openworked Mechanical Movement -->
      <g clip-path="url(#tourbillon_skeleton_dial_clip)">
        <!-- Deep Movement Cavity & Face Tint Wash -->
        <rect x="18" y="18" width="264" height="264" fill="url(#tourbillon_skeleton_cavity_bg)"/>
        <rect x="18" y="18" width="264" height="264" fill="${colors.face}" opacity="0.34"/>

        <!-- Recessed Circular Perlage Mainplate Ring -->
        <circle cx="150" cy="150" r="126" fill="url(#tourbillon_skeleton_perlage)"/>
        <circle cx="150" cy="150" r="98" fill="${colors.subdialBg || '#151b26'}" opacity="0.62"/>
        <circle cx="150" cy="150" r="98" fill="url(#tourbillon_skeleton_perlage)"/>

        <!-- Layer 1 Deep Wheels: Mainspring Barrel (10h), Winding Wheel (2h), 3rd & 4th Wheels -->
        <g filter="url(#tourbillon_skeleton_soft_shadow)">
          ${renderGearWheel(102, 96, 28, 32, 5, 'url(#tourbillon_skeleton_brass_grad)', '#451a03')}
          ${mainspringCoil}
          ${renderGearWheel(196, 94, 21, 24, 6, 'url(#tourbillon_skeleton_rhodium_grad)', '#0f172a')}
          ${renderGearWheel(94, 160, 22, 26, 5, 'url(#tourbillon_skeleton_rosegilt_grad)', '#451a03')}
          ${renderGearWheel(206, 160, 22, 26, 5, 'url(#tourbillon_skeleton_brass_grad)', '#451a03')}
          ${renderGearWheel(150, 150, 31, 36, 5, 'url(#tourbillon_skeleton_brass_grad)', '#451a03')}
        </g>

        <!-- Layer 2 Multi-Level Rhodium Cotes-de-Geneve Openworked Bridges -->
        <g filter="url(#tourbillon_skeleton_shadow)">
          <!-- Upper Twin-Arch Barrel & Winding Bridge -->
          <path d="M 52 84 Q 82 54 114 70 Q 150 86 186 70 Q 218 54 248 84 L 242 106 Q 214 82 194 94 Q 168 112 150 100 Q 132 112 106 94 Q 86 82 58 106 Z" fill="#3b4658" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M 52 84 Q 82 54 114 70 Q 150 86 186 70 Q 218 54 248 84 L 242 106 Q 214 82 194 94 Q 168 112 150 100 Q 132 112 106 94 Q 86 82 58 106 Z" fill="url(#tourbillon_skeleton_cotes)"/>

          <!-- Left & Right Skeletonized Flank Train Bridges -->
          <path d="M 54 138 Q 74 128 96 146 Q 112 158 116 176 L 96 184 Q 84 168 62 162 Z" fill="#475569" stroke="#e2e8f0" stroke-width="0.9"/>
          <path d="M 54 138 Q 74 128 96 146 Q 112 158 116 176 L 96 184 Q 84 168 62 162 Z" fill="url(#tourbillon_skeleton_cotes)"/>

          <path d="M 246 138 Q 226 128 204 146 Q 188 158 184 176 L 204 184 Q 216 168 238 162 Z" fill="#475569" stroke="#e2e8f0" stroke-width="0.9"/>
          <path d="M 246 138 Q 226 128 204 146 Q 188 158 184 176 L 204 184 Q 216 168 238 162 Z" fill="url(#tourbillon_skeleton_cotes)"/>

          <!-- Central Diagonal Arbor Bridge -->
          <path d="M 118 138 Q 150 124 182 138 L 178 160 Q 150 172 122 160 Z" fill="#3f4c60" stroke="#e2e8f0" stroke-width="0.95"/>
          <path d="M 118 138 Q 150 124 182 138 L 178 160 Q 150 172 122 160 Z" fill="url(#tourbillon_skeleton_cotes)"/>
        </g>

        <!-- Gleaming Ruby Jewel Bearings in Gold Chatons -->
        ${renderRubyChaton(102, 96, 4.2, colors.accent)}
        ${renderRubyChaton(196, 94, 3.8, colors.accent)}
        ${renderRubyChaton(94, 160, 3.6, colors.accent)}
        ${renderRubyChaton(206, 160, 3.6, colors.accent)}
        ${renderRubyChaton(150, 150, 5.2, colors.accent)}

        <!-- Thermally Blued-Steel Bridge Screws -->
        ${renderBluedScrew(66, 92, 2.7, 35)}
        ${renderBluedScrew(132, 78, 2.5, 115)}
        ${renderBluedScrew(168, 78, 2.5, 65)}
        ${renderBluedScrew(234, 92, 2.7, 145)}
        ${renderBluedScrew(66, 150, 2.5, 22)}
        ${renderBluedScrew(234, 150, 2.5, 84)}
        ${renderBluedScrew(124, 149, 2.3, 48)}
        ${renderBluedScrew(176, 149, 2.3, 130)}

        <!-- Recessed 6 o'clock Flying Tourbillon Well & Lower Escape Pinion -->
        <circle cx="150" cy="204" r="32" fill="#060911" stroke="#cbd5e1" stroke-width="1.3"/>
        <circle cx="150" cy="204" r="29" fill="none" stroke="${colors.accent}" stroke-width="0.6" opacity="0.65"/>
        ${wellTicks}
        <!-- Lower Tourbillon Fixed Escape Wheel Accent -->
        ${renderGearWheel(150, 204, 10.5, 15, 3, 'url(#tourbillon_skeleton_brass_grad)', '#451a03')}

        <!-- Chamfered Rhodium Signature Nameplate Bridge -->
        <g filter="url(#tourbillon_skeleton_soft_shadow)">
          <rect x="82" y="114" width="136" height="14" rx="3" fill="#1e293b" stroke="#cbd5e1" stroke-width="0.8"/>
          ${renderBluedScrew(88, 121, 1.8, 42)}
          ${renderBluedScrew(212, 121, 1.8, 138)}
          <text x="150" y="123.3" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="${colors.numbers}" letter-spacing="0.9">${labelText}</text>
        </g>

        <!-- Smoked Sapphire Outer Chapter Ring Backdrop -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#0b101b" stroke-width="24" opacity="0.72"/>
        <circle cx="150" cy="150" r="106" fill="none" stroke="#94a3b8" stroke-width="0.7" opacity="0.65"/>
      </g>

      <!-- Outer Chapter Ticks & Numerals -->
      <circle cx="150" cy="150" r="131" fill="none" stroke="${colors.dialBorder}" stroke-width="1.1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    // Live 60-second rotating flying tourbillon cage at 6 o'clock (150, 204)
    const cageAngle = time.secondAngle;

    return `
      <!-- Live Flying Tourbillon Balance-Wheel Cage & Hairspring at 6 o'clock -->
      <g class="tourbillon-cage" transform="rotate(${cageAngle} 150 204)" filter="url(#tourbillon_skeleton_soft_shadow)">
        <!-- Balance Wheel Rim & Poising Timing Screws -->
        <circle cx="150" cy="204" r="21.5" fill="none" stroke="url(#tourbillon_skeleton_brass_grad)" stroke-width="2.6"/>
        <circle cx="150" cy="182" r="1.3" fill="#fef08a"/>
        <circle cx="150" cy="226" r="1.3" fill="#fef08a"/>
        <circle cx="128" cy="204" r="1.3" fill="#fef08a"/>
        <circle cx="172" cy="204" r="1.3" fill="#fef08a"/>
        <!-- Fine Breguet Spiral Hairspring -->
        <path d="M 150 204 C 152 200 156 202 155 206 C 154 211 146 211 144 205 C 142 197 153 194 159 200 C 164 206 158 216 148 215 C 138 214 136 198 147 192 C 156 187 166 194 166 205" fill="none" stroke="#60a5fa" stroke-width="0.9" opacity="0.9"/>
        <!-- Three-Arm Lyre Flying Tourbillon Upper Cage -->
        <path d="M 150 181 L 147.8 202 L 130.5 215 L 132.5 217 L 150 206.5 L 167.5 217 L 169.5 215 L 152.2 202 Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="0.6"/>
        <!-- Central Cap Ruby Bearing -->
        ${renderRubyChaton(150, 204, 3.2, colors.accent)}
      </g>

      <!-- Royal-Blued Breguet-Style Pomme Skeleton Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#tourbillon_skeleton_shadow)">
        <circle cx="150" cy="162" r="4.2" fill="none" stroke="${colors.hourHand}" stroke-width="2.1"/>
        <line x1="150" y1="157" x2="150" y2="104" stroke="${colors.hourHand}" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="150" cy="96" r="7.5" fill="none" stroke="${colors.hourHand}" stroke-width="2.6"/>
        <polygon points="150,74 147.8,89 152.2,89" fill="${colors.hourHand}"/>
        <line x1="150" y1="77" x2="150" y2="145" stroke="#93c5fd" stroke-width="0.65" opacity="0.55"/>
      </g>

      <!-- Royal-Blued Breguet-Style Pomme Skeleton Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#tourbillon_skeleton_shadow)">
        <circle cx="150" cy="164" r="3.6" fill="none" stroke="${colors.minuteHand}" stroke-width="1.8"/>
        <line x1="150" y1="160" x2="150" y2="70" stroke="${colors.minuteHand}" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="150" cy="63" r="6.4" fill="none" stroke="${colors.minuteHand}" stroke-width="2.3"/>
        <polygon points="150,34 148.2,57 151.8,57" fill="${colors.minuteHand}"/>
        <line x1="150" y1="38" x2="150" y2="144" stroke="#bfdbfe" stroke-width="0.6" opacity="0.6"/>
      </g>

      ${showSeconds ? `
      <!-- Slender Blued Sweep Seconds Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)" filter="url(#tourbillon_skeleton_soft_shadow)">
        <line x1="150" y1="26" x2="150" y2="177" stroke="${colors.secondHand}" stroke-width="1.35" stroke-linecap="round"/>
        <circle cx="150" cy="179" r="3.5" fill="none" stroke="${colors.secondHand}" stroke-width="1.4"/>
      </g>
      ` : ''}

      <!-- Polished Center Arbor & Jewel Pinion Cap -->
      <circle cx="150" cy="150" r="6.2" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.9"/>
      <circle cx="150" cy="150" r="3.2" fill="${colors.centerCap}" stroke="#0f172a" stroke-width="0.6"/>
    `;
  }
};
