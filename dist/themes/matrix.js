const d = {
  name: "matrix",
  description: "Phosphor green CRT terminal hacker clock with digital rain glyphs and scanline matrix",
  defaultColors: {
    face: "#030a04",
    dialBorder: "#00ff66",
    hourTicks: "#00ff66",
    minuteTicks: "#008f39",
    numbers: "#00ff66",
    hourHand: "#00ff66",
    minuteHand: "#a3e635",
    secondHand: "#22c55e",
    accent: "#00ff66",
    centerCap: "#00ff66",
    glow: "rgba(0, 255, 102, 0.6)"
  },
  renderDial(l, e, t) {
    let r = "";
    const n = ["0xC", "0x1", "0x2", "0x3", "0x4", "0x5", "0x6", "0x7", "0x8", "0x9", "0xA", "0xB"];
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 - 90) * (Math.PI / 180), f = 150 + 104 * Math.cos(a), c = 150 + 104 * Math.sin(a) + 4;
      r += `<text x="${f.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'Courier New', monospace" font-size="9" font-weight="bold" fill="${e.hourTicks}" filter="url(#matrix-glow)">${n[i]}</text>`;
    }
    const o = l.label || "ROOT@SYSTEM:~$";
    return `
      <defs>
        <filter id="matrix-glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <!-- Terminal Frame -->
      <circle cx="150" cy="150" r="145" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="2.5" filter="url(#matrix-glow)"/>
      <circle cx="150" cy="150" r="140" fill="none" stroke="#003b14" stroke-width="1.5"/>

      <!-- Matrix Scanline Rings -->
      <circle cx="150" cy="150" r="120" fill="none" stroke="#00551e" stroke-width="0.8" stroke-dasharray="2 4"/>
      <circle cx="150" cy="150" r="75" fill="#021406" stroke="#00ff66" stroke-width="1" opacity="0.4" stroke-dasharray="4 8"/>

      <!-- Hex Numerals -->
      <g class="ticks">${r}</g>

      <!-- Terminal Text Readout -->
      <text x="150" y="95" text-anchor="middle" font-family="'Courier New', monospace" font-size="7.5" font-weight="bold" fill="#00ff66" filter="url(#matrix-glow)">${o}</text>
      <text x="150" y="205" text-anchor="middle" font-family="'Courier New', monospace" font-size="9.5" font-weight="bold" fill="#a3e635" filter="url(#matrix-glow)">[ TIME: ${t.timeString24} ]</text>
    `;
  },
  renderHands(l, e, t) {
    const r = l.showSeconds !== !1;
    return `
      <!-- Hour Hand (Pixelated Green Bar) -->
      <g class="hand hour-hand" transform="rotate(${t.hourAngle} 150 150)">
        <rect x="147" y="75" width="6" height="85" fill="${e.hourHand}" filter="url(#matrix-glow)"/>
        <circle cx="150" cy="80" r="2" fill="#ffffff"/>
      </g>
      
      <!-- Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${t.minuteAngle} 150 150)">
        <rect x="148" y="38" width="4" height="125" fill="${e.minuteHand}" filter="url(#matrix-glow)"/>
      </g>
      
      ${r ? `
      <!-- Phosphor Needle -->
      <g class="hand second-hand" transform="rotate(${t.secondAngle} 150 150)">
        <line x1="150" y1="24" x2="150" y2="180" stroke="${e.secondHand}" stroke-width="1.4" filter="url(#matrix-glow)"/>
        <rect x="148" y="30" width="4" height="4" fill="#ffffff"/>
      </g>
      ` : ""}
      
      <!-- Center Terminal Hub -->
      <circle cx="150" cy="150" r="6" fill="${e.face}" stroke="${e.accent}" stroke-width="2" filter="url(#matrix-glow)"/>
      <circle cx="150" cy="150" r="2.5" fill="#ffffff"/>
    `;
  }
};
export {
  d as matrixTheme
};
