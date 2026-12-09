const s = {
  name: "cyberpunk",
  description: "Futuristic sci-fi cyberpunk HUD clock with glowing neon indices and tech dials",
  defaultColors: {
    face: "#0a0d14",
    dialBorder: "#00f0ff",
    hourTicks: "#00f0ff",
    minuteTicks: "#ff0055",
    numbers: "#00f0ff",
    hourHand: "#00f0ff",
    minuteHand: "#ffffff",
    secondHand: "#ff0055",
    accent: "#ff0055",
    centerCap: "#00f0ff",
    glow: "rgba(0, 240, 255, 0.45)",
    subdialBg: "#0f1422"
  },
  renderDial(t, e, r) {
    let n = "";
    for (let i = 0; i < 60; i++) {
      const o = i * 6;
      i % 5 === 0 ? (n += `<line x1="150" y1="20" x2="150" y2="34" stroke="${e.hourTicks}" stroke-width="3" filter="url(#neon-glow)" transform="rotate(${o} 150 150)"/>`, n += `<circle cx="150" cy="40" r="2" fill="${e.hourTicks}" filter="url(#neon-glow)" transform="rotate(${o} 150 150)"/>`) : t.showTicks !== !1 && (n += `<line x1="150" y1="22" x2="150" y2="28" stroke="${e.minuteTicks}" stroke-width="1.2" opacity="0.75" transform="rotate(${o} 150 150)"/>`);
    }
    const l = t.label || "CYBER//SYS.2088";
    return `
      <defs>
        <filter id="neon-glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="neon-glow-pink" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Glowing Outer Hexagon / Tech Rings -->
      <circle cx="150" cy="150" r="145" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="2.5" filter="url(#neon-glow)"/>
      <circle cx="150" cy="150" r="141" fill="none" stroke="#1f293d" stroke-width="1" stroke-dasharray="4 8"/>
      <circle cx="150" cy="150" r="115" fill="none" stroke="#162035" stroke-width="1"/>
      <circle cx="150" cy="150" r="75" fill="${e.subdialBg || "#0f1422"}" stroke="#00f0ff" stroke-width="1" opacity="0.4" stroke-dasharray="6 3"/>

      <!-- Tech Crosshairs & Concentric Grid -->
      <line x1="150" y1="30" x2="150" y2="70" stroke="#00f0ff" stroke-width="0.8" opacity="0.3"/>
      <line x1="150" y1="230" x2="150" y2="270" stroke="#00f0ff" stroke-width="0.8" opacity="0.3"/>
      <line x1="30" y1="150" x2="70" y2="150" stroke="#00f0ff" stroke-width="0.8" opacity="0.3"/>
      <line x1="230" y1="150" x2="270" y2="150" stroke="#00f0ff" stroke-width="0.8" opacity="0.3"/>

      <!-- Ticks -->
      <g class="ticks">${n}</g>
      
      <!-- HUD Telemetry Labels -->
      <text x="150" y="105" text-anchor="middle" font-family="'Courier New', monospace" font-size="7.5" font-weight="700" fill="${e.hourTicks}" letter-spacing="2" filter="url(#neon-glow)">${l}</text>
      <text x="150" y="200" text-anchor="middle" font-family="'Courier New', monospace" font-size="9" font-weight="bold" fill="${e.secondHand}" letter-spacing="1.5">[ ${r.timeString24} ]</text>
      <text x="150" y="215" text-anchor="middle" font-family="'Courier New', monospace" font-size="7" fill="#5eead4" opacity="0.8" letter-spacing="1">ZONE: ${r.timezoneName}</text>
    `;
  },
  renderHands(t, e, r) {
    const n = t.showSeconds !== !1;
    return `
      <!-- Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${r.hourAngle} 150 150)">
        <polygon points="146,75 154,75 152,160 148,160" fill="${e.hourHand}" filter="url(#neon-glow)"/>
        <line x1="150" y1="80" x2="150" y2="140" stroke="#ffffff" stroke-width="1.5"/>
      </g>
      
      <!-- Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${r.minuteAngle} 150 150)">
        <polygon points="147,40 153,40 152,160 148,160" fill="${e.minuteHand}" filter="url(#neon-glow)"/>
        <polygon points="149,42 151,42 150.5,145 149.5,145" fill="${e.accent}"/>
      </g>
      
      ${n ? `
      <!-- Cyber Laser Second Hand -->
      <g class="hand second-hand" transform="rotate(${r.secondAngle} 150 150)">
        <line x1="150" y1="20" x2="150" y2="180" stroke="${e.secondHand}" stroke-width="1.8" filter="url(#neon-glow-pink)"/>
        <polygon points="150,20 147,32 153,32" fill="${e.secondHand}"/>
        <circle cx="150" cy="180" r="3" fill="${e.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Neon Core -->
      <circle cx="150" cy="150" r="9" fill="${e.face}" stroke="${e.hourHand}" stroke-width="2" filter="url(#neon-glow)"/>
      <circle cx="150" cy="150" r="4" fill="${e.secondHand}" filter="url(#neon-glow-pink)"/>
    `;
  },
  getStyles(t) {
    return `
      .clock-svg {
        filter: drop-shadow(0 0 20px ${t.glow || "rgba(0,240,255,0.3)"});
      }
    
    `;
  }
};
export {
  s as cyberpunkTheme
};
