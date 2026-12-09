const k = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], w = [
  { val: 60, deg: 0 },
  { val: 400, deg: 54 },
  { val: 300, deg: 72 },
  { val: 240, deg: 90 },
  { val: 200, deg: 108 },
  { val: 180, deg: 120 },
  { val: 160, deg: 135 },
  { val: 140, deg: 154.3 },
  { val: 120, deg: 180 },
  { val: 110, deg: 196.4 },
  { val: 100, deg: 216 },
  { val: 90, deg: 240 },
  { val: 85, deg: 254.1 },
  { val: 80, deg: 270 },
  { val: 75, deg: 288 },
  { val: 70, deg: 308.6 },
  { val: 65, deg: 332.3 }
];
function y(i, t, a, r, l) {
  let f = "";
  for (let n = 0; n < r; n++) {
    const h = n * 360 / r, c = r === 60 ? n % 15 === 0 : n % 5 === 0, p = c ? 5.2 : 3, x = r === 30 && c && n % 10 !== 0 ? l : "#e2e8f0";
    f += `<line x1="${i}" y1="${(t - a + 1.5).toFixed(1)}" x2="${i}" y2="${(t - a + 1.5 + p).toFixed(1)}" stroke="${x}" stroke-width="${c ? "1.15" : "0.65"}" opacity="${c ? "0.95" : "0.65"}" transform="rotate(${h} ${i} ${t})"/>`;
  }
  return f;
}
const $ = {
  name: "chronograph_panda",
  description: "Bi-compax Panda racing chronometer with silver-white sunburst dial, black ceramic tachymeter bezel, twin obsidian sub-dials, and live date window",
  defaultColors: {
    face: "#edf0f3",
    dialBorder: "#16181d",
    hourTicks: "#1e293b",
    minuteTicks: "#334155",
    numbers: "#111827",
    hourHand: "#1f2937",
    minuteHand: "#334155",
    secondHand: "#dc2626",
    accent: "#dc2626",
    centerCap: "#e2e8f0",
    subdialBg: "#0e1014"
  },
  renderDial(i, t, a) {
    let r = "";
    for (const e of w) {
      const o = (e.deg - 90) * (Math.PI / 180), s = 150 + 136.2 * Math.cos(o), d = 150 + 136.2 * Math.sin(o) + 2.2;
      r += `<circle cx="150" cy="21" r="1.1" fill="#f8fafc" transform="rotate(${e.deg} 150 150)"/>`, r += `<text x="${s.toFixed(1)}" y="${d.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.2" font-weight="700" fill="#f8fafc">${e.val}</text>`;
    }
    let l = "";
    if (i.showTicks !== !1)
      for (let e = 0; e < 120; e++) {
        const o = e * 3;
        e % 10 === 0 ? l += `<line x1="150" y1="27" x2="150" y2="33" stroke="${t.hourTicks}" stroke-width="1.6" transform="rotate(${o} 150 150)"/>` : e % 2 === 0 ? l += `<line x1="150" y1="27" x2="150" y2="31.5" stroke="${t.minuteTicks}" stroke-width="0.95" transform="rotate(${o} 150 150)"/>` : l += `<line x1="150" y1="27" x2="150" y2="29.8" stroke="${t.minuteTicks}" stroke-width="0.55" opacity="0.7" transform="rotate(${o} 150 150)"/>`;
      }
    let f = "";
    for (let e = 0; e < 12; e++) {
      const o = e * 30, s = e === 0, d = e === 3 || e === 6 || e === 9;
      if (s)
        f += `
          <g transform="rotate(0 150 150)">
            <rect x="145.6" y="34" width="3.7" height="12.5" rx="0.8" fill="url(#chronograph_panda_steel_marker)" stroke="${t.hourTicks}" stroke-width="0.55"/>
            <rect x="150.7" y="34" width="3.7" height="12.5" rx="0.8" fill="url(#chronograph_panda_steel_marker)" stroke="${t.hourTicks}" stroke-width="0.55"/>
            <rect x="146.7" y="35.6" width="1.5" height="9.2" rx="0.4" fill="#f8fafc"/>
            <rect x="151.8" y="35.6" width="1.5" height="9.2" rx="0.4" fill="#f8fafc"/>
          </g>
        `;
      else {
        const g = d ? 8.5 : 11.5;
        f += `
          <g transform="rotate(${o} 150 150)">
            <rect x="147.8" y="34" width="4.4" height="${g}" rx="0.9" fill="url(#chronograph_panda_steel_marker)" stroke="${t.hourTicks}" stroke-width="0.55"/>
            <rect x="149" y="35.4" width="2" height="${g - 2.8}" rx="0.4" fill="#f8fafc"/>
          </g>
        `;
      }
    }
    let n = "";
    if (i.showNumbers !== !1) {
      const e = i.showNumbers === "roman";
      for (let o = 0; o < 12; o++) {
        const s = (o * 30 - 90) * (Math.PI / 180), d = 150 + 95 * Math.cos(s), g = 150 + 95 * Math.sin(s) + 3.2, u = e ? k[o] : String(o === 0 ? 12 : o);
        n += `<text x="${d.toFixed(1)}" y="${g.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${e ? "8.2" : "9.2"}" font-weight="800" fill="${t.numbers}">${u}</text>`;
      }
    }
    let h = "", c = "";
    for (let e = 6; e <= 23; e += 3.2)
      h += `<circle cx="100" cy="150" r="${e}" fill="none" stroke="#334155" stroke-width="0.45" opacity="0.48"/>`, c += `<circle cx="200" cy="150" r="${e}" fill="none" stroke="#334155" stroke-width="0.45" opacity="0.48"/>`;
    let p = "";
    for (let e = 0; e < 48; e++) {
      const o = e * 7.5, s = e % 2 === 0 ? "0.11" : "0.04";
      p += `<polygon points="150,150 144,24 156,24" fill="#ffffff" opacity="${s}" transform="rotate(${o} 150 150)"/>`;
    }
    const x = a.date ?? 12, m = i.label || "BI-COMPAX PANDA CHRONOMETER";
    return `
      <defs>
        <clipPath id="chronograph_panda_dial_clip">
          <circle cx="150" cy="150" r="124"/>
        </clipPath>
        <path id="chronograph_panda_tachy_arc" d="M 173 16.5 A 135.5 135.5 0 0 1 243 51"/>
        <filter id="chronograph_panda_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.8" flood-color="#000000" flood-opacity="0.45"/>
        </filter>
        <linearGradient id="chronograph_panda_steel_case" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="30%" stop-color="#94a3b8"/>
          <stop offset="65%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="chronograph_panda_ceramic_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#272a33"/>
          <stop offset="50%" stop-color="#0d0f13"/>
          <stop offset="100%" stop-color="#1f232b"/>
        </linearGradient>
        <linearGradient id="chronograph_panda_steel_marker" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="50%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <radialGradient id="chronograph_panda_dial_sheen" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42"/>
          <stop offset="72%" stop-color="#cbd5e1" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#475569" stop-opacity="0.28"/>
        </radialGradient>
      </defs>

      <!-- Steel Outer Case & Matte-Black Ceramic Tachymeter Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#chronograph_panda_steel_case)" stroke="#1e293b" stroke-width="1"/>
      <circle cx="150" cy="150" r="144.5" fill="url(#chronograph_panda_ceramic_bezel)" stroke="${t.dialBorder}" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="127" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <g class="tachymeter-scale">
        ${r}
        <text font-family="'JetBrains Mono', monospace" font-size="6.1" font-weight="800" fill="#e2e8f0" letter-spacing="1.1">
          <textPath href="#chronograph_panda_tachy_arc" startOffset="50%" text-anchor="middle">TACHYMETER</textPath>
        </text>
      </g>

      <!-- Clipped Silver-White Sunburst Panda Dial -->
      <g clip-path="url(#chronograph_panda_dial_clip)">
        <rect x="24" y="24" width="252" height="252" fill="${t.face}"/>
        ${p}
        <rect x="24" y="24" width="252" height="252" fill="url(#chronograph_panda_dial_sheen)"/>

        <!-- Outer Minute Track Circle -->
        <circle cx="150" cy="150" r="117" fill="none" stroke="${t.minuteTicks}" stroke-width="0.6" opacity="0.45"/>

        <!-- Upper Chronometer Inscription -->
        <text x="150" y="83" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.6" font-weight="800" fill="${t.numbers}" letter-spacing="1.8">AUTOMATIC</text>
        <text x="150" y="92" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.4" font-weight="700" fill="${t.accent}" letter-spacing="1.1">CHRONOMETER</text>

        <!-- 9 o'clock Recessed Matte-Obsidian Running Seconds Sub-Dial -->
        <g>
          <circle cx="100" cy="150" r="28.2" fill="url(#chronograph_panda_steel_case)"/>
          <circle cx="100" cy="150" r="26.5" fill="${t.subdialBg || "#0e1014"}" stroke="#000000" stroke-width="0.9"/>
          ${h}
          ${y(100, 150, 26, 60, t.accent)}
          <text x="100" y="133.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="#f8fafc">60</text>
          <text x="117" y="152" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="700" fill="#cbd5e1">15</text>
          <text x="100" y="170.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="#f8fafc">30</text>
          <text x="83" y="152" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="700" fill="#cbd5e1">45</text>
        </g>

        <!-- 3 o'clock Recessed Matte-Obsidian 30-Minute Counter Sub-Dial -->
        <g>
          <circle cx="200" cy="150" r="28.2" fill="url(#chronograph_panda_steel_case)"/>
          <circle cx="200" cy="150" r="26.5" fill="${t.subdialBg || "#0e1014"}" stroke="#000000" stroke-width="0.9"/>
          ${c}
          ${y(200, 150, 26, 30, t.accent)}
          <text x="200" y="133.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="#f8fafc">30</text>
          <text x="216.5" y="160.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="#cbd5e1">10</text>
          <text x="183.5" y="160.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="#cbd5e1">20</text>
        </g>

        <!-- Lower Signature Label -->
        <text x="150" y="189" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="${t.numbers}" letter-spacing="0.8">${m}</text>

        <!-- Live Bevelled Date Window at 6 o'clock -->
        <g>
          <rect x="136.5" y="199" width="27" height="21" rx="2.5" fill="url(#chronograph_panda_steel_case)" stroke="#334155" stroke-width="0.7"/>
          <rect x="139" y="201.5" width="22" height="16" rx="1.2" fill="#f8fafc" stroke="#64748b" stroke-width="0.6"/>
          <text x="150" y="213" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10.2" font-weight="800" fill="#0f172a">${x}</text>
        </g>
      </g>

      <!-- Dial Edge, Precision Ticks, Faceted Batons & Numerals -->
      <circle cx="150" cy="150" r="124" fill="none" stroke="${t.dialBorder}" stroke-width="1"/>
      <g class="ticks">${l}</g>
      <g class="markers">${f}</g>
      <g class="numerals">${n}</g>
    `;
  },
  renderHands(i, t, a) {
    const r = i.showSeconds !== !1, l = (a.minutes % 30 + a.seconds / 60) * 12;
    return `
      <!-- Live 9 o'clock Small Seconds Sub-Dial Hand -->
      <g class="subdial-hand-left" transform="rotate(${a.secondAngle} 100 150)">
        <polygon points="100,127 98.7,151 100,156 101.3,151" fill="#f8fafc" stroke="#0f172a" stroke-width="0.35"/>
        <circle cx="100" cy="150" r="2.6" fill="#cbd5e1" stroke="#0f172a" stroke-width="0.5"/>
      </g>

      <!-- Live 3 o'clock 30-Minute Counter Sub-Dial Hand -->
      <g class="subdial-hand-right" transform="rotate(${l.toFixed(2)} 200 150)">
        <polygon points="200,127 198.7,151 200,156 201.3,151" fill="${t.accent}" stroke="#0f172a" stroke-width="0.35"/>
        <circle cx="200" cy="150" r="2.6" fill="#cbd5e1" stroke="#0f172a" stroke-width="0.5"/>
      </g>

      <!-- Faceted Baton Hour Hand with Lume Inlay & Crimson Tip -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#chronograph_panda_shadow)">
        <polygon points="146.8,76 150,70 153.2,76 153.6,158 146.4,158" fill="${t.hourHand}" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="150,70 153.2,76 153.6,158 150,158" fill="#000000" opacity="0.22"/>
        <rect x="148.9" y="83" width="2.2" height="54" rx="0.8" fill="#f8fafc"/>
        <polygon points="147.8,76 150,70 152.2,76" fill="${t.accent}"/>
      </g>

      <!-- Faceted Baton Minute Hand with Lume Inlay & Crimson Tip -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#chronograph_panda_shadow)">
        <polygon points="147.4,40 150,33 152.6,40 153,160 147,160" fill="${t.minuteHand}" stroke="#0f172a" stroke-width="0.6"/>
        <polygon points="150,33 152.6,40 153,160 150,160" fill="#000000" opacity="0.22"/>
        <rect x="149" y="47" width="2" height="88" rx="0.7" fill="#f8fafc"/>
        <polygon points="148.1,40 150,33 151.9,40" fill="${t.accent}"/>
      </g>

      ${r ? `
      <!-- Crimson-Tip Central Chronograph Sweep Seconds Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)" filter="url(#chronograph_panda_shadow)">
        <line x1="150" y1="30" x2="150" y2="176" stroke="${t.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,24 147.2,35 152.8,35" fill="${t.secondHand}"/>
        <ellipse cx="150" cy="176" rx="3" ry="5.5" fill="${t.secondHand}"/>
      </g>
      ` : ""}

      <!-- Polished Steel Center Pinion Cap -->
      <circle cx="150" cy="150" r="6" fill="${t.centerCap}" stroke="#0f172a" stroke-width="0.8"/>
      <circle cx="150" cy="150" r="2.5" fill="#475569"/>
    `;
  }
};
export {
  $ as chronograph_pandaTheme
};
