import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const abyssal_diverTheme: ClockThemeRenderer = {
  name: 'abyssal_diver',
  description: 'Abyssal 300M ceramic tool diver with scalloped unidirectional 60-minute dive bezel, engraved wave-guilloche dial, luminous markers, and broad-arrow hands',
  defaultColors: {
    face: '#061a36',
    dialBorder: '#0b1322',
    hourTicks: '#e6fff5',
    minuteTicks: '#94a3b8',
    numbers: '#f1f5f9',
    hourHand: '#e2e8f0',
    minuteHand: '#f8fafc',
    secondHand: '#38bdf8',
    accent: '#22d3ee',
    centerCap: '#cbd5e1',
    subdialBg: '#040e1f'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    // 48 Scalloped outer coin-edge grip notches around unidirectional dive bezel
    let bezelScallops = '';
    for (let i = 0; i < 48; i++) {
      const deg = i * 7.5;
      bezelScallops += `<circle cx="150" cy="3.2" r="2.7" fill="#0f172a" transform="rotate(${deg} 150 150)"/>`;
    }

    // Unidirectional 60-minute ceramic dive bezel markings (12 pip, 0..15 decompression notches, 10..50 numerals)
    let diveBezelScale = '';
    for (let i = 1; i < 60; i++) {
      const deg = i * 6;
      const isTen = i % 10 === 0;
      const isFive = i % 5 === 0;
      const isDecomp = i <= 15;
      if (isTen) {
        const rad = (deg - 90) * (Math.PI / 180);
        const nx = 150 + 132.5 * Math.cos(rad);
        const ny = 150 + 132.5 * Math.sin(rad) + 3.2;
        diveBezelScale += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="9.5" font-weight="800" fill="#f8fafc" transform="rotate(${deg} ${nx.toFixed(1)} ${(ny - 3.2).toFixed(1)})">${i}</text>`;
      } else if (isFive) {
        diveBezelScale += `<rect x="148.8" y="12.5" width="2.4" height="10" rx="0.8" fill="${isDecomp ? colors.accent : '#e2e8f0'}" transform="rotate(${deg} 150 150)"/>`;
      } else if (isDecomp) {
        diveBezelScale += `<line x1="150" y1="13.5" x2="150" y2="21.5" stroke="${colors.accent}" stroke-width="1.35" stroke-linecap="round" transform="rotate(${deg} 150 150)"/>`;
      }
    }

    // Engraved sinusoidal wave-guilloche texture across deep abyssal dial
    let waveGuilloche = '';
    for (let y = 34; y <= 266; y += 11) {
      const d = `M 24 ${y} Q 55 ${y - 5} 86 ${y} T 148 ${y} T 210 ${y} T 272 ${y}`;
      waveGuilloche += `<path d="${d}" fill="none" stroke="#38bdf8" stroke-width="1.05" opacity="0.16"/>`;
      waveGuilloche += `<path d="M 24 ${y + 2} Q 55 ${y - 3} 86 ${y + 2} T 148 ${y + 2} T 210 ${y + 2} T 272 ${y + 2}" fill="none" stroke="#020617" stroke-width="1.2" opacity="0.45"/>`;
    }

    // Inner rehaut chapter ticks (60 crisp minute ticks)
    let rehautTicks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const deg = i * 6;
        const isFive = i % 5 === 0;
        rehautTicks += `<line x1="150" y1="30.5" x2="150" y2="${isFive ? '37.5' : '35'}" stroke="${isFive ? colors.hourTicks : colors.minuteTicks}" stroke-width="${isFive ? '1.6' : '0.85'}" opacity="${isFive ? '0.95' : '0.78'}" transform="rotate(${deg} 150 150)"/>`;
      }
    }

    // Oversized beveled geometric luminous markers (triangle at 12, batons at 6/9, circular dots elsewhere; 3 holds date window)
    let geoMarkers = '';
    for (let i = 0; i < 12; i++) {
      if (i === 3) continue; // 3 o'clock has live date aperture
      const deg = i * 30;
      if (i === 0) {
        geoMarkers += `
          <g filter="url(#abyssal_diver_lume_glow)">
            <polygon points="141.5,41 158.5,41 150,60" fill="${colors.hourTicks}" stroke="#64748b" stroke-width="1.4" stroke-linejoin="round"/>
          </g>
        `;
      } else if (i === 6 || i === 9) {
        geoMarkers += `
          <g transform="rotate(${deg} 150 150)" filter="url(#abyssal_diver_lume_glow)">
            <rect x="146.5" y="41" width="7" height="16" rx="1.4" fill="${colors.hourTicks}" stroke="#64748b" stroke-width="1.2"/>
          </g>
        `;
      } else {
        geoMarkers += `
          <g transform="rotate(${deg} 150 150)" filter="url(#abyssal_diver_lume_glow)">
            <circle cx="150" cy="49" r="5.6" fill="${colors.hourTicks}" stroke="#64748b" stroke-width="1.3"/>
          </g>
        `;
      }
    }

    // Optional inner dial numerals (Arabic or Roman, clear of geometric markers & 3 o'clock date window)
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 72 * Math.cos(rad);
        const ry = 150 + 72 * Math.sin(rad) + 2.8;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '7.5' : '8.2'}" font-weight="800" fill="${colors.numbers}" opacity="0.88">${txt}</text>`;
      }
    }

    const dateNum = time.date ?? 12;
    const labelText = options.label || 'ABYSSAL 300M CERAMIC DIVER';

    return `
      <defs>
        <clipPath id="abyssal_diver_dial_clip">
          <circle cx="150" cy="150" r="120"/>
        </clipPath>
        <filter id="abyssal_diver_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <filter id="abyssal_diver_lume_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="0" stdDeviation="1.8" flood-color="#38bdf8" flood-opacity="0.45"/>
        </filter>
        <linearGradient id="abyssal_diver_steel_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="35%" stop-color="#94a3b8"/>
          <stop offset="70%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="abyssal_diver_ceramic_insert" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="45%" stop-color="#0a1120"/>
          <stop offset="100%" stop-color="#172554"/>
        </linearGradient>
        <radialGradient id="abyssal_diver_depth_vignette" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.22"/>
          <stop offset="68%" stop-color="#061a36" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="0.72"/>
        </radialGradient>
      </defs>

      <!-- Scalloped Marine Stainless Steel Unidirectional Dive Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#abyssal_diver_steel_bezel)" stroke="#0f172a" stroke-width="1"/>
      <g class="bezel-scallops">${bezelScallops}</g>
      <circle cx="150" cy="150" r="143" fill="url(#abyssal_diver_ceramic_insert)" stroke="${colors.dialBorder}" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="122" fill="none" stroke="#94a3b8" stroke-width="1.4"/>

      <!-- Ceramic Dive Bezel Scale & Luminous 12 O'Clock Pyramid Pip -->
      <g class="dive-bezel-scale">
        ${diveBezelScale}
        <polygon points="143,10 157,10 150,23.5" fill="#94a3b8" stroke="#0f172a" stroke-width="0.7"/>
        <circle cx="150" cy="15.2" r="2.7" fill="${colors.accent}" stroke="#f8fafc" stroke-width="0.8" filter="url(#abyssal_diver_lume_glow)"/>
      </g>

      <!-- Clipped Deep Abyssal-Navy Wave-Guilloche Dial -->
      <g clip-path="url(#abyssal_diver_dial_clip)">
        <rect x="24" y="24" width="252" height="252" fill="${colors.face}"/>
        <rect x="24" y="24" width="252" height="252" fill="url(#abyssal_diver_depth_vignette)"/>

        <!-- Engraved Sinusoidal Wave Guilloche -->
        <g class="wave-guilloche">${waveGuilloche}</g>

        <!-- Angled Inner Rehaut Ring -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#020617" stroke-width="9" opacity="0.5"/>
        <circle cx="150" cy="150" r="110.5" fill="none" stroke="#64748b" stroke-width="0.7" opacity="0.75"/>

        <!-- Depth Rating & Marine Dial Signatures -->
        <text x="150" y="102" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.6" font-weight="800" fill="${colors.numbers}" letter-spacing="2.2">ABYSSAL</text>
        <text x="150" y="112" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6" font-weight="800" fill="${colors.accent}" letter-spacing="1.2">300M / 1000FT</text>
        <text x="150" y="191" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="${colors.numbers}" letter-spacing="0.9">${labelText}</text>

        <!-- Bevelled Live Date Aperture at 3 o'clock -->
        <g>
          <rect x="228" y="140" width="26" height="20" rx="2.4" fill="url(#abyssal_diver_steel_bezel)" stroke="#0f172a" stroke-width="0.8"/>
          <rect x="230.5" y="142.5" width="21" height="15" rx="1.2" fill="#f8fafc" stroke="#334155" stroke-width="0.6"/>
          <text x="241" y="153.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#0f172a">${dateNum}</text>
        </g>
      </g>

      <!-- Rehaut Ticks, Beveled Luminous Markers & Numerals -->
      <g class="ticks">${rehautTicks}</g>
      <g class="markers">${geoMarkers}</g>
      <g class="numerals">${numerals}</g>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Bold Luminous Broad-Arrow Diver Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#abyssal_diver_shadow)">
        <polygon points="150,70 140.5,91 146.5,91 146.2,162 153.8,162 153.5,91 159.5,91" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.9" stroke-linejoin="round"/>
        <polygon points="150,74 143.5,88.5 156.5,88.5" fill="${colors.hourTicks}"/>
        <rect x="148.2" y="92" width="3.6" height="46" rx="0.8" fill="${colors.hourTicks}"/>
      </g>

      <!-- Bold Luminous Sword Diver Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#abyssal_diver_shadow)">
        <polygon points="150,32 145.5,48 146.5,163 153.5,163 154.5,48" fill="${colors.minuteHand}" stroke="#0f172a" stroke-width="0.9" stroke-linejoin="round"/>
        <polygon points="150,37 147.6,50 148.1,138 151.9,138 152.4,50" fill="${colors.hourTicks}"/>
        <line x1="150" y1="36" x2="150" y2="140" stroke="#94a3b8" stroke-width="0.45" opacity="0.65"/>
      </g>

      ${showSeconds ? `
      <!-- High-Visibility Marine Lollipop Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)" filter="url(#abyssal_diver_shadow)">
        <line x1="150" y1="28" x2="150" y2="178" stroke="${colors.secondHand}" stroke-width="1.65" stroke-linecap="round"/>
        <circle cx="150" cy="54" r="4.6" fill="${colors.accent}" stroke="#0f172a" stroke-width="1"/>
        <circle cx="150" cy="175" r="2.8" fill="${colors.secondHand}" stroke="#0f172a" stroke-width="0.7"/>
      </g>
      ` : ''}

      <!-- Brushed Marine Steel Center Cap -->
      <circle cx="150" cy="150" r="6.5" fill="${colors.centerCap}" stroke="#0f172a" stroke-width="0.9"/>
      <circle cx="150" cy="150" r="2.6" fill="#1e293b"/>
    `;
  }
};
