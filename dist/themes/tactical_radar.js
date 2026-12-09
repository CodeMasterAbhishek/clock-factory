const y = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], p = {
  name: "tactical_radar",
  description: "Spec-Ops Night Vision thermal radar dial with sweeping phosphor sonar wedge, mil-dot ballistic rangefinder ladder, target blips, and NVG reticle hands",
  defaultColors: {
    face: "#061a0e",
    dialBorder: "#4ade80",
    hourTicks: "#86efac",
    minuteTicks: "#22c55e",
    numbers: "#bbf7d0",
    hourHand: "#bbf7d0",
    minuteHand: "#4ade80",
    secondHand: "#f59e0b",
    accent: "#22c55e",
    centerCap: "#f59e0b",
    subdialBg: "#030f08"
  },
  renderDial(i, e, a) {
    let c = "";
    if (i.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const r = t * 6;
        t % 5 === 0 ? c += `<line x1="150" y1="14" x2="150" y2="23" stroke="${e.hourTicks}" stroke-width="2" transform="rotate(${r} 150 150)"/>` : c += `<line x1="150" y1="16" x2="150" y2="19.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${r} 150 150)"/>`;
      }
    let o = "";
    if (i.showNumbers !== !1) {
      const t = i.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const n = (r * 30 - 90) * (Math.PI / 180), d = 150 + 114 * Math.cos(n), f = 150 + 114 * Math.sin(n) + 3.6, h = t ? y[r] : String(r === 0 ? 12 : r);
        o += `<text x="${d.toFixed(1)}" y="${f.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${t ? "9" : "10"}" font-weight="800" fill="${e.numbers}">${h}</text>`;
      }
    }
    let l = "";
    for (const t of [-75, -55, -35, 35, 55, 75])
      l += `<circle cx="${150 + t}" cy="150" r="1.4" fill="${e.hourTicks}" opacity="0.75"/>`, l += `<circle cx="150" cy="${150 + t}" r="1.4" fill="${e.hourTicks}" opacity="0.75"/>`;
    const s = i.label || "NVG-4 · BRAVO ZERO";
    return `
      <defs>
        <clipPath id="tactical_radar_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="tactical_radar_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="tactical_radar_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="tactical_radar_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="tactical_radar_sweep_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4ade80" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#061a0e" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Knotted Matte Titanium Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#tactical_radar_bezel)" stroke="#020617" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.1"/>

      <g clip-path="url(#tactical_radar_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>

        <!-- Concentric NVG Range Rings -->
        <circle cx="150" cy="150" r="96" fill="none" stroke="${e.accent}" stroke-width="0.8" opacity="0.4"/>
        <circle cx="150" cy="150" r="66" fill="none" stroke="${e.accent}" stroke-width="0.8" opacity="0.45"/>
        <circle cx="150" cy="150" r="34" fill="none" stroke="${e.accent}" stroke-width="0.8" opacity="0.55"/>

        <!-- Crosshair Axis & Ballistic Mil-Dots -->
        <line x1="40" y1="150" x2="260" y2="150" stroke="${e.accent}" stroke-width="0.6" opacity="0.4"/>
        <line x1="150" y1="40" x2="150" y2="260" stroke="${e.accent}" stroke-width="0.6" opacity="0.4"/>
        ${l}

        <!-- Live Rotating Radar Sweep Cone Sector following Second Hand -->
        <g transform="rotate(${a.secondAngle} 150 150)">
          <path d="M 150 150 L 150 42 A 108 108 0 0 0 88 64 Z" fill="url(#tactical_radar_sweep_grad)"/>
        </g>

        <!-- Thermal Amber Hostile Target Pings -->
        <g filter="url(#tactical_radar_glow)">
          <circle cx="188" cy="108" r="3.5" fill="#f59e0b"/>
          <circle cx="188" cy="108" r="7" fill="none" stroke="#f59e0b" stroke-width="0.8" opacity="0.7"/>
          <circle cx="108" cy="184" r="3" fill="#ef4444"/>
          <circle cx="114" cy="102" r="2.6" fill="#4ade80"/>
        </g>

        <!-- Quad-Tube NVG Corner Framing Shadows -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#020a04" stroke-width="20" opacity="0.45"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${c}</g>
      <g class="numerals">${o}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#030f08" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#bbf7d0" letter-spacing="1">${s}</text>
    `;
  },
  renderHands(i, e, a) {
    const c = i.showSeconds !== !1;
    return `
      <!-- Tactical NVG Crosshair Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#tactical_radar_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${e.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#061a0e" stroke-width="1.2"/>
      </g>

      <!-- Precision Rangefinder Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#tactical_radar_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#020617" stroke-width="0.9"/>
      </g>

      ${c ? `
      <!-- Radar Sweep Beam Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4" fill="${e.accent}" stroke="#020617" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.2" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Thermal Target Pivot -->
      <circle cx="150" cy="150" r="6.8" fill="#030f08" stroke="${e.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.centerCap}"/>
    `;
  }
};
export {
  p as tactical_radarTheme
};
