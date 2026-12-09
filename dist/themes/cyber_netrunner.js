const k = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], u = {
  name: "cyber_netrunner",
  description: "Cyberpunk netrunner ICE breach deck clock with wireframe monoliths, pulsing neon firewall hex arcs, data streams, and cyber-katana hands",
  defaultColors: {
    face: "#090714",
    dialBorder: "#ec4899",
    hourTicks: "#22d3ee",
    minuteTicks: "#a855f7",
    numbers: "#fdf4ff",
    hourHand: "#22d3ee",
    minuteHand: "#f472b6",
    secondHand: "#facc15",
    accent: "#ec4899",
    centerCap: "#22d3ee",
    subdialBg: "#170f2e"
  },
  renderDial(n, e, o) {
    let i = "";
    if (n.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const r = t * 6;
        t % 5 === 0 ? i += `<rect x="148.5" y="14" width="3" height="9" fill="${e.hourTicks}" transform="rotate(${r} 150 150)"/>` : i += `<line x1="150" y1="16" x2="150" y2="20.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${r} 150 150)"/>`;
      }
    let l = "";
    if (n.showNumbers !== !1) {
      const t = n.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const c = (r * 30 - 90) * (Math.PI / 180), f = 150 + 114 * Math.cos(c), h = 150 + 114 * Math.sin(c) + 3.6, y = t ? k[r] : String(r === 0 ? 12 : r);
        l += `<text x="${f.toFixed(1)}" y="${h.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${t ? "9" : "10"}" font-weight="800" fill="${e.numbers}" stroke="#090714" stroke-width="1" paint-order="stroke">${y}</text>`;
      }
    }
    let s = "";
    const a = [54, 72, 92, 208, 228, 246];
    for (let t = 0; t < a.length; t++) {
      const r = a[t];
      s += `<line x1="${r}" y1="${45 + t * 12}" x2="${r}" y2="${185 - t * 8}" stroke="#22d3ee" stroke-width="1" stroke-dasharray="4 6 2 8" opacity="0.45"/>`;
    }
    const d = n.label || "ICE BREACH · DAEMON";
    return `
      <defs>
        <clipPath id="cyber_netrunner_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="cyber_netrunner_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="cyber_netrunner_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="cyber_netrunner_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="45%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#06b6d4"/>
        </linearGradient>
      </defs>

      <!-- Carbon & Neon-Pink Cyberdeck Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#cyber_netrunner_bezel)" stroke="#05030c" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#cyber_netrunner_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>
        ${s}

        <!-- Wireframe Netspace Megastructure Skyline Silhouettes -->
        <g stroke="#a855f7" stroke-width="1" fill="#170f2e" fill-opacity="0.75">
          <polygon points="36,196 36,118 58,108 58,196"/>
          <polygon points="60,196 60,92 84,82 84,196"/>
          <polygon points="216,196 216,84 240,94 240,196"/>
          <polygon points="242,196 242,114 264,124 264,196"/>
        </g>

        <!-- Glowing Twin Holo Billboards Flanking Center -->
        <rect x="64" y="102" width="18" height="32" fill="#ec4899" fill-opacity="0.25" stroke="#ec4899" stroke-width="1"/>
        <rect x="218" y="104" width="18" height="30" fill="#22d3ee" fill-opacity="0.25" stroke="#22d3ee" stroke-width="1"/>

        <!-- Central Pulsing ICE Firewall Hexagon & Segmented Breach Arcs -->
        <g filter="url(#cyber_netrunner_glow)">
          <polygon points="150,94 198,122 198,178 150,206 102,178 102,122" fill="none" stroke="${e.accent}" stroke-width="1.6"/>
          <polygon points="150,108 186,129 186,171 150,192 114,171 114,129" fill="none" stroke="#22d3ee" stroke-width="1.2" stroke-dasharray="12 6"/>
        </g>
        <circle cx="150" cy="150" r="82" fill="none" stroke="#ec4899" stroke-width="1.2" stroke-dasharray="22 10 6 10" opacity="0.7"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${l}</g>

      <rect x="84" y="218" width="132" height="14" rx="2" fill="#090714" fill-opacity="0.92" stroke="${e.hourTicks}" stroke-width="0.9"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fdf4ff" letter-spacing="1">${d}</text>
    `;
  },
  renderHands(n, e, o) {
    const i = n.showSeconds !== !1;
    return `
      <!-- Mono-Wire Cyber-Katana Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${o.hourAngle} 150 150)" filter="url(#cyber_netrunner_shadow)">
        <polygon points="150,74 144.8,144 150,153 155.2,144" fill="${e.hourHand}" stroke="#090714" stroke-width="0.9"/>
        <line x1="150" y1="82" x2="150" y2="140" stroke="#ffffff" stroke-width="1.2"/>
      </g>

      <!-- Neon Glitch Data-Spike Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${o.minuteAngle} 150 150)" filter="url(#cyber_netrunner_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#090714" stroke-width="0.9"/>
      </g>

      ${i ? `
      <!-- High-Voltage Yellow Breach Pulse Second Hand -->
      <g class="hand second-hand" transform="rotate(${o.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <polygon points="150,165 147,175 150,182 153,175" fill="${e.accent}"/>
        <circle cx="150" cy="30" r="2.2" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Hex Netlink Core Pin -->
      <circle cx="150" cy="150" r="7" fill="#090714" stroke="${e.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.centerCap}"/>
    `;
  }
};
export {
  u as cyber_netrunnerTheme
};
