const l = {
  name: "sweden",
  description: "Sweden Scandinavian watch with vibrant blue dial, Nordic yellow cross band, and clean Swedish minimalist styling",
  defaultColors: {
    face: "#006aa7",
    dialBorder: "#fecc00",
    hourTicks: "#fecc00",
    minuteTicks: "#ffffff",
    numbers: "#ffffff",
    hourHand: "#fecc00",
    minuteHand: "#fecc00",
    secondHand: "#ffffff",
    accent: "#fecc00",
    centerCap: "#fecc00",
    subdialBg: "#004f7c"
  },
  renderDial(t, e, i) {
    const r = `
      <g opacity="0.3">
        <rect x="100" y="20" width="30" height="260" fill="#fecc00"/>
        <rect x="20" y="135" width="260" height="30" fill="#fecc00"/>
      </g>
    `;
    let n = "";
    for (let c = 0; c < 60; c++) {
      const s = c * 6;
      c % 5 === 0 ? n += `<rect x="147.5" y="20" width="5" height="14" rx="1.5" fill="#fecc00" stroke="#006aa7" stroke-width="0.8" transform="rotate(${s} 150 150)"/>` : t.showTicks !== !1 && (n += `<line x1="150" y1="20" x2="150" y2="26" stroke="#ffffff" stroke-width="1.5" transform="rotate(${s} 150 150)"/>`);
    }
    const a = t.label || "SWEDEN · EUROPE/STOCKHOLM";
    return `
      
      <!-- Swedish Blue Bezel & Yellow Outer Rim -->
      <circle cx="150" cy="150" r="147" fill="#006aa7" stroke="#fecc00" stroke-width="4.5"/>
      <circle cx="150" cy="150" r="140" fill="${e.face}"/>

      <!-- Nordic Cross Graphic -->
      <g class="nordic-cross">${r}</g>

      <!-- Main Dial Ticks -->
      <g class="ticks">${n}</g>

      <!-- High-Visibility Inscriptions -->
      <text x="150" y="80" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="11.5" font-weight="900" fill="#fecc00" stroke="#006aa7" stroke-width="0.5" letter-spacing="2.5">SVERIGE · SCANDINAVIA</text>
      <text x="150" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#ffffff" letter-spacing="1.5">${a}</text>
    `;
  },
  renderHands(t, e, i) {
    const r = t.showSeconds !== !1;
    return `
      <!-- Hour Hand (Swedish Yellow Pointer) -->
      <g class="hand hour-hand" transform="rotate(${i.hourAngle} 150 150)">
        <polygon points="145,72 155,72 152,154 148,154" fill="${e.hourHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="78" x2="150" y2="145" stroke="#006aa7" stroke-width="2"/>
      </g>
      
      <!-- Minute Hand (Swedish Yellow Pointer) -->
      <g class="hand minute-hand" transform="rotate(${i.minuteAngle} 150 150)">
        <polygon points="145.5,38 154.5,38 152,155 148,155" fill="${e.minuteHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="44" x2="150" y2="145" stroke="#006aa7" stroke-width="2"/>
      </g>
      
      ${r ? `
      <!-- Pure White Second Hand -->
      <g class="hand second-hand" transform="rotate(${i.secondAngle} 150 150)">
        <line x1="150" y1="18" x2="150" y2="182" stroke="${e.secondHand}" stroke-width="2.2"/>
        <circle cx="150" cy="55" r="5" fill="#fecc00" stroke="#006aa7" stroke-width="1.2"/>
      </g>
      ` : ""}
      
      <!-- Center Hub -->
      <circle cx="150" cy="150" r="7.5" fill="#006aa7" stroke="#fecc00" stroke-width="2.5"/>
      <circle cx="150" cy="150" r="3.5" fill="#fecc00"/>
    
    `;
  }
};
export {
  l as swedenTheme
};
