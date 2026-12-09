const h = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], y = {
  name: "samurai_dojo",
  description: "Kurosawa crimson bamboo dojo clock with sumi-e blood moon, shoji lattice screen silhouettes, crossed forged katana rack, iron tsuba bezel, and blade hands",
  defaultColors: {
    face: "#1c0a0d",
    dialBorder: "#dc2626",
    hourTicks: "#f8fafc",
    minuteTicks: "#fca5a5",
    numbers: "#fef2f2",
    hourHand: "#f8fafc",
    minuteHand: "#cbd5e1",
    secondHand: "#ef4444",
    accent: "#dc2626",
    centerCap: "#d4af37",
    subdialBg: "#120608"
  },
  renderDial(i, e, a) {
    let r = "";
    if (i.showTicks !== !1)
      for (let o = 0; o < 60; o++) {
        const t = o * 6;
        o % 5 === 0 ? r += `<rect x="148.6" y="14.5" width="2.8" height="8" fill="${e.hourTicks}" transform="rotate(${t} 150 150)"/>` : r += `<line x1="150" y1="16.5" x2="150" y2="20.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.55" transform="rotate(${t} 150 150)"/>`;
      }
    let s = "";
    if (i.showNumbers !== !1) {
      const o = i.showNumbers === "roman";
      for (let t = 0; t < 12; t++) {
        const l = (t * 30 - 90) * (Math.PI / 180), c = 150 + 114 * Math.cos(l), d = 150 + 114 * Math.sin(l) + 3.6, f = o ? h[t] : String(t === 0 ? 12 : t);
        s += `<text x="${c.toFixed(1)}" y="${d.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${o ? "9.5" : "10.5"}" font-weight="bold" fill="${e.numbers}" stroke="#0f0406" stroke-width="1" paint-order="stroke">${f}</text>`;
      }
    }
    const n = i.label || "BUSHIDO · DOJO";
    return `
      <defs>
        <clipPath id="samurai_dojo_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="samurai_dojo_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="samurai_dojo_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#44403c"/>
          <stop offset="50%" stop-color="#1c1917"/>
          <stop offset="100%" stop-color="#0c0a09"/>
        </linearGradient>
        <linearGradient id="samurai_dojo_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#450a0a"/>
          <stop offset="50%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#dc2626"/>
        </linearGradient>
      </defs>

      <!-- Matte Iron Tsuba Sword-Guard Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#samurai_dojo_bezel)" stroke="#090304" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#samurai_dojo_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#samurai_dojo_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.28"/>

        <!-- Giant Crimson Sumi-e Moon Disc -->
        <circle cx="150" cy="126" r="56" fill="#fef2f2" opacity="0.18"/>
        <circle cx="150" cy="126" r="46" fill="#ef4444" opacity="0.45"/>

        <!-- Swaying Black Bamboo Silhouettes Flanking Left & Right -->
        <g stroke="#0c0a09" stroke-linecap="round">
          <line x1="62" y1="240" x2="72" y2="38" stroke-width="4"/>
          <line x1="78" y1="240" x2="84" y2="52" stroke-width="2.5"/>
          <line x1="238" y1="240" x2="228" y2="42" stroke-width="4"/>
          <line x1="222" y1="240" x2="216" y2="62" stroke-width="2.5"/>
        </g>

        <!-- Lower Dojo Shoji Lattice Floor & Katana Stand -->
        <rect x="20" y="182" width="260" height="98" fill="#0c0a09"/>
        <line x1="20" y1="182" x2="280" y2="182" stroke="#991b1b" stroke-width="1.6"/>

        <!-- Crossed Forged Katana Blades Behind Center -->
        <g transform="translate(150, 146)">
          <g transform="rotate(34)">
            <rect x="-1.8" y="-44" width="3.6" height="62" fill="#e2e8f0" stroke="#0c0a09" stroke-width="0.6"/>
            <rect x="-6" y="18" width="12" height="3" fill="#d4af37"/>
            <rect x="-2" y="21" width="4" height="14" fill="#1c1917"/>
          </g>
          <g transform="rotate(-34)">
            <rect x="-1.8" y="-44" width="3.6" height="62" fill="#e2e8f0" stroke="#0c0a09" stroke-width="0.6"/>
            <rect x="-6" y="18" width="12" height="3" fill="#d4af37"/>
            <rect x="-2" y="21" width="4" height="14" fill="#1c1917"/>
          </g>
        </g>

        <!-- Glowing Red Dojo Paper Lantern on Left Beam -->
        <g transform="translate(88, 92)">
          <ellipse cx="0" cy="0" rx="7" ry="10" fill="#ef4444" stroke="#0c0a09" stroke-width="0.8"/>
          <line x1="-6.5" y1="-3" x2="6.5" y2="-3" stroke="#0c0a09" stroke-width="0.6"/>
          <line x1="-6.5" y1="3" x2="6.5" y2="3" stroke="#0c0a09" stroke-width="0.6"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${r}</g>
      <g class="numerals">${s}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#0c0a09" fill-opacity="0.92" stroke="${e.accent}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef2f2" letter-spacing="1.1">${n}</text>
    `;
  },
  renderHands(i, e, a) {
    const r = i.showSeconds !== !1;
    return `
      <!-- Forged Wakizashi Short-Katana Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#samurai_dojo_shadow)">
        <polygon points="150,74 146,144 150,153 154,144" fill="${e.hourHand}" stroke="#0c0a09" stroke-width="0.9"/>
        <rect x="144" y="138" width="12" height="2.8" fill="#d4af37"/>
      </g>

      <!-- Honed Odachi Katana Minute Blade -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#samurai_dojo_shadow)">
        <polygon points="150,38 147,146 150,154 153,146" fill="${e.minuteHand}" stroke="#0c0a09" stroke-width="0.9"/>
      </g>

      ${r ? `
      <!-- Crimson Silk Tassel Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${e.accent}" stroke="#fef2f2" stroke-width="0.7"/>
      </g>
      ` : ""}

      <!-- Golden Clan Crest Tsuba Hub -->
      <circle cx="150" cy="150" r="7" fill="#0c0a09" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${e.secondHand}"/>
    `;
  }
};
export {
  y as samurai_dojoTheme
};
