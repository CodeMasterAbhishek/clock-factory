const m = {
  name: "Omega Speedmaster",
  description: "Lunar chronograph tribute with a matte black dial and tachymeter bezel",
  defaultColors: {
    face: "#111111",
    // Matte black
    dialBorder: "#c0c0c0",
    hourTicks: "#ffffff",
    // Lume
    minuteTicks: "#ffffff",
    numbers: "#ffffff",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#ffffff",
    accent: "#ffffff",
    centerCap: "#c0c0c0",
    subdialBg: "#181818"
    // Slightly different black
  },
  renderDial($, e, i) {
    let r = "";
    const c = [
      { unit: 500, pos: 7.2 },
      { unit: 400, pos: 9 },
      { unit: 300, pos: 12 },
      { unit: 250, pos: 14.4 },
      { unit: 200, pos: 18 },
      { unit: 180, pos: 20 },
      { unit: 160, pos: 22.5 },
      { unit: 140, pos: 25.7 },
      { unit: 120, pos: 30 },
      { unit: 110, pos: 32.7 },
      { unit: 100, pos: 36 },
      { unit: 90, pos: 40 },
      { unit: 80, pos: 45 },
      { unit: 75, pos: 48 },
      { unit: 70, pos: 51.4 },
      { unit: 65, pos: 55.3 },
      { unit: 60, pos: 60 }
    ];
    for (let t of c) {
      const f = t.pos * 6, n = (f - 90) * (Math.PI / 180), a = 150 + 138 * Math.cos(n), o = 150 + 138 * Math.sin(n) + 3;
      r += `<text x="${a}" y="${o}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="7" fill="#ffffff" transform="rotate(${f} ${a} ${o - 3})">${t.unit}</text>`;
      const s = 150 + 130 * Math.cos(n), h = 150 + 130 * Math.sin(n), u = 150 + 146 * Math.cos(n), x = 150 + 146 * Math.sin(n);
      r += `<line x1="${s}" y1="${h}" x2="${u}" y2="${x}" stroke="#ffffff" stroke-width="1" />`;
    }
    let l = "";
    for (let t = 0; t < 12; t++) {
      const f = t * 30;
      t === 0 ? (l += `<circle cx="150" cy="38" r="2" fill="${e.hourTicks}"/>`, l += `<rect x="146" y="42" width="3" height="15" fill="${e.hourTicks}"/>`, l += `<rect x="151" y="42" width="3" height="15" fill="${e.hourTicks}"/>`) : l += `<rect x="148" y="40" width="4" height="15" fill="${e.hourTicks}" transform="rotate(${f} 150 150)"/>`;
    }
    let g = "";
    for (let t = 0; t < 300; t++) {
      const f = t * 1.2, n = t % 5 === 0;
      g += `<line x1="150" y1="30" x2="150" y2="${30 + (n ? 6 : 3)}" stroke="${e.minuteTicks}" stroke-width="${n ? 1.5 : 0.5}" transform="rotate(${f} 150 150)"/>`;
    }
    const d = (t, f, n, a) => {
      let o = `<circle cx="${t}" cy="${f}" r="26" fill="${e.subdialBg}" stroke="#333" stroke-width="1"/>`;
      o += `<circle cx="${t}" cy="${f}" r="22" fill="none" stroke="#222" stroke-width="0.5"/>`, o += `<circle cx="${t}" cy="${f}" r="18" fill="none" stroke="#222" stroke-width="0.5"/>`;
      for (let s = 0; s < 12; s++) {
        const h = s * 30, u = s % 3 === 0 ? 6 : 3;
        o += `<line x1="${t}" y1="${f - 24}" x2="${t}" y2="${f - 24 + u}" stroke="#fff" stroke-width="1" transform="rotate(${h} ${t} ${f})"/>`;
      }
      return o;
    };
    return `
      <!-- Bezel -->
      <circle cx="150" cy="150" r="146" fill="#000000" stroke="${e.dialBorder}" stroke-width="6"/>
      <text x="150" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="6" fill="#ffffff">TACHYMÈTRE</text>
      ${r}

      <!-- Dial -->
      <circle cx="150" cy="150" r="126" fill="${e.face}"/>
      
      <!-- Subdials (Recessed) -->
      ${d(95, 150)} <!-- Small seconds at 9 -->
      ${d(205, 150)} <!-- 30 Min counter at 3 -->
      ${d(150, 205)} <!-- 12 Hour counter at 6 -->

      <!-- Minute Ticks -->
      <g class="minute-ticks">${g}</g>
      
      <!-- Hour Markers -->
      <g class="hour-markers">${l}</g>
      
      <!-- Label and Text -->
      <circle cx="150" cy="78" r="5" fill="none" stroke="#ffffff" stroke-width="1.5"/>
      <text x="150" y="94" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#ffffff" letter-spacing="1.2">CHRONOGRAPH</text>
      <text x="150" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" font-weight="bold" fill="#ffffff">LUNAR EDITION</text>
      <text x="150" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#ffffff">PROFESSIONAL</text>
      <text x="150" y="245" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#ffffff">SWISS MADE</text>
    `;
  },
  renderHands($, e, i) {
    const r = $.showSeconds !== !1, c = (i.minutes % 30 + i.seconds / 60) * 12;
    return `
      <!-- Subdial Hands -->
      <g transform="rotate(${i.secondAngle} 95 150)">
        <polygon points="95,153 93,130 97,130" fill="#ffffff"/>
      </g>
      <g transform="rotate(${c} 205 150)">
        <polygon points="205,153 203,130 207,130" fill="#ffffff"/>
      </g>
      <g transform="rotate(${i.hourAngle} 150 205)">
        <polygon points="150,208 148,185 152,185" fill="#ffffff"/>
      </g>

      <!-- Hour Hand (Baton with luminous insert) -->
      <g class="hand hour-hand" transform="rotate(${i.hourAngle} 150 150)">
        <polygon points="150,85 146,95 146,155 154,155 154,95" fill="${e.hourHand}"/>
        <rect x="148" y="97" width="4" height="40" fill="#111111"/>
      </g>
      
      <!-- Minute Hand (Baton with luminous insert) -->
      <g class="hand minute-hand" transform="rotate(${i.minuteAngle} 150 150)">
        <polygon points="150,45 146,55 146,155 154,155 154,55" fill="${e.minuteHand}"/>
        <rect x="148" y="57" width="4" height="80" fill="#111111"/>
      </g>
      
      ${r ? `
      <!-- Chronograph Second Hand (Spear with luminous dot) -->
      <g class="hand second-hand" transform="rotate(${i.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="35" stroke="${e.secondHand}" stroke-width="1.5"/>
        <polygon points="150,30 148,45 152,45" fill="${e.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="4" fill="#000000" />
      <circle cx="150" cy="150" r="2" fill="#c0c0c0" />
    `;
  }
};
export {
  m as omega_speedmasterTheme
};
