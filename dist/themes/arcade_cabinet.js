const w = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function o(f, e, a, r, c, l) {
  const d = [
    [0, -3, l],
    [-1, -2, r],
    [0, -2, l],
    [1, -2, r],
    [-2, -1, c],
    [-1, -1, r],
    [0, -1, "#ffffff"],
    [1, -1, r],
    [2, -1, c],
    [-3, 0, c],
    [-2, 0, c],
    [-1, 0, r],
    [0, 0, l],
    [1, 0, r],
    [2, 0, c],
    [3, 0, c],
    [-3, 1, c],
    [-1, 1, r],
    [0, 1, r],
    [1, 1, r],
    [3, 1, c],
    [-1, 2, l],
    [1, 2, l]
  ];
  let n = "";
  for (const [s, p, h] of d)
    n += `<rect x="${(f + (s - 0.5) * a).toFixed(1)}" y="${(e + (p - 0.5) * a).toFixed(1)}" width="${a + 0.15}" height="${a + 0.15}" fill="${h}"/>`;
  return `<g>${n}</g>`;
}
const $ = {
  name: "arcade_cabinet",
  description: "Neon Synth Arcade 1982 coin-op CRT marquee clock with cyan vector wireframe grid, geometric pixel starfighters, glowing track pellets, red T-molded bezel, and joystick/laser hands",
  defaultColors: {
    face: "#0f172a",
    dialBorder: "#22d3ee",
    hourTicks: "#f472b6",
    minuteTicks: "#fde047",
    numbers: "#67e8f9",
    hourHand: "#f8fafc",
    minuteHand: "#22d3ee",
    secondHand: "#f472b6",
    accent: "#ec4899",
    centerCap: "#ef4444",
    subdialBg: "#020617"
  },
  renderDial(f, e, a) {
    let r = "";
    const l = [-6, -4.5, -3.2, -2.1, -1.2, -0.45, 0.45, 1.2, 2.1, 3.2, 4.5, 6];
    for (const t of l) {
      const i = 150 + t * 38;
      r += `<line x1="${(150 + t * 4).toFixed(1)}" y1="150" x2="${i.toFixed(1)}" y2="276" stroke="#22d3ee" stroke-width="0.9" opacity="0.65"/>`;
    }
    const d = [154, 160, 168, 178, 190, 205, 223, 244, 268];
    for (let t = 0; t < d.length; t++) {
      const i = d[t];
      r += `<line x1="22" y1="${i}" x2="278" y2="${i}" stroke="#06b6d4" stroke-width="${(0.65 + t * 0.08).toFixed(2)}" opacity="${(0.45 + t * 0.05).toFixed(2)}"/>`;
    }
    let n = "";
    if (f.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const i = t * 6;
        t % 5 === 0 ? n += `
            <g transform="rotate(${i} 150 150)">
              <polygon points="150,24.5 147.2,28.5 150,32.5 152.8,28.5" fill="${e.hourTicks}" filter="url(#arcade_cabinet_glow)"/>
              <circle cx="150" cy="28.5" r="1" fill="#ffffff"/>
            </g>
          ` : n += `<circle cx="150" cy="28.5" r="1.45" fill="${e.minuteTicks}" opacity="0.88" transform="rotate(${i} 150 150)"/>`;
      }
    let s = "";
    if (f.showNumbers !== !1) {
      const t = f.showNumbers === "roman";
      for (let i = 0; i < 12; i++) {
        const y = (i * 30 - 90) * (Math.PI / 180), g = 150 + 107 * Math.cos(y), u = 150 + 107 * Math.sin(y) + 3.6, k = t ? w[i] : String(i === 0 ? 12 : i);
        s += `<text x="${g.toFixed(1)}" y="${u.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${t ? "9" : "10.5"}" font-weight="800" fill="${e.numbers}" stroke="#020617" stroke-width="2" paint-order="stroke">${k}</text>`;
      }
    }
    const p = [
      [74, 74, "#f8fafc"],
      [98, 56, "#67e8f9"],
      [128, 48, "#fde047"],
      [172, 48, "#f472b6"],
      [202, 58, "#f8fafc"],
      [226, 76, "#67e8f9"],
      [66, 124, "#fde047"],
      [234, 122, "#f472b6"]
    ];
    let h = "";
    for (const [t, i, y] of p)
      h += `<rect x="${t}" y="${i}" width="2.2" height="2.2" fill="${y}" opacity="0.85"/>`;
    const x = f.label || "NEON SYNTH ARCADE 1982";
    return `
      <defs>
        <clipPath id="arcade_cabinet_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="arcade_cabinet_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="arcade_cabinet_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
        <linearGradient id="arcade_cabinet_red_tmold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="30%" stop-color="#dc2626"/>
          <stop offset="70%" stop-color="#7f1d1d"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>
        <radialGradient id="arcade_cabinet_crt_bg" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#17153b"/>
          <stop offset="55%" stop-color="#090d1e"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <linearGradient id="arcade_cabinet_synth_sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="52%" stop-color="#ec4899"/>
          <stop offset="100%" stop-color="#9333ea"/>
        </linearGradient>
        <pattern id="arcade_cabinet_scanlines" width="10" height="4" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="10" height="2" fill="#000000" opacity="0.28"/>
          <rect x="0" y="2" width="10" height="2" fill="none"/>
        </pattern>
      </defs>

      <!-- Red T-Molded Coin-Op Arcade Cabinet Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#arcade_cabinet_red_tmold)" stroke="#450a0a" stroke-width="2"/>
      <circle cx="150" cy="150" r="143" fill="none" stroke="#fca5a5" stroke-width="1" opacity="0.45"/>
      <circle cx="150" cy="150" r="139" fill="${e.face}" stroke="#090d1e" stroke-width="2"/>
      <circle cx="150" cy="150" r="131" fill="#030712" stroke="${e.dialBorder}" stroke-width="1.6"/>

      <!-- Clipped Obsidian CRT Screen -->
      <g clip-path="url(#arcade_cabinet_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#arcade_cabinet_crt_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Synthwave Marquee Horizon Sun (Sliced Retro Disc) -->
        <g opacity="0.72">
          <circle cx="150" cy="148" r="34" fill="url(#arcade_cabinet_synth_sun)"/>
          <rect x="112" y="136" width="76" height="2.2" fill="#090d1e"/>
          <rect x="112" y="141.5" width="76" height="2.6" fill="#090d1e"/>
          <rect x="112" y="147" width="76" height="3.2" fill="#090d1e"/>
          <rect x="112" y="150" width="76" height="36" fill="#050816"/>
        </g>

        <!-- Glowing Neon Cyan Wireframe Horizon Grid -->
        <line x1="22" y1="150" x2="278" y2="150" stroke="#22d3ee" stroke-width="1.6" filter="url(#arcade_cabinet_glow)"/>
        ${r}

        <!-- Deep Space CRT Pixel Stars & Laser Bolts -->
        ${h}
        <rect x="149" y="54" width="2" height="10" fill="#22d3ee" filter="url(#arcade_cabinet_glow)"/>
        <rect x="149" y="70" width="2" height="7" fill="#f472b6"/>

        <!-- Geometric Pixel Starfighter Squadron -->
        ${o(150, 96, 3.2, "#f472b6", "#22d3ee", "#fde047")}
        ${o(88, 108, 2.4, "#fde047", "#f472b6", "#22d3ee")}
        ${o(212, 108, 2.4, "#fde047", "#f472b6", "#22d3ee")}
        ${o(114, 76, 1.9, "#ec4899", "#fde047", "#ffffff")}
        ${o(186, 76, 1.9, "#ec4899", "#fde047", "#ffffff")}

        <!-- Subtle Vignette & CRT Scanline Overlay -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#020617" stroke-width="18" opacity="0.45"/>
        <rect x="20" y="20" width="260" height="260" fill="url(#arcade_cabinet_scanlines)"/>

        <!-- Curved CRT Glass Specular Reflection Arc -->
        <path d="M 46 112 A 116 116 0 0 1 182 38" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.1"/>
        <path d="M 62 126 A 100 100 0 0 1 164 52" fill="none" stroke="#67e8f9" stroke-width="1.5" stroke-linecap="round" opacity="0.14"/>
      </g>

      <!-- CRT Screen Inner Frame, Glowing Pellet Track & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="150" cy="150" r="125" fill="none" stroke="${e.dialBorder}" stroke-width="1" opacity="0.75"/>
      <g class="ticks">${n}</g>
      <g class="numerals">${s}</g>

      <!-- 1982 CRT Scoreboard Marquee Plaque -->
      <rect x="78" y="216" width="144" height="16" rx="3" fill="#020617" fill-opacity="0.9" stroke="${e.accent}" stroke-width="1.2"/>
      <text x="150" y="227" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="7" font-weight="800" fill="#fde047" letter-spacing="1.1">${x}</text>
    `;
  },
  renderHands(f, e, a) {
    const r = f.showSeconds !== !1;
    return `
      <!-- Coin-Op Joystick Ball-Top Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#arcade_cabinet_shadow)">
        <ellipse cx="150" cy="144" rx="8.5" ry="4" fill="#1e293b" stroke="${e.dialBorder}" stroke-width="0.8"/>
        <rect x="147.2" y="88" width="5.6" height="60" rx="2.5" fill="${e.hourHand}" stroke="#0f172a" stroke-width="0.9"/>
        <line x1="149" y1="92" x2="149" y2="140" stroke="#ffffff" stroke-width="1.2" opacity="0.65"/>
        <circle cx="150" cy="79" r="10.5" fill="${e.hourHand}" stroke="#0f172a" stroke-width="1.2"/>
        <circle cx="150" cy="79" r="7.5" fill="${e.accent}" opacity="0.85"/>
        <circle cx="146.5" cy="75.5" r="2.6" fill="#ffffff" opacity="0.85"/>
      </g>

      <!-- Vector-Laser Blade Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#arcade_cabinet_shadow)">
        <polygon points="150,35 144.5,140 150,154 155.5,140" fill="${e.minuteHand}" stroke="#020617" stroke-width="0.9"/>
        <polygon points="150,126 141,142 159,142" fill="${e.minuteHand}" stroke="#020617" stroke-width="0.7"/>
        <line x1="150" y1="44" x2="150" y2="142" stroke="#ffffff" stroke-width="1.6" opacity="0.9"/>
        <line x1="150" y1="48" x2="150" y2="136" stroke="${e.accent}" stroke-width="0.9"/>
      </g>

      ${r ? `
      <!-- High-Speed Neon Laser Pulse Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="26" stroke="${e.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="150,24 147,32 153,32" fill="${e.secondHand}"/>
        <rect x="148" y="168" width="4" height="10" fill="${e.accent}" stroke="#ffffff" stroke-width="0.5"/>
      </g>
      ` : ""}

      <!-- Illuminated Coin-Op Start Button Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#0f172a" stroke="${e.dialBorder}" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="4.8" fill="${e.centerCap}"/>
      <circle cx="148.5" cy="148.5" r="1.5" fill="#ffffff" opacity="0.8"/>
    `;
  }
};
export {
  $ as arcade_cabinetTheme
};
