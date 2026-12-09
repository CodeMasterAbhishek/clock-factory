import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function renderSakuraGarnish(cx: number, cy: number, scale = 1): string {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const deg = i * 72 - 18;
    petals += `<path d="M 0 0 C -3.8 -4.5 -4.2 -10.5 -1 -12 L 0 -9.6 L 1 -12 C 4.2 -10.5 3.8 -4.5 0 0 Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="0.45" transform="rotate(${deg})"/>`;
  }
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      ${petals}
      <circle cx="0" cy="0" r="2" fill="#fde047" stroke="#db2777" stroke-width="0.4"/>
    </g>
  `;
}

export const matcha_catTheme: ClockThemeRenderer = {
  name: 'matcha_cat',
  description: 'Overhead café-latte watch with creamy sage-green matcha foam sculpted into a sleeping kitten inside a ceramic cup on a pastel porcelain saucer, latte-caramel bezel, and dessert spoon-whisk hands',
  defaultColors: {
    face: '#f6efe6',
    dialBorder: '#c68b59',
    hourTicks: '#6d8b58',
    minuteTicks: '#b79f8b',
    numbers: '#5b4636',
    hourHand: '#8d5b3c',
    minuteHand: '#6d4c3d',
    secondHand: '#f472b6',
    accent: '#84a96c',
    centerCap: '#d99b66',
    subdialBg: '#e9dcc9'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Scalloped Pastel Porcelain Saucer Rim (24 gentle petals inside r=125)
    let saucerScallops = '';
    for (let i = 0; i < 24; i++) {
      const deg = i * 15;
      saucerScallops += `<circle cx="150" cy="31" r="10.5" fill="${i % 2 === 0 ? '#fdf2f8' : '#fff8f1'}" stroke="#e5c5ba" stroke-width="0.6" transform="rotate(${deg} 150 150)"/>`;
    }

    // Precision Matcha Café Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<ellipse cx="150" cy="19.5" rx="2" ry="4" fill="${colors.hourTicks}" stroke="#486835" stroke-width="0.4" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<circle cx="150" cy="19.5" r="0.95" fill="${colors.minuteTicks}" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Hour Numerals along Porcelain Saucer Rim
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 112 * Math.cos(rad);
        const ry = 150 + 112 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${useRoman ? '9' : '10.2'}" font-weight="800" fill="${colors.numbers}" stroke="#fffaf4" stroke-width="1.4" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'MATCHA CAFÉ · KITTEN';

    return `
      <defs>
        <clipPath id="matcha_cat_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="matcha_cat_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#3e2723" flood-opacity="0.38"/>
        </filter>
        <linearGradient id="matcha_cat_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e5b98b"/>
          <stop offset="35%" stop-color="#c68b59"/>
          <stop offset="72%" stop-color="#8c5832"/>
          <stop offset="100%" stop-color="#d49e6a"/>
        </linearGradient>
        <radialGradient id="matcha_cat_saucer" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#fffdf9"/>
          <stop offset="72%" stop-color="#fceef5"/>
          <stop offset="100%" stop-color="#ebd2da"/>
        </radialGradient>
        <radialGradient id="matcha_cat_cup_rim" cx="44%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="68%" stop-color="#f3ece2"/>
          <stop offset="100%" stop-color="#d6c5b3"/>
        </radialGradient>
        <radialGradient id="matcha_cat_matcha" cx="48%" cy="48%" r="54%">
          <stop offset="0%" stop-color="#b4d594"/>
          <stop offset="48%" stop-color="#84a96c"/>
          <stop offset="85%" stop-color="#5d8247"/>
          <stop offset="100%" stop-color="#486835"/>
        </radialGradient>
        <linearGradient id="matcha_cat_foam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#fbf3e6"/>
          <stop offset="100%" stop-color="#ead7bf"/>
        </linearGradient>
      </defs>

      <!-- Warm Latte-Caramel Outer Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#matcha_cat_bezel)" stroke="#5c3518" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="1.5"/>

      <!-- Clipped Overhead Café Saucer & Matcha Kitten Cup -->
      <g clip-path="url(#matcha_cat_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="#f7efe5"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Scalloped Pastel Porcelain Saucer -->
        <g filter="url(#matcha_cat_shadow)">
          ${saucerScallops}
          <circle cx="150" cy="150" r="118" fill="url(#matcha_cat_saucer)"/>
          <circle cx="150" cy="150" r="102" fill="none" stroke="#e4b8c6" stroke-width="1.1" stroke-dasharray="4 3"/>
        </g>

        <!-- Cup Drop Shadow on Saucer -->
        <ellipse cx="153" cy="155" rx="83" ry="82" fill="#8b6b5c" opacity="0.22"/>

        <!-- Glazed Ceramic Cup Handle (at 3 o'clock, tucked inside r=96) -->
        <path d="M 224 139 C 248 138 249 162 224 161" fill="none" stroke="#d5c3b1" stroke-width="11" stroke-linecap="round"/>
        <path d="M 225 139 C 246 138 247 162 225 161" fill="none" stroke="#fffdf9" stroke-width="7.5" stroke-linecap="round"/>

        <!-- Glazed Ceramic Cup Rim & Matcha Surface -->
        <circle cx="150" cy="150" r="82" fill="url(#matcha_cat_cup_rim)" stroke="#cbb8a4" stroke-width="1.1"/>
        <circle cx="150" cy="150" r="74" fill="url(#matcha_cat_matcha)" stroke="#3e5b2d" stroke-width="1"/>
        <circle cx="150" cy="150" r="74" fill="${colors.face}" opacity="0.14"/>

        <!-- Creamy Matcha Latte Swirl -->
        <path d="M 85 152 Q 86 92 148 84 Q 198 82 214 132 Q 196 96 146 95 Q 99 102 93 152 Z" fill="#e9f3dc" opacity="0.65"/>
        <path d="M 94 178 Q 112 212 158 214 Q 198 210 212 178 Q 192 200 154 202 Q 114 202 94 178 Z" fill="#d8e9c6" opacity="0.5"/>
        <circle cx="104" cy="122" r="2.2" fill="#eef6e6" opacity="0.7"/>
        <circle cx="198" cy="126" r="1.8" fill="#eef6e6" opacity="0.65"/>
        <circle cx="144" cy="196" r="2.5" fill="#eef6e6" opacity="0.6"/>

        <!-- Sculpted Steamed-Milk Sleeping Kitten Foam (positioned neatly above center pivot) -->
        <g>
          <!-- Soft Shadow Under Foam -->
          <ellipse cx="151" cy="138" rx="34" ry="26" fill="#486835" opacity="0.28"/>

          <!-- Tiny Foam Ears with Pink Inner Triangles -->
          <path d="M 120 124 L 122 99 L 140 112 Z" fill="url(#matcha_cat_foam)" stroke="#d6bea4" stroke-width="0.7"/>
          <path d="M 180 124 L 178 99 L 160 112 Z" fill="url(#matcha_cat_foam)" stroke="#d6bea4" stroke-width="0.7"/>
          <polygon points="124,119 125,105 135,113" fill="#f9a8d4"/>
          <polygon points="176,119 175,105 165,113" fill="#f9a8d4"/>

          <!-- Fluffy Kitten Head & Chubby Milk-Foam Paws -->
          <ellipse cx="150" cy="132" rx="34" ry="24.5" fill="url(#matcha_cat_foam)" stroke="#d6bea4" stroke-width="0.7"/>
          <ellipse cx="129" cy="156" rx="10.5" ry="7.2" fill="url(#matcha_cat_foam)" stroke="#d6bea4" stroke-width="0.6"/>
          <ellipse cx="171" cy="156" rx="10.5" ry="7.2" fill="url(#matcha_cat_foam)" stroke="#d6bea4" stroke-width="0.6"/>
          <!-- Tiny Pink Toe Beans -->
          <circle cx="129" cy="156.5" r="2.3" fill="#f9a8d4" opacity="0.85"/>
          <circle cx="171" cy="156.5" r="2.3" fill="#f9a8d4" opacity="0.85"/>

          <!-- Closed Peaceful Sleeping Eyes, Rosy Cheeks, Button Nose & Cocoa Whiskers -->
          <path d="M 131 129 Q 137 134.5 143 129" fill="none" stroke="#5b4636" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M 157 129 Q 163 134.5 169 129" fill="none" stroke="#5b4636" stroke-width="1.7" stroke-linecap="round"/>
          <ellipse cx="126.5" cy="136.5" rx="5" ry="2.8" fill="#f472b6" opacity="0.48"/>
          <ellipse cx="173.5" cy="136.5" rx="5" ry="2.8" fill="#f472b6" opacity="0.48"/>
          <polygon points="150,134 147.6,131.5 152.4,131.5" fill="#f472b6"/>
          <path d="M 145.5 137 Q 148 140 150 136.5 Q 152 140 154.5 137" fill="none" stroke="#5b4636" stroke-width="1.2" stroke-linecap="round"/>

          <!-- Cocoa-Powder Whiskers -->
          <g stroke="#6d4c3d" stroke-width="0.95" stroke-linecap="round" opacity="0.85">
            <line x1="121" y1="132" x2="108" y2="129"/>
            <line x1="120" y1="136" x2="107" y2="136.5"/>
            <line x1="121" y1="140" x2="109" y2="143"/>
            <line x1="179" y1="132" x2="192" y2="129"/>
            <line x1="180" y1="136" x2="193" y2="136.5"/>
            <line x1="179" y1="140" x2="191" y2="143"/>
          </g>
        </g>

        <!-- Floating Mini Marshmallow -->
        <g transform="translate(110, 180) rotate(-18)">
          <ellipse cx="0" cy="5.5" rx="9" ry="3.4" fill="#ecd9c6"/>
          <rect x="-9" y="-5" width="18" height="10.5" rx="3.5" fill="#fffdf9" stroke="#d8c3ae" stroke-width="0.6"/>
          <ellipse cx="0" cy="-5" rx="9" ry="3.2" fill="#ffffff" stroke="#e5d3bf" stroke-width="0.5"/>
          <path d="M -4 -5 Q 0 -6.5 4 -5" fill="none" stroke="#d99b66" stroke-width="0.7" opacity="0.6"/>
        </g>

        <!-- Pink Sakura Garnish -->
        ${renderSakuraGarnish(191, 179, 0.95)}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Porcelain Café Label Plaque -->
      <rect x="85" y="220" width="130" height="15" rx="7.5" fill="#fffaf4" fill-opacity="0.94" stroke="${colors.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="230.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="800" fill="#5b4636" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Sculpted Café Dessert Spoon Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#matcha_cat_shadow)">
        <path d="M 148 152 L 148.5 102 L 151.5 102 L 152 152 Z" fill="${colors.hourHand}" stroke="#4a2e1d" stroke-width="0.7"/>
        <ellipse cx="150" cy="88" rx="5.5" ry="12" fill="${colors.hourHand}" stroke="#4a2e1d" stroke-width="0.8"/>
        <ellipse cx="149" cy="87" rx="2.6" ry="7.2" fill="${colors.accent}" opacity="0.65"/>
      </g>

      <!-- Bamboo Matcha Whisk Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#matcha_cat_shadow)">
        <path d="M 148.2 154 L 148.6 68 L 151.4 68 L 151.8 154 Z" fill="${colors.minuteHand}" stroke="#3e2723" stroke-width="0.7"/>
        <!-- Whisk Collar & Tines -->
        <rect x="147.2" y="65" width="5.6" height="4" rx="1" fill="${colors.accent}"/>
        <path d="M 147.6 65 Q 144 50 148.2 38 M 150 65 L 150 36 M 152.4 65 Q 156 50 151.8 38" fill="none" stroke="${colors.minuteHand}" stroke-width="1.35" stroke-linecap="round"/>
        <circle cx="150" cy="39" r="1.8" fill="${colors.accent}"/>
      </g>

      ${showSeconds ? `
      <!-- Sakura Stirrer Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="28" stroke="${colors.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 150 166 C 146 172 146 178 150 183 C 154 178 154 172 150 166 Z" fill="${colors.secondHand}" stroke="#fffaf4" stroke-width="0.6"/>
        <circle cx="150" cy="30" r="2.2" fill="${colors.accent}" stroke="#fffaf4" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Caramel Ceramic Center Cap -->
      <circle cx="150" cy="150" r="6.8" fill="#fffaf4" stroke="${colors.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="2.6" fill="${colors.secondHand}"/>
    `;
  }
};
