const h = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], x = {
  name: "tarot_arcana",
  description: "Rogue deckbuilder tarot tabletop clock with midnight star-velvet cloth, gilded ivory arcana card XXI, radiant moon/sun runes, and gilded-dagger hands",
  defaultColors: {
    face: "#160d2c",
    dialBorder: "#d4af37",
    hourTicks: "#fef08a",
    minuteTicks: "#c084fc",
    numbers: "#fef3c7",
    hourHand: "#fef9c3",
    minuteHand: "#e9d5ff",
    secondHand: "#f59e0b",
    accent: "#d4af37",
    centerCap: "#a855f7",
    subdialBg: "#241547"
  },
  renderDial(a, e, o) {
    let i = "";
    if (a.showTicks !== !1)
      for (let r = 0; r < 60; r++) {
        const t = r * 6;
        r % 5 === 0 ? i += `<polygon points="150,25 147.8,14.5 152.2,14.5" fill="${e.hourTicks}" transform="rotate(${t} 150 150)"/>` : i += `<circle cx="150" cy="19" r="0.85" fill="${e.minuteTicks}" opacity="0.65" transform="rotate(${t} 150 150)"/>`;
      }
    let l = "";
    if (a.showNumbers !== !1) {
      const r = a.showNumbers === "arabic";
      for (let t = 0; t < 12; t++) {
        const n = (t * 30 - 90) * (Math.PI / 180), s = 150 + 114 * Math.cos(n), d = 150 + 114 * Math.sin(n) + 3.8, f = r ? String(t === 0 ? 12 : t) : h[t];
        l += `<text x="${s.toFixed(1)}" y="${d.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${r ? "10.5" : "9.5"}" font-weight="bold" fill="${e.numbers}" stroke="#0d071b" stroke-width="1" paint-order="stroke">${f}</text>`;
      }
    }
    const c = a.label || "XXI · ARCANA FOIL";
    return `
      <defs>
        <clipPath id="tarot_arcana_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="tarot_arcana_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="tarot_arcana_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="tarot_arcana_brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="45%" stop-color="#a16207"/>
          <stop offset="100%" stop-color="#d4af37"/>
        </linearGradient>
        <linearGradient id="tarot_arcana_card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="55%" stop-color="#fef3c7"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>
      </defs>

      <!-- Antique Foil Brass Card-Table Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#tarot_arcana_brass)" stroke="#0d071b" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#tarot_arcana_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>

        <!-- Celestial Constellation Lines on Velvet Cloth -->
        <g stroke="#a855f7" stroke-width="0.6" opacity="0.45">
          <line x1="62" y1="84" x2="94" y2="112"/>
          <line x1="94" y1="112" x2="72" y2="164"/>
          <line x1="238" y1="88" x2="206" y2="122"/>
          <line x1="206" y1="122" x2="226" y2="178"/>
        </g>

        <!-- Shadowed Under-Card Deck Card -->
        <g transform="translate(150, 146) rotate(-10)">
          <rect x="-44" y="-66" width="88" height="132" rx="6" fill="#2e1065" stroke="#d4af37" stroke-width="1.2"/>
        </g>

        <!-- Hero Tilted Gilded Ivory Foil Tarot Arcana Card -->
        <g transform="translate(150, 146) rotate(4)">
          <rect x="-44" y="-66" width="88" height="132" rx="6" fill="url(#tarot_arcana_card)" stroke="#92400e" stroke-width="1.5"/>
          <rect x="-38" y="-60" width="76" height="120" rx="3" fill="none" stroke="#b45309" stroke-width="1"/>
          <!-- Inner Arcana Circle & Crescent Moon -->
          <circle cx="0" cy="-4" r="24" fill="#31105f" stroke="#d4af37" stroke-width="1.3"/>
          <path d="M 4 -16 A 12 12 0 1 0 4 8 A 9 9 0 1 1 4 -16 Z" fill="#fef08a" filter="url(#tarot_arcana_glow)"/>
          <!-- Corner Stars -->
          <circle cx="-30" cy="-50" r="2" fill="#92400e"/>
          <circle cx="30" cy="-50" r="2" fill="#92400e"/>
          <circle cx="-30" cy="48" r="2" fill="#92400e"/>
          <circle cx="30" cy="48" r="2" fill="#92400e"/>
          <text x="0" y="-47" text-anchor="middle" font-family="'Times New Roman', serif" font-size="8" font-weight="bold" fill="#78350f">XXI</text>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${l}</g>

      <rect x="86" y="218" width="128" height="14" rx="7" fill="#160d2c" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1">${c}</text>
    `;
  },
  renderHands(a, e, o) {
    const i = a.showSeconds !== !1;
    return `
      <!-- Gilded Ritual Dagger Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${o.hourAngle} 150 150)" filter="url(#tarot_arcana_shadow)">
        <polygon points="150,74 144.8,144 150,153 155.2,144" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${e.centerCap}" stroke-width="1.3"/>
      </g>

      <!-- Celestial Foil Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${o.minuteAngle} 150 150)" filter="url(#tarot_arcana_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${i ? `
      <!-- Golden Foil Star-Wand Second Hand -->
      <g class="hand second-hand" transform="rotate(${o.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${e.centerCap}" stroke="#fef3c7" stroke-width="0.7"/>
      </g>
      ` : ""}

      <!-- Amethyst Mystic Gem Hub -->
      <circle cx="150" cy="150" r="7" fill="#2e1065" stroke="${e.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.centerCap}"/>
    `;
  }
};
export {
  x as tarot_arcanaTheme
};
