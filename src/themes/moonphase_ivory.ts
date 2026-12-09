import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const moonphase_ivoryTheme: ClockThemeRenderer = {
  name: 'moonphase_ivory',
  description: 'Grand Feu cream ivory enamel dress watch with concentric guilloche rings, lapis-lazuli star-studded moonphase aperture, and willow feuille hands',
  defaultColors: {
    face: '#f6efe0',
    dialBorder: '#d49b72',
    hourTicks: '#8f5236',
    minuteTicks: '#7c6b58',
    numbers: '#2b1e19',
    hourHand: '#b86f4c',
    minuteHand: '#c67d59',
    secondHand: '#9e5134',
    accent: '#d49b72',
    centerCap: '#d49b72',
    subdialBg: '#0c1c3e'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    // Crisp outer railway minute track ticks (r=123..128) + applied rose-gold hour cabochons
    let ticks = '';
    if (options.showTicks !== false) {
      ticks += `<circle cx="150" cy="150" r="128.5" fill="none" stroke="${colors.minuteTicks}" stroke-width="0.75" opacity="0.85"/>`;
      ticks += `<circle cx="150" cy="150" r="122.5" fill="none" stroke="${colors.minuteTicks}" stroke-width="0.75" opacity="0.85"/>`;
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,21.5 147.8,26 150,28.5 152.2,26" fill="${colors.hourTicks}" stroke="#432215" stroke-width="0.35" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="21.5" x2="150" y2="27.5" stroke="${colors.minuteTicks}" stroke-width="0.85" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Concentric guilloche engine-turned chapter rings
    let guillocheRings = '';
    for (let r = 28; r <= 96; r += 3.5) {
      guillocheRings += `<circle cx="150" cy="150" r="${r}" fill="none" stroke="#b69d7d" stroke-width="0.45" opacity="0.22"/>`;
    }

    // Subtle radial flinque rosette lines inside inner medallion (r=22..72)
    let flinqueRays = '';
    for (let i = 0; i < 36; i++) {
      const deg = i * 10;
      flinqueRays += `<line x1="150" y1="78" x2="150" y2="128" stroke="#c0a686" stroke-width="0.35" opacity="0.24" transform="rotate(${deg} 150 150)"/>`;
    }

    // Museum numerals (Roman by default, Arabic when 'arabic', hidden when false)
    let numerals = '';
    if (options.showNumbers !== false) {
      const useArabic = options.showNumbers === 'arabic';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 110 * Math.cos(rad);
        const ry = 150 + 110 * Math.sin(rad) + 3.6;
        const txt = useArabic ? String(i === 0 ? 12 : i) : ROMAN_NUMERALS[i];
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Playfair Display', 'Times New Roman', Georgia, serif" font-size="${useArabic ? '10.8' : '10'}" font-weight="700" fill="${colors.numbers}" letter-spacing="0.3">${txt}</text>`;
      }
    }

    // Live lunar phase calculation shifted subtly with (time.date ?? 15)
    const dayOfMonth = time.date ?? 15;
    const lunarFraction = ((dayOfMonth - 1) % 29.53) / 29.53; // 0 = new, ~0.47-0.5 = full moon
    // Map across sky arc: angle -34° (day 1) -> 0° (day 15 high noon/zenith) -> +34° (day 29)
    const orbitDeg = (lunarFraction - 0.5) * 68;
    const radOrbit = (orbitDeg - 90) * (Math.PI / 180);
    const moonCx = 150 + 30 * Math.cos(radOrbit);
    const moonCy = 211 + 30 * Math.sin(radOrbit);

    // Subtle waning/waxing crescent terminator curvature
    const litFullness = Math.cos((lunarFraction - 0.5) * Math.PI * 2); // +1 at full, -1 at new
    const crescentOffset = (1 - Math.max(-0.5, litFullness)) * 7.5;

    const labelText = options.label || 'GRAND FEU ENAMEL MOONPHASE';

    return `
      <defs>
        <clipPath id="moonphase_ivory_dial_clip">
          <circle cx="150" cy="150" r="132"/>
        </clipPath>
        <clipPath id="moonphase_ivory_aperture_clip">
          <path d="M 114 205 A 36 36 0 0 1 186 205 A 18 14 0 0 0 150 205 A 18 14 0 0 0 114 205 Z"/>
        </clipPath>
        <filter id="moonphase_ivory_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.9" flood-color="#29150c" flood-opacity="0.38"/>
        </filter>
        <filter id="moonphase_ivory_moon_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="moonphase_ivory_rosegold_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7d6be"/>
          <stop offset="30%" stop-color="#d49b72"/>
          <stop offset="55%" stop-color="#8b4d32"/>
          <stop offset="82%" stop-color="#ebbca0"/>
          <stop offset="100%" stop-color="#a56444"/>
        </linearGradient>
        <radialGradient id="moonphase_ivory_enamel_sheen" cx="46%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/>
          <stop offset="68%" stop-color="#e7d9be" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#432818" stop-opacity="0.2"/>
        </radialGradient>
        <linearGradient id="moonphase_ivory_lapis_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07112b"/>
          <stop offset="55%" stop-color="#132c63"/>
          <stop offset="100%" stop-color="#1e40af"/>
        </linearGradient>
        <radialGradient id="moonphase_ivory_moon_gold" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="55%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#d97706"/>
        </radialGradient>
        <linearGradient id="moonphase_ivory_cloud_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
      </defs>

      <!-- Brushed 18k Rose-Gold Stepped Dress Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#moonphase_ivory_rosegold_bezel)" stroke="#4a2618" stroke-width="1.2"/>
      <circle cx="150" cy="150" r="141" fill="none" stroke="#fce7d6" stroke-width="0.9" opacity="0.65"/>
      <circle cx="150" cy="150" r="136" fill="url(#moonphase_ivory_rosegold_bezel)" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <!-- Clipped Grand Feu Cream Ivory Dial & Guilloche Complication -->
      <g clip-path="url(#moonphase_ivory_dial_clip)">
        <!-- Grand Feu Enamel Base & Dome Luster -->
        <rect x="18" y="18" width="264" height="264" fill="${colors.face}"/>
        <rect x="18" y="18" width="264" height="264" fill="url(#moonphase_ivory_enamel_sheen)"/>

        <!-- Concentric Guilloche Chapter Rings & Flinque Rosette -->
        ${flinqueRays}
        ${guillocheRings}
        <circle cx="150" cy="150" r="99" fill="none" stroke="${colors.dialBorder}" stroke-width="0.9" opacity="0.72"/>
        <circle cx="150" cy="150" r="97" fill="none" stroke="#8b5e3c" stroke-width="0.45" opacity="0.45"/>
        <circle cx="150" cy="150" r="76" fill="none" stroke="#b69d7d" stroke-width="0.6" opacity="0.5"/>

        <!-- Museum Horological Signatures -->
        <text x="150" y="80" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="6.4" font-weight="700" fill="${colors.hourTicks}" letter-spacing="1.8">CHRONOMÈTRE</text>
        <text x="150" y="92" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="${colors.numbers}" letter-spacing="0.9">${labelText}</text>

        <!-- Recessed Midnight Lapis-Lazuli Moonphase Aperture at 6 o'clock -->
        <g>
          <!-- Recessed Outer Shadow & Rose-Gold Step -->
          <path d="M 111 206 A 39 39 0 0 1 189 206 Q 170 192 150 205 Q 130 192 111 206 Z" fill="#4a2618" opacity="0.35"/>
          <g clip-path="url(#moonphase_ivory_aperture_clip)">
            <rect x="110" y="164" width="80" height="54" fill="url(#moonphase_ivory_lapis_grad)"/>
            <rect x="110" y="164" width="80" height="54" fill="${colors.subdialBg || '#0c1c3e'}" opacity="0.35"/>

            <!-- Golden Lapis Pyrite Flecks & Starry Heavens -->
            <circle cx="126" cy="184" r="0.9" fill="#fde68a" opacity="0.9"/>
            <circle cx="136" cy="176" r="1.2" fill="#fef08a" opacity="0.95"/>
            <circle cx="150" cy="173" r="0.85" fill="#fde68a" opacity="0.8"/>
            <circle cx="166" cy="178" r="1.15" fill="#fef08a" opacity="0.9"/>
            <circle cx="174" cy="189" r="0.9" fill="#fde68a" opacity="0.85"/>
            <circle cx="124" cy="193" r="0.7" fill="#fef08a" opacity="0.7"/>
            <circle cx="160" cy="192" r="0.8" fill="#fde68a" opacity="0.75"/>
            <!-- 4-Point Sparkling Horological Stars -->
            <path d="M 132 186 L 133 183 L 134 186 L 137 187 L 134 188 L 133 191 L 132 188 L 129 187 Z" fill="#fef08a"/>
            <path d="M 167 184 L 167.8 181.5 L 168.6 184 L 171 184.8 L 168.6 185.6 L 167.8 188 L 167 185.6 L 164.5 184.8 Z" fill="#fef08a"/>

            <!-- Glowing Sculpted Golden Moon Disc (Orbital Shift with time.date) -->
            <g filter="url(#moonphase_ivory_moon_glow)">
              <circle cx="${moonCx.toFixed(1)}" cy="${moonCy.toFixed(1)}" r="10.2" fill="url(#moonphase_ivory_moon_gold)"/>
              ${crescentOffset > 1.2 ? `<circle cx="${(moonCx + crescentOffset * 0.65).toFixed(1)}" cy="${(moonCy - 1.2).toFixed(1)}" r="8.8" fill="#0d1e47" opacity="0.78"/>` : ''}
              <circle cx="${(moonCx - 2.6).toFixed(1)}" cy="${(moonCy - 2.2).toFixed(1)}" r="1.6" fill="#b45309" opacity="0.28"/>
              <circle cx="${(moonCx + 1.8).toFixed(1)}" cy="${(moonCy + 2.4).toFixed(1)}" r="1.2" fill="#b45309" opacity="0.24"/>
            </g>

            <!-- Paired Sculpted Silver-Cloud Lobes at Aperture Base -->
            <path d="M 111 206 C 117 195 130 193 139 198 C 144 195 148 197 150 202 C 152 197 156 195 161 198 C 170 193 183 195 189 206 L 189 216 L 111 216 Z" fill="url(#moonphase_ivory_cloud_grad)" stroke="#64748b" stroke-width="0.6"/>
            <path d="M 116 205 C 122 199 132 198 139 202 M 161 202 C 168 198 178 199 184 205" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.85"/>
          </g>

          <!-- Rose-Gold Chamfered Moonphase Aperture Frame -->
          <path d="M 114 205 A 36 36 0 0 1 186 205 A 18 14 0 0 0 150 205 A 18 14 0 0 0 114 205 Z" fill="none" stroke="url(#moonphase_ivory_rosegold_bezel)" stroke-width="2"/>
          <path d="M 113.5 205.5 A 36.5 36.5 0 0 1 186.5 205.5" fill="none" stroke="#4a2618" stroke-width="0.6" opacity="0.55"/>
        </g>

        <!-- Delicate 18k Rose-Gold Sub-Ring Framing Moonphase -->
        <path d="M 119 206 A 32 32 0 0 1 181 206" fill="none" stroke="${colors.accent}" stroke-width="0.55" stroke-dasharray="1.5 2.5" opacity="0.65"/>
      </g>

      <!-- Outer Chapter Rim, Railway Track & Numerals -->
      <circle cx="150" cy="150" r="132" fill="none" stroke="${colors.dialBorder}" stroke-width="1"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Graceful Willow Feuille Leaf Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#moonphase_ivory_shadow)">
        <path d="M 150 76 C 144.5 96 144 126 147.8 146 L 148.5 162 L 151.5 162 L 152.2 146 C 156 126 155.5 96 150 76 Z" fill="${colors.hourHand}" stroke="#432215" stroke-width="0.6"/>
        <path d="M 150 78 C 146 96 146 125 148.6 145 L 150 145 Z" fill="#ffffff" opacity="0.28"/>
      </g>

      <!-- Graceful Willow Feuille Leaf Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#moonphase_ivory_shadow)">
        <path d="M 150 32 C 145.6 62 145.4 118 148.2 146 L 148.7 166 L 151.3 166 L 151.8 146 C 154.6 118 154.4 62 150 32 Z" fill="${colors.minuteHand}" stroke="#432215" stroke-width="0.6"/>
        <path d="M 150 34 C 146.8 64 146.8 118 148.8 145 L 150 145 Z" fill="#ffffff" opacity="0.32"/>
      </g>

      ${showSeconds ? `
      <!-- Slender Rose-Gold Sweep Seconds Hand with Crescent Counterpoise -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)" filter="url(#moonphase_ivory_shadow)">
        <line x1="150" y1="26" x2="150" y2="174" stroke="${colors.secondHand}" stroke-width="1.15" stroke-linecap="round"/>
        <circle cx="150" cy="176" r="3.4" fill="none" stroke="${colors.secondHand}" stroke-width="1.3"/>
      </g>
      ` : ''}

      <!-- Domed 18k Rose-Gold Center Pinion Cap -->
      <circle cx="150" cy="150" r="5.5" fill="${colors.centerCap}" stroke="#432215" stroke-width="0.7"/>
      <circle cx="149" cy="149" r="2" fill="#fef3c7" opacity="0.75"/>
    `;
  }
};
