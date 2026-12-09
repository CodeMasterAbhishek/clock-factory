const h = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], p = {
  name: "alchemy_potion",
  description: "Alchemist Apothecary Rack RPG clock with glowing red HP elixir, blue MP mana flask, emerald stamina vial, dried herbs, brass cages, and pipette hands",
  defaultColors: {
    face: "#1b141a",
    dialBorder: "#d97706",
    hourTicks: "#fde68a",
    minuteTicks: "#5eead4",
    numbers: "#fef3c7",
    hourHand: "#fef3c7",
    minuteHand: "#a7f3d0",
    secondHand: "#ef4444",
    accent: "#38bdf8",
    centerCap: "#d97706",
    subdialBg: "#271e26"
  },
  renderDial(r, e, l) {
    let o = "";
    if (r.showTicks !== !1)
      for (let i = 0; i < 60; i++) {
        const t = i * 6;
        i % 5 === 0 ? o += `<circle cx="150" cy="18.5" r="2" fill="${e.hourTicks}" transform="rotate(${t} 150 150)"/>` : o += `<line x1="150" y1="16.5" x2="150" y2="20.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.55" transform="rotate(${t} 150 150)"/>`;
      }
    let a = "";
    if (r.showNumbers !== !1) {
      const i = r.showNumbers === "roman";
      for (let t = 0; t < 12; t++) {
        const c = (t * 30 - 90) * (Math.PI / 180), f = 150 + 114 * Math.cos(c), n = 150 + 114 * Math.sin(c) + 3.8, d = i ? h[t] : String(t === 0 ? 12 : t);
        a += `<text x="${f.toFixed(1)}" y="${n.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="${i ? "9.5" : "10.5"}" font-weight="bold" fill="${e.numbers}" stroke="#120c11" stroke-width="1" paint-order="stroke">${d}</text>`;
      }
    }
    const s = r.label || "ELIXIR · HP + MP";
    return `
      <defs>
        <clipPath id="alchemy_potion_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="alchemy_potion_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="alchemy_potion_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="alchemy_potion_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="40%" stop-color="#065f46"/>
          <stop offset="75%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <radialGradient id="alchemy_potion_hp" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#fca5a5"/>
          <stop offset="50%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </radialGradient>
        <radialGradient id="alchemy_potion_mp" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#7dd3fc"/>
          <stop offset="50%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </radialGradient>
        <radialGradient id="alchemy_potion_stam" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#6ee7b7"/>
          <stop offset="55%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#064e3b"/>
        </radialGradient>
      </defs>

      <!-- Verdigris-Brass Apothecary Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#alchemy_potion_bezel)" stroke="#120c11" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#alchemy_potion_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>

        <!-- Dark Oak Apothecary Shelf Planks -->
        <rect x="42" y="196" width="216" height="10" rx="2" fill="#451a03" stroke="#1f0b02" stroke-width="1"/>
        <rect x="52" y="114" width="196" height="7" rx="2" fill="#3a1604" stroke="#1f0b02" stroke-width="0.9"/>

        <!-- Top Shelf Dried Herbs & Candles -->
        <path d="M 88 114 Q 82 94 74 84 M 88 114 Q 88 92 92 80 M 88 114 Q 96 96 102 88" stroke="#4ade80" stroke-width="1.2" fill="none" opacity="0.65"/>
        <rect x="196" y="88" width="8" height="26" fill="#fef3c7" stroke="#92400e" stroke-width="0.6"/>
        <ellipse cx="200" cy="83" rx="2.5" ry="4.5" fill="#f59e0b" filter="url(#alchemy_potion_glow)"/>

        <!-- Left Vial: Crimson HP Round Potion Flask -->
        <g transform="translate(86, 174)">
          <rect x="-4" y="-32" width="8" height="12" fill="#a8a29e" fill-opacity="0.35" stroke="#e2e8f0" stroke-width="0.9"/>
          <rect x="-5" y="-36" width="10" height="5" rx="1" fill="#92400e" stroke="#451a03" stroke-width="0.6"/>
          <circle cx="0" cy="0" r="20" fill="#e2e8f0" fill-opacity="0.18" stroke="#f8fafc" stroke-width="1.2"/>
          <path d="M -18 2 A 18 18 0 0 0 18 2 Q 0 6 -18 2 Z" fill="url(#alchemy_potion_hp)"/>
          <circle cx="-6" cy="8" r="2" fill="#fecaca" opacity="0.75"/>
          <circle cx="4" cy="11" r="1.4" fill="#fecaca" opacity="0.8"/>
          <path d="M -10 -12 Q -14 -4 -11 6" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
        </g>

        <!-- Center Vial: Azure MP Mana Tall Triangular Flask -->
        <g transform="translate(150, 172)">
          <rect x="-4.5" y="-42" width="9" height="16" fill="#e2e8f0" fill-opacity="0.25" stroke="#f8fafc" stroke-width="0.9"/>
          <rect x="-5.5" y="-46" width="11" height="5" rx="1" fill="#92400e" stroke="#451a03" stroke-width="0.6"/>
          <polygon points="0,-28 -22,22 22,22" fill="#e2e8f0" fill-opacity="0.18" stroke="#f8fafc" stroke-width="1.2"/>
          <polygon points="-11,-2 -20,20 20,20 11,-2" fill="url(#alchemy_potion_mp)"/>
          <circle cx="-3" cy="12" r="2" fill="#bae6fd" opacity="0.8"/>
          <circle cx="5" cy="7" r="1.3" fill="#bae6fd" opacity="0.8"/>
        </g>

        <!-- Right Vial: Emerald Stamina Elixir -->
        <g transform="translate(212, 174)">
          <rect x="-3.5" y="-30" width="7" height="12" fill="#e2e8f0" fill-opacity="0.25" stroke="#f8fafc" stroke-width="0.9"/>
          <rect x="-4.5" y="-34" width="9" height="4.5" rx="1" fill="#92400e" stroke="#451a03" stroke-width="0.6"/>
          <rect x="-13" y="-18" width="26" height="38" rx="6" fill="#e2e8f0" fill-opacity="0.18" stroke="#f8fafc" stroke-width="1.2"/>
          <rect x="-11" y="-2" width="22" height="20" rx="4" fill="url(#alchemy_potion_stam)"/>
          <line x1="-8" y1="-12" x2="-8" y2="12" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
        </g>

        <!-- Floating Magic Potion Sparkles -->
        <circle cx="116" cy="94" r="1.4" fill="#fde047"/>
        <circle cx="182" cy="104" r="1.5" fill="#38bdf8"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${o}</g>
      <g class="numerals">${a}</g>

      <rect x="86" y="216" width="128" height="14" rx="7" fill="#1b141a" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="225.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fef3c7" letter-spacing="1.1">${s}</text>
    `;
  },
  renderHands(r, e, l) {
    const o = r.showSeconds !== !1;
    return `
      <!-- Brass Stirring Rod Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${l.hourAngle} 150 150)" filter="url(#alchemy_potion_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <circle cx="150" cy="108" r="2.2" fill="${e.accent}"/>
      </g>

      <!-- Alchemist Glass Pipette Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${l.minuteAngle} 150 150)" filter="url(#alchemy_potion_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${o ? `
      <!-- Crimson Elixir Dropper Second Hand -->
      <g class="hand second-hand" transform="rotate(${l.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4.2" fill="${e.secondHand}" stroke="#fef3c7" stroke-width="0.8"/>
        <circle cx="150" cy="30" r="2.1" fill="${e.accent}"/>
      </g>
      ` : ""}

      <!-- Brass Flask Stopper Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#271e26" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.accent}"/>
    `;
  }
};
export {
  p as alchemy_potionTheme
};
