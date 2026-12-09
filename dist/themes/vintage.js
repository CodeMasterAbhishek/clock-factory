const u = {
  name: "vintage",
  description: "Antique Victorian pocket watch with parchment dial, ornate serif numerals, and filigree Breguet hands",
  defaultColors: {
    face: "#f7f1e3",
    dialBorder: "#845422",
    hourTicks: "#3e2723",
    minuteTicks: "#8d6e63",
    numbers: "#3e2723",
    hourHand: "#2d1a12",
    minuteHand: "#2d1a12",
    secondHand: "#b71c1c",
    accent: "#b71c1c",
    centerCap: "#b8860b"
  },
  renderDial(t, e, o) {
    let n = "";
    for (let r = 0; r < 60; r++) {
      const a = r * 6;
      r % 5 === 0 ? n += `<line x1="150" y1="24" x2="150" y2="34" stroke="${e.hourTicks}" stroke-width="2.5" transform="rotate(${a} 150 150)"/>` : t.showTicks !== !1 && (n += `<circle cx="150" cy="28" r="1" fill="${e.minuteTicks}" transform="rotate(${a} 150 150)"/>`);
    }
    let s = "";
    if (t.showNumbers !== !1) {
      const a = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
      for (let i = 0; i < 12; i++) {
        const c = (i * 30 - 90) * (Math.PI / 180), d = 150 + 100 * Math.cos(c), f = 150 + 100 * Math.sin(c) + 5;
        s += `<text x="${d.toFixed(1)}" y="${f.toFixed(1)}" text-anchor="middle" font-family="'Georgia', serif" font-size="14" font-style="italic" font-weight="bold" fill="${e.numbers}">${a[i]}</text>`;
      }
    }
    const l = t.label || "EST. 1892";
    return `
      <defs>
        <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f5d78e"/>
          <stop offset="40%" stop-color="#b8860b"/>
          <stop offset="75%" stop-color="${e.dialBorder}"/>
          <stop offset="100%" stop-color="#d4af37"/>
        </linearGradient>
      </defs>
      
      <!-- Antique Brass Bezel -->
      <circle cx="150" cy="150" r="147" fill="#4a2e12" stroke="url(#gold-gradient)" stroke-width="4"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}"/>
      
      <!-- Vintage Parchment Inner Ring -->
      <circle cx="150" cy="150" r="137" fill="none" stroke="#d7ccc8" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="75" fill="none" stroke="#d7ccc8" stroke-width="0.8" stroke-dasharray="2 4"/>

      <!-- Ticks & Numerals -->
      <g class="ticks">${n}</g>
      <g class="numbers">${s}</g>

      <!-- Vintage Inscription -->
      <text x="150" y="90" text-anchor="middle" font-family="'Georgia', serif" font-size="8" font-style="italic" fill="#5d4037" letter-spacing="2">POCKET WATCH</text>
      <text x="150" y="215" text-anchor="middle" font-family="'Georgia', serif" font-size="7" font-weight="bold" fill="#8d6e63" letter-spacing="1.5">${l}</text>
    `;
  },
  renderHands(t, e, o) {
    const n = t.showSeconds !== !1;
    return `
      <!-- Hour Hand (Breguet Moon Hand) -->
      <g class="hand hour-hand" transform="rotate(${o.hourAngle} 150 150)">
        <line x1="150" y1="85" x2="150" y2="160" stroke="${e.hourHand}" stroke-width="3"/>
        <circle cx="150" cy="90" r="7" fill="none" stroke="${e.hourHand}" stroke-width="2.5"/>
        <polygon points="150,70 146,85 154,85" fill="${e.hourHand}"/>
      </g>
      
      <!-- Minute Hand (Breguet Moon Hand) -->
      <g class="hand minute-hand" transform="rotate(${o.minuteAngle} 150 150)">
        <line x1="150" y1="50" x2="150" y2="160" stroke="${e.minuteHand}" stroke-width="2.5"/>
        <circle cx="150" cy="55" r="6" fill="none" stroke="${e.minuteHand}" stroke-width="2.2"/>
        <polygon points="150,35 147,50 153,50" fill="${e.minuteHand}"/>
      </g>
      
      ${n ? `
      <!-- Antique Red Second Hand with Tear Drop Counterweight -->
      <g class="hand second-hand" transform="rotate(${o.secondAngle} 150 150)">
        <line x1="150" y1="26" x2="150" y2="175" stroke="${e.secondHand}" stroke-width="1.2"/>
        <circle cx="150" cy="170" r="3.5" fill="${e.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Antique Hub -->
      <circle cx="150" cy="150" r="5" fill="url(#gold-gradient)"/>
      <circle cx="150" cy="150" r="2" fill="#2d1a12"/>
    
    `;
  }
};
export {
  u as vintageTheme
};
