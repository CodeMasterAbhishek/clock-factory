const g = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], p = {
  name: "cartridge_synth",
  description: "16-bit chiptune FM-synth cartridge dial with gold-finger PCB connector pins, glowing spectrum equalizer bars, sine wave trace, and grip-rib bezel",
  defaultColors: {
    face: "#18181b",
    dialBorder: "#a855f7",
    hourTicks: "#e879f9",
    minuteTicks: "#a1a1aa",
    numbers: "#fafafa",
    hourHand: "#f8fafc",
    minuteHand: "#38bdf8",
    secondHand: "#facc15",
    accent: "#c084fc",
    centerCap: "#facc15",
    subdialBg: "#27272a"
  },
  renderDial(o, t, a) {
    let s = "";
    if (o.showTicks !== !1)
      for (let e = 0; e < 60; e++) {
        const r = e * 6;
        e % 5 === 0 ? s += `<rect x="148.5" y="15" width="3" height="8" rx="0.8" fill="${t.hourTicks}" transform="rotate(${r} 150 150)"/>` : s += `<line x1="150" y1="16.5" x2="150" y2="21" stroke="${t.minuteTicks}" stroke-width="0.9" opacity="0.65" transform="rotate(${r} 150 150)"/>`;
      }
    let c = "";
    if (o.showNumbers !== !1) {
      const e = o.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const i = (r * 30 - 90) * (Math.PI / 180), n = 150 + 114 * Math.cos(i), l = 150 + 114 * Math.sin(i) + 3.6, x = e ? g[r] : String(r === 0 ? 12 : r);
        c += `<text x="${n.toFixed(1)}" y="${l.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${e ? "9" : "10"}" font-weight="800" fill="${t.numbers}" stroke="#09090b" stroke-width="1" paint-order="stroke">${x}</text>`;
      }
    }
    let d = "";
    for (let e = 0; e < 14; e++) {
      const r = 98 + e * 7.6;
      d += `<rect x="${r.toFixed(1)}" y="247" width="4.2" height="17" rx="0.8" fill="url(#cartridge_synth_gold)" stroke="#422006" stroke-width="0.4"/>`;
    }
    const h = [4, 7, 10, 6, 12, 8, 5, 11, 7, 4];
    let f = "";
    for (let e = 0; e < h.length; e++) {
      const r = (a.seconds + e * 3) % 4, i = h[e] + r * 2, n = 102 + e * 9.8, l = i > 11 ? "#f43f5e" : i > 8 ? "#facc15" : "#34d399";
      f += `<rect x="${n.toFixed(1)}" y="${(196 - i).toFixed(1)}" width="6.5" height="${i}" rx="1" fill="${l}" opacity="0.9"/>`;
    }
    const y = o.label || "FM-16 · CHIPTUNE ROM";
    return `
      <defs>
        <clipPath id="cartridge_synth_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="cartridge_synth_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="cartridge_synth_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#52525b"/>
          <stop offset="50%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <linearGradient id="cartridge_synth_gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
        <linearGradient id="cartridge_synth_artwork" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b0764"/>
          <stop offset="50%" stop-color="#7e22ce"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>

      <!-- Gunmetal Cartridge Bezel Housing -->
      <circle cx="150" cy="150" r="148" fill="url(#cartridge_synth_bezel)" stroke="#09090b" stroke-width="1.6"/>
      <circle cx="150" cy="150" r="141" fill="${t.face}" stroke="${t.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#cartridge_synth_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${t.face}"/>

        <!-- Molded Cartridge Grip Ribs along Left & Right -->
        <g stroke="#3f3f46" stroke-width="3">
          <line x1="34" y1="74" x2="66" y2="74"/>
          <line x1="34" y1="84" x2="66" y2="84"/>
          <line x1="34" y1="94" x2="66" y2="94"/>
          <line x1="234" y1="74" x2="266" y2="74"/>
          <line x1="234" y1="84" x2="266" y2="84"/>
          <line x1="234" y1="94" x2="266" y2="94"/>
        </g>

        <!-- Glossy ROM Sticker Label Frame -->
        <rect x="70" y="54" width="160" height="156" rx="10" fill="url(#cartridge_synth_artwork)" stroke="#e4e4e7" stroke-width="1.4"/>
        <rect x="76" y="60" width="148" height="144" rx="6" fill="#09090b" fill-opacity="0.45"/>

        <!-- Chiptune FM Sine / Square Wave Oscilloscope Trace -->
        <path d="M 84 114 L 98 114 L 98 96 L 112 96 L 112 132 L 128 132 L 128 96 L 144 96 L 144 132 L 160 132 L 160 96 L 176 96 L 176 132 L 192 132 L 192 114 L 216 114" fill="none" stroke="#38bdf8" stroke-width="1.8" opacity="0.85"/>
        <path d="M 84 126 Q 104 94 124 126 T 164 126 T 204 126" fill="none" stroke="#e879f9" stroke-width="1.5" opacity="0.8"/>

        <!-- Spectrum Equalizer Bars -->
        <rect x="94" y="172" width="112" height="28" rx="3" fill="#09090b" fill-opacity="0.85" stroke="#52525b" stroke-width="0.8"/>
        ${f}

        <!-- Recessed Bottom Green PCB Board with Gold Contact Fingers -->
        <rect x="86" y="238" width="128" height="32" rx="3" fill="#064e3b" stroke="#022c22" stroke-width="1.2"/>
        ${d}
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${t.dialBorder}" stroke-width="1"/>
      <g class="ticks">${s}</g>
      <g class="numerals">${c}</g>

      <!-- Cartridge Header Plaque -->
      <rect x="86" y="212" width="128" height="14" rx="4" fill="#18181b" stroke="${t.accent}" stroke-width="0.8"/>
      <text x="150" y="221.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#fafafa" letter-spacing="1.1">${y}</text>
    `;
  },
  renderHands(o, t, a) {
    const s = o.showSeconds !== !1;
    return `
      <!-- Synth Waveform Baton Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${a.hourAngle} 150 150)" filter="url(#cartridge_synth_shadow)">
        <rect x="145.8" y="78" width="8.4" height="72" rx="2.5" fill="${t.hourHand}" stroke="#09090b" stroke-width="0.9"/>
        <rect x="148.2" y="84" width="3.6" height="44" rx="1" fill="${t.accent}"/>
      </g>

      <!-- FM Tuning Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${a.minuteAngle} 150 150)" filter="url(#cartridge_synth_shadow)">
        <polygon points="150,40 146.8,146 150,154 153.2,146" fill="${t.minuteHand}" stroke="#09090b" stroke-width="0.8"/>
      </g>

      ${s ? `
      <!-- Gold Contact Pin Second Hand -->
      <g class="hand second-hand" transform="rotate(${a.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${t.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${t.accent}" stroke="#09090b" stroke-width="0.7"/>
        <rect x="148.2" y="25" width="3.6" height="8" fill="${t.secondHand}"/>
      </g>
      ` : ""}

      <!-- Cassette Spool Center Hub -->
      <circle cx="150" cy="150" r="7.5" fill="#18181b" stroke="${t.centerCap}" stroke-width="2"/>
      <polygon points="150,145.5 154,150 150,154.5 146,150" fill="${t.accent}"/>
    `;
  }
};
export {
  p as cartridge_synthTheme
};
