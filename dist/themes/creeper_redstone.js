const f = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function x() {
  const o = ["#334155", "#475569", "#1e293b", "#3f4f46", "#334155"];
  let e = "";
  for (let t = 0; t < 36; t++) {
    const i = t * 10, d = o[t % o.length], s = t % 3 === 0 ? '<rect x="147.2" y="4" width="5.2" height="3.2" fill="#15803d"/>' : "", l = t % 6 === 1 ? '<rect x="147.5" y="10.2" width="3.5" height="3.2" fill="#10b981" stroke="#064e3b" stroke-width="0.4"/>' : t % 6 === 4 ? '<rect x="148" y="10.5" width="3.2" height="2.8" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.4"/>' : "";
    e += `
      <g transform="rotate(${i} 150 150)">
        <rect x="145.6" y="2.5" width="8.8" height="13" fill="${d}" stroke="#090d16" stroke-width="0.65"/>
        <rect x="146.5" y="3.5" width="3.5" height="2" fill="#64748b" opacity="0.5"/>
        ${s}
        ${l}
      </g>
    `;
  }
  return e;
}
function w() {
  const o = ["#15803d", "#16a34a", "#22c55e", "#14532d", "#4ade80", "#166534"];
  let e = '<rect width="32" height="32" fill="#16a34a"/>';
  for (let t = 0; t < 8; t++)
    for (let i = 0; i < 8; i++) {
      const d = (t * 43 + i * 19 ^ t * i * 7) & 255, s = o[d % o.length];
      s !== "#16a34a" && (e += `<rect x="${i * 4}" y="${t * 4}" width="4" height="4" fill="${s}"/>`);
    }
  return `
    <pattern id="creeper_redstone_camo_pat" width="32" height="32" patternUnits="userSpaceOnUse">
      ${e}
    </pattern>
  `;
}
function y() {
  const i = [
    [1, 2],
    [2, 2],
    [5, 2],
    [6, 2],
    [1, 3],
    [2, 3],
    [5, 3],
    [6, 3],
    [3, 4],
    [4, 4],
    [2, 5],
    [3, 5],
    [4, 5],
    [5, 5],
    [2, 6],
    [3, 6],
    [4, 6],
    [5, 6],
    [2, 7],
    [5, 7]
  ];
  let d = `
    <!-- Stepped Head Border Framing inside Camo -->
    <rect x="98" y="70" width="${12.5 * 8 + 4}" height="${12.5 * 8 + 4}" fill="none" stroke="#052e16" stroke-width="2" opacity="0.45"/>
  `;
  for (const [s, l] of i) {
    const r = (100 + s * 12.5).toFixed(1), n = (72 + l * 12.5).toFixed(1);
    d += `
      <rect x="${r}" y="${n}" width="${12.5 + 0.2}" height="${12.5 + 0.2}" fill="#09090b"/>
      <rect x="${(Number(r) + 2).toFixed(1)}" y="${(Number(n) + 2).toFixed(1)}" width="${(12.5 - 4).toFixed(1)}" height="${(12.5 - 4).toFixed(1)}" fill="#18181b" opacity="0.7"/>
    `;
  }
  return d;
}
function k(o, e) {
  const t = `
    <g fill="none" stroke-linecap="square" stroke-linejoin="miter">
      <!-- 12, 3, 9, 6 Cardinal Buses -->
      <line x1="150" y1="150" x2="150" y2="54" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="150" y2="54" stroke="${e}" stroke-width="1.4"/>
      <line x1="150" y1="150" x2="246" y2="150" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="246" y2="150" stroke="${e}" stroke-width="1.4"/>
      <line x1="150" y1="150" x2="54" y2="150" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="54" y2="150" stroke="${e}" stroke-width="1.4"/>
      <line x1="150" y1="150" x2="150" y2="246" stroke="#7f1d1d" stroke-width="3.2"/>
      <line x1="150" y1="150" x2="150" y2="246" stroke="#f87171" stroke-width="1.4"/>
      <!-- Stepped Traces to 1, 11, 5, 7 o'clock Redstone Lamps -->
      <polyline points="150,92 200,92 200,67" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,92 200,92 200,67" stroke="${e}" stroke-width="1.3"/>
      <polyline points="150,92 100,92 100,67" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,92 100,92 100,67" stroke="${e}" stroke-width="1.3"/>
      <polyline points="150,174 200,174 200,233" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,174 200,174 200,233" stroke="${e}" stroke-width="1.3"/>
      <polyline points="150,174 100,174 100,233" stroke="#7f1d1d" stroke-width="3"/>
      <polyline points="150,174 100,174 100,233" stroke="${e}" stroke-width="1.3"/>
      <!-- Redstone Signal Junction Nodes -->
      <rect x="148" y="90" width="4" height="4" fill="#fca5a5"/>
      <rect x="148" y="172" width="4" height="4" fill="#fca5a5"/>
    </g>
  `;
  let i = "";
  for (let s = 0; s < 12; s++) {
    const l = s * 30, r = s === o % 12;
    i += `
      <g transform="rotate(${l} 150 150)" ${r ? 'filter="url(#creeper_redstone_glow)"' : ""}>
        <rect x="145.5" y="45" width="9" height="9" fill="${r ? "#f97316" : "#271203"}" stroke="#09090b" stroke-width="0.75"/>
        <rect x="146.7" y="46.2" width="6.6" height="6.6" fill="${r ? "#fde047" : "#451a03"}"/>
        <rect x="148.2" y="47.7" width="3.6" height="3.6" fill="${r ? "#fef9c3" : "#78350f"}"/>
      </g>
    `;
  }
  return t + i + `
    <g transform="translate(139, 185)">
      <rect x="0" y="0" width="22" height="22" fill="#dc2626" stroke="#09090b" stroke-width="1"/>
      <rect x="1" y="1" width="4" height="20" fill="#b91c1c"/>
      <rect x="17" y="1" width="4" height="20" fill="#991b1b"/>
      <rect x="0.5" y="7" width="21" height="8" fill="#f8fafc" stroke="#18181b" stroke-width="0.6"/>
      <text x="11" y="13.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="900" fill="#09090b" letter-spacing="0.4">TNT</text>
    </g>
  `;
}
const p = {
  name: "creeper_redstone",
  description: "Creeper & Redstone Circuit Watch featuring mossy emerald-ore stone bezel, 16x16 pixel Creeper camo mosaic, classic 8x8 Creeper face, live lit hour Redstone Lamps, TNT block, and battleaxe/blade hands",
  defaultColors: {
    face: "#16a34a",
    dialBorder: "#22c55e",
    hourTicks: "#ef4444",
    minuteTicks: "#86efac",
    numbers: "#f8fafc",
    hourHand: "#e2e8f0",
    minuteHand: "#4ade80",
    secondHand: "#ef4444",
    accent: "#ef4444",
    centerCap: "#dc2626",
    subdialBg: "#09090b"
  },
  renderDial(o, e, t) {
    let i = "";
    if (o.showTicks !== !1)
      for (let l = 0; l < 60; l++) {
        const r = l * 6;
        l % 5 === 0 ? i += `<rect x="148.1" y="23.8" width="3.8" height="5.5" fill="${e.hourTicks}" stroke="#09090b" stroke-width="0.7" transform="rotate(${r} 150 150)"/>` : i += `<rect x="149.1" y="25.2" width="1.8" height="2.4" fill="${e.minuteTicks}" opacity="0.82" transform="rotate(${r} 150 150)"/>`;
      }
    let d = "";
    if (o.showNumbers !== !1) {
      const l = o.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const n = (r * 30 - 90) * (Math.PI / 180), h = 150 + 112 * Math.cos(n), c = 150 + 112 * Math.sin(n) + 3.6, a = l ? f[r] : String(r === 0 ? 12 : r);
        d += `<text x="${h.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${l ? "9" : "10.6"}" font-weight="900" fill="${e.numbers}" stroke="#052e16" stroke-width="2.6" paint-order="stroke">${a}</text>`;
      }
    }
    const s = o.label !== void 0 ? o.label : "CREEPER REDSTONE";
    return `
      <defs>
        <clipPath id="creeper_redstone_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="creeper_redstone_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="2.6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="creeper_redstone_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1.5" dy="2" stdDeviation="1.6" flood-color="#050505" flood-opacity="0.8"/>
        </filter>
        ${w()}
      </defs>

      <!-- Mossy Deepslate & Ore-Studded Bezel -->
      <circle cx="150" cy="150" r="148.5" fill="#1e293b" stroke="#09090b" stroke-width="1.6"/>
      ${x()}
      <circle cx="150" cy="150" r="133" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#09090b" stroke="#052e16" stroke-width="1.4"/>

      <!-- Clipped Creeper Mosaic + Portrait + Redstone Circuitry -->
      <g clip-path="url(#creeper_redstone_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#creeper_redstone_camo_pat)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.28"/>

        <!-- Redstone Bus Traces, Live Hour Lamps & TNT Block -->
        ${k(t.hours, e.accent)}

        <!-- Classic 8x8 Pixel Creeper Face Portrait -->
        ${y()}

        <!-- Obsidian Outer Chapter Track Shadow -->
        <circle cx="150" cy="150" r="116" fill="none" stroke="#050806" stroke-width="21" opacity="0.58"/>
      </g>

      <!-- Frame, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.6"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${d}</g>

      <!-- Obsidian Redstone Label Plaque -->
      <rect x="86" y="218" width="128" height="15.5" fill="#09090b" stroke="${e.accent}" stroke-width="1.3"/>
      <text x="150" y="228.5" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="6.8" font-weight="800" fill="#fca5a5" letter-spacing="0.9">${s}</text>
    `;
  },
  renderHands(o, e, t) {
    const i = o.showSeconds !== !1;
    return `
      <!-- Stepped Pixel Iron Battleaxe Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${t.hourAngle} 150 150)" filter="url(#creeper_redstone_shadow)">
        <rect x="148" y="84" width="4" height="72" fill="#78350f" stroke="#1c1917" stroke-width="0.7"/>
        <polygon points="150,76 136,83 136,96 144,98 148,92 152,92 156,98 164,96 164,83" fill="${e.hourHand}" stroke="#09090b" stroke-width="0.8"/>
        <rect x="138" y="85" width="3" height="9" fill="#ffffff" opacity="0.55"/>
        <rect x="159" y="85" width="3" height="9" fill="#94a3b8" opacity="0.55"/>
        <rect x="148" y="82" width="4" height="9" fill="${e.accent}"/>
      </g>

      <!-- Emerald Pixel Greatsword Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${t.minuteAngle} 150 150)" filter="url(#creeper_redstone_shadow)">
        <rect x="148.5" y="42" width="3" height="4" fill="${e.minuteHand}" stroke="#052e16" stroke-width="0.6"/>
        <rect x="147.2" y="46" width="5.6" height="86" fill="${e.minuteHand}" stroke="#052e16" stroke-width="0.8"/>
        <rect x="149" y="47" width="1.8" height="82" fill="#dcfce7" opacity="0.65"/>
        <rect x="141.5" y="132" width="17" height="4.2" fill="#ef4444" stroke="#09090b" stroke-width="0.7"/>
        <rect x="148" y="136.2" width="4" height="17" fill="#57534e" stroke="#09090b" stroke-width="0.7"/>
      </g>

      ${i ? `
      <!-- Live Redstone Spark Needle Second Hand -->
      <g class="hand second-hand" transform="rotate(${t.secondAngle} 150 150)">
        <rect x="149.1" y="34" width="1.8" height="140" fill="${e.secondHand}"/>
        <rect x="147" y="29" width="6" height="6" fill="${e.secondHand}" stroke="#450a0a" stroke-width="0.6"/>
        <rect x="148.5" y="30.5" width="3" height="3" fill="#fef08a"/>
        <rect x="147.5" y="170" width="5" height="6" fill="${e.accent}" stroke="#09090b" stroke-width="0.6"/>
      </g>
      ` : ""}

      <!-- Glowing Redstone Block Center Hub -->
      <rect x="143" y="143" width="14" height="14" fill="#09090b" stroke="#f87171" stroke-width="1"/>
      <rect x="145" y="145" width="10" height="10" fill="${e.centerCap}"/>
      <rect x="147.5" y="147.5" width="5" height="5" fill="#fef08a"/>
    `;
  }
};
export {
  p as creeper_redstoneTheme
};
