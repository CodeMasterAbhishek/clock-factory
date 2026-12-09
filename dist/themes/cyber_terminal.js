const k = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], x = {
  name: "cyber_terminal",
  description: "Neural Phosphor Terminal deep CRT green/emerald display over curved horizontal scanlines, concentric oscilloscope sine waveform ring, stepped matrix-glitch brackets, 60-bit radial ticks, obsidian bezel, and phosphor probe hands",
  defaultColors: {
    face: "#031209",
    dialBorder: "#10b981",
    hourTicks: "#4ade80",
    minuteTicks: "#15803d",
    numbers: "#86efac",
    hourHand: "#86efac",
    minuteHand: "#4ade80",
    secondHand: "#22d3ee",
    accent: "#22c55e",
    centerCap: "#4ade80",
    subdialBg: "#020a05",
    glow: "#22c55e",
    shadow: "#000000"
  },
  renderDial(r, e, n) {
    let a = "";
    if (r.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const i = t * 6;
        t % 5 === 0 ? a += `
            <g transform="rotate(${i} 150 150)">
              <rect x="148.2" y="19" width="3.6" height="8" fill="${e.hourTicks}"/>
              <rect x="149" y="28.5" width="2" height="2" fill="${e.accent}" opacity="0.8"/>
            </g>
          ` : a += `<line x1="150" y1="20.5" x2="150" y2="25.5" stroke="${e.minuteTicks}" stroke-width="1.2" opacity="0.85" transform="rotate(${i} 150 150)"/>`;
      }
    let c = "";
    if (r.showNumbers !== !1) {
      const t = r.showNumbers === "roman";
      for (let i = 0; i < 12; i++) {
        const o = (i * 30 - 90) * (Math.PI / 180), s = 150 + 109 * Math.cos(o), l = 150 + 109 * Math.sin(o) + 3.5, g = t ? k[i] : String(i === 0 ? 12 : i).padStart(r.showNumbers === "arabic" ? 1 : 2, "0");
        c += `<text x="${s.toFixed(1)}" y="${l.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${t ? "8.8" : "9.5"}" font-weight="700" fill="${e.numbers}">${g}</text>`;
      }
    }
    let d = "";
    for (let t = 24; t <= 276; t += 4.5)
      d += `<path d="M 20 ${t} Q 150 ${t + 3} 280 ${t}" fill="none" stroke="${e.hourTicks}" stroke-width="0.55" opacity="0.14"/>`;
    let h = "";
    const f = 144;
    for (let t = 0; t <= f; t++) {
      const i = t / f * Math.PI * 2, o = 68 + 7.5 * Math.sin(12 * i) + 2.5 * Math.cos(24 * i), s = 150 + o * Math.cos(i), l = 150 + o * Math.sin(i);
      h += `${s.toFixed(1)},${l.toFixed(1)} `;
    }
    let y = "";
    for (const t of [45, 135, 225, 315])
      y += `
        <g transform="rotate(${t} 150 150)" opacity="0.72">
          <path d="M 134 55 H 142 V 51 H 158 V 55 H 166" fill="none" stroke="${e.hourTicks}" stroke-width="1.2"/>
          <rect x="137" y="47" width="8" height="2" fill="${e.accent}" opacity="0.65"/>
          <rect x="157" y="57" width="6" height="1.8" fill="${e.dialBorder}" opacity="0.55"/>
        </g>
      `;
    const p = r.label || "NEURAL TERMINAL // V9";
    return `
      <defs>
        <clipPath id="cyber_terminal_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="cyber_terminal_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.85"/>
        </filter>
        <filter id="cyber_terminal_crt_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="cyber_terminal_bezel_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="30%" stop-color="#18181b"/>
          <stop offset="65%" stop-color="#09090b"/>
          <stop offset="88%" stop-color="#1f2937"/>
          <stop offset="100%" stop-color="#050507"/>
        </linearGradient>
        <radialGradient id="cyber_terminal_crt_grad" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#082a14"/>
          <stop offset="55%" stop-color="#03150a"/>
          <stop offset="100%" stop-color="#010703"/>
        </radialGradient>
      </defs>

      <!-- Matte Obsidian Anodized Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#cyber_terminal_bezel_grad)" stroke="#000000" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped Deep CRT Phosphor Display -->
      <g clip-path="url(#cyber_terminal_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#cyber_terminal_crt_grad)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Curved Horizontal CRT Scanlines -->
        <g class="crt-scanlines">${d}</g>

        <!-- Oscilloscope Calibration Axes & Reference Ring -->
        <line x1="36" y1="150" x2="264" y2="150" stroke="${e.minuteTicks}" stroke-width="0.7" stroke-dasharray="3 4" opacity="0.45"/>
        <line x1="150" y1="36" x2="150" y2="264" stroke="${e.minuteTicks}" stroke-width="0.7" stroke-dasharray="3 4" opacity="0.45"/>
        <circle cx="150" cy="150" r="88" fill="none" stroke="${e.minuteTicks}" stroke-width="0.8" stroke-dasharray="6 4" opacity="0.5"/>
        <circle cx="150" cy="150" r="42" fill="none" stroke="${e.dialBorder}" stroke-width="0.9" opacity="0.55"/>

        <!-- Concentric Digital Oscilloscope Sine Waveform Ring -->
        <polygon points="${h.trim()}" fill="none" stroke="${e.accent}" stroke-width="1.35" opacity="0.82" filter="url(#cyber_terminal_crt_glow)"/>

        <!-- Stepped Matrix-Glitch Perimeter Brackets -->
        ${y}

        <!-- Terminal Sys Prompt Banner -->
        <text x="150" y="64" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.3" font-weight="700" fill="${e.hourTicks}" letter-spacing="1.2" opacity="0.85">SYS://PHOSPHOR_SYNC · OK</text>

        <!-- Subtle CRT Glass Glare & Edge Vignette -->
        <path d="M 48 92 A 108 108 0 0 1 182 40" fill="none" stroke="#d1fae5" stroke-width="5" stroke-linecap="round" opacity="0.06"/>
        <circle cx="150" cy="150" r="120" fill="none" stroke="#000000" stroke-width="14" opacity="0.52"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.3"/>
      <g class="ticks">${a}</g>
      <g class="numerals">${c}</g>

      <!-- Terminal Phosphor Label Plaque -->
      <rect x="79" y="215" width="142" height="15" rx="1.5" fill="#020a05" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.95"/>
      <text x="150" y="225" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.9" font-weight="700" fill="${e.numbers}" letter-spacing="1.1">${p}</text>
    `;
  },
  renderHands(r, e, n) {
    const a = r.showSeconds !== !1;
    return `
      <!-- High-Visibility Phosphor Probe Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${n.hourAngle} 150 150)" filter="url(#cyber_terminal_shadow)">
        <polygon points="150,74 144.2,94 146.5,148 153.5,148 155.8,94" fill="${e.hourHand}" stroke="#020a05" stroke-width="0.9"/>
        <rect x="148.5" y="96" width="3" height="34" fill="#020a05"/>
        <line x1="150" y1="81" x2="150" y2="126" stroke="${e.accent}" stroke-width="1.3"/>
      </g>

      <!-- High-Visibility Phosphor Probe Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${n.minuteAngle} 150 150)" filter="url(#cyber_terminal_shadow)">
        <polygon points="150,36 146,56 147.5,148 152.5,148 154,56" fill="${e.minuteHand}" stroke="#020a05" stroke-width="0.9"/>
        <rect x="145" y="106" width="10" height="4" fill="${e.accent}" stroke="#020a05" stroke-width="0.6"/>
        <line x1="150" y1="45" x2="150" y2="100" stroke="#020a05" stroke-width="1.3"/>
      </g>

      ${a ? `
      <!-- Digital Trace Second Probe -->
      <g class="hand second-hand" transform="rotate(${n.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="26" stroke="${e.secondHand}" stroke-width="1.6" filter="url(#cyber_terminal_crt_glow)"/>
        <rect x="147.2" y="166" width="5.6" height="11" fill="#020a05" stroke="${e.secondHand}" stroke-width="1.3"/>
        <rect x="148.2" y="34" width="3.6" height="3.6" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Anodized Obsidian & Phosphor Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#09090b" stroke="${e.centerCap}" stroke-width="2.1"/>
      <rect x="147.6" y="147.6" width="4.8" height="4.8" fill="${e.accent}"/>
    `;
  }
};
export {
  x as cyber_terminalTheme
};
