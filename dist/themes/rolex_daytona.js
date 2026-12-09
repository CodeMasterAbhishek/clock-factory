const $ = {
  name: "Rolex Daytona",
  description: "Motorsport chronograph tribute with a tachymetric scale bezel and three sub-dials",
  defaultColors: {
    face: "#ffffff",
    dialBorder: "#c0c0c0",
    hourTicks: "#ffffff",
    minuteTicks: "#333333",
    numbers: "#000000",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#000000",
    accent: "#ff0000",
    // Daytona red text
    centerCap: "#c0c0c0",
    subdialBg: "#f0f0f0"
  },
  renderDial(h, n, o) {
    let a = "";
    const l = [
      { unit: 400, pos: 9 },
      { unit: 300, pos: 12 },
      { unit: 240, pos: 15 },
      { unit: 200, pos: 18 },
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
    for (let t of l) {
      const e = t.pos * 6, i = (e - 90) * (Math.PI / 180), s = 150 + 138 * Math.cos(i), r = 150 + 138 * Math.sin(i) + 3;
      a += `<text x="${s}" y="${r}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="8" fill="#c0c0c0" transform="rotate(${e} ${s} ${r - 3})">${t.unit}</text>`;
      const d = 150 + 130 * Math.cos(i), u = 150 + 130 * Math.sin(i), k = 150 + 146 * Math.cos(i), y = 150 + 146 * Math.sin(i);
      a += `<line x1="${d}" y1="${u}" x2="${k}" y2="${y}" stroke="#c0c0c0" stroke-width="1" />`;
    }
    let c = "";
    for (let t = 0; t < 12; t++) {
      const e = t * 30;
      t === 0 ? c += '<polygon points="150,30 144,45 156,45" fill="#c0c0c0" stroke="#000" stroke-width="0.5"/>' : c += `<rect x="146" y="32" width="8" height="15" fill="${n.hourTicks}" stroke="#000000" stroke-width="1" transform="rotate(${e} 150 150)"/>`;
    }
    let x = "";
    for (let t = 0; t < 300; t++) {
      const e = t * 1.2, i = t % 5 === 0;
      x += `<line x1="150" y1="26" x2="150" y2="${26 + (i ? 6 : 3)}" stroke="${n.minuteTicks}" stroke-width="${i ? 1.5 : 0.5}" transform="rotate(${e} 150 150)"/>`;
    }
    const f = (t, e, i) => {
      let s = `<circle cx="${t}" cy="${e}" r="22" fill="${n.subdialBg}" stroke="#000" stroke-width="1"/>`;
      s += `<circle cx="${t}" cy="${e}" r="20" fill="none" stroke="#ccc" stroke-width="2"/>`;
      for (let r = 0; r < 12; r++) {
        const d = r * 30;
        s += `<line x1="${t}" y1="${e - 20}" x2="${t}" y2="${e - 16}" stroke="#000" stroke-width="1" transform="rotate(${d} ${t} ${e})"/>`;
      }
      return s;
    };
    return `
      <!-- Bezel -->
      <circle cx="150" cy="150" r="146" fill="#000000" stroke="${n.dialBorder}" stroke-width="6"/>
      <text x="150" y="15" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="7" fill="#c0c0c0">UNITS PER HOUR</text>
      ${a}

      <!-- Dial -->
      <circle cx="150" cy="150" r="126" fill="${n.face}"/>
      
      <!-- Subdials -->
      ${f(100, 150)} <!-- Hour counter -->
      ${f(200, 150)} <!-- Minute counter -->
      ${f(150, 205)} <!-- Small seconds -->

      <!-- Minute Ticks -->
      <g class="minute-ticks">${x}</g>
      
      <!-- Hour Markers -->
      <g class="hour-markers">${c}</g>
      
      <!-- Label and Text -->
      <text x="150" y="70" text-anchor="middle" font-family="'Times New Roman', serif" font-size="11" font-weight="bold" fill="#000000" letter-spacing="1">CHRONO</text>
      <text x="150" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#000000">PERPETUAL AUTOMATIC</text>
      <text x="150" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#000000">PRECISION INSTRUMENT</text>
      <text x="150" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#000000">OFFICIALLY TESTED</text>
      <text x="150" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="${n.accent}">COSMOGRAPH</text>
      <text x="150" y="245" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#000000">SWISS MADE</text>
    `;
  },
  renderHands(h, n, o) {
    const a = h.showSeconds !== !1, l = (o.minutes % 30 + o.seconds / 60) * 12;
    return `
      <!-- Subdial Hands -->
      <g transform="rotate(${o.hourAngle} 100 150)"><line x1="100" y1="150" x2="100" y2="135" stroke="#000" stroke-width="1.5"/></g>
      <g transform="rotate(${l} 200 150)"><line x1="200" y1="150" x2="200" y2="135" stroke="#000" stroke-width="1.5"/></g>
      <g transform="rotate(${o.secondAngle} 150 205)"><line x1="150" y1="205" x2="150" y2="190" stroke="#000" stroke-width="1.5"/></g>

      <!-- Hour Hand (Baton) -->
      <g class="hand hour-hand" transform="rotate(${o.hourAngle} 150 150)">
        <rect x="147" y="80" width="6" height="70" fill="${n.hourHand}" stroke="#000" stroke-width="1" rx="2" ry="2"/>
        <line x1="150" y1="85" x2="150" y2="145" stroke="#000" stroke-width="1"/>
      </g>
      
      <!-- Minute Hand (Baton) -->
      <g class="hand minute-hand" transform="rotate(${o.minuteAngle} 150 150)">
        <rect x="148" y="35" width="4" height="115" fill="${n.minuteHand}" stroke="#000" stroke-width="1" rx="1" ry="1"/>
        <line x1="150" y1="40" x2="150" y2="145" stroke="#000" stroke-width="1"/>
      </g>
      
      ${a ? `
      <!-- Chronograph Second Hand -->
      <g class="hand second-hand" transform="rotate(${o.secondAngle} 150 150)">
        <line x1="150" y1="170" x2="150" y2="30" stroke="${n.secondHand}" stroke-width="1.5"/>
        <polygon points="150,25 147,35 153,35" fill="${n.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="4" fill="#000000" />
      <circle cx="150" cy="150" r="2" fill="#c0c0c0" />
    `;
  }
};
export {
  $ as rolex_daytonaTheme
};
