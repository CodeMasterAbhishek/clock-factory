const p = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], y = {
  name: "dragon_hoard",
  description: "Fantasy cavern wyrm treasure vault clock with stamped gold coin mounds, gleaming gemstones, dragon silhouette, dragon-scale bezel, and talon hands",
  defaultColors: {
    face: "#1c100b",
    dialBorder: "#eab308",
    hourTicks: "#fde047",
    minuteTicks: "#d97706",
    numbers: "#fef3c7",
    hourHand: "#fde047",
    minuteHand: "#fef9c3",
    secondHand: "#ef4444",
    accent: "#f59e0b",
    centerCap: "#ef4444",
    subdialBg: "#2e1a12"
  },
  renderDial(r, e, a) {
    let i = "";
    if (r.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const o = t * 6;
        t % 5 === 0 ? i += `<polygon points="150,25 147,14.5 153,14.5" fill="${e.hourTicks}" transform="rotate(${o} 150 150)"/>` : i += `<line x1="150" y1="16.5" x2="150" y2="21" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${o} 150 150)"/>`;
      }
    let l = "";
    if (r.showNumbers !== !1) {
      const t = r.showNumbers === "arabic";
      for (let o = 0; o < 12; o++) {
        const s = (o * 30 - 90) * (Math.PI / 180), f = 150 + 114 * Math.cos(s), h = 150 + 114 * Math.sin(s) + 3.8, g = t ? String(o === 0 ? 12 : o) : p[o];
        l += `<text x="${f.toFixed(1)}" y="${h.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${t ? "10.5" : "9.5"}" font-weight="bold" fill="${e.numbers}" stroke="#120805" stroke-width="1" paint-order="stroke">${g}</text>`;
      }
    }
    let n = "";
    const d = [
      [82, 204],
      [94, 198],
      [108, 192],
      [122, 198],
      [136, 189],
      [152, 186],
      [168, 190],
      [182, 196],
      [198, 200],
      [212, 206],
      [98, 212],
      [116, 208],
      [134, 214],
      [154, 204],
      [174, 212],
      [192, 214]
    ];
    for (const [t, o] of d)
      n += `<ellipse cx="${t}" cy="${o}" rx="5" ry="2.6" fill="#fde047" stroke="#92400e" stroke-width="0.6"/>`;
    const c = r.label || "WYRM VAULT · HOARD";
    return `
      <defs>
        <clipPath id="dragon_hoard_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="dragon_hoard_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="dragon_hoard_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="dragon_hoard_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="40%" stop-color="#92400e"/>
          <stop offset="75%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
        <radialGradient id="dragon_hoard_gold_glow" cx="50%" cy="68%" r="52%">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.5"/>
          <stop offset="65%" stop-color="#b45309" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#1c100b" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Riveted Dragon-Scale Gold Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#dragon_hoard_bezel)" stroke="#120805" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#dragon_hoard_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>
        <circle cx="150" cy="172" r="110" fill="url(#dragon_hoard_gold_glow)"/>

        <!-- Jagged Obsidian Cavern Stalactites Overhead -->
        <polygon points="48,20 62,68 76,20" fill="#120907"/>
        <polygon points="86,20 96,52 108,20" fill="#170b08"/>
        <polygon points="196,20 206,54 218,20" fill="#170b08"/>
        <polygon points="222,20 236,68 250,20" fill="#120907"/>

        <!-- Coiled Dragon Silhouette & Swept Bat-Wings Above Hoard -->
        <g>
          <path d="M 150 156 C 122 132 82 94 74 74 C 98 84 126 108 144 126 C 144 106 146 92 156 84 C 166 80 174 88 168 96 C 160 100 160 112 162 126 C 180 108 206 86 226 76 C 218 98 184 134 156 156 Z" fill="#2e1810" stroke="#d97706" stroke-width="1"/>
          <!-- Glowing Molten Dragon Eye -->
          <ellipse cx="161" cy="90" rx="2.6" ry="1.4" fill="#fde047" filter="url(#dragon_hoard_glow)"/>
        </g>

        <!-- Mound of Stamped Gold Coins, Royal Chalice & Precious Gemstones -->
        <path d="M 52 216 Q 150 168 248 216 L 260 270 L 40 270 Z" fill="#78350f" stroke="#d97706" stroke-width="0.9"/>
        ${n}
        <!-- Jeweled Golden Chalice & Cut Gems -->
        <polygon points="122,190 128,180 134,190 128,196" fill="#ef4444" stroke="#fecaca" stroke-width="0.6"/>
        <polygon points="172,188 178,180 184,188 178,195" fill="#10b981" stroke="#a7f3d0" stroke-width="0.6"/>
        <polygon points="145,194 155,194 152,203 148,203" fill="#38bdf8" stroke="#bae6fd" stroke-width="0.6"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${l}</g>

      <rect x="86" y="220" width="128" height="14" rx="7" fill="#1c100b" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="229.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1.1">${c}</text>
    `;
  },
  renderHands(r, e, a) {
    const i = r.showSeconds !== !1;
    return `
      <!-- Curved Dragon Talon Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#dragon_hoard_shadow)">
        <path d="M 150 74 C 143 96 144 128 147 148 L 153 148 C 156 128 157 96 150 74 Z" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#92400e" stroke-width="1.2"/>
      </g>

      <!-- Wyrm Spine Lancet Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#dragon_hoard_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${i ? `
      <!-- Ruby Tail-Barb Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <polygon points="150,22 146.8,33 150,30 153.2,33" fill="${e.secondHand}"/>
        <circle cx="150" cy="171" r="4" fill="${e.accent}" stroke="#451a03" stroke-width="0.7"/>
      </g>
      ` : ""}

      <!-- Ruby Gem Center Cabochon -->
      <circle cx="150" cy="150" r="7" fill="#451a03" stroke="${e.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="3" fill="${e.centerCap}"/>
    `;
  }
};
export {
  y as dragon_hoardTheme
};
