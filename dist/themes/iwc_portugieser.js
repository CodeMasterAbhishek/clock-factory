const m = {
  name: "IWC Portugieser",
  description: "Classic dress chronometer tribute with a clean silver dial, applied Arabic numerals, and leaf hands",
  defaultColors: {
    face: "#fcfcfc",
    // Silver-plated dial
    dialBorder: "#d0d0d0",
    // Very thin polished bezel
    hourTicks: "#2a52be",
    // Blue applied numerals
    minuteTicks: "#888888",
    numbers: "#2a52be",
    hourHand: "#2a52be",
    // Blued steel leaf hands
    minuteHand: "#2a52be",
    secondHand: "#2a52be",
    accent: "#2a52be",
    centerCap: "#2a52be",
    subdialBg: "#f8f8f8"
  },
  renderDial(d, t, a) {
    let o = "";
    for (let e = 1; e <= 12; e++) {
      const s = (e * 30 - 90) * (Math.PI / 180);
      if (e !== 12 && e !== 6) {
        const l = 150 + 112 * Math.cos(s), i = 150 + 112 * Math.sin(s) + 7;
        o += `<text x="${l}" y="${i}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="20" font-weight="bold" fill="${t.numbers}">${e}</text>`;
      }
    }
    let c = "";
    for (let e = 0; e < 300; e++) {
      const n = e * 1.2;
      if (e % 5 === 0) {
        const l = (n - 90) * (Math.PI / 180), i = 150 + 132 * Math.cos(l), r = 150 + 132 * Math.sin(l);
        c += `<circle cx="${i}" cy="${r}" r="1.5" fill="${t.numbers}"/>`;
      } else
        c += `<line x1="150" y1="18" x2="150" y2="20" stroke="${t.minuteTicks}" stroke-width="0.5" transform="rotate(${n} 150 150)"/>`;
    }
    const f = (e, n, s, l) => {
      let i = `<circle cx="${e}" cy="${n}" r="28" fill="${t.subdialBg}" stroke="#e0e0e0" stroke-width="0.5"/>`;
      i += `<circle cx="${e}" cy="${n}" r="24" fill="none" stroke="#f0f0f0" stroke-width="0.5"/>`, i += `<circle cx="${e}" cy="${n}" r="20" fill="none" stroke="#f0f0f0" stroke-width="0.5"/>`, i += `<circle cx="${e}" cy="${n}" r="16" fill="none" stroke="#f0f0f0" stroke-width="0.5"/>`;
      for (let r = 0; r < s; r++) {
        const u = r * (360 / s), h = r % (s / 4) === 0, $ = h ? 5 : 2;
        i += `<line x1="${e}" y1="${n - 28}" x2="${e}" y2="${n - 28 + $}" stroke="#000" stroke-width="${h ? 1 : 0.5}" transform="rotate(${u} ${e} ${n})"/>`;
      }
      return i;
    };
    return `
      <!-- Bezel (Very thin) -->
      <circle cx="150" cy="150" r="148" fill="#e0e0e0" stroke="#b0b0b0" stroke-width="2"/>
      
      <!-- Dial -->
      <circle cx="150" cy="150" r="146" fill="${t.face}"/>
      
      <!-- Subdials (12 and 6 o'clock layout) -->
      ${f(150, 95, 30)} <!-- Chrono minutes at 12 -->
      ${f(150, 205, 60)} <!-- Small seconds at 6 -->

      <!-- Minute Ticks & Dots -->
      <g class="minute-ticks">${c}</g>
      
      <!-- Arabic Numerals -->
      <g class="hour-markers">${o}</g>
      
      <!-- Label and Text (Placed at 3 o'clock in chrono) -->
      <text x="210" y="145" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="bold" fill="#000000" letter-spacing="1">PORTUGUESE</text>
      <text x="210" y="153" text-anchor="middle" font-family="'Times New Roman', serif" font-size="6" fill="#000000">EDITION</text>
      
      <text x="90" y="148" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#000000">CHRONOGRAPH</text>
      <text x="90" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#000000">AUTOMATIC</text>
      
      <text x="150" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#888888">SWISS MADE</text>
    `;
  },
  renderHands(d, t, a) {
    const o = d.showSeconds !== !1;
    return `
      <!-- Subdial Hands -->
      <g transform="rotate(${(a.minutes % 30 + a.seconds / 60) * 12} 150 95)"><line x1="150" y1="95" x2="150" y2="70" stroke="${t.hourHand}" stroke-width="1"/></g>
      <g transform="rotate(${a.secondAngle} 150 205)"><line x1="150" y1="205" x2="150" y2="180" stroke="${t.hourHand}" stroke-width="1"/></g>

      <!-- Hour Hand (Feuille / Leaf shape) -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)">
        <path d="M 150 155 Q 146 140 148 100 Q 150 75 150 70 Q 150 75 152 100 Q 154 140 150 155 Z" fill="${t.hourHand}"/>
      </g>
      
      <!-- Minute Hand (Feuille / Leaf shape) -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)">
        <path d="M 150 155 Q 146 120 148 60 Q 150 25 150 20 Q 150 25 152 60 Q 154 120 150 155 Z" fill="${t.minuteHand}"/>
      </g>
      
      ${o ? `
      <!-- Central Chrono Second Hand (Very thin) -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="170" x2="150" y2="20" stroke="${t.secondHand}" stroke-width="0.75"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="3" fill="${t.centerCap}" />
    `;
  }
};
export {
  m as iwc_portugieserTheme
};
