const p = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function f(t, e, r, i) {
  return `
    <g>
      <circle cx="${t}" cy="${e}" r="${r}" fill="url(#pinball_chrome_metal)" stroke="#1e293b" stroke-width="1"/>
      <circle cx="${t}" cy="${e}" r="${r * 0.72}" fill="${i}" stroke="#ffffff" stroke-width="1"/>
      <circle cx="${t}" cy="${e}" r="${r * 0.36}" fill="#fef08a"/>
      <text x="${t}" y="${e + 2.2}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5" font-weight="900" fill="#0f172a">500</text>
    </g>
  `;
}
const m = {
  name: "pinball_chrome",
  description: "Chrome steel bumper pinball machine playfield clock with glowing spring pop-bumpers, plunger lane, flipper bats, chrome pinball, and flipper hands",
  defaultColors: {
    face: "#1e1b4b",
    dialBorder: "#e2e8f0",
    hourTicks: "#facc15",
    minuteTicks: "#cbd5e1",
    numbers: "#ffffff",
    hourHand: "#f8fafc",
    minuteHand: "#fbbf24",
    secondHand: "#ef4444",
    accent: "#ef4444",
    centerCap: "#e2e8f0",
    subdialBg: "#312e81"
  },
  renderDial(t, e, r) {
    let i = "";
    if (t.showTicks !== !1)
      for (let o = 0; o < 60; o++) {
        const l = o * 6;
        o % 5 === 0 ? i += `<circle cx="150" cy="18.5" r="2.2" fill="${e.hourTicks}" stroke="#0f172a" stroke-width="0.6" transform="rotate(${l} 150 150)"/>` : i += `<line x1="150" y1="16.5" x2="150" y2="21" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${l} 150 150)"/>`;
      }
    let a = "";
    if (t.showNumbers !== !1) {
      const o = t.showNumbers === "roman";
      for (let l = 0; l < 12; l++) {
        const n = (l * 30 - 90) * (Math.PI / 180), c = 150 + 114 * Math.cos(n), d = 150 + 114 * Math.sin(n) + 3.6, h = o ? p[l] : String(l === 0 ? 12 : l);
        a += `<text x="${c.toFixed(1)}" y="${d.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${o ? "9.5" : "10.5"}" font-weight="900" fill="${e.numbers}" stroke="#0f172a" stroke-width="1.2" paint-order="stroke">${h}</text>`;
      }
    }
    const s = t.label || "CHROME BALL · TILT!";
    return `
      <defs>
        <clipPath id="pinball_chrome_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="pinball_chrome_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.65"/>
        </filter>
        <linearGradient id="pinball_chrome_metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#cbd5e1"/>
          <stop offset="65%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#f8fafc"/>
        </linearGradient>
        <radialGradient id="pinball_chrome_ball" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#334155"/>
        </radialGradient>
        <linearGradient id="pinball_chrome_playfield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312e81"/>
          <stop offset="50%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>
      </defs>

      <!-- Polished Chrome Arcade Lockbar Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#pinball_chrome_metal)" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#pinball_chrome_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#pinball_chrome_playfield)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.25"/>

        <!-- Neon Playfield Speed Stripes & Rollover Star Lanes -->
        <polygon points="150,48 118,128 182,128" fill="#facc15" opacity="0.16"/>
        <path d="M 52 178 Q 150 112 248 178" fill="none" stroke="url(#pinball_chrome_metal)" stroke-width="4" opacity="0.8"/>

        <!-- 3 Glowing Spring Pop-Bumpers -->
        ${f(124, 98, 15, "#ef4444")}
        ${f(176, 98, 15, "#ef4444")}
        ${f(150, 128, 16, "#f59e0b")}

        <!-- Lower Slingshot Rubber Triangles Flanking Flipper Lane -->
        <polygon points="74,178 96,178 106,204" fill="#ef4444" stroke="#ffffff" stroke-width="1.4"/>
        <polygon points="226,178 204,178 194,204" fill="#ef4444" stroke="#ffffff" stroke-width="1.4"/>

        <!-- Twin Pinball Flipper Bats at Bottom Drain -->
        <g transform="translate(110, 210) rotate(22)">
          <rect x="0" y="-4.5" width="32" height="9" rx="4.5" fill="#facc15" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="4.5" cy="0" r="2.2" fill="#0f172a"/>
        </g>
        <g transform="translate(190, 210) rotate(-22)">
          <rect x="-32" y="-4.5" width="32" height="9" rx="4.5" fill="#facc15" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="-4.5" cy="0" r="2.2" fill="#0f172a"/>
        </g>

        <!-- Right-Side Plunger Lane & Coiled Launch Spring -->
        <rect x="234" y="94" width="12" height="148" fill="#090d16" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M 237 188 L 243 192 L 237 196 L 243 200 L 237 204 L 243 208" stroke="#cbd5e1" stroke-width="1.2" fill="none"/>

        <!-- Gleaming Steel Pinball -->
        <circle cx="164" cy="184" r="6.5" fill="url(#pinball_chrome_ball)" stroke="#0f172a" stroke-width="0.6"/>

        <!-- Diagonal Glass Reflection Sheen -->
        <polygon points="40,40 96,40 40,96" fill="#ffffff" opacity="0.1"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${a}</g>

      <rect x="86" y="226" width="128" height="14" rx="7" fill="#0f172a" fill-opacity="0.9" stroke="${e.hourTicks}" stroke-width="0.8"/>
      <text x="150" y="235.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#ffffff" letter-spacing="1">${s}</text>
    `;
  },
  renderHands(t, e, r) {
    const i = t.showSeconds !== !1;
    return `
      <!-- Flipper-Bat Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${r.hourAngle} 150 150)" filter="url(#pinball_chrome_shadow)">
        <polygon points="150,76 144,144 150,153 156,144" fill="${e.hourHand}" stroke="#0f172a" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="${e.accent}" stroke-width="1.5"/>
      </g>

      <!-- Bumper-Rail Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${r.minuteAngle} 150 150)" filter="url(#pinball_chrome_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#0f172a" stroke-width="0.9"/>
      </g>

      ${i ? `
      <!-- Steel Pinball Second Hand -->
      <g class="hand second-hand" transform="rotate(${r.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4.5" fill="url(#pinball_chrome_ball)" stroke="${e.secondHand}" stroke-width="1"/>
        <circle cx="150" cy="30" r="2.2" fill="${e.hourTicks}"/>
      </g>
      ` : ""}

      <!-- Polished Chrome Bumper Hub -->
      <circle cx="150" cy="150" r="7.2" fill="url(#pinball_chrome_metal)" stroke="${e.accent}" stroke-width="1.8"/>
      <circle cx="150" cy="150" r="2.6" fill="#0f172a"/>
    `;
  }
};
export {
  m as pinball_chromeTheme
};
