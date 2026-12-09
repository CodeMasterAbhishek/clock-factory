const $ = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function t(i, e, n, l, f, o = 14) {
  return `
    <g>
      <rect x="${i}" y="${e}" width="${o}" height="${o}" fill="${n}" stroke="#0f172a" stroke-width="0.7"/>
      <polygon points="${i},${e} ${i + o},${e} ${i + o - 2.4},${e + 2.4} ${i + 2.4},${e + 2.4} ${i + 2.4},${e + o - 2.4} ${i},${e + o}" fill="${l}" opacity="0.6"/>
      <polygon points="${i + o},${e + o} ${i},${e + o} ${i + 2.4},${e + o - 2.4} ${i + o - 2.4},${e + o - 2.4} ${i + o - 2.4},${e + 2.4} ${i + o},${e}" fill="${f}" opacity="0.55"/>
    </g>
  `;
}
const w = {
  name: "brick_puzzle",
  description: "Falling-block tetromino puzzle matrix clock with 3D beveled stone blocks, stacked multi-color bricks, NEXT & SCORE panels, and puzzle-block hands",
  defaultColors: {
    face: "#0f172a",
    dialBorder: "#94a3b8",
    hourTicks: "#38bdf8",
    minuteTicks: "#cbd5e1",
    numbers: "#f8fafc",
    hourHand: "#facc15",
    minuteHand: "#38bdf8",
    secondHand: "#ef4444",
    accent: "#22c55e",
    centerCap: "#f8fafc",
    subdialBg: "#1e293b"
  },
  renderDial(i, e, n) {
    let l = "";
    if (i.showTicks !== !1)
      for (let r = 0; r < 60; r++) {
        const a = r * 6;
        r % 5 === 0 ? l += `<rect x="148.2" y="14" width="3.6" height="8" fill="${e.hourTicks}" transform="rotate(${a} 150 150)"/>` : l += `<rect x="149.4" y="16" width="1.2" height="4" fill="${e.minuteTicks}" opacity="0.65" transform="rotate(${a} 150 150)"/>`;
      }
    let f = "";
    if (i.showNumbers !== !1) {
      const r = i.showNumbers === "roman";
      for (let a = 0; a < 12; a++) {
        const c = (a * 30 - 90) * (Math.PI / 180), k = 150 + 114 * Math.cos(c), b = 150 + 114 * Math.sin(c) + 3.6, x = r ? $[a] : String(a === 0 ? 12 : a);
        f += `<text x="${k.toFixed(1)}" y="${b.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${r ? "9" : "10"}" font-weight="800" fill="${e.numbers}" stroke="#020617" stroke-width="1.2" paint-order="stroke">${x}</text>`;
      }
    }
    let o = "";
    for (let r = 1; r < 8; r++) {
      const a = 94 + r * 14;
      o += `<line x1="${a}" y1="56" x2="${a}" y2="238" stroke="#1e293b" stroke-width="0.6"/>`;
    }
    for (let r = 1; r < 13; r++) {
      const a = 56 + r * 14;
      o += `<line x1="94" y1="${a}" x2="206" y2="${a}" stroke="#1e293b" stroke-width="0.6"/>`;
    }
    const d = [
      // Bottom row y=224
      t(94, 224, "#06b6d4", "#67e8f9", "#0e7490"),
      t(108, 224, "#06b6d4", "#67e8f9", "#0e7490"),
      t(122, 224, "#06b6d4", "#67e8f9", "#0e7490"),
      t(136, 224, "#06b6d4", "#67e8f9", "#0e7490"),
      t(150, 224, "#eab308", "#fef08a", "#a16207"),
      t(164, 224, "#eab308", "#fef08a", "#a16207"),
      t(178, 224, "#f97316", "#fdba74", "#9a3412"),
      t(192, 224, "#f97316", "#fdba74", "#9a3412"),
      // Row y=210
      t(94, 210, "#22c55e", "#86efac", "#15803d"),
      t(108, 210, "#22c55e", "#86efac", "#15803d"),
      t(150, 210, "#eab308", "#fef08a", "#a16207"),
      t(164, 210, "#eab308", "#fef08a", "#a16207"),
      t(178, 210, "#f97316", "#fdba74", "#9a3412"),
      // Row y=196
      t(108, 196, "#22c55e", "#86efac", "#15803d"),
      t(122, 196, "#22c55e", "#86efac", "#15803d"),
      t(178, 196, "#f97316", "#fdba74", "#9a3412"),
      // Active mid-air falling Magenta T-piece around y=84..98
      t(136, 84, "#a855f7", "#e9d5ff", "#6b21a8"),
      t(122, 98, "#a855f7", "#e9d5ff", "#6b21a8"),
      t(136, 98, "#a855f7", "#e9d5ff", "#6b21a8"),
      t(150, 98, "#a855f7", "#e9d5ff", "#6b21a8")
    ].join(""), s = [
      t(222, 146, "#ef4444", "#fca5a5", "#991b1b", 8),
      t(230, 146, "#ef4444", "#fca5a5", "#991b1b", 8),
      t(230, 154, "#ef4444", "#fca5a5", "#991b1b", 8),
      t(238, 154, "#ef4444", "#fca5a5", "#991b1b", 8)
    ].join(""), h = i.label || "BLOCK MATRIX · LVL 09";
    return `
      <defs>
        <clipPath id="brick_puzzle_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="brick_puzzle_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="brick_puzzle_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- Beveled Stone-Brick Outer Housing -->
      <circle cx="150" cy="150" r="148" fill="url(#brick_puzzle_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#brick_puzzle_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>

        <!-- Dark Slate Playfield Matrix Well -->
        <rect x="92" y="54" width="116" height="186" fill="#020617" stroke="#64748b" stroke-width="2"/>
        ${o}
        ${d}

        <!-- Left Sidebar SCORE & LINES Box -->
        <rect x="44" y="128" width="42" height="44" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
        <text x="65" y="140" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="800" fill="#94a3b8">SCORE</text>
        <text x="65" y="151" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="800" fill="#facc15">99400</text>
        <text x="65" y="164" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5" font-weight="700" fill="#38bdf8">LN 42</text>

        <!-- Right Sidebar NEXT Block Preview -->
        <rect x="214" y="128" width="42" height="44" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
        <text x="235" y="140" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="800" fill="#94a3b8">NEXT</text>
        ${s}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${l}</g>
      <g class="numerals">${f}</g>

      <rect x="86" y="242" width="128" height="14" rx="3" fill="#0f172a" stroke="${e.hourTicks}" stroke-width="0.8"/>
      <text x="150" y="251.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="700" fill="#f8fafc" letter-spacing="1">${h}</text>
    `;
  },
  renderHands(i, e, n) {
    const l = i.showSeconds !== !1;
    return `
      <!-- L-Block Tetris Brick Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${n.hourAngle} 150 150)" filter="url(#brick_puzzle_shadow)">
        <rect x="145.5" y="76" width="9" height="74" fill="${e.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="145.5" y1="92" x2="154.5" y2="92" stroke="#020617" stroke-width="0.7"/>
        <line x1="145.5" y1="112" x2="154.5" y2="112" stroke="#020617" stroke-width="0.7"/>
        <line x1="145.5" y1="132" x2="154.5" y2="132" stroke="#020617" stroke-width="0.7"/>
      </g>

      <!-- Straight I-Block Cyan Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${n.minuteAngle} 150 150)" filter="url(#brick_puzzle_shadow)">
        <rect x="146.8" y="40" width="6.4" height="110" fill="${e.minuteHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="146.8" y1="62" x2="153.2" y2="62" stroke="#020617" stroke-width="0.7"/>
        <line x1="146.8" y1="84" x2="153.2" y2="84" stroke="#020617" stroke-width="0.7"/>
        <line x1="146.8" y1="106" x2="153.2" y2="106" stroke="#020617" stroke-width="0.7"/>
      </g>

      ${l ? `
      <!-- Red Line-Clear Laser Second Hand -->
      <g class="hand second-hand" transform="rotate(${n.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.8"/>
        <rect x="147" y="167" width="6" height="6" fill="${e.accent}" stroke="#020617" stroke-width="0.6"/>
      </g>
      ` : ""}

      <!-- Square Center Block Hub -->
      <rect x="143.5" y="143.5" width="13" height="13" rx="2" fill="#1e293b" stroke="${e.centerCap}" stroke-width="1.8"/>
      <rect x="147.5" y="147.5" width="5" height="5" fill="${e.hourTicks}"/>
    `;
  }
};
export {
  w as brick_puzzleTheme
};
