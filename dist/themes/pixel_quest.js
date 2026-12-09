const b = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function w(i, t, e) {
  return `
    <g>
      <rect x="${i + e * 2}" y="${t}" width="${e * 5}" height="${e}" fill="#ffffff"/>
      <rect x="${i + e}" y="${t + e}" width="${e * 7}" height="${e}" fill="#ffffff"/>
      <rect x="${i}" y="${t + e * 2}" width="${e * 9}" height="${e}" fill="#f8fafc"/>
      <rect x="${i + e}" y="${t + e * 3}" width="${e * 7}" height="${e}" fill="#bae6fd"/>
    </g>
  `;
}
function y(i, t, e) {
  return `
    <g>
      <rect x="${i - e * 0.5}" y="${t - e * 3}" width="${e}" height="${e * 3}" fill="#78350f"/>
      <rect x="${i - e * 2.5}" y="${t - e * 5}" width="${e * 5}" height="${e * 2}" fill="#15803d"/>
      <rect x="${i - e * 2}" y="${t - e * 7}" width="${e * 4}" height="${e * 2}" fill="#16a34a"/>
      <rect x="${i - e * 1.5}" y="${t - e * 9}" width="${e * 3}" height="${e * 2}" fill="#22c55e"/>
      <rect x="${i - e * 0.5}" y="${t - e * 10}" width="${e}" height="${e}" fill="#4ade80"/>
    </g>
  `;
}
function g(i, t, e) {
  const a = [
    [-2.5, -2, "#18181b"],
    [-1.5, -2, "#18181b"],
    [0.5, -2, "#18181b"],
    [1.5, -2, "#18181b"],
    [-3.5, -1, "#18181b"],
    [-2.5, -1, "#ef4444"],
    [-1.5, -1, "#fca5a5"],
    [-0.5, -1, "#18181b"],
    [0.5, -1, "#ef4444"],
    [1.5, -1, "#ef4444"],
    [2.5, -1, "#18181b"],
    [-3.5, 0, "#18181b"],
    [-2.5, 0, "#ffffff"],
    [-1.5, 0, "#ef4444"],
    [-0.5, 0, "#ef4444"],
    [0.5, 0, "#ef4444"],
    [1.5, 0, "#dc2626"],
    [2.5, 0, "#18181b"],
    [-2.5, 1, "#18181b"],
    [-1.5, 1, "#ef4444"],
    [-0.5, 1, "#ef4444"],
    [0.5, 1, "#dc2626"],
    [1.5, 1, "#18181b"],
    [-1.5, 2, "#18181b"],
    [-0.5, 2, "#dc2626"],
    [0.5, 2, "#18181b"],
    [-0.5, 3, "#18181b"]
  ];
  let f = `<circle cx="${i}" cy="${t + e * 0.4}" r="${e * 4.5}" fill="#ef4444" opacity="0.22"/>`;
  for (const [c, s, d] of a)
    f += `<rect x="${(i + c * e).toFixed(1)}" y="${(t + s * e).toFixed(1)}" width="${e + 0.15}" height="${e + 0.15}" fill="${d}"/>`;
  return `<g>${f}</g>`;
}
function n(i, t, e, a, f, c) {
  let s = "";
  for (let d = 0; d < a; d++) {
    const l = d % 2 === 0 ? 0 : f * 0.5;
    for (let h = 0; h < e; h++) {
      const r = i + h * f + l;
      if (r + f <= i + e * f + 1) {
        const o = (d + h) % 3 === 0 ? "#cbd5e1" : (d + h) % 2 === 0 ? "#94a3b8" : "#64748b";
        s += `<rect x="${r.toFixed(1)}" y="${(t + d * c).toFixed(1)}" width="${(f - 0.8).toFixed(1)}" height="${(c - 0.8).toFixed(1)}" fill="${o}"/>`;
      }
    }
  }
  return s;
}
const u = {
  name: "pixel_quest",
  description: "8-Bit Castle Quest retro RPG dungeon & overworld scene with sunlit pixel castle towers, emerald hillside, wooden treasure chest, heart containers, and cartridge bezel",
  defaultColors: {
    face: "#1d4ed8",
    dialBorder: "#9ca3af",
    hourTicks: "#fde047",
    minuteTicks: "#cbd5e1",
    numbers: "#f8fafc",
    hourHand: "#e2e8f0",
    minuteHand: "#cbd5e1",
    secondHand: "#38bdf8",
    accent: "#ef4444",
    centerCap: "#fbbf24",
    subdialBg: "#0f172a"
  },
  renderDial(i, t, e) {
    let a = "";
    for (let l = 0; l < 16; l++) {
      const h = l * 22.5;
      l % 4 !== 0 && (a += `<rect x="147.5" y="2.5" width="5" height="4" fill="#4b5563" stroke="#1f2937" stroke-width="0.6" transform="rotate(${h} 150 150)"/>`);
    }
    let f = "";
    for (const l of [45, 135, 225, 315]) {
      const h = l * Math.PI / 180, r = (150 + 139 * Math.cos(h)).toFixed(1), o = (150 + 139 * Math.sin(h)).toFixed(1);
      f += `
        <g>
          <circle cx="${r}" cy="${o}" r="3.4" fill="#6b7280" stroke="#1f2937" stroke-width="0.9"/>
          <line x1="${Number(r) - 1.8}" y1="${o}" x2="${Number(r) + 1.8}" y2="${o}" stroke="#1f2937" stroke-width="1"/>
          <line x1="${r}" y1="${Number(o) - 1.8}" x2="${r}" y2="${Number(o) + 1.8}" stroke="#1f2937" stroke-width="1"/>
        </g>
      `;
    }
    let c = "";
    if (i.showTicks !== !1)
      for (let l = 0; l < 60; l++) {
        const h = l * 6;
        if (l % 5 === 0) {
          const r = l % 15 === 0;
          c += `<rect x="${r ? "147.8" : "148.3"}" y="25.5" width="${r ? "4.4" : "3.4"}" height="${r ? "6.5" : "5"}" fill="${t.hourTicks}" stroke="#0f172a" stroke-width="0.6" transform="rotate(${h} 150 150)"/>`, r && (c += `<rect x="149" y="27.2" width="2" height="2.4" fill="${t.accent}" transform="rotate(${h} 150 150)"/>`);
        } else
          c += `<rect x="149" y="26.5" width="2" height="2.5" fill="${t.minuteTicks}" opacity="0.85" transform="rotate(${h} 150 150)"/>`;
      }
    let s = "";
    if (i.showNumbers !== !1) {
      const l = i.showNumbers === "roman";
      for (let h = 0; h < 12; h++) {
        const r = (h * 30 - 90) * (Math.PI / 180), o = 150 + 111 * Math.cos(r), x = 150 + 111 * Math.sin(r) + 3.6, $ = l ? b[h] : String(h === 0 ? 12 : h);
        s += `<text x="${o.toFixed(1)}" y="${x.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${l ? "9" : "10.5"}" font-weight="800" fill="${t.numbers}" stroke="#0f172a" stroke-width="2.2" paint-order="stroke">${$}</text>`;
      }
    }
    const d = i.label || "8-BIT CASTLE QUEST";
    return `
      <defs>
        <clipPath id="pixel_quest_dial_clip">
          <circle cx="150" cy="150" r="126"/>
        </clipPath>
        <filter id="pixel_quest_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.5" flood-color="#09090b" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="pixel_quest_bezel_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e5e7eb"/>
          <stop offset="35%" stop-color="#9ca3af"/>
          <stop offset="70%" stop-color="#6b7280"/>
          <stop offset="100%" stop-color="#a1a1aa"/>
        </linearGradient>
        <linearGradient id="pixel_quest_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="45%" stop-color="#2563eb"/>
          <stop offset="82%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>

      <!-- Retro Grey Bevelled Game Cartridge Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#pixel_quest_bezel_grad)" stroke="#1f2937" stroke-width="2"/>
      <circle cx="150" cy="150" r="142" fill="none" stroke="#d4d4d8" stroke-width="1.2" opacity="0.65"/>
      ${a}
      ${f}
      <circle cx="150" cy="150" r="133" fill="${t.face}" stroke="${t.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="127" fill="#0f172a" stroke="#18181b" stroke-width="2"/>

      <!-- Clipped 8-Bit Overworld & Castle Scene -->
      <g clip-path="url(#pixel_quest_dial_clip)">
        <!-- Retro Sky Gradient + Face Color Tint -->
        <rect x="24" y="24" width="252" height="252" fill="url(#pixel_quest_sky)"/>
        <rect x="24" y="24" width="252" height="252" fill="${t.face}" opacity="0.22"/>

        <!-- Pixel Sun & 8-Bit Twinkling Stars -->
        <g>
          <rect x="68" y="60" width="16" height="16" fill="#fde047"/>
          <rect x="72" y="56" width="8" height="24" fill="#fde047"/>
          <rect x="64" y="64" width="24" height="8" fill="#fde047"/>
          <rect x="70" y="62" width="12" height="12" fill="#fef08a"/>
        </g>
        <rect x="114" y="48" width="3" height="3" fill="#fef08a"/>
        <rect x="184" y="52" width="3" height="3" fill="#ffffff"/>
        <rect x="218" y="64" width="3" height="3" fill="#fef08a"/>

        <!-- Stepped Distant Pixel Mountains -->
        <polygon points="24,156 54,122 86,156" fill="#312e81"/>
        <polygon points="62,156 96,118 130,156" fill="#3730a3"/>
        <polygon points="172,156 208,116 244,156" fill="#312e81"/>
        <polygon points="214,156 248,124 278,156" fill="#3730a3"/>

        <!-- Original Stepped Pixel Clouds -->
        ${w(56, 82, 3.2)}
        ${w(196, 72, 3.4)}

        <!-- Sunlit Pixel Castle Keep & Towers -->
        <g>
          <!-- Connecting Brick Parapet Wall -->
          <rect x="112" y="124" width="76" height="32" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          ${n(113, 125, 9, 6, 8.2, 5.2)}
          <!-- Parapet Battlements -->
          <rect x="116" y="119" width="7" height="5" fill="#cbd5e1"/>
          <rect x="128" y="119" width="7" height="5" fill="#cbd5e1"/>
          <rect x="165" y="119" width="7" height="5" fill="#cbd5e1"/>
          <rect x="177" y="119" width="7" height="5" fill="#cbd5e1"/>

          <!-- Left Watchtower -->
          <rect x="92" y="104" width="22" height="52" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          ${n(93, 105, 3, 9, 6.8, 5.5)}
          <rect x="90" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="100" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="110" y="99" width="6" height="5" fill="#94a3b8"/>
          <rect x="101" y="114" width="4" height="8" fill="#fbbf24"/>
          <rect x="102" y="88" width="2" height="11" fill="#1e293b"/>
          <rect x="104" y="88" width="9" height="5" fill="${t.accent}"/>

          <!-- Right Watchtower -->
          <rect x="186" y="104" width="22" height="52" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          ${n(187, 105, 3, 9, 6.8, 5.5)}
          <rect x="184" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="194" y="99" width="6" height="5" fill="#e2e8f0"/>
          <rect x="204" y="99" width="6" height="5" fill="#94a3b8"/>
          <rect x="195" y="114" width="4" height="8" fill="#fbbf24"/>
          <rect x="196" y="88" width="2" height="11" fill="#1e293b"/>
          <rect x="198" y="88" width="9" height="5" fill="${t.accent}"/>

          <!-- Central Grand Keep Tower -->
          <rect x="132" y="88" width="36" height="68" fill="#334155" stroke="#1e293b" stroke-width="1"/>
          ${n(133, 89, 5, 11, 6.8, 5.8)}
          <rect x="130" y="82" width="7" height="6" fill="#e2e8f0"/>
          <rect x="141" y="82" width="7" height="6" fill="#e2e8f0"/>
          <rect x="152" y="82" width="7" height="6" fill="#cbd5e1"/>
          <rect x="163" y="82" width="7" height="6" fill="#94a3b8"/>
          <rect x="149" y="67" width="2" height="15" fill="#1e293b"/>
          <rect x="151" y="67" width="12" height="6" fill="${t.accent}"/>
          <rect x="151" y="73" width="8" height="2" fill="#fde047"/>
          <rect x="142" y="100" width="5" height="9" fill="#fde047"/>
          <rect x="153" y="100" width="5" height="9" fill="#fde047"/>

          <!-- Castle Portcullis Gate & Gatehouse Sconces -->
          <rect x="140" y="132" width="20" height="24" fill="#1e1b4b"/>
          <rect x="142" y="134" width="16" height="22" fill="#78350f"/>
          <rect x="145" y="134" width="2" height="22" fill="#1e293b"/>
          <rect x="153" y="134" width="2" height="22" fill="#1e293b"/>
          <rect x="142" y="141" width="16" height="2" fill="#1e293b"/>
          <rect x="133" y="136" width="4" height="5" fill="#f97316"/>
          <rect x="134" y="133" width="2.5" height="3" fill="#fde047"/>
          <rect x="163" y="136" width="4" height="5" fill="#f97316"/>
          <rect x="163.5" y="133" width="2.5" height="3" fill="#fde047"/>
        </g>

        <!-- Stepped Pixel Pine Trees -->
        ${y(72, 158, 3.2)}
        ${y(226, 158, 3.2)}

        <!-- Emerald Stepped Hillside & Dungeon Earth Foundation -->
        <rect x="24" y="156" width="252" height="120" fill="#78350f"/>
        <rect x="24" y="156" width="252" height="8" fill="#4ade80"/>
        <rect x="24" y="164" width="252" height="8" fill="#22c55e"/>
        <rect x="34" y="172" width="232" height="8" fill="#15803d"/>
        <rect x="24" y="180" width="90" height="10" fill="#92400e"/>
        <rect x="182" y="180" width="94" height="10" fill="#92400e"/>
        <rect x="44" y="190" width="212" height="90" fill="#451a03" opacity="0.6"/>

        <!-- Stepped Pixel Cobblestone Road from Castle Gate -->
        <rect x="140" y="156" width="20" height="8" fill="#cbd5e1"/>
        <rect x="136" y="164" width="24" height="8" fill="#94a3b8"/>
        <rect x="132" y="172" width="28" height="8" fill="#cbd5e1"/>
        <rect x="128" y="180" width="32" height="8" fill="#64748b"/>

        <!-- Tiny Wooden Pixel Treasure Chest with Gold Clasp -->
        <g transform="translate(184, 159)">
          <rect x="0" y="0" width="24" height="18" fill="#1c1917"/>
          <rect x="2" y="2" width="20" height="6" fill="#b45309"/>
          <rect x="2" y="8" width="20" height="2" fill="#f59e0b"/>
          <rect x="2" y="10" width="20" height="6" fill="#92400e"/>
          <rect x="4" y="2" width="2.5" height="14" fill="#334155"/>
          <rect x="17.5" y="2" width="2.5" height="14" fill="#334155"/>
          <rect x="10" y="7" width="4" height="5" fill="#fde047"/>
          <rect x="11" y="8" width="2" height="3" fill="#78350f"/>
          <rect x="20" y="-3" width="3" height="3" fill="#fef08a"/>
        </g>

        <!-- 3 Glowing Pixel Heart Containers Along Lower Dial -->
        ${g(126, 198, 2.3)}
        ${g(150, 198, 2.3)}
        ${g(174, 198, 2.3)}

        <!-- Subtle Vignette Ring for Crisp Numerals -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#09090b" stroke-width="20" opacity="0.32"/>
      </g>

      <!-- Crisp Chapter Rim, Pixel Ticks & Numerals -->
      <circle cx="150" cy="150" r="126" fill="none" stroke="${t.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${c}</g>
      <g class="numerals">${s}</g>

      <!-- Retro RPG Dialog Label Plaque -->
      <rect x="86" y="218" width="128" height="16" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="84" y="216" width="132" height="20" fill="none" stroke="#09090b" stroke-width="1.2"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="7.5" font-weight="800" fill="#fef08a" letter-spacing="1.1">${d}</text>
    `;
  },
  renderHands(i, t, e) {
    const a = i.showSeconds !== !1;
    return `
      <!-- Stepped Pixel Broadsword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${e.hourAngle} 150 150)" filter="url(#pixel_quest_shadow)">
        <rect x="148" y="74" width="4" height="5" fill="${t.hourHand}" stroke="#0f172a" stroke-width="0.6"/>
        <rect x="146" y="79" width="8" height="52" fill="${t.hourHand}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="149" y="81" width="2" height="46" fill="#ffffff" opacity="0.45"/>
        <rect x="139" y="131" width="22" height="5" fill="${t.accent}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="147.5" y="136" width="5" height="18" fill="#78350f" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="145.5" y="154" width="9" height="5" fill="${t.accent}" stroke="#0f172a" stroke-width="0.7"/>
      </g>

      <!-- Stepped Pixel Torch Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${e.minuteAngle} 150 150)" filter="url(#pixel_quest_shadow)">
        <rect x="147.5" y="55" width="5" height="104" fill="${t.minuteHand}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="145.5" y="51" width="9" height="5" fill="#475569" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="145" y="42" width="10" height="9" fill="#f97316"/>
        <rect x="146.5" y="38" width="7" height="8" fill="${t.accent}"/>
        <rect x="148.5" y="34" width="3" height="8" fill="#fde047"/>
        <rect x="148.5" y="43" width="3" height="5" fill="#fef08a"/>
      </g>

      ${a ? `
      <!-- Stepped Pixel Magic Bolt Second Hand -->
      <g class="hand second-hand" transform="rotate(${e.secondAngle} 150 150)">
        <rect x="149" y="32" width="2" height="142" fill="${t.secondHand}"/>
        <rect x="147.5" y="28" width="5" height="5" fill="${t.secondHand}" stroke="#0f172a" stroke-width="0.6"/>
        <rect x="147" y="170" width="6" height="6" fill="${t.accent}" stroke="#0f172a" stroke-width="0.6"/>
      </g>
      ` : ""}

      <!-- Pixel Shield Center Cap -->
      <rect x="143.5" y="143.5" width="13" height="13" fill="#18181b" stroke="#f8fafc" stroke-width="1"/>
      <rect x="145.5" y="145.5" width="9" height="9" fill="${t.centerCap}"/>
      <rect x="148" y="148" width="4" height="4" fill="${t.accent}"/>
    `;
  }
};
export {
  u as pixel_questTheme
};
