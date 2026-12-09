const h = {
  name: "pilot",
  description: "Aviation Flieger pilot watch with cockpit matte black dial, high-vis sword hands, and 12-hour triangle",
  defaultColors: {
    face: "#121316",
    dialBorder: "#23262d",
    hourTicks: "#ffffff",
    minuteTicks: "#94a3b8",
    numbers: "#ffffff",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#fbbf24",
    accent: "#fbbf24",
    centerCap: "#121316"
  },
  renderDial(n, e, f) {
    let r = "";
    for (let i = 0; i < 60; i++) {
      const o = i * 6, t = i % 5 === 0;
      t && i !== 0 ? r += `<line x1="150" y1="24" x2="150" y2="40" stroke="${e.hourTicks}" stroke-width="3" stroke-linecap="round" transform="rotate(${o} 150 150)"/>` : !t && n.showTicks !== !1 && (r += `<line x1="150" y1="24" x2="150" y2="32" stroke="${e.minuteTicks}" stroke-width="1.2" transform="rotate(${o} 150 150)"/>`);
    }
    let s = "";
    if (n.showNumbers !== !1) {
      const o = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];
      for (let t = 1; t < 12; t++) {
        const l = (t * 30 - 90) * (Math.PI / 180), c = 150 + 98 * Math.cos(l), d = 150 + 98 * Math.sin(l) + 6;
        s += `<text x="${c.toFixed(1)}" y="${d.toFixed(1)}" text-anchor="middle" font-family="'Arial', sans-serif" font-size="16" font-weight="bold" fill="${e.numbers}">${o[t]}</text>`;
      }
    }
    const a = n.label || "FLIEGER TYPE A";
    return `
      
      <!-- Cockpit Instrument Outer Bezel with Rivets -->
      <circle cx="150" cy="150" r="146" fill="#1b1e24" stroke="#2d323b" stroke-width="3"/>
      <circle cx="150" cy="150" r="139" fill="${e.face}"/>

      <!-- 12 O'Clock Aviator Triangle & Two Dots -->
      <polygon points="142,42 158,42 150,26" fill="#ffffff"/>
      <circle cx="137" cy="34" r="2.5" fill="#ffffff"/>
      <circle cx="163" cy="34" r="2.5" fill="#ffffff"/>

      <!-- Ticks & Numerals -->
      <g class="ticks">${r}</g>
      <g class="numbers">${s}</g>

      <!-- Aviator Inscription -->
      <text x="150" y="195" text-anchor="middle" font-family="'Arial', sans-serif" font-size="8" font-weight="bold" fill="#64748b" letter-spacing="2">${a}</text>
    `;
  },
  renderHands(n, e, f) {
    const r = n.showSeconds !== !1;
    return `
      <!-- Hour Hand (Aviation Sword Hand) -->
      <g class="hand hour-hand" transform="rotate(${f.hourAngle} 150 150)">
        <polygon points="144,70 156,70 152,160 148,160" fill="${e.hourHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="75" x2="150" y2="150" stroke="#121316" stroke-width="1.8"/>
      </g>
      
      <!-- Minute Hand (Aviation Sword Hand) -->
      <g class="hand minute-hand" transform="rotate(${f.minuteAngle} 150 150)">
        <polygon points="145,35 155,35 152,160 148,160" fill="${e.minuteHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="40" x2="150" y2="150" stroke="#121316" stroke-width="1.8"/>
      </g>
      
      ${r ? `
      <!-- Cockpit Yellow Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${f.secondAngle} 150 150)">
        <line x1="150" y1="24" x2="150" y2="180" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="175" r="4" fill="${e.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Matte Cap -->
      <circle cx="150" cy="150" r="5.5" fill="#2d323b"/>
      <circle cx="150" cy="150" r="2.5" fill="#ffffff"/>
    
    `;
  }
};
export {
  h as pilotTheme
};
