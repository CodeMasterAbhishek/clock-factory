const a = {
  name: "cyberpunk2077",
  description: "High-voltage yellow cybernetic HUD tribute watch with target reticle and cyber-skull emblem",
  defaultColors: {
    face: "#fcee09",
    dialBorder: "#0d0e12",
    hourTicks: "#0d0e12",
    minuteTicks: "#00f0ff",
    numbers: "#0d0e12",
    hourHand: "#0d0e12",
    minuteHand: "#0d0e12",
    secondHand: "#ff0055",
    accent: "#00f0ff",
    centerCap: "#0d0e12",
    subdialBg: "#181a20"
  },
  renderDial(t, e, r) {
    const i = `
      <g filter="url(#drop-shadow)">
        <circle cx="150" cy="150" r="65" fill="#0d0e12" stroke="#00f0ff" stroke-width="1.8"/>
        <!-- Cyber Skull Emblem -->
        <g transform="translate(150, 150) scale(0.9)">
          <path d="M -15,-18 L 15,-18 L 22,-4 L 14,16 L -14,16 L -22,-4 Z" fill="#fcee09"/>
          <circle cx="-7" cy="-4" r="4" fill="#0d0e12"/>
          <circle cx="7" cy="-4" r="4" fill="#0d0e12"/>
          <rect x="-8" y="6" width="16" height="4" fill="#0d0e12"/>
        </g>
      </g>
    `;
    let n = "";
    for (let l = 0; l < 60; l++) {
      const o = l * 6;
      l % 5 === 0 ? n += `<rect x="146.5" y="20" width="7" height="14" rx="1" fill="#0d0e12" stroke="#00f0ff" stroke-width="0.8" transform="rotate(${o} 150 150)"/>` : t.showTicks !== !1 && (n += `<line x1="150" y1="20" x2="150" y2="25" stroke="#ff0055" stroke-width="1.5" transform="rotate(${o} 150 150)"/>`);
    }
    const c = t.label || "CHROME · NIGHT RUNNER 2077";
    return `
      
      <!-- Electric Yellow Face & Charcoal Bezel -->
      <circle cx="150" cy="150" r="147" fill="#fcee09" stroke="#0d0e12" stroke-width="5"/>
      <circle cx="150" cy="150" r="140" fill="${e.face}" stroke="#00f0ff" stroke-width="1.2"/>

      <!-- Inner Cyber HUD & Samurai Skull -->
      ${i}

      <!-- Main Dial Ticks -->
      <g class="ticks">${n}</g>

      <!-- High-Visibility Inscriptions -->
      <text x="150" y="80" text-anchor="middle" font-family="'Courier New', monospace" font-size="12" font-weight="900" fill="#0d0e12" stroke="#fcee09" stroke-width="0.5" letter-spacing="2.5">NIGHT RUNNER</text>
      <text x="150" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#0d0e12" letter-spacing="1.5">${c}</text>
    `;
  },
  renderHands(t, e, r) {
    const i = t.showSeconds !== !1;
    return `
      <!-- Hour Hand (Angular Charcoal Pointer) -->
      <g class="hand hour-hand" transform="rotate(${r.hourAngle} 150 150)">
        <polygon points="144,70 156,70 152,154 148,154" fill="${e.hourHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="76" x2="150" y2="145" stroke="#00f0ff" stroke-width="2"/>
      </g>
      
      <!-- Minute Hand (Angular Charcoal Pointer) -->
      <g class="hand minute-hand" transform="rotate(${r.minuteAngle} 150 150)">
        <polygon points="145,38 155,38 152,155 148,155" fill="${e.minuteHand}" filter="url(#drop-shadow)"/>
        <line x1="150" y1="44" x2="150" y2="145" stroke="#00f0ff" stroke-width="2"/>
      </g>
      
      ${i ? `
      <!-- Neon Pink Second Hand -->
      <g class="hand second-hand" transform="rotate(${r.secondAngle} 150 150)">
        <line x1="150" y1="18" x2="150" y2="182" stroke="${e.secondHand}" stroke-width="2.5"/>
        <circle cx="150" cy="55" r="5" fill="#00f0ff" stroke="#0d0e12" stroke-width="1.2"/>
      </g>
      ` : ""}
      
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="7.5" fill="#0d0e12" stroke="#00f0ff" stroke-width="2"/>
      <circle cx="150" cy="150" r="3.5" fill="#fcee09"/>
    
    `;
  }
};
export {
  a as cyberpunk2077Theme
};
