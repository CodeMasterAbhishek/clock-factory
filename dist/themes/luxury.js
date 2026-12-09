const u = {
  name: "luxury",
  description: "Prestige luxury chronograph with Roman numerals, brushed gold bezel, and refined sub-dial textures",
  defaultColors: {
    face: "#12161f",
    dialBorder: "#d4af37",
    hourTicks: "#d4af37",
    minuteTicks: "#8a7322",
    numbers: "#e6c86e",
    hourHand: "#d4af37",
    minuteHand: "#d4af37",
    secondHand: "#e5c07b",
    accent: "#d4af37",
    centerCap: "#d4af37",
    subdialBg: "#19202c"
  },
  renderDial(t, e, a) {
    let r = "";
    for (let i = 0; i < 60; i++) {
      const o = i * 6;
      i % 5 === 0 ? r += `<line x1="150" y1="26" x2="150" y2="36" stroke="${e.hourTicks}" stroke-width="2.5" transform="rotate(${o} 150 150)"/>` : t.showTicks !== !1 && (r += `<line x1="150" y1="26" x2="150" y2="30" stroke="${e.minuteTicks}" stroke-width="1" opacity="0.6" transform="rotate(${o} 150 150)"/>`);
    }
    let s = "";
    if (t.showNumbers !== !1) {
      const o = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
      for (let n = 0; n < 12; n++) {
        const l = (n * 30 - 90) * (Math.PI / 180), c = 150 + 100 * Math.cos(l), f = 150 + 100 * Math.sin(l) + 5;
        s += `<text x="${c.toFixed(1)}" y="${f.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Times, serif" font-size="14" font-weight="bold" fill="${e.numbers}" letter-spacing="1">${o[n]}</text>`;
      }
    }
    const d = t.label || "CHRONOMETER";
    return `
      <defs>
        <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="${e.dialBorder}"/>
          <stop offset="70%" stop-color="#926f1b"/>
          <stop offset="100%" stop-color="#f3d97d"/>
        </linearGradient>
      </defs>
      
      <!-- Bezel with Gold Gradient -->
      <circle cx="150" cy="150" r="146" fill="#0d0f14" stroke="url(#gold-gradient)" stroke-width="5"/>
      <circle cx="150" cy="150" r="139" fill="${e.face}"/>
      <circle cx="150" cy="150" r="137" fill="none" stroke="${e.dialBorder}" stroke-width="0.8" opacity="0.5"/>

      <!-- Guilloché Dial Pattern / Concentric Textures -->
      <circle cx="150" cy="150" r="75" fill="${e.subdialBg || "#19202c"}" stroke="${e.dialBorder}" stroke-width="0.75" opacity="0.3"/>
      <circle cx="150" cy="150" r="50" fill="none" stroke="${e.dialBorder}" stroke-width="0.5" stroke-dasharray="2 4" opacity="0.4"/>

      <!-- Ticks & Roman Numerals -->
      <g class="ticks">${r}</g>
      <g class="numbers">${s}</g>
      
      <!-- Luxury Inscription -->
      <text x="150" y="85" text-anchor="middle" font-family="'Times New Roman', serif" font-size="8.5" font-weight="bold" fill="${e.numbers}" letter-spacing="2.5">${d}</text>
      <text x="150" y="215" text-anchor="middle" font-family="'Times New Roman', serif" font-size="7" fill="${e.minuteTicks}" letter-spacing="1.5">AUTOMATIC · 28800 VPH</text>
    `;
  },
  renderHands(t, e, a) {
    const r = t.showSeconds !== !1;
    return `
      <!-- Hour Hand (Alpha/Dauphine Hand with Center Ridge) -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)">
        <polygon points="150,75 145,115 147,165 153,165 155,115" fill="${e.hourHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="75" x2="150" y2="165" stroke="#fff4cc" stroke-width="0.8"/>
      </g>
      
      <!-- Minute Hand (Alpha/Dauphine Hand) -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)">
        <polygon points="150,38 146,95 148,165 152,165 154,95" fill="${e.minuteHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="38" x2="150" y2="165" stroke="#fff4cc" stroke-width="0.8"/>
      </g>
      
      ${r ? `
      <!-- Second Hand with Counterweight -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="24" x2="150" y2="180" stroke="${e.secondHand}" stroke-width="1.2"/>
        <circle cx="150" cy="175" r="3.5" fill="${e.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Gold Cap -->
      <circle cx="150" cy="150" r="6" fill="url(#gold-gradient)" filter="url(#drop-shadow)"/>
      <circle cx="150" cy="150" r="2.5" fill="#12161f"/>
    
    `;
  }
};
export {
  u as luxuryTheme
};
