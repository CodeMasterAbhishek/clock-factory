const f = {
  name: "russia",
  description: "Russia watch with white, blue, and red tricolor clipped strictly inside dial bounds, and Golden Double-Headed Eagle emblem",
  defaultColors: {
    face: "#ffffff",
    dialBorder: "#d52b1e",
    hourTicks: "#0039a6",
    minuteTicks: "#d4af37",
    numbers: "#0039a6",
    hourHand: "#d4af37",
    minuteHand: "#d4af37",
    secondHand: "#d52b1e",
    accent: "#d4af37",
    centerCap: "#d4af37",
    subdialBg: "#f8fafc"
  },
  renderDial(t, e, i) {
    const a = `
      <g clip-path="url(#russia-clip)">
        <rect x="0" y="0" width="300" height="100" fill="#ffffff"/>
        <rect x="0" y="100" width="300" height="100" fill="#0039a6"/>
        <rect x="0" y="200" width="300" height="100" fill="#d52b1e"/>
        <circle cx="150" cy="150" r="55" fill="none" stroke="#d4af37" stroke-width="2"/>
        <!-- Golden Double-Headed Eagle Silhouette at Center -->
        <g transform="translate(150, 150) scale(1.1)" filter="url(#drop-shadow)">
          <polygon points="0,-22 8,-10 18,-14 12,0 22,8 8,12 12,24 0,16 -12,24 -8,12 -22,8 -12,0 -18,-14 -8,-10" fill="#d4af37" stroke="#0039a6" stroke-width="0.8"/>
          <circle cx="0" cy="0" r="4" fill="#d52b1e"/>
        </g>
      </g>
    `;
    let l = "";
    for (let r = 0; r < 60; r++) {
      const s = r * 6;
      r % 5 === 0 ? l += `<rect x="146.5" y="18" width="7" height="16" rx="2" fill="#d4af37" stroke="#0039a6" stroke-width="1" transform="rotate(${s} 150 150)"/>` : t.showTicks !== !1 && (l += `<line x1="150" y1="20" x2="150" y2="26" stroke="#0039a6" stroke-width="1.8" transform="rotate(${s} 150 150)"/>`);
    }
    const o = t.label || "RUSSIA · MOSCOW";
    return `
      
      <defs>
        <clipPath id="russia_dial_clip">
          <circle cx="150" cy="150" r="145"/>
        </clipPath>
        <filter id="hand_shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.5"/>
        </filter>
        <clipPath id="russia-clip">
          <circle cx="150" cy="150" r="139"/>
        </clipPath>
      </defs>

      <circle cx="150" cy="150" r="147" fill="#d52b1e" stroke="#d4af37" stroke-width="4.5"/>
      <circle cx="150" cy="150" r="139" fill="${e.face}"/>

      ${a}

      <g class="ticks">${l}</g>

      <text x="150" y="80" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" fill="#0039a6" stroke="#ffffff" stroke-width="0.6" letter-spacing="2.5">РОССИЯ</text>
      <text x="150" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#d52b1e" stroke="#ffffff" stroke-width="0.5" letter-spacing="1.5">${o}</text>
    `;
  },
  renderHands(t, e, i) {
    const a = t.showSeconds !== !1;
    return `
      <g class="hand hour-hand" transform="rotate(${i.hourAngle} 150 150)">
        <polygon points="144,70 156,70 152,154 148,154" fill="${e.hourHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="76" x2="150" y2="145" stroke="#0039a6" stroke-width="2"/>
      </g>
      
      <g class="hand minute-hand" transform="rotate(${i.minuteAngle} 150 150)">
        <polygon points="145,38 155,38 152,155 148,155" fill="${e.minuteHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="44" x2="150" y2="145" stroke="#0039a6" stroke-width="2"/>
      </g>
      
      ${a ? `
      <g class="hand second-hand" transform="rotate(${i.secondAngle} 150 150)">
        <line x1="150" y1="18" x2="150" y2="182" stroke="${e.secondHand}" stroke-width="2.5"/>
        <circle cx="150" cy="55" r="5" fill="#d4af37" stroke="#0039a6" stroke-width="1.2"/>
      </g>
      ` : ""}
      
      <circle cx="150" cy="150" r="7.5" fill="#0039a6" stroke="#d4af37" stroke-width="2.5"/>
      <circle cx="150" cy="150" r="3.5" fill="#d4af37"/>
    
    `;
  }
};
export {
  f as russiaTheme
};
