const k = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], $ = {
  name: "chichen_itza",
  description: "Mayan El Castillo stepped pyramid at Chichen Itza framed by Yucatán emerald jungle, stone solar calendar bezel, and jade-inlaid hands",
  defaultColors: {
    face: "#0d3b3e",
    dialBorder: "#eab308",
    hourTicks: "#facc15",
    minuteTicks: "#a7f3d0",
    numbers: "#fefce8",
    hourHand: "#fef9c3",
    minuteHand: "#fde047",
    secondHand: "#10b981",
    accent: "#eab308",
    centerCap: "#10b981",
    subdialBg: "#062628"
  },
  renderDial(a, i, s) {
    let l = "";
    if (a.showTicks !== !1)
      for (let e = 0; e < 60; e++) {
        const t = e * 6;
        e % 5 === 0 ? l += `
            <g transform="rotate(${t} 150 150)">
              <polygon points="150,26 146.5,14 153.5,14" fill="${i.hourTicks}" stroke="#14291d" stroke-width="0.6"/>
              ${e % 15 === 0 ? `<circle cx="150" cy="19" r="2.2" fill="${i.secondHand}" stroke="#fef9c3" stroke-width="0.6"/>` : ""}
            </g>
          ` : l += `<line x1="150" y1="17" x2="150" y2="23" stroke="${i.minuteTicks}" stroke-width="0.9" opacity="0.7" transform="rotate(${t} 150 150)"/>`;
      }
    let d = "";
    if (a.showNumbers !== !1) {
      const e = a.showNumbers === "roman";
      for (let t = 0; t < 12; t++) {
        const o = (t * 30 - 90) * (Math.PI / 180), r = 150 + 114 * Math.cos(o), c = 150 + 114 * Math.sin(o) + 3.8, y = e ? k[t] : String(t === 0 ? 12 : t);
        d += `<text x="${r.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${e ? "9.5" : "10.5"}" font-weight="800" fill="${i.numbers}" stroke="#062628" stroke-width="1.2" paint-order="stroke">${y}</text>`;
      }
    }
    let n = "";
    for (let e = 0; e < 9; e++) {
      const t = 186 - e * 9.5, o = t + 9.2, r = 58 - e * 4.5, c = 24 - e * 1.8;
      n += `
        <polygon
          points="${150 - r},${t} ${150 + r},${t} ${150 + r + 2.2},${o} ${150 - r - 2.2},${o}"
          fill="url(#chichen_stone_front)" stroke="#6e6045" stroke-width="0.55"
        />
      `, n += `
        <polygon
          points="${150 + r},${t} ${150 + r + c},${t - 3} ${150 + r + c + 2},${o - 2.5} ${150 + r + 2.2},${o}"
          fill="url(#chichen_stone_side)" stroke="#4f4430" stroke-width="0.5"
        />
      `, n += `<line x1="${150 - r + 2}" y1="${t + 2.5}" x2="${150 + r - 2}" y2="${t + 2.5}" stroke="#8f7e5e" stroke-width="0.6" opacity="0.6"/>`;
    }
    let f = "";
    for (let e = 0; e < 22; e++) {
      const t = 192 - e * 4.2, o = 13.5 - e * 0.28;
      f += `<line x1="${150 - o}" y1="${t}" x2="${150 + o}" y2="${t}" stroke="#594d36" stroke-width="0.7" opacity="0.85"/>`;
    }
    let h = "";
    for (let e = 0; e < 7; e++) {
      const t = 178 - e * 11, o = 132 + e * 0.9;
      h += `<polygon points="${o},${t} ${o + 4.5},${t - 4} ${o},${t - 8}" fill="#fef08a" opacity="0.85"/>`;
    }
    const p = a.label || "CHICHEN ITZA · EL CASTILLO";
    return `
      <defs>
        <clipPath id="chichen_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="chichen_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="chichen_calendar_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#eab308"/>
          <stop offset="35%" stop-color="#854d0e"/>
          <stop offset="70%" stop-color="#14532d"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>
        <linearGradient id="chichen_sky_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a4a5e"/>
          <stop offset="55%" stop-color="#14859e"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>
        <linearGradient id="chichen_stone_front" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f2ead3"/>
          <stop offset="55%" stop-color="#dfd2b4"/>
          <stop offset="100%" stop-color="#bfb08d"/>
        </linearGradient>
        <linearGradient id="chichen_stone_side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#9e8e6e"/>
          <stop offset="100%" stop-color="#695c43"/>
        </linearGradient>
        <linearGradient id="chichen_plaza_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#166534"/>
          <stop offset="50%" stop-color="#14532d"/>
          <stop offset="100%" stop-color="#052e16"/>
        </linearGradient>
      </defs>

      <!-- Carved Mesoamerican Solar Calendar Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#chichen_calendar_bezel)" stroke="#052e16" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="142" fill="${i.face}" stroke="${i.dialBorder}" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="127" fill="none" stroke="${i.dialBorder}" stroke-width="1"/>

      <!-- Stepped Clipped Yucatán Sanctuary Scene -->
      <g clip-path="url(#chichen_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#chichen_sky_grad)"/>
        <!-- Subtle theme faceColor customization wash -->
        <rect x="20" y="20" width="260" height="260" fill="${i.face}" opacity="0.22"/>

        <!-- Radiant Mayan Zenith Sun Behind Summit -->
        <circle cx="150" cy="64" r="32" fill="#fde047" opacity="0.2"/>
        <circle cx="150" cy="64" r="18" fill="#fef9c3" opacity="0.45"/>

        <!-- Emerald Yucatán Jungle Tree Canopy Left & Right -->
        <path d="M 20 156 Q 48 136 74 150 Q 94 142 110 162 L 110 205 L 20 205 Z" fill="#064e3b"/>
        <path d="M 190 162 Q 214 140 242 152 Q 262 140 280 156 L 280 205 L 190 205 Z" fill="#064e3b"/>
        <path d="M 20 168 Q 52 150 86 168 L 86 205 L 20 205 Z" fill="#15803d" opacity="0.8"/>
        <path d="M 212 168 Q 248 150 280 168 L 280 205 L 212 205 Z" fill="#15803d" opacity="0.8"/>

        <!-- Great Plaza Turf -->
        <rect x="20" y="192" width="260" height="88" fill="url(#chichen_plaza_grad)"/>
        <polygon points="84,195 216,195 234,205 66,205" fill="#a89977" opacity="0.4"/>

        <!-- 9 Stepped Pyramid Terraces -->
        ${n}

        <!-- Summit Temple of Kukulcán -->
        <rect x="132" y="86" width="36" height="15" fill="#e6dac0" stroke="#594d36" stroke-width="0.7"/>
        <polygon points="168,86 177,84 177,99 168,101" fill="#8f7e5e" stroke="#4f4430" stroke-width="0.6"/>
        <rect x="130" y="84" width="40" height="3.2" fill="#d4c4a1" stroke="#594d36" stroke-width="0.5"/>
        <!-- Temple Triple Sanctuary Portal -->
        <rect x="139" y="92" width="22" height="9" fill="#1f1a12"/>
        <rect x="145" y="92" width="2.5" height="9" fill="#d4c4a1"/>
        <rect x="152.5" y="92" width="2.5" height="9" fill="#d4c4a1"/>

        <!-- Steep Central Staircase + Left & Right Sloped Balustrades (Alfardas) -->
        <polygon points="141,100 159,100 168,195 132,195" fill="#cdc0a2" stroke="#594d36" stroke-width="0.7"/>
        <polygon points="138,100 142,100 133,195 127,195" fill="#9c8d6e" stroke="#4f4430" stroke-width="0.6"/>
        <polygon points="158,100 162,100 173,195 167,195" fill="#f2ead3" stroke="#594d36" stroke-width="0.6"/>
        ${f}
        ${h}

        <!-- Carved Kukulcán Feathered Serpent Heads at Base of Stairway -->
        <rect x="124" y="190" width="9" height="8" rx="1.5" fill="#d6c8a8" stroke="#4f4430" stroke-width="0.7"/>
        <circle cx="127.5" cy="193" r="1.1" fill="#10b981"/>
        <rect x="167" y="190" width="9" height="8" rx="1.5" fill="#d6c8a8" stroke="#4f4430" stroke-width="0.7"/>
        <circle cx="172.5" cy="193" r="1.1" fill="#10b981"/>
      </g>

      <!-- Calendar Ticks & Numerals -->
      <circle cx="150" cy="150" r="126" fill="none" stroke="${i.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${l}</g>
      <g class="numerals">${d}</g>

      <!-- Carved Obsidian Label Plaque -->
      <rect x="86" y="218" width="128" height="15" rx="7.5" fill="#052e16" fill-opacity="0.88" stroke="${i.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.3" font-weight="700" fill="#fef9c3" letter-spacing="1.2">${p}</text>
    `;
  },
  renderHands(a, i, s) {
    const l = a.showSeconds !== !1;
    return `
      <!-- Stepped Mesoamerican Temple Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${s.hourAngle} 150 150)" filter="url(#chichen_shadow)">
        <polygon points="150,76 144,104 146,112 143,144 157,144 154,112 156,104" fill="${i.hourHand}" stroke="#14532d" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${i.secondHand}" stroke-width="1.5"/>
      </g>

      <!-- Jade-Spine Obsidian Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${s.minuteAngle} 150 150)" filter="url(#chichen_shadow)">
        <polygon points="150,40 146.5,146 150,154 153.5,146" fill="${i.minuteHand}" stroke="#14532d" stroke-width="0.9"/>
        <polygon points="150,52 148.6,138 151.4,138" fill="${i.secondHand}" opacity="0.85"/>
      </g>

      ${l ? `
      <!-- Quetzal Feather Second Hand -->
      <g class="hand second-hand" transform="rotate(${s.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="28" stroke="${i.secondHand}" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="150,166 146.5,176 150,183 153.5,176" fill="${i.accent}" stroke="#052e16" stroke-width="0.6"/>
        <circle cx="150" cy="30" r="2.2" fill="${i.accent}"/>
      </g>
      ` : ""}

      <!-- Jade Sunstone Center Medallion -->
      <circle cx="150" cy="150" r="7" fill="#062628" stroke="${i.accent}" stroke-width="2"/>
      <circle cx="150" cy="150" r="3" fill="${i.centerCap}"/>
    `;
  }
};
export {
  $ as chichen_itzaTheme
};
