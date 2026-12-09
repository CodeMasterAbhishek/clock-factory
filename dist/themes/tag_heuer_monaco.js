const h = {
  name: "TAG Heuer Monaco",
  description: "Square-cased motorsport chronograph tribute with a racing blue dial and dual square sub-dials",
  defaultColors: {
    face: "#1d3557",
    // Matte blue
    dialBorder: "#e0e0e0",
    hourTicks: "#ffffff",
    minuteTicks: "#ffffff",
    numbers: "#ffffff",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#e63946",
    // Red
    accent: "#e63946",
    centerCap: "#c0c0c0",
    subdialBg: "#f1faee"
    // Silver/white
  },
  renderDial(o, e, i) {
    let n = "";
    for (let t = 0; t < 12; t++) {
      const f = t * 30;
      t !== 0 && t !== 3 && t !== 6 && t !== 9 && (n += `<rect x="148" y="45" width="4" height="15" fill="${e.hourTicks}" stroke="#a0a0a0" stroke-width="0.5" transform="rotate(${f} 150 150)"/>`);
    }
    let r = "";
    for (let t = 0; t < 60; t++) {
      const f = t * 6;
      r += `<line x1="150" y1="35" x2="150" y2="38" stroke="${e.minuteTicks}" stroke-width="1" transform="rotate(${f} 150 150)"/>`;
    }
    const s = (t, f) => {
      let l = `<rect x="${t - 26}" y="${f - 26}" width="52" height="52" fill="${e.subdialBg}" rx="4"/>`;
      for (let a = 0; a < 12; a++) {
        const d = a * 30, c = a % 3 === 0 ? 6 : 3;
        l += `<line x1="${t}" y1="${f - 22}" x2="${t}" y2="${f - 22 + c}" stroke="#000" stroke-width="1.5" transform="rotate(${d} ${t} ${f})"/>`;
      }
      return l;
    };
    return `
      <!-- Bezel (Square case with rounded corners) -->
      <rect x="25" y="25" width="250" height="250" fill="#d0d0d0" stroke="#909090" stroke-width="3" rx="10"/>
      <rect x="35" y="35" width="230" height="230" fill="${e.face}" rx="8"/>
      
      <!-- Inner circular dial outline (stylized) -->
      <circle cx="150" cy="150" r="115" fill="none" stroke="#4a6991" stroke-width="1"/>
      
      <!-- Subdials (Square) -->
      ${s(90, 150)} <!-- Running seconds at 9 -->
      ${s(210, 150)} <!-- Chrono minutes at 3 -->

      <!-- Minute Ticks -->
      <g class="minute-ticks">${r}</g>
      
      <!-- Hour Markers -->
      <g class="hour-markers">${n}</g>
      
      <!-- Date Window at 6 o'clock -->
      <rect x="140" y="240" width="20" height="15" fill="#ffffff" stroke="#c0c0c0" stroke-width="1"/>
      <text x="150" y="252" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="10" fill="#000000">${i.date ?? 11}</text>
      
      <!-- Logo and Text -->
      <!-- Racing Shield -->
      <path d="M 140 70 L 160 70 L 158 90 C 158 95 150 100 150 100 C 150 100 142 95 142 90 Z" fill="#ffffff" stroke="#4a6991" stroke-width="0.5"/>
      <text x="150" y="78" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" font-weight="bold" fill="#000000">GP</text>
      <text x="150" y="85" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" font-weight="bold" fill="#000000">RACING</text>
      
      <text x="150" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff" letter-spacing="1">MONTE CARLO</text>
      <text x="150" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#ffffff">AUTOMATIC</text>
      <text x="150" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#ffffff">CHRONOGRAPH</text>
      
      <text x="150" y="270" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#ffffff">SWISS MADE</text>
    `;
  },
  renderHands(o, e, i) {
    const n = o.showSeconds !== !1, r = (i.minutes % 30 + i.seconds / 60) * 12;
    return `
      <!-- Subdial Hands -->
      <g transform="rotate(${i.secondAngle} 90 150)">
        <polygon points="90,152 88,135 92,135" fill="#000000"/>
      </g>
      <g transform="rotate(${r} 210 150)">
        <polygon points="210,152 208,135 212,135" fill="#000000"/>
      </g>

      <!-- Hour Hand (Baton) -->
      <g class="hand hour-hand" transform="rotate(${i.hourAngle} 150 150)">
        <rect x="146" y="80" width="8" height="75" fill="${e.hourHand}" stroke="#c0c0c0" stroke-width="1"/>
        <!-- Red stripe -->
        <rect x="149" y="85" width="2" height="40" fill="${e.accent}"/>
      </g>
      
      <!-- Minute Hand (Baton) -->
      <g class="hand minute-hand" transform="rotate(${i.minuteAngle} 150 150)">
        <rect x="146" y="45" width="8" height="110" fill="${e.minuteHand}" stroke="#c0c0c0" stroke-width="1"/>
        <!-- Red stripe -->
        <rect x="149" y="50" width="2" height="70" fill="${e.accent}"/>
      </g>
      
      ${n ? `
      <!-- Chronograph Second Hand (Red) -->
      <g class="hand second-hand" transform="rotate(${i.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="40" stroke="${e.secondHand}" stroke-width="2"/>
        <rect x="149" y="40" width="2" height="15" fill="${e.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="5" fill="#ffffff" stroke="#c0c0c0" stroke-width="1"/>
    `;
  }
};
export {
  h as tag_heuer_monacoTheme
};
