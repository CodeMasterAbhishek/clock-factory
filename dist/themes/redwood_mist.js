const h = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function c(o, e, s, i, n) {
  const p = n ? "url(#redwood_mist_bark_fg)" : "url(#redwood_mist_bark_bg)", r = n ? "#240c06" : "none";
  let d = "";
  if (n) {
    const f = [-0.58, -0.22, 0.16, 0.52];
    for (let t = 0; t < f.length; t++) {
      const l = o + f[t] * e, x = t % 2 === 0 ? "#240b05" : "#b85c38", y = t % 2 === 0 ? "0.68" : "0.45";
      d += `<line x1="${l.toFixed(1)}" y1="${s}" x2="${(l + f[t] * 1.6).toFixed(1)}" y2="${i}" stroke="${x}" stroke-width="${t % 2 === 0 ? "1.3" : "0.9"}" opacity="${y}"/>`;
    }
  }
  const a = n ? e * 0.34 : e * 0.16;
  return `
    <g opacity="${n ? "1" : "0.68"}">
      <path d="M ${(o - e * 0.84).toFixed(1)} ${s} L ${(o + e * 0.84).toFixed(1)} ${s} L ${(o + e).toFixed(1)} ${(i - 24).toFixed(1)} Q ${(o + e + a * 0.4).toFixed(1)} ${(i - 6).toFixed(1)} ${(o + e + a).toFixed(1)} ${i} L ${(o - e - a).toFixed(1)} ${i} Q ${(o - e - a * 0.4).toFixed(1)} ${(i - 6).toFixed(1)} ${(o - e).toFixed(1)} ${(i - 24).toFixed(1)} Z"
            fill="${p}" stroke="${r}" stroke-width="0.6"/>
      ${d}
    </g>
  `;
}
function $(o, e, s, i, n, p) {
  let r = "";
  for (let a = 1; a <= 9; a++) {
    const f = a / 10, t = -f * s, l = (1 - f * 0.65) * 9.5;
    r += `
      <path d="M 0 ${t.toFixed(1)} Q ${(-l * 0.55).toFixed(1)} ${(t - 2.6).toFixed(1)} ${(-l).toFixed(1)} ${(t - 1.2).toFixed(1)} Q ${(-l * 0.5).toFixed(1)} ${(t + 1.2).toFixed(1)} 0 ${t.toFixed(1)} Z" fill="${n}"/>
      <path d="M 0 ${t.toFixed(1)} Q ${(l * 0.55).toFixed(1)} ${(t - 2.6).toFixed(1)} ${l.toFixed(1)} ${(t - 1.2).toFixed(1)} Q ${(l * 0.5).toFixed(1)} ${(t + 1.2).toFixed(1)} 0 ${t.toFixed(1)} Z" fill="${a % 2 === 0 ? p : n}"/>
    `;
  }
  return `
    <g transform="translate(${o}, ${e}) rotate(${i})">
      <path d="M 0 0 Q 2 ${(-s * 0.5).toFixed(1)} 0 ${(-s).toFixed(1)}" fill="none" stroke="${p}" stroke-width="1.2" stroke-linecap="round"/>
      ${r}
    </g>
  `;
}
const w = {
  name: "redwood_mist",
  description: "Ancient Redwood Cathedral watch with towering fluted cinnamon-bark trunks ascending into morning fog, golden god-rays, sword-fern fronds, bronze woodland bezel with leaf markers, and carved cedar-needle hands",
  defaultColors: {
    face: "#162619",
    dialBorder: "#cd8c52",
    hourTicks: "#a3e635",
    minuteTicks: "#d6b384",
    numbers: "#fef3c7",
    hourHand: "#fde68a",
    minuteHand: "#fef3c7",
    secondHand: "#ea580c",
    accent: "#84cc16",
    centerCap: "#cd8c52",
    subdialBg: "#0f1a11"
  },
  renderDial(o, e, s) {
    let i = "";
    if (o.showTicks !== !1)
      for (let r = 0; r < 60; r++) {
        const d = r * 6;
        r % 5 === 0 ? i += `
            <g transform="rotate(${d} 150 150)">
              <path d="M 150 128.5 C 147.6 132 147.6 136 150 139.2 C 152.4 136 152.4 132 150 128.5 Z"
                    fill="${r % 15 === 0 ? e.accent : e.hourTicks}" stroke="#162619" stroke-width="0.5"/>
            </g>
          ` : i += `<line x1="150" y1="132" x2="150" y2="136.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.8" transform="rotate(${d} 150 150)"/>`;
      }
    let n = "";
    if (o.showNumbers !== !1) {
      const r = o.showNumbers === "arabic";
      for (let d = 0; d < 12; d++) {
        const a = (d * 30 - 90) * (Math.PI / 180), f = 150 + 112 * Math.cos(a), t = 150 + 112 * Math.sin(a) + 3.6, l = r ? String(d === 0 ? 12 : d) : h[d];
        n += `<text x="${f.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-size="${r ? "10.5" : "9.4"}" font-weight="700" fill="${e.numbers}" stroke="#0e1911" stroke-width="1.6" paint-order="stroke">${l}</text>`;
      }
    }
    const p = o.label || "REDWOOD CATHEDRAL";
    return `
      <defs>
        <clipPath id="redwood_mist_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="redwood_mist_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#0a120c" flood-opacity="0.72"/>
        </filter>
        <filter id="redwood_mist_fog_blur" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.5"/>
        </filter>
        <linearGradient id="redwood_mist_bronze_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3c995"/>
          <stop offset="35%" stop-color="#a16236"/>
          <stop offset="70%" stop-color="#4a2815"/>
          <stop offset="100%" stop-color="#d2945e"/>
        </linearGradient>
        <linearGradient id="redwood_mist_canopy_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#13251a"/>
          <stop offset="32%" stop-color="#354f3d"/>
          <stop offset="68%" stop-color="#768d75"/>
          <stop offset="100%" stop-color="#1c2f21"/>
        </linearGradient>
        <linearGradient id="redwood_mist_godray" x1="0" y1="0" x2="0.45" y2="1">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.38"/>
          <stop offset="60%" stop-color="#fde047" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#84cc16" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="redwood_mist_bark_fg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2e1109"/>
          <stop offset="32%" stop-color="#7c331d"/>
          <stop offset="62%" stop-color="#a24829"/>
          <stop offset="100%" stop-color="#36140b"/>
        </linearGradient>
        <linearGradient id="redwood_mist_bark_bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2d3b31"/>
          <stop offset="55%" stop-color="#48574a"/>
          <stop offset="100%" stop-color="#263229"/>
        </linearGradient>
      </defs>

      <!-- Warm Bronze Woodland Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#redwood_mist_bronze_bezel)" stroke="#2e160a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142.5" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <!-- Clipped Ancient Redwood Cathedral Scene -->
      <g clip-path="url(#redwood_mist_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#redwood_mist_canopy_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Distant Misty Redwood Trunks (y=20..240) -->
        ${c(82, 5.5, 20, 236, !1)}
        ${c(124, 6.2, 20, 236, !1)}
        ${c(162, 5.8, 20, 236, !1)}
        ${c(188, 4.8, 20, 236, !1)}
        ${c(222, 6.4, 20, 236, !1)}

        <!-- Atmospheric Canopy Fog Layers (y=20..120) -->
        <ellipse cx="150" cy="48" rx="115" ry="26" fill="#d9e5d6" opacity="0.26" filter="url(#redwood_mist_fog_blur)"/>
        <ellipse cx="148" cy="108" rx="120" ry="18" fill="#cbd8c7" opacity="0.24" filter="url(#redwood_mist_fog_blur)"/>

        <!-- Diagonal Golden Morning God-Rays Slicing Through Mist -->
        <polygon points="48,22 76,22 158,238 118,238" fill="url(#redwood_mist_godray)"/>
        <polygon points="94,22 128,22 222,238 176,238" fill="url(#redwood_mist_godray)"/>
        <polygon points="142,22 162,22 254,224 230,224" fill="url(#redwood_mist_godray)"/>

        <!-- Towering Foreground Fluted Cinnamon-Bark Redwood Trunks (y=20..260) -->
        ${c(50, 12.5, 20, 260, !0)}
        ${c(98, 9.2, 20, 255, !0)}
        ${c(204, 10.2, 20, 255, !0)}
        ${c(252, 13, 20, 260, !0)}

        <!-- Mid-Height Fog Bank Weaving Behind Ferns -->
        <ellipse cx="150" cy="184" rx="118" ry="16" fill="#e2ece0" opacity="0.22" filter="url(#redwood_mist_fog_blur)"/>

        <!-- Mossy Forest Floor & Fallen Redwood Nurse Log -->
        <path d="M 15 224 Q 84 208 150 220 Q 218 230 285 214 L 285 280 L 15 280 Z" fill="#172c1a"/>
        <path d="M 15 234 Q 108 220 198 232 Q 248 238 285 228 L 285 280 L 15 280 Z" fill="#0d1a10"/>
        <path d="M 88 226 Q 148 219 208 225" stroke="#4d7c0f" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.65"/>

        <!-- Lush Cascading Sword-Fern Fronds -->
        ${$(58, 240, 56, -24, "#3f6212", e.accent)}
        ${$(76, 242, 48, 12, "#4d7c0f", "#a3e635")}
        ${$(112, 244, 38, -14, "#365314", "#65a30d")}
        ${$(190, 244, 40, 16, "#365314", "#65a30d")}
        ${$(226, 242, 50, -10, "#4d7c0f", "#a3e635")}
        ${$(244, 240, 58, 26, "#3f6212", e.accent)}

        <!-- Subtle Woodland Vignette -->
        <circle cx="150" cy="150" r="118" fill="none" stroke="#09120b" stroke-width="14" opacity="0.35"/>
      </g>

      <circle cx="150" cy="150" r="126.5" fill="none" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${n}</g>

      <!-- Cathedral Timber Plaque -->
      <rect x="87" y="216" width="126" height="15" rx="7.5" fill="#101d13" fill-opacity="0.88" stroke="${e.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="226.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.1" font-weight="700" fill="#fef3c7" letter-spacing="1.1">${p}</text>
    `;
  },
  renderHands(o, e, s) {
    const i = o.showSeconds !== !1;
    return `
      <!-- Carved Cedar-Needle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${s.hourAngle} 150 150)" filter="url(#redwood_mist_shadow)">
        <path d="M 150 74 C 145.5 92 144.8 118 147.2 148 L 152.8 148 C 155.2 118 154.5 92 150 74 Z" fill="${e.hourHand}" stroke="#4a2815" stroke-width="0.9"/>
        <path d="M 150 84 L 148 114 L 150 124 L 152 114 Z" fill="${e.accent}" opacity="0.85"/>
      </g>

      <!-- Carved Cedar-Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${s.minuteAngle} 150 150)" filter="url(#redwood_mist_shadow)">
        <polygon points="150,38 146.5,146 150,152 153.5,146" fill="${e.minuteHand}" stroke="#4a2815" stroke-width="0.8"/>
        <line x1="150" y1="48" x2="150" y2="138" stroke="${e.accent}" stroke-width="1.2"/>
      </g>

      ${i ? `
      <!-- Copper-Amber Resin Second Needle -->
      <g class="hand second-hand" transform="rotate(${s.secondAngle} 150 150)">
        <line x1="150" y1="181" x2="150" y2="28" stroke="${e.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 150 167 L 147.2 182 L 150 179 L 152.8 182 Z" fill="${e.secondHand}"/>
        <circle cx="150" cy="31" r="2.1" fill="${e.accent}"/>
      </g>
      ` : ""}

      <!-- Bronze Woodland Hub -->
      <circle cx="150" cy="150" r="6.8" fill="#162619" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.7" fill="${e.secondHand}"/>
    `;
  }
};
export {
  w as redwood_mistTheme
};
