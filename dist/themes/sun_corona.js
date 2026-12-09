const u = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function y() {
  let a = "";
  const e = [
    { r: 12, count: 6, size: 7.5 },
    { r: 26, count: 12, size: 7.2 },
    { r: 40, count: 18, size: 6.8 },
    { r: 54, count: 22, size: 6.2 },
    { r: 64, count: 26, size: 5 }
  ];
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    for (let i = 0; i < n.count; i++) {
      const c = (i + t % 2 * 0.5) / n.count * Math.PI * 2, l = 150 + n.r * Math.cos(c), f = 150 + n.r * Math.sin(c), o = n.size * (0.85 + (i * 7 + t * 3) % 5 * 0.08), r = n.size * (0.72 + (i * 5 + t * 11) % 4 * 0.09), s = (i * 37 + t * 53) % 180, d = (i + t) % 3 === 0, h = d ? "#fffbeb" : i % 2 === 0 ? "#fde047" : "#fb923c", p = d ? "0.26" : "0.18";
      a += `<ellipse cx="${l.toFixed(1)}" cy="${f.toFixed(1)}" rx="${o.toFixed(1)}" ry="${r.toFixed(1)}" fill="${h}" fill-opacity="${p}" stroke="#9a3412" stroke-width="0.65" stroke-opacity="0.35" transform="rotate(${s} ${l.toFixed(1)} ${f.toFixed(1)})"/>`;
    }
  }
  return a;
}
function k() {
  let a = "";
  for (let t = 0; t < 36; t++) {
    const n = t * 10, i = t % 3 === 0, c = t % 2 === 0, l = i ? 124 : c ? 108 : 94, f = i ? 5.2 : 3.2, o = 150 - l, r = i ? "0.24" : c ? "0.16" : "0.11", s = i ? "#fde68a" : "#f97316";
    a += `<polygon points="150,${o} ${(150 - f).toFixed(1)},86 ${(150 + f).toFixed(1)},86" fill="${s}" opacity="${r}" transform="rotate(${n.toFixed(1)} 150 150)"/>`;
  }
  return a;
}
const x = {
  name: "sun_corona",
  description: "Solar Corona Observatory with blazing heliosphere photosphere granulation, magnetic prominence loops, coronal rays, and brushed gold astrolabe bezel",
  defaultColors: {
    face: "#160703",
    dialBorder: "#f59e0b",
    hourTicks: "#fef08a",
    minuteTicks: "#d97706",
    numbers: "#fffbeb",
    hourHand: "#1a0e08",
    minuteHand: "#24120a",
    secondHand: "#fbbf24",
    accent: "#f59e0b",
    centerCap: "#fbbf24",
    subdialBg: "#100502"
  },
  renderDial(a, e, t) {
    let n = "";
    if (a.showTicks !== !1) {
      for (let o = 0; o < 24; o++) {
        const r = o * 15, s = o % 6 === 0, d = s ? 14 : 16, h = 7, p = s ? 2.2 : o % 2 === 0 ? 1.5 : 1;
        n += `<polygon points="150,${h} ${(150 - p).toFixed(1)},${d} ${(150 + p).toFixed(1)},${d}" fill="${s ? e.accent : e.hourTicks}" opacity="${s ? "0.95" : "0.78"}" transform="rotate(${r} 150 150)"/>`;
      }
      for (let o = 0; o < 60; o++) {
        const r = o * 6;
        o % 5 === 0 ? n += `<line x1="150" y1="18" x2="150" y2="25.5" stroke="${e.hourTicks}" stroke-width="2.1" stroke-linecap="round" transform="rotate(${r} 150 150)"/>` : n += `<line x1="150" y1="19.5" x2="150" y2="23.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.78" transform="rotate(${r} 150 150)"/>`;
      }
    }
    let i = "";
    if (a.showNumbers !== !1) {
      const o = a.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const s = (r * 30 - 90) * (Math.PI / 180), d = 150 + 112 * Math.cos(s), h = 150 + 112 * Math.sin(s) + 3.6, p = o ? u[r] : String(r === 0 ? 12 : r);
        i += `<text x="${d.toFixed(1)}" y="${h.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${o ? "9.2" : "10.5"}" font-weight="800" fill="${e.numbers}" stroke="#090302" stroke-width="1.3" paint-order="stroke">${p}</text>`;
      }
    }
    const c = [
      [52, 66, 0.8],
      [72, 46, 0.6],
      [234, 58, 0.9],
      [250, 84, 0.6],
      [44, 198, 0.7],
      [66, 236, 0.9],
      [238, 224, 0.8],
      [254, 182, 0.6],
      [96, 38, 0.7],
      [206, 36, 0.7],
      [98, 256, 0.6],
      [204, 252, 0.7]
    ];
    let l = "";
    for (const [o, r, s] of c)
      l += `<circle cx="${o}" cy="${r}" r="${s}" fill="#fef3c7" opacity="0.7"/>`;
    const f = a.label || "SOLAR CORONA OBSERVATORY";
    return `
      <defs>
        <clipPath id="sun_corona_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <clipPath id="sun_corona_disc_clip">
          <circle cx="150" cy="150" r="66"/>
        </clipPath>
        <filter id="sun_corona_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="sun_corona_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.72"/>
        </filter>
        <linearGradient id="sun_corona_bezel_gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="28%" stop-color="#d97706"/>
          <stop offset="55%" stop-color="#78350f"/>
          <stop offset="80%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#fef3c7"/>
        </linearGradient>
        <radialGradient id="sun_corona_space_bg" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#220902"/>
          <stop offset="55%" stop-color="#0a0304"/>
          <stop offset="100%" stop-color="#020102"/>
        </radialGradient>
        <radialGradient id="sun_corona_halo" cx="50%" cy="50%" r="52%">
          <stop offset="38%" stop-color="#fffbeb" stop-opacity="0.85"/>
          <stop offset="52%" stop-color="#fbbf24" stop-opacity="0.52"/>
          <stop offset="72%" stop-color="#ea580c" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#090202" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="sun_corona_photosphere" cx="46%" cy="44%" r="54%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="28%" stop-color="#fef08a"/>
          <stop offset="60%" stop-color="#fbbf24"/>
          <stop offset="84%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </radialGradient>
      </defs>

      <!-- Brushed Gold Heliocentric Astrolabe Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#sun_corona_bezel_gold)" stroke="#240e02" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="144.5" fill="none" stroke="#78350f" stroke-width="0.6" opacity="0.75"/>
      <circle cx="150" cy="150" r="142" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="134" fill="none" stroke="${e.dialBorder}" stroke-width="0.6" stroke-dasharray="2 3" opacity="0.6"/>

      <!-- Clipped Heliosphere & Deep Space Corona Scene -->
      <g clip-path="url(#sun_corona_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#sun_corona_space_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>
        ${l}

        <!-- Subtle Fanning Coronal Streamers & Halo Glow -->
        <circle cx="150" cy="150" r="118" fill="url(#sun_corona_halo)"/>
        ${k()}

        <!-- Curving Magnetic Solar Prominence Loops Erupting Beyond Limb -->
        <g filter="url(#sun_corona_glow)">
          <path d="M 103 101 C 82 72, 118 52, 134 86" fill="none" stroke="#ea580c" stroke-width="3.4" stroke-linecap="round" opacity="0.88"/>
          <path d="M 104 100 C 86 75, 117 57, 133 86" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>

          <path d="M 196 104 C 228 84, 232 126, 210 142" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round" opacity="0.85"/>
          <path d="M 197 105 C 224 89, 228 124, 209 141" fill="none" stroke="#fef08a" stroke-width="1.3" stroke-linecap="round"/>

          <path d="M 176 208 C 194 236, 152 246, 142 214" fill="none" stroke="#ea580c" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
          <path d="M 175 208 C 190 231, 154 240, 143 214" fill="none" stroke="#fde047" stroke-width="1.1" stroke-linecap="round"/>

          <path d="M 92 178 C 66 196, 62 156, 86 146" fill="none" stroke="#f97316" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
          <path d="M 92 177 C 71 191, 67 159, 86 147" fill="none" stroke="#fffbeb" stroke-width="1.0" stroke-linecap="round"/>
        </g>

        <!-- Blazing Heliosphere Photosphere Disc -->
        <circle cx="150" cy="150" r="66" fill="url(#sun_corona_photosphere)" stroke="#fef08a" stroke-width="1.1"/>
        <g clip-path="url(#sun_corona_disc_clip)">
          ${y()}
          <!-- Active Sunspot Umbra & Penumbra Regions -->
          <g opacity="0.72">
            <ellipse cx="126" cy="134" rx="5.2" ry="3.8" fill="#7c2d12" transform="rotate(-18 126 134)"/>
            <ellipse cx="126" cy="134" rx="2.4" ry="1.8" fill="#1c0802" transform="rotate(-18 126 134)"/>
            <circle cx="133" cy="138" r="1.4" fill="#431407"/>
            <ellipse cx="174" cy="166" rx="4.4" ry="3.0" fill="#7c2d12" transform="rotate(25 174 166)"/>
            <ellipse cx="174" cy="166" rx="1.9" ry="1.3" fill="#1c0802" transform="rotate(25 174 166)"/>
          </g>
        </g>

        <!-- Outer Astrolabe Ecliptic Coordinate Ring -->
        <circle cx="150" cy="150" r="92" fill="none" stroke="${e.accent}" stroke-width="0.6" stroke-dasharray="3 5" opacity="0.45"/>
        <circle cx="150" cy="150" r="118" fill="none" stroke="#050101" stroke-width="18" opacity="0.35"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${n}</g>
      <g class="numerals">${i}</g>

      <!-- Heliocentric Observatory Plaque -->
      <rect x="76" y="219" width="148" height="14.5" rx="7.25" fill="#120602" fill-opacity="0.88" stroke="${e.dialBorder}" stroke-width="0.85"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="${e.numbers}" letter-spacing="1.0">${f}</text>
    `;
  },
  renderHands(a, e, t) {
    const n = a.showSeconds !== !1;
    return `
      <!-- Obsidian & Gold Solar-Flare Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${t.hourAngle} 150 150)" filter="url(#sun_corona_shadow)">
        <path d="M 150 72 L 154.5 104 L 152.5 112 L 155 144 L 150 154 L 145 144 L 147.5 112 L 145.5 104 Z" fill="${e.hourHand}" stroke="${e.accent}" stroke-width="1.2"/>
        <line x1="150" y1="84" x2="150" y2="138" stroke="${e.accent}" stroke-width="1.4" stroke-linecap="round"/>
      </g>

      <!-- Obsidian & Gold Solar-Flare Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${t.minuteAngle} 150 150)" filter="url(#sun_corona_shadow)">
        <path d="M 150 38 L 153.5 84 L 151.8 92 L 154 146 L 150 155 L 146 146 L 148.2 92 L 146.5 84 Z" fill="${e.minuteHand}" stroke="${e.accent}" stroke-width="1.1"/>
        <line x1="150" y1="48" x2="150" y2="138" stroke="${e.accent}" stroke-width="1.2" stroke-linecap="round"/>
      </g>

      ${n ? `
      <!-- Coronal Flare Second Hand with Heliosphere Counterweight -->
      <g class="hand second-hand" transform="rotate(${t.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="24" stroke="${e.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="150,21 147.5,31 152.5,31" fill="${e.secondHand}"/>
        <circle cx="150" cy="171" r="5" fill="none" stroke="${e.secondHand}" stroke-width="1.4"/>
        <circle cx="150" cy="171" r="1.8" fill="${e.accent}"/>
      </g>
      ` : ""}

      <!-- Heliocentric Center Boss -->
      <circle cx="150" cy="150" r="7.5" fill="#140702" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="3.1" fill="${e.secondHand}"/>
    `;
  }
};
export {
  x as sun_coronaTheme
};
