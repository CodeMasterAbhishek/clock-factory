const k = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function $() {
  const i = ["#fef08a", "#facc15", "#eab308", "#ca8a04", "#facc15", "#eab308"];
  let e = "";
  for (let h = 0; h < 36; h++) {
    const f = h * 10, c = i[h % i.length], o = i[(h + 2) % i.length];
    e += `
      <g transform="rotate(${f} 150 150)">
        <rect x="145.6" y="2.5" width="8.8" height="6.2" fill="${c}" stroke="#713f12" stroke-width="0.6"/>
        <rect x="146.2" y="9" width="7.6" height="6.5" fill="${o}" stroke="#713f12" stroke-width="0.6"/>
        <rect x="146.4" y="3.3" width="3" height="2" fill="#fef9c3" opacity="0.75"/>
      </g>
    `;
  }
  let t = "";
  for (const h of [45, 135, 225, 315])
    t += `
      <g transform="rotate(${h} 150 150)">
        <rect x="144" y="3" width="12" height="12" fill="#1e293b" stroke="#713f12" stroke-width="0.9"/>
        <rect x="145.5" y="4.5" width="9" height="9" fill="#0ea5e9"/>
        <rect x="147" y="6" width="6" height="6" fill="#38bdf8"/>
        <rect x="147" y="6" width="2.5" height="2.5" fill="#e0f2fe"/>
      </g>
    `;
  return e + t;
}
function s(i, e, t) {
  return `
    <g opacity="0.95">
      <rect x="${i + t * 2}" y="${e}" width="${t * 6}" height="${t}" fill="#ffffff"/>
      <rect x="${i + t}" y="${e + t}" width="${t * 8}" height="${t}" fill="#ffffff"/>
      <rect x="${i}" y="${e + t * 2}" width="${t * 10}" height="${t * 1.2}" fill="#f8fafc"/>
      <rect x="${i + t}" y="${e + t * 3.1}" width="${t * 8}" height="${t * 0.9}" fill="#bae6fd"/>
    </g>
  `;
}
function n(i, e, t, h = !1) {
  const f = h ? "#f8fafc" : "#92400e", c = h ? "#cbd5e1" : "#78350f", o = h ? `<rect x="${i - t}" y="${e - t * 4}" width="${t * 1.1}" height="${t * 0.7}" fill="#1e293b"/>
       <rect x="${i + t * 0.1}" y="${e - t * 2.2}" width="${t * 0.9}" height="${t * 0.7}" fill="#1e293b"/>` : `<rect x="${i - t * 0.5}" y="${e - t * 4.5}" width="${t * 0.7}" height="${t * 3.5}" fill="#451a03" opacity="0.6"/>`, a = h ? "#84cc16" : "#4ade80", r = h ? "#65a30d" : "#22c55e", l = h ? "#4d7c0f" : "#15803d";
  return `
    <g>
      <rect x="${i - t}" y="${e - t * 5}" width="${t * 2}" height="${t * 5}" fill="${f}" stroke="#1c1917" stroke-width="0.6"/>
      <rect x="${i}" y="${e - t * 5}" width="${t}" height="${t * 5}" fill="${c}"/>
      ${o}
      <!-- Lower Foliage Layer -->
      <rect x="${i - t * 3.5}" y="${e - t * 8.5}" width="${t * 7}" height="${t * 3.5}" fill="${l}" stroke="#052e16" stroke-width="0.6"/>
      <rect x="${i - t * 3.2}" y="${e - t * 8.2}" width="${t * 6.4}" height="${t * 2.5}" fill="${r}"/>
      <rect x="${i - t * 2.5}" y="${e - t * 8}" width="${t * 2}" height="${t}" fill="${a}"/>
      <rect x="${i + t * 0.8}" y="${e - t * 7.2}" width="${t * 1.8}" height="${t}" fill="${a}"/>
      <!-- Crown Foliage Layer -->
      <rect x="${i - t * 2.3}" y="${e - t * 11}" width="${t * 4.6}" height="${t * 2.6}" fill="${r}" stroke="#052e16" stroke-width="0.6"/>
      <rect x="${i - t * 1.8}" y="${e - t * 10.7}" width="${t * 3.2}" height="${t * 1.2}" fill="${a}"/>
      <rect x="${i - t * 0.5}" y="${e - t * 9.3}" width="${t}" height="${t}" fill="${l}"/>
    </g>
  `;
}
function x() {
  const i = ["#4ade80", "#22c55e", "#16a34a"];
  let e = "";
  for (let h = 0; h < 27; h++) {
    const f = 18 + h * 10, c = h % 3 === 0 ? 7.5 : h % 2 === 0 ? 5.2 : 3.4, o = i[h % i.length];
    e += `<rect x="${f}" y="156" width="${10 + 0.2}" height="5.5" fill="${o}"/>`, e += `<rect x="${f}" y="161" width="${(10 * 0.65).toFixed(1)}" height="${c}" fill="#16a34a"/>`;
  }
  return `
    <g>
      <rect x="18" y="156" width="264" height="62" fill="url(#minecraft_clock_dirt_pat)"/>
      <rect x="18" y="218" width="264" height="62" fill="url(#minecraft_clock_stone_pat)"/>
      ${e}
    </g>
  `;
}
function u() {
  return `
    <!-- Crafting Table (8 o'clock ledge) -->
    <g transform="translate(80, 174)">
      <rect x="0" y="0" width="18" height="18" fill="#92400e" stroke="#1c1917" stroke-width="0.9"/>
      <rect x="1.5" y="1.5" width="15" height="3.5" fill="#d97706"/>
      <rect x="3" y="2.2" width="3" height="2" fill="#78350f"/>
      <rect x="7.5" y="2.2" width="3" height="2" fill="#78350f"/>
      <rect x="12" y="2.2" width="3" height="2" fill="#78350f"/>
      <rect x="3" y="7" width="4" height="8" fill="#cbd5e1"/>
      <rect x="10" y="7" width="5" height="7" fill="#78350f"/>
      <rect x="11" y="8" width="3" height="4" fill="#b45309"/>
    </g>

    <!-- Smelting Furnace (4 o'clock ledge) -->
    <g transform="translate(202, 174)">
      <rect x="0" y="0" width="18" height="18" fill="#64748b" stroke="#0f172a" stroke-width="0.9"/>
      <rect x="1.5" y="1.5" width="15" height="4" fill="#94a3b8"/>
      <rect x="4" y="6.5" width="10" height="3.5" fill="#1e293b"/>
      <rect x="4" y="11" width="10" height="5" fill="#1c1917"/>
      <rect x="5" y="12" width="8" height="3" fill="#f97316"/>
      <rect x="6.5" y="12.5" width="5" height="2" fill="#fde047"/>
    </g>
  `;
}
const b = {
  name: "minecraft_clock",
  description: "Minecraft Overworld Gold Clock with stepped gold-ingot pixel bezel, live rotating Day/Night sun-moon cycle sub-dial, blocky oak/birch landscape, crafting blocks, and diamond sword & pickaxe hands",
  defaultColors: {
    face: "#0284c7",
    dialBorder: "#facc15",
    hourTicks: "#fef08a",
    minuteTicks: "#e2e8f0",
    numbers: "#ffffff",
    hourHand: "#22d3ee",
    minuteHand: "#e2e8f0",
    secondHand: "#ef4444",
    accent: "#22d3ee",
    centerCap: "#10b981",
    subdialBg: "#0f172a"
  },
  renderDial(i, e, t) {
    const f = (((t.hours % 24 * 60 + t.minutes) / 1440 * 360 + 180) % 360).toFixed(2);
    let c = "";
    if (i.showTicks !== !1)
      for (let r = 0; r < 60; r++) {
        const l = r * 6;
        if (r % 5 === 0) {
          const d = r % 15 === 0;
          c += `<rect x="${d ? "147.6" : "148.2"}" y="24" width="${d ? "4.8" : "3.6"}" height="${d ? "6.5" : "4.8"}" fill="${e.hourTicks}" stroke="#1c1917" stroke-width="0.7" transform="rotate(${l} 150 150)"/>`;
        } else
          c += `<rect x="149" y="25.5" width="2" height="2.4" fill="${e.minuteTicks}" opacity="0.88" transform="rotate(${l} 150 150)"/>`;
      }
    let o = "";
    if (i.showNumbers !== !1) {
      const r = i.showNumbers === "roman";
      for (let l = 0; l < 12; l++) {
        const d = (l * 30 - 90) * (Math.PI / 180), g = 150 + 111 * Math.cos(d), w = 150 + 111 * Math.sin(d) + 3.6, y = r ? k[l] : String(l === 0 ? 12 : l);
        o += `<text x="${g.toFixed(1)}" y="${w.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${r ? "9.2" : "10.8"}" font-weight="900" fill="${e.numbers}" stroke="#09090b" stroke-width="2.6" paint-order="stroke">${y}</text>`;
      }
    }
    const a = i.label !== void 0 ? i.label : "OVERWORLD GOLD CLOCK";
    return `
      <defs>
        <clipPath id="minecraft_clock_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <clipPath id="minecraft_clock_cycle_clip">
          <path d="M 120 100 A 30 30 0 0 1 180 100 Z"/>
        </clipPath>
        <filter id="minecraft_clock_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.5" flood-color="#09090b" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="minecraft_clock_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
        <pattern id="minecraft_clock_dirt_pat" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#78350f"/>
          <rect x="0" y="0" width="6" height="6" fill="#92400e"/>
          <rect x="12" y="0" width="6" height="6" fill="#5c2808"/>
          <rect x="6" y="6" width="6" height="6" fill="#854d0e"/>
          <rect x="18" y="6" width="6" height="6" fill="#5c2808"/>
          <rect x="0" y="12" width="6" height="6" fill="#451a03"/>
          <rect x="12" y="12" width="6" height="6" fill="#92400e"/>
          <rect x="6" y="18" width="6" height="6" fill="#5c2808"/>
          <rect x="18" y="18" width="6" height="6" fill="#854d0e"/>
          <rect x="14" y="4" width="3" height="3" fill="#57534e"/>
          <rect x="4" y="15" width="3" height="3" fill="#713f12"/>
        </pattern>
        <pattern id="minecraft_clock_stone_pat" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#334155"/>
          <rect x="0" y="0" width="12" height="6" fill="#475569" stroke="#1e293b" stroke-width="0.6"/>
          <rect x="12" y="0" width="12" height="6" fill="#64748b" stroke="#1e293b" stroke-width="0.6"/>
          <rect x="6" y="6" width="12" height="6" fill="#1e293b" stroke="#0f172a" stroke-width="0.6"/>
          <rect x="0" y="12" width="12" height="6" fill="#475569" stroke="#1e293b" stroke-width="0.6"/>
          <rect x="12" y="12" width="12" height="6" fill="#334155" stroke="#0f172a" stroke-width="0.6"/>
          <rect x="6" y="18" width="12" height="6" fill="#64748b" stroke="#1e293b" stroke-width="0.6"/>
        </pattern>
      </defs>

      <!-- Forged Stepped Pixel Gold Bezel -->
      <circle cx="150" cy="150" r="148.5" fill="#713f12" stroke="#1c1917" stroke-width="1.5"/>
      ${$()}
      <circle cx="150" cy="150" r="133" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#18181b" stroke="#422006" stroke-width="1.4"/>

      <!-- Clipped Pixel Overworld Landscape + Live Celestial Cycle Sub-Dial -->
      <g clip-path="url(#minecraft_clock_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#minecraft_clock_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.28"/>

        <!-- Distant Stepped Biome Mountain Ridge -->
        <polygon points="20,156 54,126 94,156" fill="#0369a1" opacity="0.55"/>
        <polygon points="74,156 108,130 144,156" fill="#0284c7" opacity="0.55"/>
        <polygon points="168,156 206,126 244,156" fill="#0369a1" opacity="0.55"/>
        <polygon points="214,156 250,132 284,156" fill="#0284c7" opacity="0.55"/>

        <!-- Blocky White Clouds -->
        ${s(54, 76, 3.1)}
        ${s(204, 72, 3.2)}

        <!-- Live Minecraft Day-Night Sun & Moon Cycle Aperture (12 o'clock) -->
        <g>
          <!-- Golden Frame Arch -->
          <path d="M 116 102 A 34 34 0 0 1 184 102 Z" fill="#18181b" stroke="#eab308" stroke-width="2"/>
          <g clip-path="url(#minecraft_clock_cycle_clip)">
            <g transform="rotate(${f} 150 100)">
              <!-- Upper Half (Noon = Top): Bright Overworld Day + Square Pixel Sun -->
              <rect x="116" y="64" width="68" height="36" fill="#38bdf8"/>
              <rect x="143" y="73" width="14" height="14" fill="#facc15" stroke="#fef08a" stroke-width="1"/>
              <rect x="145.5" y="75.5" width="9" height="9" fill="#fef9c3"/>
              <!-- Lower Half (Midnight = Top when rotated 180): Starry Night + Square Pixel Moon -->
              <rect x="116" y="100" width="68" height="36" fill="#090d24"/>
              <rect x="131" y="111" width="2" height="2" fill="#e2e8f0"/>
              <rect x="166" y="108" width="2.2" height="2.2" fill="#fef08a"/>
              <rect x="160" y="124" width="2" height="2" fill="#cbd5e1"/>
              <rect x="143.5" y="112" width="13" height="13" fill="#e2e8f0" stroke="#64748b" stroke-width="0.9"/>
              <rect x="146" y="114.5" width="3.5" height="3.5" fill="#94a3b8"/>
              <rect x="151" y="119" width="3" height="3" fill="#94a3b8"/>
            </g>
          </g>
          <rect x="114" y="99.5" width="72" height="4.5" fill="#eab308" stroke="#422006" stroke-width="0.9"/>
        </g>

        <!-- Oak & Birch Trees + Poppy & Dandelion Flowers -->
        ${n(74, 156, 3.6, !1)}
        ${n(228, 156, 3.5, !0)}
        <!-- Grazing Pixel Pink Pig on Left -->
        <g transform="translate(103, 145)">
          <rect x="0" y="3" width="12" height="6" fill="#f9a8d4" stroke="#831843" stroke-width="0.6"/>
          <rect x="1" y="9" width="2.2" height="2.5" fill="#f472b6"/>
          <rect x="8.5" y="9" width="2.2" height="2.5" fill="#f472b6"/>
          <rect x="9" y="1" width="6" height="6" fill="#fbcfe8" stroke="#831843" stroke-width="0.6"/>
          <rect x="12.5" y="3.5" width="3" height="2.5" fill="#f472b6"/>
          <rect x="11" y="2.2" width="1.4" height="1.4" fill="#18181b"/>
        </g>
        <!-- Lit Block Torch & Red Poppy on Right -->
        <g transform="translate(188, 143)">
          <rect x="0" y="5" width="3" height="8" fill="#78350f"/>
          <rect x="-0.5" y="1.5" width="4" height="4" fill="#f97316"/>
          <rect x="0.3" y="2" width="2.4" height="2.4" fill="#fef08a"/>
        </g>
        <rect x="52" y="151" width="1.6" height="5" fill="#15803d"/>
        <rect x="50.5" y="148" width="4.5" height="3.5" fill="#ef4444"/>
        <rect x="206" y="151" width="1.6" height="5" fill="#15803d"/>
        <rect x="204.5" y="148" width="4.5" height="3.5" fill="#fde047"/>

        <!-- Speckled Grass Block, Coarse Dirt & Deep Stone Foundation -->
        ${x()}
        ${u()}

        <!-- Ambient Experience Orbs -->
        <rect x="126" y="182" width="4" height="4" fill="#84cc16" stroke="#1a2e05" stroke-width="0.5"/>
        <rect x="170" y="188" width="4" height="4" fill="#bef264" stroke="#1a2e05" stroke-width="0.5"/>

        <!-- Edge Vignette Ring for Chapter Track Legibility -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#09090b" stroke-width="20" opacity="0.34"/>
      </g>

      <!-- Crisp Outer Frame, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${c}</g>
      <g class="numerals">${o}</g>

      <!-- Gilded Plaque at 6 o'clock -->
      <rect x="82" y="218" width="136" height="16" fill="#0f172a" stroke="#facc15" stroke-width="1.4"/>
      <rect x="80" y="216" width="140" height="20" fill="none" stroke="#1c1917" stroke-width="1"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="6.8" font-weight="800" fill="#fef08a" letter-spacing="0.9">${a}</text>
    `;
  },
  renderHands(i, e, t) {
    const h = i.showSeconds !== !1;
    return `
      <!-- Stepped Pixel Diamond Sword Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${t.hourAngle} 150 150)" filter="url(#minecraft_clock_shadow)">
        <rect x="148.2" y="72" width="3.6" height="4.5" fill="${e.hourHand}" stroke="#083344" stroke-width="0.6"/>
        <rect x="146.5" y="76.5" width="7" height="54" fill="${e.hourHand}" stroke="#083344" stroke-width="0.8"/>
        <rect x="148.5" y="78" width="2.2" height="50" fill="#a5f3fc" opacity="0.72"/>
        <rect x="139.5" y="130" width="21" height="5" fill="#0e7490" stroke="#083344" stroke-width="0.8"/>
        <rect x="141.5" y="131.2" width="17" height="2.4" fill="${e.accent}"/>
        <rect x="147.8" y="135" width="4.4" height="18" fill="#78350f" stroke="#1c1917" stroke-width="0.7"/>
        <rect x="145.8" y="153" width="8.4" height="5" fill="#facc15" stroke="#422006" stroke-width="0.7"/>
      </g>

      <!-- Long Pixel Iron/Silver Enchanted Sword Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${t.minuteAngle} 150 150)" filter="url(#minecraft_clock_shadow)">
        <rect x="148.5" y="42" width="3" height="4" fill="${e.minuteHand}" stroke="#0f172a" stroke-width="0.6"/>
        <rect x="147.2" y="46" width="5.6" height="86" fill="${e.minuteHand}" stroke="#0f172a" stroke-width="0.8"/>
        <rect x="149" y="47" width="1.8" height="82" fill="#ffffff" opacity="0.75"/>
        <rect x="142" y="132" width="16" height="4.2" fill="#facc15" stroke="#422006" stroke-width="0.7"/>
        <rect x="148.2" y="136.2" width="3.6" height="17" fill="#57534e" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="146.5" y="153" width="7" height="4.2" fill="#eab308" stroke="#422006" stroke-width="0.6"/>
      </g>

      ${h ? `
      <!-- Glowing Redstone Torch Second Hand -->
      <g class="hand second-hand" transform="rotate(${t.secondAngle} 150 150)">
        <rect x="149.1" y="34" width="1.8" height="139" fill="${e.secondHand}"/>
        <rect x="147.2" y="29" width="5.6" height="6" fill="${e.secondHand}" stroke="#450a0a" stroke-width="0.6"/>
        <rect x="148.6" y="30.5" width="2.8" height="2.8" fill="#fef08a"/>
        <rect x="147.2" y="170" width="5.6" height="6" fill="${e.accent}" stroke="#0f172a" stroke-width="0.6"/>
      </g>
      ` : ""}

      <!-- Cut Pixel Emerald Gem Hub -->
      <rect x="143" y="143" width="14" height="14" fill="#18181b" stroke="#facc15" stroke-width="1"/>
      <rect x="145" y="145" width="10" height="10" fill="${e.centerCap}"/>
      <rect x="146.5" y="146.5" width="3.5" height="3.5" fill="#a7f3d0"/>
    `;
  }
};
export {
  b as minecraft_clockTheme
};
