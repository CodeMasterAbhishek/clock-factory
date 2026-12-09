const h = {
  name: "Audemars Piguet Royal Oak",
  description: "Octagonal bezel sports watch tribute with hexagonal screws and tapisserie dial",
  defaultColors: {
    face: "#1a1f24",
    // Dark blue/grey
    dialBorder: "#c0c0c0",
    hourTicks: "#ffffff",
    minuteTicks: "#888888",
    numbers: "#ffffff",
    hourHand: "#ffffff",
    minuteHand: "#ffffff",
    secondHand: "#ffffff",
    accent: "#ffffff",
    centerCap: "#c0c0c0"
  },
  renderDial(s, f, c) {
    let o = "";
    for (let t = 30; t < 270; t += 8)
      for (let e = 30; e < 270; e += 8)
        o += `<rect x="${e}" y="${t}" width="6" height="6" fill="#13171b" opacity="0.8"/>`;
    let a = "";
    for (let t = 0; t < 12; t++) {
      const e = t * 30;
      t === 0 ? (a += `<rect x="147" y="42" width="6" height="20" fill="${f.hourTicks}" stroke="#c0c0c0" stroke-width="1" rx="1"/>`, a += `<rect x="140" y="42" width="5" height="20" fill="${f.hourTicks}" stroke="#c0c0c0" stroke-width="1" rx="1"/>`, a += `<rect x="155" y="42" width="5" height="20" fill="${f.hourTicks}" stroke="#c0c0c0" stroke-width="1" rx="1"/>`) : a += `<rect x="147" y="45" width="6" height="15" fill="${f.hourTicks}" stroke="#c0c0c0" stroke-width="1" rx="1" transform="rotate(${e} 150 150)"/>`;
    }
    let l = "";
    for (let t = 0; t < 60; t++) {
      const e = t * 6;
      l += `<line x1="150" y1="38" x2="150" y2="42" stroke="${f.minuteTicks}" stroke-width="1" transform="rotate(${e} 150 150)"/>`;
    }
    let n = "";
    for (let t = 0; t < 8; t++) {
      const e = 22.5 + t * 45, d = (e - 90) * (Math.PI / 180), i = 150 + 130 * Math.cos(d), r = 150 + 130 * Math.sin(d);
      n += `
        <polygon points="${i},${r - 4} ${i + 3.5},${r - 2} ${i + 3.5},${r + 2} ${i},${r + 4} ${i - 3.5},${r + 2} ${i - 3.5},${r - 2}" fill="#e0e0e0" stroke="#888" stroke-width="1" transform="rotate(${e} ${i} ${r})"/>
        <circle cx="${i}" cy="${r}" r="2" fill="#fff"/>
        <line x1="${i - 2}" y1="${r}" x2="${i + 2}" y2="${r}" stroke="#888" stroke-width="1" transform="rotate(${e} ${i} ${r})"/>
      `;
    }
    return `
      <!-- Bezel (Octagon) -->
      <polygon points="90,10 210,10 290,90 290,210 210,290 90,290 10,210 10,90" fill="#d0d0d0" stroke="#909090" stroke-width="2"/>
      <polygon points="95,15 205,15 285,95 285,205 205,285 95,285 15,205 15,95" fill="#e8e8e8"/>
      
      <!-- Screws -->
      ${n}
      
      <!-- Inner Bezel -->
      <circle cx="150" cy="150" r="115" fill="#999999"/>
      
      <!-- Dial -->
      <clipPath id="ro-dial">
        <circle cx="150" cy="150" r="113"/>
      </clipPath>
      <circle cx="150" cy="150" r="113" fill="${f.face}"/>
      
      <!-- Tapisserie pattern -->
      <g clip-path="url(#ro-dial)">
        ${o}
      </g>
      
      <!-- Minute Ticks -->
      <g class="minute-ticks">${l}</g>
      
      <!-- Hour Markers -->
      <g class="hour-markers">${a}</g>
      
      <!-- Date Window at 3 o'clock -->
      <rect x="235" y="140" width="18" height="20" fill="${f.face}" stroke="#c0c0c0" stroke-width="1"/>
      <text x="244" y="154" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="10" fill="#ffffff">${c.date ?? 8}</text>
      
      <!-- Label and Text -->
      <text x="150" y="85" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" letter-spacing="1">RO</text>
      <text x="150" y="98" text-anchor="middle" font-family="'Times New Roman', serif" font-size="7" fill="#ffffff" letter-spacing="0.8">ROYAL OCTAGON</text>
      <text x="150" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#ffffff">AUTOMATIC</text>
      <text x="150" y="215" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" fill="#888888">SWISS MADE</text>
    `;
  },
  renderHands(s, f, c) {
    const o = s.showSeconds !== !1;
    return `
      <!-- Hour Hand (Royal Oak Baton) -->
      <g class="hand hour-hand" transform="rotate(${c.hourAngle} 150 150)">
        <rect x="147" y="85" width="6" height="65" fill="${f.hourHand}" stroke="#c0c0c0" stroke-width="1" rx="3"/>
        <line x1="150" y1="85" x2="150" y2="150" stroke="#888" stroke-width="0.5"/>
      </g>
      
      <!-- Minute Hand (Royal Oak Baton) -->
      <g class="hand minute-hand" transform="rotate(${c.minuteAngle} 150 150)">
        <rect x="147" y="45" width="6" height="105" fill="${f.minuteHand}" stroke="#c0c0c0" stroke-width="1" rx="3"/>
        <line x1="150" y1="45" x2="150" y2="150" stroke="#888" stroke-width="0.5"/>
      </g>
      
      ${o ? `
      <!-- Second Hand -->
      <g class="hand second-hand" transform="rotate(${c.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="40" stroke="#c0c0c0" stroke-width="1"/>
        <circle cx="150" cy="120" r="3" fill="#c0c0c0"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="4" fill="#c0c0c0" />
    `;
  }
};
export {
  h as audemars_piguet_royal_oakTheme
};
