const y = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], x = {
  name: "holo_chess",
  description: "Galactic sci-fi holographic board-game clock with segmented glowing cyan holo-sectors, vertical projection beam creatures, and emitter-wand hands",
  defaultColors: {
    face: "#0c1824",
    dialBorder: "#94a3b8",
    hourTicks: "#38bdf8",
    minuteTicks: "#cbd5e1",
    numbers: "#e0f2fe",
    hourHand: "#38bdf8",
    minuteHand: "#f8fafc",
    secondHand: "#f59e0b",
    accent: "#22d3ee",
    centerCap: "#38bdf8",
    subdialBg: "#09121b"
  },
  renderDial(i, e, a) {
    let s = "";
    if (i.showTicks !== !1)
      for (let o = 0; o < 60; o++) {
        const t = o * 6;
        o % 5 === 0 ? s += `<line x1="150" y1="14" x2="150" y2="23" stroke="${e.hourTicks}" stroke-width="2.2" transform="rotate(${t} 150 150)"/>` : s += `<line x1="150" y1="16" x2="150" y2="20" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.55" transform="rotate(${t} 150 150)"/>`;
      }
    let d = "";
    if (i.showNumbers !== !1) {
      const o = i.showNumbers === "roman";
      for (let t = 0; t < 12; t++) {
        const r = (t * 30 - 90) * (Math.PI / 180), l = 150 + 114 * Math.cos(r), c = 150 + 114 * Math.sin(r) + 3.6, h = o ? y[t] : String(t === 0 ? 12 : t);
        d += `<text x="${l.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${o ? "9" : "10"}" font-weight="800" fill="${e.numbers}" stroke="#09121b" stroke-width="1" paint-order="stroke">${h}</text>`;
      }
    }
    let n = "";
    for (let o = 0; o < 12; o++) {
      const t = o * 30;
      if (n += `<line x1="150" y1="150" x2="150" y2="54" stroke="#38bdf8" stroke-width="0.8" opacity="0.45" transform="rotate(${t} 150 150)"/>`, o % 2 === 0) {
        const r = (t + 15 - 90) * (Math.PI / 180), l = 150 + 76 * Math.cos(r), c = 150 + 76 * Math.sin(r);
        n += `<circle cx="${l.toFixed(1)}" cy="${c.toFixed(1)}" r="8" fill="#22d3ee" opacity="0.16"/>`;
      } else {
        const r = (t + 15 - 90) * (Math.PI / 180), l = 150 + 48 * Math.cos(r), c = 150 + 48 * Math.sin(r);
        n += `<circle cx="${l.toFixed(1)}" cy="${c.toFixed(1)}" r="6" fill="#38bdf8" opacity="0.22"/>`;
      }
    }
    const f = i.label || "HOLO-GRID · CHECKMATE";
    return `
      <defs>
        <clipPath id="holo_chess_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="holo_chess_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="holo_chess_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="holo_chess_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="45%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
        <linearGradient id="holo_chess_beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.1"/>
        </linearGradient>
      </defs>

      <!-- Brushed Gunmetal & Brass Emitter Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#holo_chess_bezel)" stroke="#09121b" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#holo_chess_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>

        <!-- Concentric Holo-Board Table Surface Rings -->
        <circle cx="150" cy="150" r="96" fill="#091521" stroke="#38bdf8" stroke-width="1.5"/>
        <circle cx="150" cy="150" r="64" fill="none" stroke="#38bdf8" stroke-width="1"/>
        <circle cx="150" cy="150" r="32" fill="#0e2236" stroke="#22d3ee" stroke-width="1.2"/>
        ${n}

        <!-- Projected Holographic Beast Piece (Left Sector) & Holo Knight Piece (Right Sector) -->
        <g filter="url(#holo_chess_glow)">
          <!-- Left Holo Creature Projection -->
          <polygon points="104,158 118,158 124,116 98,116" fill="url(#holo_chess_beam)" opacity="0.4"/>
          <path d="M 103 156 L 106 132 L 101 124 L 111 118 L 120 124 L 115 132 L 118 156 Z" fill="#67e8f9" fill-opacity="0.65" stroke="#e0f2fe" stroke-width="0.9"/>
          <ellipse cx="111" cy="156" rx="10" ry="3.2" fill="#22d3ee" opacity="0.7"/>

          <!-- Right Holo Sovereign Projection -->
          <polygon points="182,158 196,158 202,112 176,112" fill="url(#holo_chess_beam)" opacity="0.4"/>
          <path d="M 183 156 L 186 128 L 182 118 L 189 114 L 196 118 L 192 128 L 195 156 Z" fill="#a5f3fc" fill-opacity="0.65" stroke="#ffffff" stroke-width="0.9"/>
          <ellipse cx="189" cy="156" rx="10" ry="3.2" fill="#22d3ee" opacity="0.7"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${s}</g>
      <g class="numerals">${d}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#09121b" fill-opacity="0.92" stroke="${e.hourTicks}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#e0f2fe" letter-spacing="1">${f}</text>
    `;
  },
  renderHands(i, e, a) {
    const s = i.showSeconds !== !1;
    return `
      <!-- Cyan Holo-Emitter Hour Blade -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#holo_chess_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${e.hourHand}" stroke="#09121b" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#ffffff" stroke-width="1.2"/>
      </g>

      <!-- Starboard Projector Beam Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#holo_chess_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#09121b" stroke-width="0.9"/>
      </g>

      ${s ? `
      <!-- Gold Tactical Move Indicator Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${e.accent}" stroke="#09121b" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.2" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Central Holo Projector Lens Hub -->
      <circle cx="150" cy="150" r="7" fill="#091521" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="#ffffff"/>
    `;
  }
};
export {
  x as holo_chessTheme
};
