const u = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function f(r, e, l, i, a) {
  const s = a ? 0 : 1, n = a ? 1 : 0;
  return `M ${(150 - r).toFixed(1)} 150 A ${r} ${e} 0 0 ${s} ${(150 + r).toFixed(1)} 150 L ${(150 + l).toFixed(1)} 150 A ${l} ${i} 0 0 ${n} ${(150 - l).toFixed(1)} 150 Z`;
}
const g = {
  name: "black_hole",
  description: "Event Horizon Accretion supermassive black hole singularity with gold-amber photon ring, warped gravitational-lensing halo arches, Doppler-beamed plasma disk, and gunmetal tungsten bezel",
  defaultColors: {
    face: "#0a0714",
    dialBorder: "#94a3b8",
    hourTicks: "#fde68a",
    minuteTicks: "#64748b",
    numbers: "#f8fafc",
    hourHand: "#e2e8f0",
    minuteHand: "#f8fafc",
    secondHand: "#f97316",
    accent: "#fbbf24",
    centerCap: "#fbbf24",
    subdialBg: "#040308"
  },
  renderDial(r, e, l) {
    let i = "";
    if (r.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const o = t * 6;
        t % 5 === 0 ? i += `
            <g transform="rotate(${o} 150 150)">
              <line x1="150" y1="15" x2="150" y2="24" stroke="${e.hourTicks}" stroke-width="2" stroke-linecap="round"/>
              <path d="M 145 14 Q 150 19 155 14" fill="none" stroke="${e.accent}" stroke-width="0.9" opacity="0.8"/>
            </g>
          ` : i += `<line x1="150" y1="17" x2="150" y2="21.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.75" transform="rotate(${o} 150 150)"/>`;
      }
    let a = "";
    for (let t = 0; t < 12; t++) {
      const o = t * 30;
      a += `<path d="M 141 7 Q 150 13 159 7" fill="none" stroke="${e.dialBorder}" stroke-width="0.8" opacity="0.65" transform="rotate(${o} 150 150)"/>`;
    }
    let s = "";
    if (r.showNumbers !== !1) {
      const t = r.showNumbers === "roman";
      for (let o = 0; o < 12; o++) {
        const c = (o * 30 - 90) * (Math.PI / 180), h = 150 + 114 * Math.cos(c), k = 150 + 114 * Math.sin(c) + 3.5, y = t ? u[o] : String(o === 0 ? 12 : o);
        s += `<text x="${h.toFixed(1)}" y="${k.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${t ? "9.2" : "10.2"}" font-weight="700" fill="${e.numbers}" stroke="#020206" stroke-width="1.3" paint-order="stroke">${y}</text>`;
      }
    }
    const n = [
      [44, 70, 0.8],
      [68, 46, 0.9],
      [96, 36, 0.6],
      [208, 38, 0.8],
      [246, 66, 0.9],
      [260, 114, 0.7],
      [38, 126, 0.6],
      [42, 194, 0.8],
      [70, 232, 0.9],
      [234, 224, 0.8],
      [254, 184, 0.6],
      [194, 256, 0.7]
    ];
    let d = "";
    for (const [t, o, c] of n)
      d += `<circle cx="${t}" cy="${o}" r="${c}" fill="#e2e8f0" opacity="0.72"/>`;
    const p = r.label || "EVENT HORIZON ACCRETION";
    return `
      <defs>
        <clipPath id="black_hole_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="black_hole_plasma_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="black_hole_soft_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="7.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="black_hole_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
        <linearGradient id="black_hole_tungsten" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="28%" stop-color="#334155"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="85%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <radialGradient id="black_hole_void" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#170c26"/>
          <stop offset="55%" stop-color="#06040d"/>
          <stop offset="100%" stop-color="#010104"/>
        </radialGradient>
        <radialGradient id="black_hole_photon_halo" cx="50%" cy="50%" r="50%">
          <stop offset="65%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="78%" stop-color="#fde047" stop-opacity="0.9"/>
          <stop offset="88%" stop-color="#ea580c" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#4c1d95" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="black_hole_doppler_disk" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.15"/>
          <stop offset="14%" stop-color="#fffbeb"/>
          <stop offset="28%" stop-color="#fde047"/>
          <stop offset="48%" stop-color="#f97316"/>
          <stop offset="72%" stop-color="#dc2626"/>
          <stop offset="88%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#4c1d95" stop-opacity="0.15"/>
        </linearGradient>
        <linearGradient id="black_hole_lensing_arch" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="32%" stop-color="#fbbf24"/>
          <stop offset="68%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9333ea"/>
        </linearGradient>
      </defs>

      <!-- Gunmetal Tungsten Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#black_hole_tungsten)" stroke="#020617" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="142" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>
      <g class="spacetime-arcs">${a}</g>

      <!-- Clipped Relativistic Event Horizon & Lensing Accretion Scene -->
      <g clip-path="url(#black_hole_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#black_hole_void)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>
        ${d}

        <!-- Subtle Spacetime Curvature Geodesic Rings -->
        <circle cx="150" cy="150" r="88" fill="none" stroke="#6366f1" stroke-width="0.45" stroke-dasharray="2 5" opacity="0.28"/>
        <circle cx="150" cy="150" r="66" fill="none" stroke="#f97316" stroke-width="0.45" stroke-dasharray="3 4" opacity="0.25"/>

        <!-- Tilted Relativistic Singularity System (-14 deg) -->
        <g transform="rotate(-14 150 150)">
          <!-- Soft Outer Relativistic Plasma Corona -->
          <ellipse cx="150" cy="150" rx="108" ry="28" fill="#ea580c" opacity="0.16" filter="url(#black_hole_soft_glow)"/>
          <circle cx="150" cy="150" r="52" fill="url(#black_hole_photon_halo)" filter="url(#black_hole_plasma_glow)"/>

          <!-- Warped Upper & Lower Gravitational-Lensing Halo Arches (Behind Shadow) -->
          <g filter="url(#black_hole_plasma_glow)">
            <!-- Upper lensed disk arch -->
            <path d="M 96 150 A 54 52 0 0 1 204 150 L 185 150 A 35 34 0 0 0 115 150 Z" fill="url(#black_hole_lensing_arch)" opacity="0.88"/>
            <path d="M 103 150 A 47 45 0 0 1 197 150" fill="none" stroke="#fffbeb" stroke-width="1.3" opacity="0.72"/>
            <!-- Lower lensed secondary arch -->
            <path d="M 106 150 A 44 41 0 0 0 194 150 L 183 150 A 33 32 0 0 1 117 150 Z" fill="url(#black_hole_lensing_arch)" opacity="0.68"/>
          </g>

          <!-- Back Outer Accretion Disk Wings -->
          <path d="${f(108, 17, 46, 8, !1)}" fill="url(#black_hole_doppler_disk)" opacity="0.58"/>

          <!-- Pitch-Black Singularity Shadow Sphere & Glowing Gold-Amber Photon Ring -->
          <circle cx="150" cy="150" r="34.5" fill="none" stroke="#fbbf24" stroke-width="3.0" filter="url(#black_hole_plasma_glow)" opacity="0.92"/>
          <circle cx="150" cy="150" r="33.2" fill="#000000"/>
          <circle cx="150" cy="150" r="33.8" fill="none" stroke="#fef08a" stroke-width="1.3"/>
          <circle cx="150" cy="150" r="33.2" fill="none" stroke="#ffffff" stroke-width="0.65" opacity="0.85"/>

          <!-- Foreground Doppler-Beamed Plasma Accretion Disk Cutting Over Equator -->
          <path d="${f(112, 22, 32.5, 6.2, !0)}" fill="url(#black_hole_doppler_disk)" opacity="0.94" filter="url(#black_hole_plasma_glow)"/>
          <path d="${f(98, 17.5, 33.5, 6.5, !0)}" fill="url(#black_hole_doppler_disk)" opacity="0.92"/>

          <!-- Glowing Relativistic Orbital Plasma Streaks -->
          <path d="M 46 150 A 104 19.5 0 0 0 248 154" fill="none" stroke="#fef08a" stroke-width="1.1" stroke-dasharray="28 14 16 22" opacity="0.82"/>
          <path d="M 56 151 A 94 15.5 0 0 0 232 153" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="18 24 22 18" opacity="0.78"/>
          <path d="M 164 155 A 74 12.5 0 0 0 242 151" fill="none" stroke="#c084fc" stroke-width="1.1" stroke-dasharray="16 10" opacity="0.75"/>
        </g>

        <circle cx="150" cy="150" r="118" fill="none" stroke="#010104" stroke-width="18" opacity="0.34"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${i}</g>
      <g class="numerals">${s}</g>

      <!-- Relativistic Observatory Plaque -->
      <rect x="76" y="219" width="148" height="14.5" rx="7.25" fill="#06040d" fill-opacity="0.88" stroke="${e.dialBorder}" stroke-width="0.85"/>
      <text x="150" y="229" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="${e.numbers}" letter-spacing="1.0">${p}</text>
    `;
  },
  renderHands(r, e, l) {
    const i = r.showSeconds !== !1;
    return `
      <!-- Relativistic Needle Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${l.hourAngle} 150 150)" filter="url(#black_hole_shadow)">
        <polygon points="150,72 153.5,144 150,158 146.5,144" fill="${e.hourHand}" stroke="#020617" stroke-width="0.9"/>
        <line x1="150" y1="80" x2="150" y2="128" stroke="${e.accent}" stroke-width="1.5" stroke-linecap="round"/>
      </g>

      <!-- Relativistic Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${l.minuteAngle} 150 150)" filter="url(#black_hole_shadow)">
        <polygon points="150,36 152.8,145 150,159 147.2,145" fill="${e.minuteHand}" stroke="#020617" stroke-width="0.8"/>
        <line x1="150" y1="44" x2="150" y2="132" stroke="${e.accent}" stroke-width="1.2" stroke-linecap="round"/>
      </g>

      ${i ? `
      <!-- Event Horizon Laser Second Needle -->
      <g class="hand second-hand" transform="rotate(${l.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="23" stroke="${e.secondHand}" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="150" cy="171" r="4.5" fill="#000000" stroke="${e.secondHand}" stroke-width="1.4"/>
        <circle cx="150" cy="30" r="1.8" fill="#fffbeb"/>
      </g>
      ` : ""}

      <!-- Singularity Event-Horizon Center Boss -->
      <circle cx="150" cy="150" r="7.5" fill="#000000" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${e.accent}"/>
    `;
  }
};
export {
  g as black_holeTheme
};
