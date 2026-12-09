const x = {
  name: "Rolex Submariner",
  description: "Classic dive watch tribute with a black dial, mercedes hands, and rotating diver bezel",
  defaultColors: {
    face: "#121212",
    dialBorder: "#c0c0c0",
    hourTicks: "#ffffff",
    minuteTicks: "#888888",
    numbers: "#ffffff",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#ffffff",
    accent: "#00ff00",
    // Lume color for night
    centerCap: "#c0c0c0"
  },
  renderDial(n, t, f) {
    let r = "";
    for (let e = 0; e < 60; e++) {
      const i = e * 6;
      if (e % 5 === 0) {
        if (e !== 0) {
          let d = e;
          if (e % 10 === 0) {
            const o = (i - 90) * (Math.PI / 180), l = 150 + 133 * Math.cos(o), a = 150 + 133 * Math.sin(o) + 4;
            r += `<text x="${l}" y="${a}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="12" fill="#c0c0c0" transform="rotate(${i} ${l} ${a - 4})">${d}</text>`;
          } else
            r += `<line x1="150" y1="12" x2="150" y2="24" stroke="#c0c0c0" stroke-width="2" transform="rotate(${i} 150 150)"/>`;
        }
      } else e < 15 && (r += `<line x1="150" y1="12" x2="150" y2="18" stroke="#c0c0c0" stroke-width="1" transform="rotate(${i} 150 150)"/>`);
    }
    let c = "";
    for (let e = 0; e < 12; e++) {
      const i = e * 30;
      e === 0 ? c += `<polygon points="150,35 142,50 158,50" fill="${t.hourTicks}" stroke="#c0c0c0" stroke-width="1"/>` : e === 3 || e === 6 || e === 9 ? c += `<rect x="146" y="38" width="8" height="18" fill="${t.hourTicks}" stroke="#c0c0c0" stroke-width="1" transform="rotate(${i} 150 150)"/>` : c += `<circle cx="150" cy="45" r="7" fill="${t.hourTicks}" stroke="#c0c0c0" stroke-width="1" transform="rotate(${i} 150 150)"/>`;
    }
    let s = "";
    for (let e = 0; e < 60; e++) {
      const i = e * 6;
      s += `<line x1="150" y1="28" x2="150" y2="33" stroke="${t.minuteTicks}" stroke-width="1" transform="rotate(${i} 150 150)"/>`;
    }
    return `
      <!-- Bezel -->
      <circle cx="150" cy="150" r="146" fill="#050505" stroke="${t.dialBorder}" stroke-width="6"/>
      <circle cx="150" cy="150" r="146" fill="none" stroke="#222" stroke-width="1"/>
      <!-- Bezel zero marker (pearl) -->
      <polygon points="150,7 140,22 160,22" fill="#c0c0c0"/>
      <circle cx="150" cy="15" r="3" fill="#ffffff" stroke="#c0c0c0" stroke-width="1"/>
      
      ${r}

      <!-- Dial -->
      <circle cx="150" cy="150" r="122" fill="${t.face}"/>
      
      <!-- Minute Ticks -->
      <g class="minute-ticks">${s}</g>
      
      <!-- Hour Markers -->
      <g class="hour-markers">${c}</g>
      
      <!-- Label and Text -->
      <text x="150" y="80" text-anchor="middle" font-family="'Times New Roman', serif" font-size="11" font-weight="bold" fill="#ffffff" letter-spacing="1">CHRONOMETER</text>
      <text x="150" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#ffffff">AUTOMATIC · SELF-WINDING</text>
      <text x="150" y="195" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#ffffff" letter-spacing="1">DEEP DIVER</text>
      <text x="150" y="207" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#ffffff">1000ft = 300m</text>
      <text x="150" y="217" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#ffffff">HIGH PRECISION DIVE INSTRUMENT</text>
      <text x="150" y="227" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#ffffff">28,800 VPH</text>
      <text x="150" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#888888">SWISS MADE</text>
    `;
  },
  renderHands(n, t, f) {
    const r = n.showSeconds !== !1;
    return `
      <!-- Hour Hand (Mercedes) -->
      <g class="hand hour-hand" transform="rotate(${f.hourAngle} 150 150)">
        <line x1="150" y1="150" x2="150" y2="85" stroke="#c0c0c0" stroke-width="4"/>
        <circle cx="150" cy="95" r="9" fill="${t.hourHand}" stroke="#c0c0c0" stroke-width="1.5"/>
        <line x1="150" y1="95" x2="150" y2="86" stroke="#c0c0c0" stroke-width="1.5"/>
        <line x1="150" y1="95" x2="142" y2="100" stroke="#c0c0c0" stroke-width="1.5"/>
        <line x1="150" y1="95" x2="158" y2="100" stroke="#c0c0c0" stroke-width="1.5"/>
        <polygon points="150,70 148,86 152,86" fill="${t.hourHand}" stroke="#c0c0c0" stroke-width="1"/>
      </g>
      
      <!-- Minute Hand (Sword) -->
      <g class="hand minute-hand" transform="rotate(${f.minuteAngle} 150 150)">
        <line x1="150" y1="150" x2="150" y2="35" stroke="#c0c0c0" stroke-width="3"/>
        <polygon points="150,30 147,45 150,150 153,45" fill="${t.minuteHand}" stroke="#c0c0c0" stroke-width="1"/>
      </g>
      
      ${r ? `
      <!-- Second Hand (Lollipop) -->
      <g class="hand second-hand" transform="rotate(${f.secondAngle} 150 150)">
        <line x1="150" y1="170" x2="150" y2="30" stroke="#c0c0c0" stroke-width="1"/>
        <circle cx="150" cy="50" r="4" fill="${t.secondHand}" stroke="#c0c0c0" stroke-width="1"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="4" fill="${t.centerCap}" />
    `;
  }
};
export {
  x as rolex_submarinerTheme
};
