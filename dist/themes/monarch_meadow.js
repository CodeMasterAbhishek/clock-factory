const y = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function w(o, e, l, a) {
  const i = [
    [-12.5, -10.5],
    [-14.2, -7.8],
    [-14.8, -4.8],
    [-14.2, -1.6],
    [12.5, -10.5],
    [14.2, -7.8],
    [14.8, -4.8],
    [14.2, -1.6],
    [-10.8, 5.4],
    [-9.2, 8.2],
    [-6.8, 10.2],
    [10.8, 5.4],
    [9.2, 8.2],
    [6.8, 10.2]
  ].map(([d, n]) => `<circle cx="${d}" cy="${n}" r="0.65" fill="#ffffff"/>`).join("");
  return `
    <g transform="translate(${o}, ${e}) rotate(${a}) scale(${l})">
      <!-- Forewings -->
      <path d="M -1.2 -1 C -7 -12 -16 -13 -16.5 -6 C -17 0 -10 2 -1.2 1 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.35"/>
      <path d="M 1.2 -1 C 7 -12 16 -13 16.5 -6 C 17 0 10 2 1.2 1 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.35"/>
      <!-- Hindwings -->
      <path d="M -1.2 1 C -8 1.5 -13 5 -11 9.5 C -8.5 13.5 -2.5 11 -1 2 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.25"/>
      <path d="M 1.2 1 C 8 1.5 13 5 11 9.5 C 8.5 13.5 2.5 11 1 2 Z" fill="url(#monarch_meadow_wing)" stroke="#111827" stroke-width="1.25"/>
      <!-- Black Wing Veins -->
      <path d="M -2 -1 L -13 -8 M -2 -0.5 L -14 -4.5 M -2 0.5 L -12 -1 M -1.5 1.8 L -9.5 7.5 M -1.2 2 L -6 9.5" stroke="#111827" stroke-width="0.75" fill="none"/>
      <path d="M 2 -1 L 13 -8 M 2 -0.5 L 14 -4.5 M 2 0.5 L 12 -1 M 1.5 1.8 L 9.5 7.5 M 1.2 2 L 6 9.5" stroke="#111827" stroke-width="0.75" fill="none"/>
      <!-- White Marginal Spots -->
      ${i}
      <!-- Thorax, Abdomen & Antennae -->
      <ellipse cx="0" cy="1.2" rx="1.35" ry="5.5" fill="#111827"/>
      <path d="M -0.6 -3.8 Q -2.5 -7.5 -4.2 -8.2 M 0.6 -3.8 Q 2.5 -7.5 4.2 -8.2" stroke="#111827" stroke-width="0.65" fill="none"/>
      <circle cx="-4.2" cy="-8.2" r="0.65" fill="#111827"/>
      <circle cx="4.2" cy="-8.2" r="0.65" fill="#111827"/>
    </g>
  `;
}
function $(o, e, l, a, i, d) {
  let n = "";
  for (let f = -3; f <= 3; f++) {
    const t = f * 24;
    n += `<ellipse cx="0" cy="6.8" rx="1.9" ry="6.2" transform="rotate(${t})" fill="url(#monarch_meadow_coneflower)" stroke="${d}" stroke-width="0.35"/>`;
  }
  return `
    <g>
      <path d="M ${l} ${a} Q ${((l + o) * 0.5 - 4).toFixed(1)} ${((a + e) * 0.5).toFixed(1)} ${o} ${e}" fill="none" stroke="#3f6212" stroke-width="1.5"/>
      <g transform="translate(${o}, ${e}) scale(${i})">
        ${n}
        <ellipse cx="0" cy="-1.2" rx="3.8" ry="3.2" fill="#7c2d12" stroke="#451a03" stroke-width="0.5"/>
        <circle cx="-1.2" cy="-1.8" r="0.6" fill="#fbbf24"/>
        <circle cx="1.2" cy="-1.6" r="0.6" fill="#fbbf24"/>
        <circle cx="0" cy="-2.8" r="0.6" fill="#fde047"/>
      </g>
    </g>
  `;
}
function h(o, e, l, a, i) {
  return `
    <g>
      <path d="M ${l} ${a} Q ${((l + o) * 0.5 + 3).toFixed(1)} ${((a + e) * 0.5).toFixed(1)} ${o} ${e}" fill="none" stroke="#4d7c0f" stroke-width="1.4"/>
      <g transform="translate(${o}, ${e}) scale(${i})">
        <path d="M 0 2 C -7 -1 -8 -8 -2 -9 C 0 -5 0 -2 0 2 Z" fill="url(#monarch_meadow_poppy)" stroke="#c2410c" stroke-width="0.4"/>
        <path d="M 0 2 C 7 -1 8 -8 2 -9 C 0 -5 0 -2 0 2 Z" fill="url(#monarch_meadow_poppy)" stroke="#c2410c" stroke-width="0.4"/>
        <path d="M -3 1 C -4 -5 0 -10 3 -5 C 4 0 0 2 -3 1 Z" fill="#fb923c" opacity="0.88"/>
        <circle cx="0" cy="-2.2" r="1.8" fill="#291509"/>
        <circle cx="0" cy="-2.2" r="0.8" fill="#fde047"/>
      </g>
    </g>
  `;
}
const k = {
  name: "monarch_meadow",
  description: "Monarch Wildflower Meadow watch with golden-hour amber-emerald meadow, swaying purple coneflowers, orange-gold poppies, glowing pollen bokeh, three veined Monarch butterflies, honey-gold bezel, and petal-tipped hands",
  defaultColors: {
    face: "#1e3318",
    dialBorder: "#f59e0b",
    hourTicks: "#fef08a",
    minuteTicks: "#fcd34d",
    numbers: "#fffbeb",
    hourHand: "#fef3c7",
    minuteHand: "#fde68a",
    secondHand: "#f97316",
    accent: "#c084fc",
    centerCap: "#fbbf24",
    subdialBg: "#13220f"
  },
  renderDial(o, e, l) {
    let a = "";
    if (o.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const r = t * 6;
        t % 5 === 0 ? t % 15 === 0 ? a += `<path d="M 150 128.5 C 147.6 132 147.6 136 150 139.2 C 152.4 136 152.4 132 150 128.5 Z" fill="${e.accent}" stroke="${e.hourTicks}" stroke-width="0.5" transform="rotate(${r} 150 150)"/>` : a += `<line x1="150" y1="130" x2="150" y2="138.5" stroke="${e.hourTicks}" stroke-width="2" stroke-linecap="round" transform="rotate(${r} 150 150)"/>` : a += `<circle cx="150" cy="134.5" r="0.85" fill="${e.minuteTicks}" opacity="0.82" transform="rotate(${r} 150 150)"/>`;
      }
    let i = "";
    if (o.showNumbers !== !1) {
      const t = o.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const c = (r * 30 - 90) * (Math.PI / 180), s = 150 + 112 * Math.cos(c), p = 150 + 112 * Math.sin(c) + 3.6, m = t ? y[r] : String(r === 0 ? 12 : r);
        i += `<text x="${s.toFixed(1)}" y="${p.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${t ? "9.2" : "10.5"}" font-weight="700" fill="${e.numbers}" stroke="#162611" stroke-width="1.6" paint-order="stroke">${m}</text>`;
      }
    }
    const d = [
      [78, 72, 11, 0.22],
      [122, 54, 15, 0.26],
      [164, 68, 9, 0.2],
      [212, 82, 13, 0.18],
      [58, 128, 8, 0.24],
      [234, 122, 10, 0.2],
      [138, 118, 6.5, 0.25],
      [104, 146, 5, 0.28],
      [188, 142, 7.5, 0.22]
    ].map(([t, r, c, s]) => `<circle cx="${t}" cy="${r}" r="${c}" fill="#fef08a" opacity="${s}"/>`).join("");
    let n = "";
    for (let t = 0; t < 24; t++) {
      const r = 36 + t * 9.5, c = 38 + t % 4 * 14, s = (t % 2 === 0 ? 1 : -1) * (8 + t % 3 * 4), p = t % 3 === 0 ? "#65a30d" : t % 3 === 1 ? "#3f6212" : "#166534";
      n += `<path d="M ${r} 262 Q ${(r + s * 0.5).toFixed(1)} ${(262 - c * 0.55).toFixed(1)} ${(r + s).toFixed(1)} ${(262 - c).toFixed(1)}" fill="none" stroke="${p}" stroke-width="1.35" stroke-linecap="round" opacity="0.82"/>`;
    }
    const f = o.label || "MONARCH MEADOW";
    return `
      <defs>
        <clipPath id="monarch_meadow_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="monarch_meadow_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#111d0d" flood-opacity="0.72"/>
        </filter>
        <filter id="monarch_meadow_bokeh_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.4"/>
        </filter>
        <linearGradient id="monarch_meadow_honey_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#f59e0b"/>
          <stop offset="70%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="28%" stop-color="#f59e0b"/>
          <stop offset="56%" stop-color="#65a30d"/>
          <stop offset="100%" stop-color="#143318"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="45%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_poppy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
        <linearGradient id="monarch_meadow_coneflower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e9d5ff"/>
          <stop offset="55%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#6b21a8"/>
        </linearGradient>
      </defs>

      <!-- Honey-Gold Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#monarch_meadow_honey_bezel)" stroke="#451a03" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142.5" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.2"/>

      <!-- Clipped Golden-Hour Botanical Meadow Scene -->
      <g clip-path="url(#monarch_meadow_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#monarch_meadow_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Golden-Hour Sun Halo -->
        <circle cx="122" cy="76" r="46" fill="#fef08a" opacity="0.25"/>
        <circle cx="122" cy="76" r="22" fill="#fffbeb" opacity="0.32"/>

        <!-- Glowing Meadow Pollen Bokeh Circles -->
        <g filter="url(#monarch_meadow_bokeh_glow)">${d}</g>

        <!-- Rolling Amber-Emerald Meadow Hills -->
        <path d="M 15 186 Q 92 160 170 182 Q 230 166 285 184 L 285 280 L 15 280 Z" fill="#365314" opacity="0.72"/>
        <path d="M 15 204 Q 108 188 186 206 Q 242 192 285 208 L 285 280 L 15 280 Z" fill="#1a3a1a"/>

        <!-- Swaying Meadow Grass Blades -->
        ${n}

        <!-- Swaying Purple Coneflowers & Orange-Gold Poppies -->
        ${$(74, 174, 68, 252, 1, e.accent)}
        ${$(222, 170, 228, 252, 0.96, e.accent)}
        ${$(112, 206, 108, 260, 0.82, e.accent)}
        ${h(188, 186, 194, 256, 1.05)}
        ${h(62, 208, 58, 262, 0.88)}
        ${h(236, 204, 240, 262, 0.86)}
        ${h(148, 210, 146, 262, 0.82)}

        <!-- Three Intricately Patterned Monarch Butterflies Mid-Flight -->
        ${w(184, 92, 0.98, -22)}
        ${w(94, 108, 0.78, 24)}
        ${w(214, 146, 0.64, -36)}

        <!-- Warm Meadow Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#13220f" stroke-width="14" opacity="0.32"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${a}</g>
      <g class="numerals">${i}</g>

      <!-- Honey-Gold Meadow Plaque -->
      <rect x="89" y="216" width="122" height="15" rx="7.5" fill="#13220f" fill-opacity="0.88" stroke="${e.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#fffbeb" letter-spacing="1.1">${f}</text>
    `;
  },
  renderHands(o, e, l) {
    const a = o.showSeconds !== !1;
    return `
      <!-- Botanical Petal-Tipped Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${l.hourAngle} 150 150)" filter="url(#monarch_meadow_shadow)">
        <path d="M 150 74 C 145 86 144.8 98 147.6 108 L 147.4 148 L 152.6 148 L 152.4 108 C 155.2 98 155 86 150 74 Z"
              fill="${e.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <ellipse cx="150" cy="92" rx="1.9" ry="7.5" fill="${e.accent}" opacity="0.85"/>
      </g>

      <!-- Botanical Petal-Tipped Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${l.minuteAngle} 150 150)" filter="url(#monarch_meadow_shadow)">
        <path d="M 150 38 C 146.6 50 146.4 62 148 70 L 147.6 150 L 152.4 150 L 152 70 C 153.6 62 153.4 50 150 38 Z"
              fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="140" stroke="${e.accent}" stroke-width="1.1"/>
      </g>

      ${a ? `
      <!-- Monarch Nectar Second Hand -->
      <g class="hand second-hand" transform="rotate(${l.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="28" stroke="${e.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,168 147.2,175 150,182 152.8,175" fill="${e.secondHand}"/>
        <circle cx="150" cy="31" r="2.2" fill="${e.accent}"/>
      </g>
      ` : ""}

      <!-- Golden Nectar Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#13220f" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${e.secondHand}"/>
    `;
  }
};
export {
  k as monarch_meadowTheme
};
