const $ = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], x = {
  name: "orbital_hud",
  description: "Aegis Orbital Telemetry HUD display over carbon-slate glass with segmented cyan HUD rings, 30-degree radar sweep sector, artificial-horizon pitch ladder, radial target-lock brackets, and tactical reticle hands",
  defaultColors: {
    face: "#07111a",
    dialBorder: "#38bdf8",
    hourTicks: "#22d3ee",
    minuteTicks: "#0284c7",
    numbers: "#e0f2fe",
    hourHand: "#e0f2fe",
    minuteHand: "#22d3ee",
    secondHand: "#f97316",
    accent: "#f97316",
    centerCap: "#22d3ee",
    subdialBg: "#0c1a27",
    glow: "#06b6d4",
    shadow: "#020617"
  },
  renderDial(o, e, l) {
    let s = "";
    for (let t = 0; t < 12; t++) {
      const i = t * 30, r = t % 3 === 0, a = r ? e.accent : e.hourTicks;
      s += `
        <g transform="rotate(${i} 150 150)">
          <rect x="147.2" y="5" width="5.6" height="6" rx="1" fill="#0f172a" stroke="#475569" stroke-width="0.6"/>
          <circle cx="150" cy="8" r="${r ? "1.9" : "1.3"}" fill="${a}" filter="url(#orbital_hud_glow)"/>
        </g>
      `;
    }
    let n = "";
    if (o.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const i = t * 6;
        t % 5 === 0 ? n += `
            <g transform="rotate(${i} 150 150)">
              <rect x="148.6" y="19" width="2.8" height="8.5" rx="0.6" fill="${e.hourTicks}"/>
              <line x1="150" y1="29" x2="150" y2="33" stroke="${e.accent}" stroke-width="1" opacity="0.85"/>
            </g>
          ` : n += `<line x1="150" y1="21" x2="150" y2="26.5" stroke="${e.minuteTicks}" stroke-width="1.1" opacity="0.82" transform="rotate(${i} 150 150)"/>`;
      }
    let h = "";
    if (o.showNumbers !== !1) {
      const t = o.showNumbers === "roman";
      for (let i = 0; i < 12; i++) {
        const r = (i * 30 - 90) * (Math.PI / 180), a = 150 + 109 * Math.cos(r), k = 150 + 109 * Math.sin(r) + 3.4, u = t ? $[i] : String(i === 0 ? 12 : i).padStart(o.showNumbers === "arabic" ? 1 : 2, "0");
        h += `<text x="${a.toFixed(1)}" y="${k.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${t ? "9" : "9.5"}" font-weight="700" fill="${e.numbers}" letter-spacing="0.5">${u}</text>`;
      }
    }
    let c = "";
    for (let t = 54; t <= 246; t += 24)
      c += `<line x1="${t}" y1="22" x2="${t}" y2="278" stroke="${e.hourTicks}" stroke-width="0.4" opacity="0.1"/>`, c += `<line x1="22" y1="${t}" x2="278" y2="${t}" stroke="${e.hourTicks}" stroke-width="0.4" opacity="0.1"/>`;
    const y = [
      { y: 108, w: 22, label: "+20" },
      { y: 122, w: 15, label: "+10" },
      { y: 136, w: 10, label: "" },
      { y: 164, w: 10, label: "" },
      { y: 178, w: 15, label: "-10" },
      { y: 192, w: 22, label: "-20" }
    ];
    let d = "";
    for (const t of y) {
      const i = t.y > 150, r = i ? -3.5 : 3.5, a = i ? 'stroke-dasharray="3 2"' : "";
      d += `
        <path d="M ${150 - t.w - 14} ${t.y} h ${t.w} v ${r}" fill="none" stroke="${e.hourTicks}" stroke-width="1.1" ${a} opacity="0.55"/>
        <path d="M ${150 + t.w + 14} ${t.y} h ${-t.w} v ${r}" fill="none" stroke="${e.hourTicks}" stroke-width="1.1" ${a} opacity="0.55"/>
      `, t.label && (d += `
          <text x="${150 - t.w - 18}" y="${t.y + 2}" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="5.5" fill="${e.hourTicks}" opacity="0.6">${t.label}</text>
          <text x="${150 + t.w + 18}" y="${t.y + 2}" text-anchor="start" font-family="'JetBrains Mono', monospace" font-size="5.5" fill="${e.hourTicks}" opacity="0.6">${t.label}</text>
        `);
    }
    let f = "";
    for (const t of [45, 135, 225, 315])
      f += `
        <g transform="rotate(${t} 150 150)" opacity="0.72">
          <path d="M 142 62 L 146 58 L 154 58 L 158 62" fill="none" stroke="${e.accent}" stroke-width="1.3"/>
          <line x1="150" y1="53" x2="150" y2="58" stroke="${e.hourTicks}" stroke-width="0.9"/>
        </g>
      `;
    const p = o.label || "AEGIS ORBITAL HUD";
    return `
      <defs>
        <clipPath id="orbital_hud_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="orbital_hud_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <filter id="orbital_hud_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="orbital_hud_bezel_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="30%" stop-color="#1e293b"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="85%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#090d16"/>
        </linearGradient>
        <radialGradient id="orbital_hud_glass_grad" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stop-color="#0f2940"/>
          <stop offset="55%" stop-color="#07131e"/>
          <stop offset="100%" stop-color="#03080e"/>
        </radialGradient>
        <linearGradient id="orbital_hud_radar_grad" x1="0.2" y1="0.9" x2="0.9" y2="0.1">
          <stop offset="0%" stop-color="${e.hourTicks}" stop-opacity="0.02"/>
          <stop offset="65%" stop-color="${e.hourTicks}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="${e.hourTicks}" stop-opacity="0.45"/>
        </linearGradient>
      </defs>

      <!-- Chamfered Gunmetal Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#orbital_hud_bezel_grad)" stroke="#020617" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="144" fill="none" stroke="#64748b" stroke-width="0.7" opacity="0.6"/>
      <circle cx="150" cy="150" r="138" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.4"/>
      <g class="hud-bezel-pips">${s}</g>

      <!-- Clipped Carbon-Slate Cockpit Display -->
      <g clip-path="url(#orbital_hud_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#orbital_hud_glass_grad)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>
        ${c}

        <!-- 30-Degree Radar Sweep Sector Gradient (-60 deg to -30 deg from north) -->
        <path d="M 150 150 L 208 49.5 A 116 116 0 0 1 250.5 92 Z" fill="url(#orbital_hud_radar_grad)"/>
        <line x1="150" y1="150" x2="250.5" y2="92" stroke="${e.hourTicks}" stroke-width="1.3" opacity="0.85" filter="url(#orbital_hud_glow)"/>

        <!-- Radar Target-Lock Echo Reticle inside Sweep Sector -->
        <g transform="translate(203, 98)">
          <circle cx="0" cy="0" r="2.2" fill="${e.accent}" filter="url(#orbital_hud_glow)"/>
          <path d="M -6 -3 V -6 H -3 M 3 -6 H 6 V -3 M -6 3 V 6 H -3 M 3 6 H 6 V 3" fill="none" stroke="${e.accent}" stroke-width="1"/>
          <text x="8" y="2" font-family="'JetBrains Mono', monospace" font-size="5" fill="${e.accent}">TRK-04</text>
        </g>

        <!-- Concentric Segmented Cyan HUD Rings -->
        <circle cx="150" cy="150" r="95" fill="none" stroke="${e.dialBorder}" stroke-width="1" stroke-dasharray="26 8 6 8" opacity="0.55"/>
        <circle cx="150" cy="150" r="76" fill="none" stroke="${e.hourTicks}" stroke-width="1.2" stroke-dasharray="42 12 10 12" opacity="0.48"/>
        <circle cx="150" cy="150" r="52" fill="none" stroke="${e.minuteTicks}" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.5"/>
        <circle cx="150" cy="150" r="26" fill="none" stroke="${e.hourTicks}" stroke-width="0.8" opacity="0.45"/>

        <!-- Artificial-Horizon Datum & Pitch Ladder -->
        <line x1="56" y1="150" x2="122" y2="150" stroke="${e.hourTicks}" stroke-width="1.1" opacity="0.65"/>
        <line x1="178" y1="150" x2="244" y2="150" stroke="${e.hourTicks}" stroke-width="1.1" opacity="0.65"/>
        <path d="M 134 150 H 143 L 146 154 L 150 150 L 154 154 L 157 150 H 166" fill="none" stroke="${e.accent}" stroke-width="1.3" opacity="0.85"/>
        ${d}
        ${f}

        <!-- Top Orbital Telemetry Readout -->
        <text x="150" y="64" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="700" fill="${e.hourTicks}" letter-spacing="1.4" opacity="0.85">AEGIS TELEMETRY · 420KM</text>

        <!-- Subtle Glass Vignette -->
        <circle cx="150" cy="150" r="120" fill="none" stroke="#020617" stroke-width="14" opacity="0.45"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.3" opacity="0.9"/>
      <g class="ticks">${n}</g>
      <g class="numerals">${h}</g>

      <!-- Chamfered HUD Telemetry Label Plaque -->
      <polygon points="84,218 90,213 210,213 216,218 216,227 210,232 90,232 84,227" fill="${e.subdialBg}" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="225.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="${e.numbers}" letter-spacing="1.2">${p}</text>
    `;
  },
  renderHands(o, e, l) {
    const s = o.showSeconds !== !1;
    return `
      <!-- Tactical Reticle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${l.hourAngle} 150 150)" filter="url(#orbital_hud_shadow)">
        <polygon points="150,74 144.5,96 146.8,148 153.2,148 155.5,96" fill="${e.hourHand}" stroke="#020617" stroke-width="0.8"/>
        <polygon points="150,82 147.8,98 148.6,134 151.4,134 152.2,98" fill="${e.accent}" opacity="0.9"/>
      </g>

      <!-- Tactical Reticle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${l.minuteAngle} 150 150)" filter="url(#orbital_hud_shadow)">
        <polygon points="150,36 146.5,58 147.8,148 152.2,148 153.5,58" fill="${e.minuteHand}" stroke="#020617" stroke-width="0.8"/>
        <line x1="150" y1="45" x2="150" y2="128" stroke="#07111a" stroke-width="1.4"/>
        <polyline points="145.5,64 150,55 154.5,64" fill="none" stroke="${e.accent}" stroke-width="1.3"/>
      </g>

      ${s ? `
      <!-- Telemetry Target Reticle Second Hand -->
      <g class="hand second-hand" transform="rotate(${l.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="62" stroke="${e.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="150" y1="48" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="150" cy="55" r="6.8" fill="none" stroke="${e.secondHand}" stroke-width="1.4" filter="url(#orbital_hud_glow)"/>
        <line x1="141" y1="55" x2="145" y2="55" stroke="${e.secondHand}" stroke-width="1.1"/>
        <line x1="155" y1="55" x2="159" y2="55" stroke="${e.secondHand}" stroke-width="1.1"/>
        <polygon points="150,164 147,172 150,180 153,172" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- HUD Gimbal Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#07111a" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="3" fill="${e.accent}"/>
    `;
  }
};
export {
  x as orbital_hudTheme
};
