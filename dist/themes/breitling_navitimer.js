const x = {
  name: "Breitling Navitimer",
  description: "Aviation chronograph tribute with a complex slide rule bezel and three sub-dials",
  defaultColors: {
    face: "#1a1a1a",
    // Black dial
    dialBorder: "#c0c0c0",
    hourTicks: "#ffffff",
    minuteTicks: "#ffffff",
    numbers: "#ffffff",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#ff0000",
    // Red chrono seconds
    accent: "#ff0000",
    centerCap: "#ffffff",
    subdialBg: "#ffffff"
    // White subdials (reverse panda)
  },
  renderDial(c, n, f) {
    let s = "";
    for (let e = 0; e < 180; e++) {
      const r = e * 2, t = e % 5 === 0, o = t ? 5 : 3, i = t ? 1 : 0.5;
      s += `<line x1="150" y1="12" x2="150" y2="${12 + o}" stroke="#ffffff" stroke-width="${i}" transform="rotate(${r} 150 150)"/>`, s += `<line x1="150" y1="24" x2="150" y2="${24 - o}" stroke="#000000" stroke-width="${i}" transform="rotate(${r} 150 150)"/>`;
    }
    let a = "";
    for (let e = 1; e <= 12; e++) {
      const t = (e * 30 - 90) * (Math.PI / 180);
      if (e !== 3 && e !== 6 && e !== 9) {
        const g = 150 + 90 * Math.cos(t), m = 150 + 90 * Math.sin(t) + 4;
        a += `<text x="${g}" y="${m}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="12" fill="${n.numbers}">${e}</text>`;
      }
      const o = 150 + 105 * Math.cos(t), i = 150 + 105 * Math.sin(t), h = 150 + 115 * Math.cos(t), $ = 150 + 115 * Math.sin(t);
      a += `<line x1="${o}" y1="${i}" x2="${h}" y2="${$}" stroke="${n.hourTicks}" stroke-width="2"/>`;
    }
    let d = "";
    for (let e = 0; e < 300; e++) {
      const r = e * 1.2;
      d += `<line x1="150" y1="28" x2="150" y2="${e % 5 === 0 ? 32 : 30}" stroke="${n.minuteTicks}" stroke-width="${e % 5 === 0 ? 1 : 0.5}" transform="rotate(${r} 150 150)"/>`;
    }
    const l = (e, r) => {
      let t = `<circle cx="${e}" cy="${r}" r="22" fill="${n.subdialBg}" stroke="#c0c0c0" stroke-width="0.5"/>`;
      for (let o = 0; o < 12; o++) {
        const i = o * 30;
        t += `<line x1="${e}" y1="${r - 20}" x2="${e}" y2="${r - 16}" stroke="#000" stroke-width="1" transform="rotate(${i} ${e} ${r})"/>`;
      }
      return t;
    };
    return `
      <!-- Bezel with fluted edge -->
      <circle cx="150" cy="150" r="148" fill="#d0d0d0" stroke="#a0a0a0" stroke-width="2"/>
      <circle cx="150" cy="150" r="146" fill="#1a1a1a"/>
      
      <!-- Inner slide rule background (white) -->
      <circle cx="150" cy="150" r="132" fill="#ffffff"/>
      <circle cx="150" cy="150" r="120" fill="${n.face}"/>

      <!-- Slide Rule & Ticks -->
      <g class="slide-rule">${s}</g>
      <g class="minute-ticks">${d}</g>
      
      <!-- Subdials -->
      ${l(95, 150)} <!-- 9 o'clock -->
      ${l(205, 150)} <!-- 3 o'clock -->
      ${l(150, 205)} <!-- 6 o'clock -->
      
      <!-- Hour Markers & Numbers -->
      <g class="hour-markers">${a}</g>
      
      <!-- Logo and Text -->
      <!-- Aviation Wings Emblem -->
      <path d="M 140 75 Q 145 65 150 70 Q 155 65 160 75 Q 155 80 150 85 Q 145 80 140 75 Z" fill="#d4af37"/>
      <text x="150" y="98" text-anchor="middle" font-family="'Times New Roman', serif" font-size="10" font-weight="bold" fill="#ffffff" letter-spacing="1">AVIATOR</text>
      <text x="150" y="108" text-anchor="middle" font-family="'Times New Roman', serif" font-size="6" fill="#ffffff">1884</text>
      <text x="150" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" font-style="italic" fill="#ffffff">SLIDE RULE</text>
      
      <text x="150" y="245" text-anchor="middle" font-family="Arial, sans-serif" font-size="4" fill="#ffffff">SWISS MADE</text>
    `;
  },
  renderHands(c, n, f) {
    const s = c.showSeconds !== !1, a = (f.minutes % 30 + f.seconds / 60) * 12;
    return `
      <!-- Subdial Hands -->
      <g transform="rotate(${f.secondAngle} 95 150)"><line x1="95" y1="150" x2="95" y2="135" stroke="#000" stroke-width="1.5"/></g>
      <g transform="rotate(${a} 205 150)"><line x1="205" y1="150" x2="205" y2="135" stroke="#000" stroke-width="1.5"/></g>
      <g transform="rotate(${f.hourAngle} 150 205)"><line x1="150" y1="205" x2="150" y2="190" stroke="#000" stroke-width="1.5"/></g>

      <!-- Hour Hand (Sword) -->
      <g class="hand hour-hand" transform="rotate(${f.hourAngle} 150 150)">
        <polygon points="150,75 146,85 146,155 154,155 154,85" fill="${n.hourHand}" stroke="#c0c0c0" stroke-width="1"/>
      </g>
      
      <!-- Minute Hand (Sword) -->
      <g class="hand minute-hand" transform="rotate(${f.minuteAngle} 150 150)">
        <polygon points="150,35 146,45 146,155 154,155 154,45" fill="${n.minuteHand}" stroke="#c0c0c0" stroke-width="1"/>
      </g>
      
      ${s ? `
      <!-- Chrono Second Hand with Diamond Counterweight -->
      <g class="hand second-hand" transform="rotate(${f.secondAngle} 150 150)">
        <line x1="150" y1="185" x2="150" y2="35" stroke="${n.secondHand}" stroke-width="1.5"/>
        <polygon points="150,30 148,40 152,40" fill="${n.secondHand}"/>
        <circle cx="150" cy="175" r="3" fill="${n.secondHand}"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="3" fill="#000000" />
    `;
  }
};
export {
  x as breitling_navitimerTheme
};
