import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function ringHalfBand(rxOut: number, ryOut: number, rxIn: number, ryIn: number, isFront: boolean): string {
  const outerSweep = isFront ? 0 : 1;
  const innerSweep = isFront ? 1 : 0;
  return `M ${(150 - rxOut).toFixed(1)} 150 A ${rxOut} ${ryOut} 0 0 ${outerSweep} ${(150 + rxOut).toFixed(1)} 150 L ${(150 + rxIn).toFixed(1)} 150 A ${rxIn} ${ryIn} 0 0 ${innerSweep} ${(150 - rxIn).toFixed(1)} 150 Z`;
}

function renderSaturnRingsHalf(isFront: boolean): string {
  const fillC = isFront ? 'url(#saturn_rings_c_front)' : 'url(#saturn_rings_c_back)';
  const fillB = isFront ? 'url(#saturn_rings_b_front)' : 'url(#saturn_rings_b_back)';
  const fillA = isFront ? 'url(#saturn_rings_a_front)' : 'url(#saturn_rings_a_back)';
  const sweep = isFront ? 0 : 1;

  return `
    <!-- Translucent Inner C Ring -->
    <path d="${ringHalfBand(54, 14.4, 45, 12.0, isFront)}" fill="${fillC}" opacity="0.46"/>
    <!-- Bright Dense Golden-Cream B Ring -->
    <path d="${ringHalfBand(76, 20.2, 55, 14.6, isFront)}" fill="${fillB}" opacity="0.92"/>
    <path d="M 85 150 A 65 17.3 0 0 ${sweep} 215 150" fill="none" stroke="#92400e" stroke-width="0.65" opacity="0.35"/>
    <path d="M 80 150 A 70 18.6 0 0 ${sweep} 220 150" fill="none" stroke="#fffbeb" stroke-width="0.7" opacity="0.48"/>
    <!-- Crisp Cassini Division Gap: 76..81.5 left open -->
    <!-- Outer Pearl-Gold A Ring with Encke Division -->
    <path d="${ringHalfBand(92, 24.5, 81.5, 21.7, isFront)}" fill="${fillA}" opacity="0.82"/>
    <path d="${ringHalfBand(98, 26.1, 93.2, 24.8, isFront)}" fill="${fillA}" opacity="0.74"/>
    <!-- Delicate Outer F Ring Wisp -->
    <path d="M 48 150 A 102 27.1 0 0 ${sweep} 252 150" fill="none" stroke="#fde68a" stroke-width="0.65" opacity="${isFront ? '0.48' : '0.28'}"/>
  `;
}

export const saturn_ringsTheme: ClockThemeRenderer = {
  name: 'saturn_rings',
  description: 'Cassini Ringed Giant Saturn tilted 24 degrees with golden-ochre atmospheric bands, polar hexagon vortex, layered A/B/C rings with Cassini Division, Enceladus/Titan moons, and brass astrolabe bezel',
  defaultColors: {
    face: '#09091a',
    dialBorder: '#d97706',
    hourTicks: '#fde68a',
    minuteTicks: '#94a3b8',
    numbers: '#fef3c7',
    hourHand: '#fde68a',
    minuteHand: '#fef3c7',
    secondHand: '#f59e0b',
    accent: '#fbbf24',
    centerCap: '#d97706',
    subdialBg: '#060612'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Brass Astrolabe Ticks & Cardinal Markers
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<line x1="150" y1="15.5" x2="150" y2="24.5" stroke="${colors.hourTicks}" stroke-width="2.1" stroke-linecap="round" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="17.5" x2="150" y2="22" stroke="${colors.minuteTicks}" stroke-width="0.85" opacity="0.75" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Astrolabe Cardinal Diamonds
    let bezelStuds = '';
    for (let i = 0; i < 12; i++) {
      const angle = i * 30;
      const isCard = i % 3 === 0;
      bezelStuds += `<polygon points="150,7 ${(150 - (isCard ? 2.8 : 1.6)).toFixed(1)},11 150,15 ${(150 + (isCard ? 2.8 : 1.6)).toFixed(1)},11" fill="${isCard ? colors.accent : colors.hourTicks}" opacity="${isCard ? '0.95' : '0.68'}" transform="rotate(${angle} 150 150)"/>`;
    }

    // Optional Numerals (default Arabic, Roman when 'roman')
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.5;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9.2' : '10.3'}" font-weight="700" fill="${colors.numbers}" stroke="#060612" stroke-width="1.3" paint-order="stroke">${txt}</text>`;
      }
    }

    // Deep Indigo-Black Starfield Specks
    const stars: ReadonlyArray<[number, number, number, string]> = [
      [48, 68, 0.9, '#e0e7ff'], [72, 46, 0.7, '#fde68a'], [106, 36, 0.8, '#ffffff'],
      [196, 38, 0.9, '#c7d2fe'], [242, 62, 0.7, '#ffffff'], [258, 128, 0.8, '#fde68a'],
      [38, 144, 0.7, '#ffffff'], [48, 206, 0.9, '#c7d2fe'], [84, 244, 0.7, '#ffffff'],
      [216, 242, 0.8, '#e0e7ff'], [252, 202, 0.7, '#ffffff'], [152, 260, 0.6, '#c7d2fe']
    ];
    let starfield = '';
    for (const [sx, sy, sr, sc] of stars) {
      starfield += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sc}" opacity="0.82"/>`;
    }

    const labelText = options.label || 'CASSINI RINGED GIANT';

    return `
      <defs>
        <clipPath id="saturn_rings_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <clipPath id="saturn_rings_planet_clip">
          <ellipse cx="150" cy="150" rx="39" ry="35"/>
        </clipPath>
        <filter id="saturn_rings_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="saturn_rings_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="saturn_rings_brass_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="30%" stop-color="#b45309"/>
          <stop offset="62%" stop-color="#451a03"/>
          <stop offset="85%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>
        <radialGradient id="saturn_rings_cosmos" cx="45%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#171236"/>
          <stop offset="55%" stop-color="#09081a"/>
          <stop offset="100%" stop-color="#03030a"/>
        </radialGradient>
        <linearGradient id="saturn_rings_sphere_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8b7355"/>
          <stop offset="18%" stop-color="#d4b483"/>
          <stop offset="36%" stop-color="#fef3c7"/>
          <stop offset="52%" stop-color="#eab308"/>
          <stop offset="68%" stop-color="#d99b52"/>
          <stop offset="84%" stop-color="#9a6b3b"/>
          <stop offset="100%" stop-color="#473322"/>
        </linearGradient>
        <radialGradient id="saturn_rings_limb_shade" cx="34%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"/>
          <stop offset="55%" stop-color="#050410" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#04030c" stop-opacity="0.72"/>
        </radialGradient>
        <linearGradient id="saturn_rings_b_front" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#d6b47c"/>
          <stop offset="35%" stop-color="#fef3c7"/>
          <stop offset="65%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#b48a54"/>
        </linearGradient>
        <linearGradient id="saturn_rings_a_front" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="40%" stop-color="#f1f5f9"/>
          <stop offset="75%" stop-color="#e2d1b3"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="saturn_rings_c_front" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="50%" stop-color="#948470"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="saturn_rings_b_back" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#d6b47c"/>
          <stop offset="48%" stop-color="#fde68a"/>
          <stop offset="58%" stop-color="#2c2238"/>
          <stop offset="74%" stop-color="#0b0818"/>
          <stop offset="86%" stop-color="#7c6346"/>
          <stop offset="100%" stop-color="#b48a54"/>
        </linearGradient>
        <linearGradient id="saturn_rings_a_back" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="48%" stop-color="#e2d1b3"/>
          <stop offset="58%" stop-color="#262038"/>
          <stop offset="75%" stop-color="#090716"/>
          <stop offset="87%" stop-color="#7c7c92"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="saturn_rings_c_back" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="52%" stop-color="#8b7d6b"/>
          <stop offset="65%" stop-color="#0b0818"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
      </defs>

      <!-- Brass Astrolabe Outer Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#saturn_rings_brass_bezel)" stroke="#231203" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="134" fill="none" stroke="${colors.dialBorder}" stroke-width="0.6" stroke-dasharray="2 3" opacity="0.55"/>
      <g class="bezel-studs">${bezelStuds}</g>

      <!-- Clipped Deep Indigo Cosmos & Saturn System -->
      <g clip-path="url(#saturn_rings_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#saturn_rings_cosmos)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Subtle Nebula Dust Clouds -->
        <ellipse cx="92" cy="96" rx="68" ry="32" fill="#4338ca" opacity="0.14" transform="rotate(-28 92 96)" filter="url(#saturn_rings_glow)"/>
        <ellipse cx="206" cy="194" rx="74" ry="30" fill="#7e22ce" opacity="0.12" transform="rotate(-20 206 194)" filter="url(#saturn_rings_glow)"/>
        ${starfield}

        <!-- Tilted 24-Degree Saturn & Layered Ring System -->
        <g transform="rotate(-24 150 150)">
          <!-- Back Ring Half BEHIND Saturn -->
          ${renderSaturnRingsHalf(false)}

          <!-- Banded Gas Giant Sphere -->
          <g clip-path="url(#saturn_rings_planet_clip)">
            <ellipse cx="150" cy="150" rx="39" ry="35" fill="url(#saturn_rings_sphere_grad)"/>
            <!-- Crisp Golden-Ochre Atmospheric Jet Bands -->
            <path d="M 108 135 Q 150 139 192 135" fill="none" stroke="#92400e" stroke-width="1.4" opacity="0.35"/>
            <path d="M 108 144 Q 150 148 192 144" fill="none" stroke="#fffbeb" stroke-width="1.6" opacity="0.45"/>
            <path d="M 108 156 Q 150 160 192 156" fill="none" stroke="#78350f" stroke-width="1.5" opacity="0.38"/>
            <path d="M 112 167 Q 150 171 188 167" fill="none" stroke="#b45309" stroke-width="1.2" opacity="0.4"/>
            <!-- Subtle North Polar Hexagon Vortex Glow -->
            <polygon points="150,117.5 156.5,119 156.5,122 150,123.5 143.5,122 143.5,119" fill="#67e8f9" fill-opacity="0.28" stroke="#fde68a" stroke-width="0.6" opacity="0.85"/>
            <!-- Spherical Terminator Shadow -->
            <ellipse cx="150" cy="150" rx="39" ry="35" fill="url(#saturn_rings_limb_shade)"/>
          </g>

          <!-- Front Ring Half PASSING OVER Saturn Equator -->
          ${renderSaturnRingsHalf(true)}
        </g>

        <!-- Gleaming Titan & Enceladus Moon Specks -->
        <g>
          <!-- Titan (amber hazy giant moon) -->
          <circle cx="228" cy="84" r="5.2" fill="#f59e0b" opacity="0.24" filter="url(#saturn_rings_glow)"/>
          <circle cx="228" cy="84" r="2.7" fill="#fbbf24" stroke="#fde68a" stroke-width="0.4"/>
          <!-- Enceladus (icy gleaming speck with 4-point star glint) -->
          <circle cx="68" cy="196" r="1.5" fill="#e0f2fe"/>
          <path d="M 68 191 L 68 201 M 63 196 L 73 196" stroke="#bae6fd" stroke-width="0.65" opacity="0.85"/>
          <!-- Tiny Mimas speck along outer ring plane -->
          <circle cx="232" cy="116" r="1.0" fill="#fef3c7" opacity="0.9"/>
        </g>

        <circle cx="150" cy="150" r="118" fill="none" stroke="#03030a" stroke-width="18" opacity="0.34"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Cassini Astrolabe Plaque -->
      <rect x="82" y="219" width="136" height="14.5" rx="7.25" fill="#070614" fill-opacity="0.86" stroke="${colors.dialBorder}" stroke-width="0.85"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.9" font-weight="700" fill="${colors.numbers}" letter-spacing="1.0">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Ring-Arc Counterweight Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#saturn_rings_shadow)">
        <polygon points="150,74 154,144 150,152 146,144" fill="${colors.hourHand}" stroke="#451a03" stroke-width="0.85"/>
        <path d="M 142.5 162 A 9 9 0 0 0 157.5 162" fill="none" stroke="${colors.hourHand}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="150" y1="84" x2="150" y2="128" stroke="${colors.accent}" stroke-width="1.3" stroke-linecap="round"/>
      </g>

      <!-- Ring-Arc Counterweight Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#saturn_rings_shadow)">
        <polygon points="150,38 153.2,145 150,152 146.8,145" fill="${colors.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <path d="M 141 164 A 10.5 10.5 0 0 0 159 164" fill="none" stroke="${colors.minuteHand}" stroke-width="1.9" stroke-linecap="round"/>
        <line x1="150" y1="48" x2="150" y2="132" stroke="${colors.accent}" stroke-width="1.1" stroke-linecap="round"/>
      </g>

      ${showSeconds ? `
      <!-- Cassini Ring-Probe Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="24" stroke="${colors.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="150" cy="171" rx="6.2" ry="3.2" fill="none" stroke="${colors.secondHand}" stroke-width="1.3" transform="rotate(-24 150 171)"/>
        <polygon points="150,21 148,29 152,29" fill="${colors.accent}"/>
      </g>
      ` : ''}

      <!-- Brass Astrolabe Hub -->
      <circle cx="150" cy="150" r="7" fill="#09081a" stroke="${colors.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${colors.accent}"/>
    `;
  }
};
