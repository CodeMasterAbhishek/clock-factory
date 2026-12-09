const c = {
  name: "pokemon",
  description: "Split red-and-white sphere tribute watch with central button hub and electric lightning bolt second hand",
  defaultColors: {
    face: "#ffffff",
    dialBorder: "#222222",
    hourTicks: "#ffffff",
    minuteTicks: "#ffde00",
    numbers: "#ffffff",
    hourHand: "#222222",
    minuteHand: "#222222",
    secondHand: "#ffde00",
    accent: "#ffde00",
    centerCap: "#ffffff",
    subdialBg: "#222222"
  },
  renderDial(t, e, f) {
    const n = `
      <path d="M 10,150 A 140,140 0 0,1 290,150 Z" fill="#ee1515"/>
      <path d="M 290,150 A 140,140 0 0,1 10,150 Z" fill="#ffffff"/>
      <!-- Middle Horizontal Black Band -->
      <rect x="10" y="141" width="280" height="18" fill="#222222"/>
      <!-- Outer Pokéball Release Button Ring -->
      <circle cx="150" cy="150" r="32" fill="#222222"/>
      <circle cx="150" cy="150" r="22" fill="#ffffff" stroke="#222222" stroke-width="3"/>
    `;
    let i = "";
    for (let o = 0; o < 60; o++) {
      const l = o * 6, a = o % 5 === 0, s = l < 90 || l > 270 ? "#ffffff" : "#222222";
      a ? i += `<circle cx="150" cy="24" r="3" fill="#ffde00" stroke="#222222" stroke-width="1" transform="rotate(${l} 150 150)"/>` : t.showTicks !== !1 && (i += `<line x1="150" y1="20" x2="150" y2="25" stroke="${s}" stroke-width="1.5" transform="rotate(${l} 150 150)"/>`);
    }
    const r = t.label || "ELECTRIC · CAPTURE EDITION";
    return `
      
      <!-- Pokéball Split Dial Face -->
      <circle cx="150" cy="150" r="147" fill="#222222" stroke="#ffde00" stroke-width="4.5"/>
      
      <!-- Pokéball Split graphics -->
      ${n}

      <!-- Main Dial Ticks -->
      <g class="ticks">${i}</g>

      <!-- High-Visibility Inscriptions -->
      <text x="150" y="80" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" fill="#ffffff" stroke="#222222" stroke-width="0.8" letter-spacing="3">VOLT SPHERE</text>
      <text x="150" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#222222" letter-spacing="1.5">${r}</text>
    `;
  },
  renderHands(t, e, f) {
    const n = t.showSeconds !== !1;
    return `
      <!-- Hour Hand (Charcoal Black Pointer) -->
      <g class="hand hour-hand" transform="rotate(${f.hourAngle} 150 150)">
        <polygon points="144,70 156,70 152,154 148,154" fill="${e.hourHand}" stroke="#ffffff" stroke-width="1.2" filter="url(#drop-shadow)"/>
      </g>
      
      <!-- Minute Hand (Charcoal Black Pointer) -->
      <g class="hand minute-hand" transform="rotate(${f.minuteAngle} 150 150)">
        <polygon points="145,38 155,38 152,155 148,155" fill="${e.minuteHand}" stroke="#ffffff" stroke-width="1.2" filter="url(#drop-shadow)"/>
      </g>
      
      ${n ? `
      <!-- Pikachu Yellow Lightning Bolt Second Hand -->
      <g class="hand second-hand" transform="rotate(${f.secondAngle} 150 150)">
        <polygon points="150,18 154,50 148,50 152,80 147,80 153,180 147,180" fill="${e.secondHand}" stroke="#222222" stroke-width="0.8"/>
      </g>
      ` : ""}
      
      <!-- Center Button Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#ffffff" stroke="#222222" stroke-width="2.5"/>
      <circle cx="150" cy="150" r="3.5" fill="#222222"/>
    
    `;
  }
};
export {
  c as pokemonTheme
};
