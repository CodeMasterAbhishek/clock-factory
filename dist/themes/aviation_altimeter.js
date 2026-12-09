const k = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], x = {
  name: "aviation_altimeter",
  description: "Cockpit Altimeter Flieger with matte anti-glare dial, Type-B dual rings, luminous 12-hour triangle, yellow-black barometric warning shutter, and bolted square-chamfered aircraft bezel",
  defaultColors: {
    face: "#14171c",
    dialBorder: "#3f4752",
    hourTicks: "#e2f1d6",
    minuteTicks: "#94a3b8",
    numbers: "#ecfccb",
    hourHand: "#d9f99d",
    minuteHand: "#ecfccb",
    secondHand: "#facc15",
    accent: "#facc15",
    centerCap: "#1f2937",
    subdialBg: "#0b0e12"
  },
  renderDial(o, t, n) {
    let a = "";
    if (o.showTicks !== !1)
      for (let i = 0; i < 60; i++) {
        const e = i * 6;
        i % 5 === 0 ? (a += `<line x1="150" y1="27" x2="150" y2="39" stroke="${t.hourTicks}" stroke-width="2.5" stroke-linecap="square" transform="rotate(${e} 150 150)"/>`, a += `<line x1="150" y1="80" x2="150" y2="85" stroke="${t.hourTicks}" stroke-width="1.5" opacity="0.85" transform="rotate(${e} 150 150)"/>`) : a += `<line x1="150" y1="27" x2="150" y2="33.5" stroke="${t.minuteTicks}" stroke-width="1.1" opacity="0.85" transform="rotate(${e} 150 150)"/>`;
      }
    let l = "";
    if (o.showNumbers !== !1) {
      const i = o.showNumbers === "roman";
      for (let e = 0; e < 12; e++) {
        const r = (e * 30 - 90) * (Math.PI / 180);
        if (i) {
          const s = 150 + 99 * Math.cos(r), c = 150 + 99 * Math.sin(r) + 4;
          e !== 0 && (l += `<text x="${s.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="11.5" font-weight="700" fill="${t.numbers}" stroke="#090b0f" stroke-width="0.7" paint-order="stroke">${k[e]}</text>`);
        } else {
          if (e !== 0) {
            const u = 150 + 101 * Math.cos(r), m = 150 + 101 * Math.sin(r) + 4.5, g = String(e * 5).padStart(2, "0");
            l += `<text x="${u.toFixed(1)}" y="${m.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="800" fill="${t.numbers}" letter-spacing="-0.4">${g}</text>`;
          }
          const s = 150 + 57 * Math.cos(r), c = 150 + 57 * Math.sin(r) + 3.4, p = String(e === 0 ? 12 : e);
          l += `<text x="${s.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', sans-serif" font-size="9.5" font-weight="800" fill="${t.hourTicks}">${p}</text>`;
        }
      }
    }
    const f = [
      [34, 34, 40],
      [266, 34, 130],
      [34, 266, -40],
      [266, 266, 55]
    ];
    let d = "";
    for (const [i, e, r] of f)
      d += `
        <g>
          <circle cx="${i}" cy="${e}" r="10.5" fill="#0c0e12" stroke="#334155" stroke-width="1"/>
          <circle cx="${i}" cy="${e}" r="7.5" fill="url(#aviation_altimeter_screw_grad)" stroke="#090b0f" stroke-width="0.8"/>
          <line x1="${i - 5}" y1="${e}" x2="${i + 5}" y2="${e}" stroke="#090b0f" stroke-width="1.8" transform="rotate(${r} ${i} ${e})"/>
        </g>
      `;
    const h = o.label || "ALTIMETER · QNH 1013";
    return `
      <defs>
        <clipPath id="aviation_altimeter_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="aviation_altimeter_hand_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.72"/>
        </filter>
        <filter id="aviation_altimeter_lume_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <pattern id="aviation_altimeter_hazard" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="10" fill="${t.accent}"/>
          <rect x="5" width="5" height="10" fill="#111317"/>
        </pattern>
        <linearGradient id="aviation_altimeter_housing_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c333d"/>
          <stop offset="45%" stop-color="#1a1e24"/>
          <stop offset="100%" stop-color="#111418"/>
        </linearGradient>
        <radialGradient id="aviation_altimeter_dial_matte" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stop-color="#212730"/>
          <stop offset="70%" stop-color="#14181e"/>
          <stop offset="100%" stop-color="#0b0d11"/>
        </radialGradient>
        <linearGradient id="aviation_altimeter_screw_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="50%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
      </defs>

      <!-- Bolted Square-Chamfered Matte Aircraft Instrument Housing -->
      <path d="M 32,8 L 268,8 L 292,32 L 292,268 L 268,292 L 32,292 L 8,268 L 8,32 Z" fill="url(#aviation_altimeter_housing_grad)" stroke="#090b0f" stroke-width="1.6"/>
      <path d="M 35,12 L 265,12 L 288,35 L 288,265 L 265,288 L 35,288 L 12,265 L 12,35 Z" fill="none" stroke="#475569" stroke-width="0.7" opacity="0.5"/>
      <g class="corner-bolts">${d}</g>

      <!-- Circular Anti-Glare Stepped Aircraft Bezel -->
      <circle cx="150" cy="150" r="139" fill="#171b21" stroke="#090b0f" stroke-width="2"/>
      <circle cx="150" cy="150" r="132" fill="#0c0e12" stroke="${t.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped Anti-Glare Cockpit Dial -->
      <g clip-path="url(#aviation_altimeter_dial_clip)">
        <circle cx="150" cy="150" r="126" fill="${t.face}"/>
        <circle cx="150" cy="150" r="126" fill="url(#aviation_altimeter_dial_matte)" opacity="0.82"/>
        <rect x="20" y="20" width="260" height="260" fill="${t.face}" opacity="0.22"/>

        <!-- Type-B Inner Hour Track Rings -->
        <circle cx="150" cy="150" r="69" fill="none" stroke="#475569" stroke-width="1.1" opacity="0.75"/>
        <circle cx="150" cy="150" r="45" fill="none" stroke="#334155" stroke-width="0.8" opacity="0.5"/>
        <circle cx="150" cy="150" r="123" fill="none" stroke="#475569" stroke-width="1" opacity="0.7"/>

        <!-- Iconic Yellow-and-Black Diagonal Striped Barometric Warning Shutter Arc at Bottom -->
        <g class="barometric-warning-shutter">
          <path d="M 111.7,219.1 A 79,79 0 0 0 188.3,219.1" fill="none" stroke="#080a0d" stroke-width="18" stroke-linecap="butt"/>
          <path d="M 111.7,219.1 A 79,79 0 0 0 188.3,219.1" fill="none" stroke="url(#aviation_altimeter_hazard)" stroke-width="14" stroke-linecap="butt"/>
          <path d="M 111.7,219.1 A 79,79 0 0 0 188.3,219.1" fill="none" stroke="#475569" stroke-width="16" opacity="0.16"/>
          <circle cx="114" cy="218" r="1.6" fill="#94a3b8"/>
          <circle cx="186" cy="218" r="1.6" fill="#94a3b8"/>
        </g>

        <!-- Barometric QNH Pressure Window at 12 o'clock Sub-Center -->
        <rect x="126" y="109" width="48" height="14" rx="2" fill="#090b0e" stroke="#475569" stroke-width="0.9"/>
        <text x="150" y="118.6" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="800" fill="${t.hourTicks}" letter-spacing="0.8">1013 hPa</text>
      </g>

      <!-- Luminous 12-Hour Orientation Triangle with Dual Flanking Dots -->
      <g class="lume-triangle" filter="url(#aviation_altimeter_lume_glow)">
        <polygon points="150,27 143.5,39.5 156.5,39.5" fill="${t.hourHand}" stroke="#090b0f" stroke-width="0.8"/>
        <circle cx="139" cy="33.5" r="2.2" fill="${t.hourHand}"/>
        <circle cx="161" cy="33.5" r="2.2" fill="${t.hourHand}"/>
      </g>

      <g class="ticks">${a}</g>
      <g class="numerals">${l}</g>

      <!-- Cockpit Instrument Designation -->
      <text x="150" y="182" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.2" font-weight="800" fill="#cbd5e1" letter-spacing="1.2">${h}</text>
    `;
  },
  renderHands(o, t, n) {
    const a = o.showSeconds !== !1;
    return `
      <!-- Wide Luminous Pilot Sword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${n.hourAngle} 150 150)" filter="url(#aviation_altimeter_hand_shadow)">
        <polygon points="150,74 143.2,94 145.4,154 154.6,154 156.8,94" fill="#181c23" stroke="#090b0f" stroke-width="1"/>
        <polygon points="150,78 145.4,95 147.2,146 152.8,146 154.6,95" fill="${t.hourHand}"/>
      </g>

      <!-- Wide Luminous Pilot Sword Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${n.minuteAngle} 150 150)" filter="url(#aviation_altimeter_hand_shadow)">
        <polygon points="150,33 144.4,54 146.2,156 153.8,156 155.6,54" fill="#181c23" stroke="#090b0f" stroke-width="0.9"/>
        <polygon points="150,38 146.3,55 147.8,146 152.2,146 153.7,55" fill="${t.minuteHand}"/>
      </g>

      ${a ? `
      <!-- Aircraft Counterbalance Sweep Second Hand -->
      <g class="hand second-hand" transform="rotate(${n.secondAngle} 150 150)">
        <line x1="150" y1="184" x2="150" y2="27" stroke="${t.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="150,186 146.5,172 153.5,172" fill="${t.secondHand}" stroke="#090b0f" stroke-width="0.6"/>
        <polygon points="150,25 147.8,33 152.2,33" fill="${t.secondHand}"/>
      </g>
      ` : ""}

      <!-- Matte Instrument Center Cap -->
      <circle cx="150" cy="150" r="8" fill="${t.centerCap}" stroke="#475569" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="3" fill="${t.accent}"/>
    `;
  }
};
export {
  x as aviation_altimeterTheme
};
