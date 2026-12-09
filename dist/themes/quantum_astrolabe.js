const $ = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], b = {
  name: "quantum_astrolabe",
  description: "Quantum Astrolabe Matrix fusion of ancient brass celestial mechanics and futuristic hologram with tilted cyan & gold orbital ellipses, ecliptic degree rings, Lissajous harmonic intersection nodes, sapphire nebula backdrop, and astrolabe pointer hands",
  defaultColors: {
    face: "#06102b",
    dialBorder: "#fbbf24",
    hourTicks: "#fde68a",
    minuteTicks: "#38bdf8",
    numbers: "#fef3c7",
    hourHand: "#fbbf24",
    minuteHand: "#fde68a",
    secondHand: "#22d3ee",
    accent: "#22d3ee",
    centerCap: "#fbbf24",
    subdialBg: "#09173b",
    glow: "#38bdf8",
    shadow: "#020617"
  },
  renderDial(o, e, s) {
    let l = "";
    for (let t = 0; t < 24; t++) {
      const r = t * 15;
      l += `<line x1="150" y1="5" x2="150" y2="${t % 2 === 0 ? "11.5" : "9"}" stroke="#451a03" stroke-width="${t % 2 === 0 ? "1.3" : "0.8"}" transform="rotate(${r} 150 150)"/>`;
    }
    let n = "";
    if (o.showTicks !== !1)
      for (let t = 0; t < 120; t++) {
        const r = t * 3;
        t % 10 === 0 ? n += `<polygon points="150,18 147.6,23 150,28 152.4,23" fill="${e.hourTicks}" stroke="#451a03" stroke-width="0.5" transform="rotate(${r} 150 150)"/>` : t % 2 === 0 ? n += `<line x1="150" y1="19.5" x2="150" y2="25" stroke="${e.minuteTicks}" stroke-width="0.95" opacity="0.85" transform="rotate(${r} 150 150)"/>` : n += `<line x1="150" y1="21" x2="150" y2="24" stroke="${e.hourTicks}" stroke-width="0.55" opacity="0.5" transform="rotate(${r} 150 150)"/>`;
      }
    let c = "";
    if (o.showNumbers !== !1) {
      const t = o.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const a = (r * 30 - 90) * (Math.PI / 180), i = 150 + 111 * Math.cos(a), x = 150 + 111 * Math.sin(a) + 3.5, g = t ? $[r] : String(r === 0 ? 12 : r);
        c += `<text x="${i.toFixed(1)}" y="${x.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${t ? "9" : "10"}" font-weight="700" fill="${e.numbers}" stroke="#06102b" stroke-width="1.2" paint-order="stroke">${g}</text>`;
      }
    }
    const d = [
      [72, 68, 1.1],
      [94, 52, 0.8],
      [122, 46, 1.2],
      [184, 48, 1],
      [218, 70, 1.1],
      [62, 118, 0.9],
      [238, 122, 0.95],
      [76, 186, 1],
      [224, 190, 1.2],
      [116, 240, 0.85],
      [186, 238, 0.9],
      [108, 92, 0.75],
      [192, 94, 0.85],
      [134, 206, 0.8]
    ];
    let f = "";
    for (let t = 0; t < d.length; t++) {
      const [r, a, i] = d[t];
      f += `<circle cx="${r}" cy="${a}" r="${i}" fill="#e0f2fe" opacity="${t % 2 === 0 ? "0.85" : "0.5"}"/>`;
    }
    let h = "";
    const u = 72;
    for (let t = 0; t <= u; t++) {
      const r = t / u * Math.PI * 2, a = 150 + 50 * Math.sin(3 * r + Math.PI / 4), i = 150 + 50 * Math.sin(2 * r);
      h += `${a.toFixed(1)},${i.toFixed(1)} `;
    }
    const p = [
      [150, 150],
      [185.4, 150],
      [114.6, 150],
      [150, 185.4],
      [150, 114.6],
      [193.3, 125],
      [106.7, 175],
      [193.3, 175],
      [106.7, 125]
    ];
    let y = "";
    for (let t = 0; t < p.length; t++) {
      const [r, a] = p[t], i = t % 2 === 0 ? e.accent : e.dialBorder;
      y += `<circle cx="${r}" cy="${a}" r="2.2" fill="${i}" filter="url(#quantum_astrolabe_glow)"/>`;
    }
    const k = o.label || "QUANTUM ASTROLABE";
    return `
      <defs>
        <clipPath id="quantum_astrolabe_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="quantum_astrolabe_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#020617" flood-opacity="0.78"/>
        </filter>
        <filter id="quantum_astrolabe_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="quantum_astrolabe_brass_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="28%" stop-color="#d97706"/>
          <stop offset="56%" stop-color="#78350f"/>
          <stop offset="82%" stop-color="#fbbf24"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
        <radialGradient id="quantum_astrolabe_nebula_grad" cx="46%" cy="44%" r="58%">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="45%" stop-color="#0d1d4f"/>
          <stop offset="80%" stop-color="#06102b"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
      </defs>

      <!-- Antiqued Brass Astrolabe Outer Bezel & Throne Crown -->
      <circle cx="150" cy="150" r="148" fill="url(#quantum_astrolabe_brass_grad)" stroke="#2e1503" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="140" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>
      <g class="bezel-divisions">${l}</g>

      <!-- Clipped Sapphire Nebula & Celestial Matrix -->
      <g clip-path="url(#quantum_astrolabe_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#quantum_astrolabe_nebula_grad)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Sapphire Nebula Cloud Accents -->
        <ellipse cx="122" cy="118" rx="68" ry="42" fill="${e.accent}" opacity="0.08" transform="rotate(-24 122 118)"/>
        <ellipse cx="182" cy="176" rx="64" ry="38" fill="${e.dialBorder}" opacity="0.07" transform="rotate(32 182 176)"/>
        ${f}

        <!-- Ecliptic Degree Rings & Stereographic Projection Arcs -->
        <circle cx="150" cy="150" r="96" fill="none" stroke="${e.dialBorder}" stroke-width="0.9" opacity="0.5"/>
        <circle cx="150" cy="136" r="68" fill="none" stroke="${e.dialBorder}" stroke-width="1.1" stroke-dasharray="14 5" opacity="0.55"/>
        <circle cx="150" cy="150" r="72" fill="none" stroke="${e.accent}" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.45"/>
        <circle cx="150" cy="150" r="44" fill="none" stroke="${e.dialBorder}" stroke-width="0.85" opacity="0.6"/>

        <!-- Tilted Overlapping Cyan & Gold Orbital Ellipses -->
        <ellipse cx="150" cy="150" rx="94" ry="34" fill="none" stroke="${e.accent}" stroke-width="1.2" opacity="0.72" transform="rotate(-35 150 150)"/>
        <ellipse cx="150" cy="150" rx="94" ry="34" fill="none" stroke="${e.dialBorder}" stroke-width="1.2" opacity="0.7" transform="rotate(25 150 150)"/>
        <ellipse cx="150" cy="150" rx="86" ry="26" fill="none" stroke="${e.accent}" stroke-width="1" stroke-dasharray="10 5" opacity="0.62" transform="rotate(72 150 150)"/>
        <ellipse cx="150" cy="150" rx="86" ry="26" fill="none" stroke="${e.dialBorder}" stroke-width="1" stroke-dasharray="8 6" opacity="0.58" transform="rotate(-78 150 150)"/>

        <!-- Lissajous Harmonic Matrix & Glowing Intersection Nodes -->
        <polyline points="${h.trim()}" fill="none" stroke="${e.accent}" stroke-width="0.95" opacity="0.55"/>
        <g class="harmonic-nodes">${y}</g>

        <!-- Deep Cosmos Vignette -->
        <circle cx="150" cy="150" r="120" fill="none" stroke="#020617" stroke-width="14" opacity="0.4"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.4"/>
      <g class="ticks">${n}</g>
      <g class="numerals">${c}</g>

      <!-- Engraved Celestial Brass Label Cartouche -->
      <rect x="86" y="216" width="128" height="15" rx="7.5" fill="#06102b" fill-opacity="0.9" stroke="${e.dialBorder}" stroke-width="0.95"/>
      <text x="150" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="${e.numbers}" letter-spacing="1.2">${k}</text>
    `;
  },
  renderHands(o, e, s) {
    const l = o.showSeconds !== !1;
    return `
      <!-- Celestial Astrolabe Alidade Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${s.hourAngle} 150 150)" filter="url(#quantum_astrolabe_shadow)">
        <path d="M 150 72 L 144.5 96 L 146.5 148 L 153.5 148 L 155.5 96 Z" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <circle cx="150" cy="108" r="6" fill="#06102b" stroke="${e.hourHand}" stroke-width="1.6"/>
        <circle cx="150" cy="108" r="2.2" fill="${e.accent}"/>
      </g>

      <!-- Gilded Astrolabe Star-Pointer Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${s.minuteAngle} 150 150)" filter="url(#quantum_astrolabe_shadow)">
        <polygon points="150,36 146.2,146 150,156 153.8,146" fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <line x1="150" y1="52" x2="150" y2="136" stroke="${e.accent}" stroke-width="1.2"/>
        <polygon points="150,42 148,50 150,56 152,50" fill="${e.accent}"/>
      </g>

      ${l ? `
      <!-- Quantum Hologram Sweeping Second Hand -->
      <g class="hand second-hand" transform="rotate(${s.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.4" filter="url(#quantum_astrolabe_glow)"/>
        <path d="M 145 170 A 6 6 0 1 0 155 170" fill="none" stroke="${e.dialBorder}" stroke-width="1.4"/>
        <circle cx="150" cy="34" r="2" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Brass Astrolabe Horse-Pin Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#06102b" stroke="${e.centerCap}" stroke-width="2.2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.accent}"/>
    `;
  }
};
export {
  b as quantum_astrolabeTheme
};
