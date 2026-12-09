const x = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function f(l, e, c, n, a) {
  const i = c, o = i * 0.42, s = Math.max(0.7, i * 0.11);
  return `
    <g transform="translate(${l}, ${e})">
      <circle cx="0" cy="0" r="${(i * 0.45).toFixed(1)}" fill="${a}" opacity="0.28"/>
      <polygon points="0,${-i} ${s},0 0,${i} ${-s},0" fill="${a}" opacity="0.92"/>
      <polygon points="${-i},0 0,${s} ${i},0 0,${-s}" fill="${a}" opacity="0.92"/>
      <line x1="${-o.toFixed(1)}" y1="${-o.toFixed(1)}" x2="${o.toFixed(1)}" y2="${o.toFixed(1)}" stroke="${a}" stroke-width="0.65" opacity="0.65"/>
      <line x1="${o.toFixed(1)}" y1="${-o.toFixed(1)}" x2="${-o.toFixed(1)}" y2="${o.toFixed(1)}" stroke="${a}" stroke-width="0.65" opacity="0.65"/>
      <circle cx="0" cy="0" r="${(s * 1.45).toFixed(1)}" fill="${n}"/>
    </g>
  `;
}
const b = {
  name: "nebula_pillars",
  description: "Carina Nebula Observatory cosmic cliffs and jewel-toned ionized gas pillars with internal stellar nursery highlights, 4-point diffraction-spike stars, and telescope crosshair hands",
  defaultColors: {
    face: "#09071a",
    dialBorder: "#2dd4bf",
    hourTicks: "#e0f2fe",
    minuteTicks: "#64748b",
    numbers: "#f8fafc",
    hourHand: "#e2e8f0",
    minuteHand: "#f8fafc",
    secondHand: "#f472b6",
    accent: "#2dd4bf",
    centerCap: "#2dd4bf",
    subdialBg: "#050410"
  },
  renderDial(l, e, c) {
    let n = "";
    if (l.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const r = t * 6;
        t % 5 === 0 ? n += `<line x1="150" y1="15.5" x2="150" y2="24" stroke="${e.hourTicks}" stroke-width="1.9" stroke-linecap="round" transform="rotate(${r} 150 150)"/>` : n += `<line x1="150" y1="17.5" x2="150" y2="21.5" stroke="${e.minuteTicks}" stroke-width="0.85" opacity="0.72" transform="rotate(${r} 150 150)"/>`;
      }
    let a = "";
    for (let t = 0; t < 4; t++) {
      const r = t * 90;
      a += `
        <g transform="rotate(${r} 150 150)">
          <line x1="150" y1="5" x2="150" y2="15" stroke="${e.accent}" stroke-width="1.2"/>
          <line x1="145" y1="10" x2="155" y2="10" stroke="${e.accent}" stroke-width="1.0"/>
          <circle cx="150" cy="10" r="3.2" fill="none" stroke="${e.dialBorder}" stroke-width="0.75" opacity="0.85"/>
        </g>
      `;
    }
    let i = "";
    if (l.showNumbers !== !1) {
      const t = l.showNumbers === "roman";
      for (let r = 0; r < 12; r++) {
        const d = (r * 30 - 90) * (Math.PI / 180), y = 150 + 114 * Math.cos(d), h = 150 + 114 * Math.sin(d) + 3.5, u = t ? x[r] : String(r === 0 ? 12 : r);
        i += `<text x="${y.toFixed(1)}" y="${h.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${t ? "9.2" : "10.2"}" font-weight="700" fill="${e.numbers}" stroke="#050410" stroke-width="1.3" paint-order="stroke">${u}</text>`;
      }
    }
    const o = [
      [48, 66, 0.55],
      [76, 44, 0.5],
      [108, 38, 0.6],
      [134, 48, 0.5],
      [168, 36, 0.55],
      [216, 46, 0.6],
      [244, 72, 0.5],
      [254, 112, 0.6],
      [42, 118, 0.55],
      [56, 154, 0.5],
      [248, 152, 0.55],
      [102, 82, 0.5],
      [172, 92, 0.55],
      [214, 96, 0.5],
      [50, 198, 0.6],
      [242, 196, 0.5]
    ];
    let s = "";
    for (const [t, r, d] of o)
      s += `<circle cx="${t}" cy="${r}" r="${d}" fill="#c7d2fe" opacity="0.52"/>`;
    const p = l.label || "CARINA NEBULA OBSERVATORY";
    return `
      <defs>
        <clipPath id="nebula_pillars_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="nebula_pillars_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="nebula_pillars_soft" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="8" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="nebula_pillars_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.78"/>
        </filter>
        <linearGradient id="nebula_pillars_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="30%" stop-color="#1e293b"/>
          <stop offset="60%" stop-color="#090d1a"/>
          <stop offset="85%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <radialGradient id="nebula_pillars_cosmos_bg" cx="56%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#115e59"/>
          <stop offset="38%" stop-color="#1e1b4b"/>
          <stop offset="72%" stop-color="#130724"/>
          <stop offset="100%" stop-color="#04020a"/>
        </radialGradient>
        <linearGradient id="nebula_pillars_left_cliff" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#fbbf24"/>
          <stop offset="22%" stop-color="#db2777"/>
          <stop offset="56%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#090414"/>
        </linearGradient>
        <linearGradient id="nebula_pillars_center_spire" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stop-color="#5eead4"/>
          <stop offset="26%" stop-color="#7c3aed"/>
          <stop offset="60%" stop-color="#3b0764"/>
          <stop offset="100%" stop-color="#080312"/>
        </linearGradient>
        <linearGradient id="nebula_pillars_right_cliff" x1="0.8" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="28%" stop-color="#9333ea"/>
          <stop offset="62%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#06020e"/>
        </linearGradient>
        <radialGradient id="nebula_pillars_nursery_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.9"/>
          <stop offset="45%" stop-color="#f472b6" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#4c1d95" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Deep-Space Observatory Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#nebula_pillars_bezel)" stroke="#030712" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>
      <g class="observatory-reticles">${a}</g>

      <!-- Clipped Carina Cosmic Cliffs & Ionized Gas Pillars -->
      <g clip-path="url(#nebula_pillars_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#nebula_pillars_cosmos_bg)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>
        ${s}

        <!-- Luminous Ionized Nebula Cloud Filaments -->
        <g filter="url(#nebula_pillars_soft)">
          <ellipse cx="104" cy="96" rx="56" ry="30" fill="#14b8a6" opacity="0.26" transform="rotate(-22 104 96)"/>
          <ellipse cx="188" cy="108" rx="62" ry="34" fill="#db2777" opacity="0.24" transform="rotate(18 188 108)"/>
          <ellipse cx="150" cy="176" rx="74" ry="36" fill="#4f46e5" opacity="0.24"/>
        </g>

        <!-- Left Towering Stardust Pillar & Photo-Evaporated Rim -->
        <path d="M 18 282 L 26 146 C 36 128, 52 132, 62 118 C 68 106, 84 98, 92 110 C 102 126, 94 146, 108 164 C 118 180, 114 232, 118 282 Z" fill="url(#nebula_pillars_left_cliff)"/>
        <path d="M 30 144 C 44 128, 56 130, 66 114 C 74 102, 86 102, 92 114" fill="none" stroke="#fde047" stroke-width="1.3" opacity="0.82"/>
        <path d="M 38 156 C 52 146, 68 150, 74 138" fill="none" stroke="#f472b6" stroke-width="2" opacity="0.55"/>

        <!-- Central Towering Ionized Gas Spire & Internal Stellar Nursery -->
        <path d="M 96 282 C 102 224, 116 174, 124 136 C 128 114, 126 88, 144 74 C 158 64, 168 78, 166 96 C 164 118, 180 132, 178 156 C 176 190, 190 236, 194 282 Z" fill="url(#nebula_pillars_center_spire)"/>
        <path d="M 126 132 C 130 108, 130 86, 146 75 C 156 68, 165 78, 164 94" fill="none" stroke="#5eead4" stroke-width="1.4" opacity="0.85"/>
        <!-- Internal Stellar Nursery Illumination Pockets -->
        <circle cx="148" cy="118" r="22" fill="url(#nebula_pillars_nursery_glow)" filter="url(#nebula_pillars_glow)"/>
        <circle cx="152" cy="176" r="26" fill="url(#nebula_pillars_nursery_glow)" opacity="0.72" filter="url(#nebula_pillars_glow)"/>

        <!-- Right Cosmic Cliff Wall & Dark Molecular Globules -->
        <path d="M 182 282 C 186 228, 192 184, 200 146 C 204 126, 214 108, 232 114 C 248 120, 260 138, 282 152 L 282 282 Z" fill="url(#nebula_pillars_right_cliff)"/>
        <path d="M 200 146 C 206 124, 218 110, 234 116 C 246 121, 258 134, 272 146" fill="none" stroke="#fda4af" stroke-width="1.3" opacity="0.8"/>

        <!-- Foreground Dark Bok Globule Silhouettes -->
        <path d="M 38 228 C 68 206, 98 224, 128 214 C 162 204, 192 228, 234 216 L 268 282 L 28 282 Z" fill="#070312" opacity="0.85"/>
        <circle cx="116" cy="96" r="3.2" fill="#1e1b4b" stroke="#2dd4bf" stroke-width="0.6" opacity="0.8"/>

        <!-- Crisp 4-Point Diffraction-Spike Newborn Blue & Gold Stars -->
        ${f(192, 74, 11.5, "#ffffff", "#67e8f9")}
        ${f(136, 88, 9.5, "#fffbeb", "#fde047")}
        ${f(76, 126, 8.2, "#ffffff", "#f9a8d4")}
        ${f(224, 162, 7.6, "#fffbeb", "#fbbf24")}
        ${f(104, 58, 6.2, "#e0f2fe", "#38bdf8")}
        ${f(232, 92, 5.8, "#ffffff", "#a5f3fc")}
        ${f(154, 146, 6.5, "#fffbeb", "#fde047")}

        <!-- Subtle Telescope Azimuth Crosshair Lines -->
        <line x1="150" y1="24" x2="150" y2="52" stroke="${e.accent}" stroke-width="0.55" opacity="0.35"/>
        <line x1="150" y1="248" x2="150" y2="276" stroke="${e.accent}" stroke-width="0.55" opacity="0.35"/>
        <line x1="24" y1="150" x2="52" y2="150" stroke="${e.accent}" stroke-width="0.55" opacity="0.35"/>
        <line x1="248" y1="150" x2="276" y2="150" stroke="${e.accent}" stroke-width="0.55" opacity="0.35"/>

        <circle cx="150" cy="150" r="118" fill="none" stroke="#04020a" stroke-width="18" opacity="0.34"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${n}</g>
      <g class="numerals">${i}</g>

      <!-- Observatory Nameplate -->
      <rect x="74" y="219" width="152" height="14.5" rx="7.25" fill="#060412" fill-opacity="0.88" stroke="${e.dialBorder}" stroke-width="0.85"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.7" font-weight="700" fill="${e.numbers}" letter-spacing="0.95">${p}</text>
    `;
  },
  renderHands(l, e, c) {
    const n = l.showSeconds !== !1;
    return `
      <!-- Telescope Crosshair Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${c.hourAngle} 150 150)" filter="url(#nebula_pillars_shadow)">
        <path d="M 150 74 L 154.5 144 L 150 156 L 145.5 144 Z" fill="${e.hourHand}" stroke="#090d1a" stroke-width="0.9"/>
        <circle cx="150" cy="100" r="5" fill="#090d1a" stroke="${e.accent}" stroke-width="1.2"/>
        <line x1="150" y1="86" x2="150" y2="132" stroke="${e.accent}" stroke-width="1.2"/>
        <line x1="145.5" y1="100" x2="154.5" y2="100" stroke="${e.accent}" stroke-width="1"/>
      </g>

      <!-- Telescope Crosshair Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${c.minuteAngle} 150 150)" filter="url(#nebula_pillars_shadow)">
        <path d="M 150 38 L 153.5 145 L 150 156 L 146.5 145 Z" fill="${e.minuteHand}" stroke="#090d1a" stroke-width="0.85"/>
        <circle cx="150" cy="64" r="4.2" fill="#090d1a" stroke="${e.accent}" stroke-width="1.1"/>
        <line x1="150" y1="50" x2="150" y2="136" stroke="${e.accent}" stroke-width="1.1"/>
        <line x1="146" y1="64" x2="154" y2="64" stroke="${e.accent}" stroke-width="0.9"/>
      </g>

      ${n ? `
      <!-- Observatory Reticle Second Hand -->
      <g class="hand second-hand" transform="rotate(${c.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="24" stroke="${e.secondHand}" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="150" cy="40" r="4.5" fill="none" stroke="${e.secondHand}" stroke-width="1.1"/>
        <line x1="144" y1="40" x2="156" y2="40" stroke="${e.accent}" stroke-width="0.9"/>
        <polygon points="150,168 147.5,180 152.5,180" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Crosshair Observatory Center Hub -->
      <circle cx="150" cy="150" r="7" fill="#070514" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.5" fill="${e.secondHand}"/>
    `;
  }
};
export {
  b as nebula_pillarsTheme
};
