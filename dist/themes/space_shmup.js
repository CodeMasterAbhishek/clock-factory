const x = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], m = {
  name: "space_shmup",
  description: "Vertical bullet-hell arcade starfighter shmup clock with geometric plasma curtain orbits, boss dreadnought silhouette, delta starfighter, and wing-laser hands",
  defaultColors: {
    face: "#06081a",
    dialBorder: "#ec4899",
    hourTicks: "#22d3ee",
    minuteTicks: "#a855f7",
    numbers: "#f8fafc",
    hourHand: "#22d3ee",
    minuteHand: "#f8fafc",
    secondHand: "#f43f5e",
    accent: "#ec4899",
    centerCap: "#facc15",
    subdialBg: "#0f172a"
  },
  renderDial(i, e, a) {
    let o = "";
    if (i.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const r = t * 6;
        t % 5 === 0 ? o += `<polygon points="150,24 147.8,14 152.2,14" fill="${e.hourTicks}" transform="rotate(${r} 150 150)"/>` : o += `<circle cx="150" cy="19" r="0.9" fill="${e.minuteTicks}" opacity="0.7" transform="rotate(${r} 150 150)"/>`;
      }
    let f = "";
    if (i.showNumbers !== !1) {
      const t = i.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const s = (r * 30 - 90) * (Math.PI / 180), l = 150 + 114 * Math.cos(s), c = 150 + 114 * Math.sin(s) + 3.6, p = t ? x[r] : String(r === 0 ? 12 : r);
        f += `<text x="${l.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${t ? "9" : "10"}" font-weight="800" fill="${e.numbers}" stroke="#06081a" stroke-width="1.2" paint-order="stroke">${p}</text>`;
      }
    }
    let n = "";
    for (let t = 0; t < 18; t++) {
      const r = t * 20, s = r * (Math.PI / 180), l = 150 + 66 * Math.cos(s), c = 150 + 66 * Math.sin(s);
      n += `<circle cx="${l.toFixed(1)}" cy="${c.toFixed(1)}" r="3.4" fill="#ffffff" stroke="${e.accent}" stroke-width="1.6"/>`;
      const g = (r + 10) * (Math.PI / 180), y = 150 + 46 * Math.cos(g), k = 150 + 46 * Math.sin(g);
      n += `<circle cx="${y.toFixed(1)}" cy="${k.toFixed(1)}" r="2.6" fill="#fef08a" stroke="#f97316" stroke-width="1.3"/>`;
    }
    let d = "";
    const h = [44, 62, 78, 96, 118, 182, 204, 222, 240, 256];
    for (let t = 0; t < h.length; t++) {
      const r = h[t], s = 40 + t * 37 % 165;
      d += `<line x1="${r}" y1="${s}" x2="${r}" y2="${s + 14 + t % 3 * 6}" stroke="#94a3b8" stroke-width="0.9" opacity="0.45"/>`;
    }
    const u = i.label || "SHMUP · STAGE 05 BOSS";
    return `
      <defs>
        <clipPath id="space_shmup_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="space_shmup_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="space_shmup_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="space_shmup_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#be185d"/>
          <stop offset="45%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#0891b2"/>
        </linearGradient>
      </defs>

      <!-- Glossy Crimson & Cyan Coin-Op Shmup Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#space_shmup_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.4"/>

      <g clip-path="url(#space_shmup_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>
        ${d}

        <!-- Boss Mothership Dreadnought Descending from Upper Sector -->
        <g>
          <polygon points="94,76 120,62 180,62 206,76 194,92 150,104 106,92" fill="#312e81" stroke="#c084fc" stroke-width="1.2"/>
          <polygon points="126,68 174,68 164,88 136,88" fill="#1e1b4b" stroke="#22d3ee" stroke-width="0.9"/>
          <!-- Glowing Boss Core Cannon -->
          <circle cx="150" cy="92" r="6" fill="#f43f5e" filter="url(#space_shmup_glow)"/>
          <circle cx="150" cy="92" r="2.8" fill="#fef08a"/>
        </g>

        <!-- Glowing Twin Laser Beams from Player Fighter Upward -->
        <line x1="141" y1="194" x2="141" y2="104" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="10 6" opacity="0.7"/>
        <line x1="159" y1="194" x2="159" y2="104" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="10 6" opacity="0.7"/>

        <!-- Danmaku Geometric Bullet Spirals -->
        <g filter="url(#space_shmup_glow)">${n}</g>

        <!-- Player Delta Starfighter at Lower Defense Line -->
        <g transform="translate(150, 206)">
          <polygon points="0,-16 -14,8 -5,4 0,10 5,4 14,8" fill="#e2e8f0" stroke="#22d3ee" stroke-width="1"/>
          <polygon points="0,-10 -3,2 3,2" fill="#f43f5e"/>
          <polygon points="-3,7 0,15 3,7" fill="#38bdf8"/>
        </g>

        <!-- Energy Shield Outer Orbit Ring -->
        <circle cx="150" cy="150" r="88" fill="none" stroke="${e.hourTicks}" stroke-width="1" stroke-dasharray="16 8" opacity="0.5"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${o}</g>
      <g class="numerals">${f}</g>

      <!-- High-Score Stage Badge -->
      <rect x="84" y="222" width="132" height="14" rx="7" fill="#06081a" fill-opacity="0.9" stroke="${e.accent}" stroke-width="0.8"/>
      <text x="150" y="231.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#f8fafc" letter-spacing="1">${u}</text>
    `;
  },
  renderHands(i, e, a) {
    const o = i.showSeconds !== !1;
    return `
      <!-- Twin-Wing Starfighter Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#space_shmup_shadow)">
        <polygon points="150,74 143,108 146,144 154,144 157,108" fill="${e.hourHand}" stroke="#06081a" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#ffffff" stroke-width="1.2"/>
      </g>

      <!-- Twin-Rail Plasma Laser Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#space_shmup_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#06081a" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="142" stroke="${e.accent}" stroke-width="1.3"/>
      </g>

      ${o ? `
      <!-- Danmaku Tracer Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="#ffffff" stroke="${e.secondHand}" stroke-width="1.5"/>
        <polygon points="150,24 147.6,33 152.4,33" fill="${e.accent}"/>
      </g>
      ` : ""}

      <!-- Hitbox Reactor Core Center Pin -->
      <circle cx="150" cy="150" r="6.8" fill="#06081a" stroke="${e.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.centerCap}"/>
    `;
  }
};
export {
  m as space_shmupTheme
};
