const x = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function l(t, e, c, f, n) {
  let a = "", r = "";
  for (let s = 0; s < 5; s++) {
    const o = s * 72;
    a += `
      <g transform="rotate(${o})">
        <path d="M 0 -1.5 C -4.2 -4.5 -5.5 -10.5 -1.4 -12.6 L 0 -10.4 L 1.4 -12.6 C 5.5 -10.5 4.2 -4.5 0 -1.5 Z"
              fill="url(#cherry_blossom_petal_grad)" stroke="#db2777" stroke-width="0.4" stroke-opacity="0.55"/>
        <path d="M 0 -2.2 L 0 -6.8" stroke="${n}" stroke-width="0.45" stroke-opacity="0.55"/>
      </g>
    `;
    const i = (o + 36) * (Math.PI / 180), d = (3.4 * Math.sin(i)).toFixed(2), h = (-3.4 * Math.cos(i)).toFixed(2);
    r += `<line x1="0" y1="0" x2="${d}" y2="${h}" stroke="#f59e0b" stroke-width="0.45"/>`, r += `<circle cx="${d}" cy="${h}" r="0.65" fill="#fde047"/>`;
  }
  return `
    <g transform="translate(${t}, ${e}) rotate(${f}) scale(${c})">
      ${a}
      <circle cx="0" cy="0" r="1.8" fill="#be185d" opacity="0.65"/>
      ${r}
    </g>
  `;
}
function $(t, e) {
  let c = "";
  for (let a = 0; a < 5; a++) {
    const r = e - a * 14.5, s = 17 - a * 2.2, o = 26 - a * 3.1;
    c += `
      <rect x="${(t - s).toFixed(1)}" y="${(r - 10).toFixed(1)}" width="${(s * 2).toFixed(1)}" height="11" fill="#1e1633"/>
      <rect x="${(t - 2.2).toFixed(1)}" y="${(r - 7).toFixed(1)}" width="4.4" height="5" fill="#fbbf24" opacity="0.55"/>
      <path d="M ${(t - o).toFixed(1)} ${(r - 8).toFixed(1)} Q ${(t - s * 0.6).toFixed(1)} ${(r - 11).toFixed(1)} ${t} ${(r - 15.5).toFixed(1)} Q ${(t + s * 0.6).toFixed(1)} ${(r - 11).toFixed(1)} ${(t + o).toFixed(1)} ${(r - 8).toFixed(1)} Q ${(t + o * 0.85).toFixed(1)} ${(r - 6).toFixed(1)} ${(t + s).toFixed(1)} ${(r - 7.5).toFixed(1)} L ${(t - s).toFixed(1)} ${(r - 7.5).toFixed(1)} Q ${(t - o * 0.85).toFixed(1)} ${(r - 6).toFixed(1)} ${(t - o).toFixed(1)} ${(r - 8).toFixed(1)} Z"
            fill="#171029" stroke="#473366" stroke-width="0.4"/>
    `;
  }
  const n = e - 5 * 14.5;
  return `
    <g opacity="0.92">
      <rect x="${t - 22}" y="${e}" width="44" height="6" fill="#150e24"/>
      ${c}
      <!-- Sorin bronze spire finial -->
      <line x1="${t}" y1="${n - 1}" x2="${t}" y2="${n - 17}" stroke="#171029" stroke-width="1.6"/>
      <circle cx="${t}" cy="${n - 11}" r="1.4" fill="#d8b4fe" opacity="0.6"/>
      <circle cx="${t}" cy="${n - 17}" r="1.2" fill="#fde68a" opacity="0.8"/>
    </g>
  `;
}
const u = {
  name: "cherry_blossom",
  description: "Kyoto Sakura Pagoda watch with pastel dawn-pink and mist-indigo sky, five-tiered temple silhouette, gnarled sakura boughs with drifting petals, rose-gold mother-of-pearl bezel, and blossom-branch hands",
  defaultColors: {
    face: "#2c223e",
    dialBorder: "#e8a4b8",
    hourTicks: "#fde2e8",
    minuteTicks: "#f5b7c9",
    numbers: "#fff1f5",
    hourHand: "#fde2e8",
    minuteHand: "#fff1f5",
    secondHand: "#f43f5e",
    accent: "#f472b6",
    centerCap: "#fbcfe8",
    subdialBg: "#1e162e"
  },
  renderDial(t, e, c) {
    let f = "";
    if (t.showTicks !== !1)
      for (let o = 0; o < 60; o++) {
        const i = o * 6;
        o % 5 === 0 ? o % 15 === 0 ? f += `<polygon points="150,130.5 147.2,135 150,139.5 152.8,135" fill="${e.accent}" stroke="${e.hourTicks}" stroke-width="0.6" transform="rotate(${i} 150 150)"/>` : f += `<line x1="150" y1="130" x2="150" y2="139" stroke="${e.hourTicks}" stroke-width="2" stroke-linecap="round" transform="rotate(${i} 150 150)"/>` : f += `<circle cx="150" cy="135" r="0.85" fill="${e.minuteTicks}" opacity="0.8" transform="rotate(${i} 150 150)"/>`;
      }
    let n = "";
    if (t.showNumbers !== !1) {
      const o = t.showNumbers === "roman";
      for (let i = 0; i < 12; i++) {
        const d = (i * 30 - 90) * (Math.PI / 180), h = 150 + 112 * Math.cos(d), y = 150 + 112 * Math.sin(d) + 3.6, p = o ? x[i] : String(i === 0 ? 12 : i);
        n += `<text x="${h.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${o ? "9.2" : "10.5"}" font-weight="700" fill="${e.numbers}" stroke="#1e1530" stroke-width="1.6" paint-order="stroke">${p}</text>`;
      }
    }
    const a = [
      l(64, 72, 0.92, -18, e.accent),
      l(84, 58, 0.78, 22, e.accent),
      l(106, 66, 1.05, 8, e.accent),
      l(128, 52, 0.82, -32, e.accent),
      l(144, 64, 0.72, 42, e.accent),
      l(166, 56, 0.88, -12, e.accent),
      l(192, 68, 0.68, 28, e.accent),
      l(52, 92, 0.8, 15, e.accent),
      l(74, 88, 0.64, -40, e.accent),
      l(246, 158, 0.84, -22, e.accent),
      l(228, 168, 0.7, 34, e.accent),
      l(258, 174, 0.65, 10, e.accent)
    ].join(""), r = [
      { x: 112, y: 112, r: 28, s: 0.9 },
      { x: 138, y: 128, r: -42, s: 0.75 },
      { x: 88, y: 146, r: 54, s: 0.85 },
      { x: 162, y: 102, r: -18, s: 0.7 },
      { x: 124, y: 174, r: 35, s: 0.8 },
      { x: 74, y: 186, r: -55, s: 0.75 },
      { x: 204, y: 194, r: 16, s: 0.72 },
      { x: 158, y: 192, r: -30, s: 0.68 }
    ].map(
      (o) => `<path d="M 0 -4 C -2.6 -1.5 -2.5 2 0 4 C 2.5 2 2.6 -1.5 0 -4 Z" transform="translate(${o.x}, ${o.y}) rotate(${o.r}) scale(${o.s})" fill="#fbcfe8" stroke="#f472b6" stroke-width="0.35" opacity="0.82"/>`
    ).join(""), s = t.label || "KYOTO · SAKURA PAGODA";
    return `
      <defs>
        <clipPath id="cherry_blossom_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="cherry_blossom_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#140d21" flood-opacity="0.65"/>
        </filter>
        <filter id="cherry_blossom_mist_blur" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5"/>
        </filter>
        <linearGradient id="cherry_blossom_rosegold_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde2e8"/>
          <stop offset="32%" stop-color="#e598aa"/>
          <stop offset="68%" stop-color="#9c5b6e"/>
          <stop offset="100%" stop-color="#f3c1cc"/>
        </linearGradient>
        <radialGradient id="cherry_blossom_mop_ring" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#fff5f8"/>
          <stop offset="42%" stop-color="#f6d8e4"/>
          <stop offset="76%" stop-color="#d8b4c9"/>
          <stop offset="100%" stop-color="#f2dce8"/>
        </radialGradient>
        <linearGradient id="cherry_blossom_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c264a"/>
          <stop offset="36%" stop-color="#614d7c"/>
          <stop offset="68%" stop-color="#c985a3"/>
          <stop offset="100%" stop-color="#fde4dc"/>
        </linearGradient>
        <linearGradient id="cherry_blossom_bark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b2028"/>
          <stop offset="55%" stop-color="#251319"/>
          <stop offset="100%" stop-color="#14090d"/>
        </linearGradient>
        <radialGradient id="cherry_blossom_petal_grad" cx="45%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#fbcfe8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </radialGradient>
        <linearGradient id="cherry_blossom_hill_far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6e5c8c" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#382c54" stop-opacity="0.92"/>
        </linearGradient>
        <linearGradient id="cherry_blossom_hill_near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34264e"/>
          <stop offset="100%" stop-color="#1b142d"/>
        </linearGradient>
      </defs>

      <!-- Rose-Gold Outer Bezel & Mother-of-Pearl Chapter Ring -->
      <circle cx="150" cy="150" r="148" fill="url(#cherry_blossom_rosegold_bezel)" stroke="#4a2535" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="142.5" fill="url(#cherry_blossom_mop_ring)" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <circle cx="150" cy="150" r="142.5" fill="${e.face}" opacity="0.28"/>
      <path d="M 38 72 A 136 136 0 0 1 112 22" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.35" stroke-linecap="round"/>

      <!-- Clipped Kyoto Dawn & Sakura Scene -->
      <g clip-path="url(#cherry_blossom_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#cherry_blossom_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Soft Dawn Sun Glow -->
        <circle cx="192" cy="146" r="34" fill="#fef3c7" opacity="0.32"/>
        <circle cx="192" cy="146" r="18" fill="#fffbeb" opacity="0.48"/>

        <!-- Distant Misty Kyoto Hills -->
        <path d="M 15 174 Q 72 140 128 164 Q 186 144 285 168 L 285 280 L 15 280 Z" fill="url(#cherry_blossom_hill_far)"/>
        <ellipse cx="136" cy="176" rx="110" ry="13" fill="#fde8ee" opacity="0.32" filter="url(#cherry_blossom_mist_blur)"/>

        <!-- Five-Tiered Kyoto Temple Pagoda Silhouette -->
        ${$(196, 178)}

        <!-- Near Misty Ridge & Temple Pine Silhouettes -->
        <path d="M 15 188 Q 84 168 158 190 Q 220 174 285 192 L 285 280 L 15 280 Z" fill="url(#cherry_blossom_hill_near)"/>
        <ellipse cx="164" cy="196" rx="115" ry="12" fill="#e9d5ff" opacity="0.2" filter="url(#cherry_blossom_mist_blur)"/>

        <!-- Foreground Garden Pond Mist & Stone Lantern Silhouette -->
        <path d="M 15 214 Q 150 202 285 218 L 285 280 L 15 280 Z" fill="#171029"/>
        <rect x="78" y="196" width="5" height="14" fill="#1b142d"/>
        <polygon points="73,196 80.5,190 88,196" fill="#1b142d"/>
        <circle cx="80.5" cy="198" r="1.4" fill="#fde68a" opacity="0.8"/>

        <!-- Drifting Falling Sakura Petals -->
        ${r}

        <!-- Curved Gnarled Sakura Boughs Sweeping Across Upper Dial -->
        <path d="M 18 112 C 52 96 76 74 114 64 C 148 55 178 58 214 70 C 178 65 148 64 118 72 C 84 82 58 106 20 126 Z" fill="url(#cherry_blossom_bark)"/>
        <path d="M 86 72 C 98 54 118 42 142 38 C 122 46 108 58 96 74 Z" fill="url(#cherry_blossom_bark)"/>
        <path d="M 138 62 C 154 50 172 46 188 48 C 172 52 158 57 146 66 Z" fill="url(#cherry_blossom_bark)"/>
        <path d="M 282 178 C 258 168 240 162 220 164 C 242 169 258 175 282 187 Z" fill="url(#cherry_blossom_bark)"/>

        <!-- Unopened Pink Sakura Buds -->
        <ellipse cx="212" cy="70" rx="3.4" ry="2" transform="rotate(14 212 70)" fill="#f472b6"/>
        <ellipse cx="144" cy="39" rx="3.2" ry="1.8" transform="rotate(-10 144 39)" fill="#f9a8d4"/>
        <ellipse cx="218" cy="164" rx="3" ry="1.8" transform="rotate(-14 218 164)" fill="#f472b6"/>

        <!-- Layered 5-Petal Blossoms & Golden Stamens -->
        ${a}

        <!-- Subtle Vignette Ring -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#180f2b" stroke-width="14" opacity="0.28"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${f}</g>
      <g class="numerals">${n}</g>

      <!-- Heritage Label Plaque -->
      <rect x="85" y="216" width="130" height="15" rx="7.5" fill="#1b142d" fill-opacity="0.84" stroke="${e.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#fff1f5" letter-spacing="1.1">${s}</text>
    `;
  },
  renderHands(t, e, c) {
    const f = t.showSeconds !== !1;
    return `
      <!-- Sculpted Blossom-Branch Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${c.hourAngle} 150 150)" filter="url(#cherry_blossom_shadow)">
        <path d="M 150 76 C 146.5 92 145.5 122 147.2 148 L 152.8 148 C 154.5 122 153.5 92 150 76 Z" fill="${e.hourHand}" stroke="#4a2535" stroke-width="0.8"/>
        <path d="M 150 84 C 147.5 96 147.5 112 150 120 C 152.5 112 152.5 96 150 84 Z" fill="${e.accent}" opacity="0.85"/>
      </g>

      <!-- Sculpted Blossom-Branch Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${c.minuteAngle} 150 150)" filter="url(#cherry_blossom_shadow)">
        <path d="M 150 38 C 147.8 62 146.8 118 147.6 150 L 152.4 150 C 153.2 118 152.2 62 150 38 Z" fill="${e.minuteHand}" stroke="#4a2535" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="136" stroke="${e.accent}" stroke-width="1.1"/>
      </g>

      ${f ? `
      <!-- Drifting Petal Second Hand -->
      <g class="hand second-hand" transform="rotate(${c.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="28" stroke="${e.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 150 166 C 146 172 146.5 179 150 184 C 153.5 179 154 172 150 166 Z" fill="${e.secondHand}" stroke="#fff1f5" stroke-width="0.6"/>
        <circle cx="150" cy="31" r="2.2" fill="${e.accent}"/>
      </g>
      ` : ""}

      <!-- Sakura Stamen Center Cap -->
      <circle cx="150" cy="150" r="6.8" fill="#1e162e" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${e.secondHand}"/>
    `;
  }
};
export {
  u as cherry_blossomTheme
};
