const u = {
  name: "Cartier Santos",
  description: "Classic square dress watch tribute with rounded corners, 8 bezel screws, and Roman numerals",
  defaultColors: {
    face: "#f8f8f8",
    // Silver/white dial
    dialBorder: "#c0c0c0",
    hourTicks: "#000000",
    minuteTicks: "#000000",
    numbers: "#000000",
    hourHand: "#2a52be",
    // Blued steel
    minuteHand: "#2a52be",
    secondHand: "#2a52be",
    accent: "#000000",
    centerCap: "#2a52be"
  },
  renderDial(h, s, i) {
    let l = "";
    const x = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    for (let t = 0; t < 12; t++) {
      const n = t * 30, e = (n - 90) * (Math.PI / 180);
      let a = 80;
      t % 3 === 0 && (a = 85);
      const o = 150 + a * Math.cos(e), d = 150 + a * Math.sin(e) + 6, r = n;
      l += `<text x="${o}" y="${d}" text-anchor="middle" font-family="'Times New Roman', Times, serif" font-size="18" font-weight="bold" fill="${s.numbers}" transform="rotate(${r} ${o} ${d - 6})">${x[t]}</text>`;
    }
    let c = "";
    c += '<rect x="95" y="95" width="110" height="110" fill="none" stroke="#000000" stroke-width="1.5" rx="5"/>', c += '<rect x="100" y="100" width="100" height="100" fill="none" stroke="#000000" stroke-width="1" rx="4"/>';
    for (let t = 0; t < 60; t++) {
      const e = (t * 6 - 90) * (Math.PI / 180);
      let a = 150 + 52 * Math.cos(e), o = 150 + 52 * Math.sin(e);
      const d = 50 / Math.max(Math.abs(Math.cos(e)), Math.abs(Math.sin(e))), r = 50 * 0.4 + d * 0.6;
      a = 150 + r * Math.cos(e), o = 150 + r * Math.sin(e);
      const m = 150 + (r + 5) * Math.cos(e), y = 150 + (r + 5) * Math.sin(e);
      c += `<line x1="${a}" y1="${o}" x2="${m}" y2="${y}" stroke="#000" stroke-width="${t % 5 === 0 ? 1.5 : 0.5}"/>`;
    }
    let f = "";
    const w = [
      [80, 45],
      [150, 40],
      [220, 45],
      [45, 150],
      [255, 150],
      [80, 255],
      [150, 260],
      [220, 255]
    ];
    for (let t of w) {
      const n = t[0], e = t[1];
      f += `
        <circle cx="${n}" cy="${e}" r="3.5" fill="#e0e0e0" stroke="#888" stroke-width="0.5"/>
        <line x1="${n - 2.5}" y1="${e - 2.5}" x2="${n + 2.5}" y2="${e + 2.5}" stroke="#888" stroke-width="1.5"/>
      `;
    }
    return `
      <!-- Case (Square with rounded corners) -->
      <rect x="25" y="25" width="250" height="250" fill="#dcdcdc" stroke="#999999" stroke-width="3" rx="30"/>
      <!-- Bezel with screws -->
      <rect x="35" y="35" width="230" height="230" fill="#e8e8e8" stroke="#a0a0a0" stroke-width="1" rx="25"/>
      ${f}
      
      <!-- Dial -->
      <rect x="45" y="45" width="210" height="210" fill="${s.face}" rx="20"/>
      
      <!-- Railway Track -->
      <g class="railway">${c}</g>
      
      <!-- Roman Numerals -->
      <g class="numbers">${l}</g>
      
      <!-- Label and Text -->
      <text x="150" y="80" text-anchor="middle" font-family="'Times New Roman', serif" font-size="11" font-weight="bold" fill="#000000" letter-spacing="1.5">CLASSIQUE</text>
      <text x="150" y="235" text-anchor="middle" font-family="'Times New Roman', serif" font-size="5" fill="#000000">SWISS MADE</text>
    `;
  },
  renderHands(h, s, i) {
    const l = h.showSeconds !== !1;
    return `
      <!-- Hour Hand (Sword shaped, blued steel) -->
      <g class="hand hour-hand" transform="rotate(${i.hourAngle} 150 150)">
        <polygon points="150,85 146,140 150,150 154,140" fill="${s.hourHand}"/>
        <!-- Spine highlight -->
        <line x1="150" y1="85" x2="150" y2="150" stroke="#5a82e6" stroke-width="0.5"/>
      </g>
      
      <!-- Minute Hand (Sword shaped, blued steel) -->
      <g class="hand minute-hand" transform="rotate(${i.minuteAngle} 150 150)">
        <polygon points="150,45 146,140 150,150 154,140" fill="${s.minuteHand}"/>
        <line x1="150" y1="45" x2="150" y2="150" stroke="#5a82e6" stroke-width="0.5"/>
      </g>
      
      ${l ? `
      <!-- Second Hand -->
      <g class="hand second-hand" transform="rotate(${i.secondAngle} 150 150)">
        <line x1="150" y1="170" x2="150" y2="45" stroke="${s.secondHand}" stroke-width="0.5"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="3" fill="${s.centerCap}" />
    `;
  }
};
export {
  u as cartier_santosTheme
};
