const x = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
function d(t, e, l, s, i = 1) {
  return `
    <g transform="translate(${t}, ${e}) rotate(${l}) scale(${i})">
      <path d="M 0 -9 C 5 -5 7 1 0 7 C -7 1 -5 -5 0 -9 Z" fill="${s}" stroke="#451a03" stroke-width="0.6"/>
      <line x1="0" y1="-7" x2="0" y2="9" stroke="#fde68a" stroke-width="0.55" opacity="0.7"/>
      <path d="M 0 -2 L 3 -4 M 0 1 L -3 -1" stroke="#fde68a" stroke-width="0.45" opacity="0.6"/>
    </g>
  `;
}
function b(t, e, l, s = 0.9) {
  const i = (l * 0.28).toFixed(1);
  return `<path d="M ${t} ${e - l} Q ${t + Number(i)} ${e - Number(i)} ${t + l} ${e} Q ${t + Number(i)} ${e + Number(i)} ${t} ${e + l} Q ${t - Number(i)} ${e + Number(i)} ${t - l} ${e} Q ${t - Number(i)} ${e - Number(i)} ${t} ${e - l} Z" fill="#fffbeb" opacity="${s}"/>`;
}
const $ = {
  name: "sleepy_owl",
  description: "Storybook starry midnight woodland watch with a cozy feathered owl on an oak branch beneath a buttercream crescent moon, woodgrain bezel, and acorn-twig hands",
  defaultColors: {
    face: "#1e2347",
    dialBorder: "#d99b52",
    hourTicks: "#fde68a",
    minuteTicks: "#94a3b8",
    numbers: "#fef3c7",
    hourHand: "#d97706",
    minuteHand: "#fde68a",
    secondHand: "#fb923c",
    accent: "#f59e0b",
    centerCap: "#fde68a",
    subdialBg: "#131733"
  },
  renderDial(t, e, l) {
    let s = "";
    if (t.showTicks !== !1)
      for (let r = 0; r < 60; r++) {
        const o = r * 6;
        r % 5 === 0 ? s += `<polygon points="150,24 147.8,16 152.2,16" fill="${e.hourTicks}" transform="rotate(${o} 150 150)"/>` : s += `<circle cx="150" cy="19.5" r="0.9" fill="${e.minuteTicks}" opacity="0.75" transform="rotate(${o} 150 150)"/>`;
      }
    let i = "";
    if (t.showNumbers !== !1) {
      const r = t.showNumbers === "roman";
      for (let o = 0; o < 12; o++) {
        const a = (o * 30 - 90) * (Math.PI / 180), f = 150 + 114 * Math.cos(a), w = 150 + 114 * Math.sin(a) + 3.6, u = r ? x[o] : String(o === 0 ? 12 : o);
        i += `<text x="${f.toFixed(1)}" y="${w.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', Georgia, serif" font-size="${r ? "9.2" : "10.5"}" font-weight="700" fill="${e.numbers}" stroke="#121530" stroke-width="1.2" paint-order="stroke">${u}</text>`;
      }
    }
    let n = "";
    const p = [
      { y: 146, xs: [137, 150, 163] },
      { y: 158, xs: [133, 144, 156, 167] },
      { y: 170, xs: [138, 150, 162] }
    ];
    for (const r of p)
      for (const o of r.xs)
        n += `<path d="M ${o - 5} ${r.y} Q ${o} ${r.y + 6.5} ${o + 5} ${r.y}" fill="none" stroke="#c8b090" stroke-width="1.2" stroke-linecap="round"/>`;
    const h = [
      [148, 52, 3.8, 0.92],
      [186, 62, 4.4, 0.95],
      [218, 86, 3.2, 0.85],
      [78, 108, 3.4, 0.85],
      [228, 128, 3, 0.8],
      [94, 142, 2.4, 0.65]
    ];
    let c = "";
    for (const [r, o, a, f] of h)
      c += b(r, o, a, f);
    const y = [
      [130, 62, 1.1],
      [168, 46, 1.3],
      [202, 74, 1.2],
      [72, 82, 1.2],
      [118, 92, 1],
      [234, 106, 1.2],
      [62, 134, 1.1],
      [238, 154, 1.2]
    ];
    for (const [r, o, a] of y)
      c += `<circle cx="${r}" cy="${o}" r="${a}" fill="#fde68a" opacity="0.72"/>`;
    const k = t.label || "STARRY NIGHT · COZY OWL";
    return `
      <defs>
        <clipPath id="sleepy_owl_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="sleepy_owl_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#06081a" flood-opacity="0.65"/>
        </filter>
        <filter id="sleepy_owl_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="sleepy_owl_wood_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#b4743e"/>
          <stop offset="32%" stop-color="#7c4a24"/>
          <stop offset="68%" stop-color="#5c3317"/>
          <stop offset="100%" stop-color="#9c5e2d"/>
        </linearGradient>
        <linearGradient id="sleepy_owl_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f1433"/>
          <stop offset="42%" stop-color="#1e2452"/>
          <stop offset="78%" stop-color="#2f2b63"/>
          <stop offset="100%" stop-color="#3d3068"/>
        </linearGradient>
        <linearGradient id="sleepy_owl_moon_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="55%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <linearGradient id="sleepy_owl_owl_body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6d689e"/>
          <stop offset="52%" stop-color="#4b4675"/>
          <stop offset="100%" stop-color="#332f54"/>
        </linearGradient>
        <radialGradient id="sleepy_owl_disc_grad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="70%" stop-color="#fdecd2"/>
          <stop offset="100%" stop-color="#e5cfb0"/>
        </radialGradient>
        <linearGradient id="sleepy_owl_belly_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef7e6"/>
          <stop offset="100%" stop-color="#e8d4b7"/>
        </linearGradient>
        <linearGradient id="sleepy_owl_bark_grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7c4a26"/>
          <stop offset="55%" stop-color="#522c14"/>
          <stop offset="100%" stop-color="#321909"/>
        </linearGradient>
      </defs>

      <!-- Warm Woodgrain Bezel & Brass Inlay -->
      <circle cx="150" cy="150" r="148" fill="url(#sleepy_owl_wood_bezel)" stroke="#2d1709" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="145" fill="none" stroke="#45210b" stroke-width="0.8" stroke-dasharray="18 7 11 5" opacity="0.45"/>
      <circle cx="150" cy="150" r="142" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.4"/>

      <!-- Clipped Storybook Woodland Scene -->
      <g clip-path="url(#sleepy_owl_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#sleepy_owl_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${e.face}" opacity="0.22"/>

        <!-- Distant Midnight Pine Tree Silhouettes -->
        <path d="M 20 218 L 46 164 L 68 205 L 92 152 L 116 208 L 194 202 L 216 154 L 240 202 L 264 166 L 280 218 L 280 280 L 20 280 Z" fill="#14183b" opacity="0.85"/>
        <path d="M 20 240 Q 90 214 150 225 Q 210 236 280 216 L 280 280 L 20 280 Z" fill="#0d102a"/>

        <!-- Starry Sky & Buttercream Crescent Moon -->
        <g filter="url(#sleepy_owl_glow)">
          ${c}
          <circle cx="102" cy="72" r="19" fill="#fde68a" opacity="0.18"/>
          <path d="M 106 54 A 18 18 0 1 0 116 86 A 14 14 0 1 1 106 54 Z" fill="url(#sleepy_owl_moon_grad)"/>
        </g>

        <!-- Upper Oak Foliage & Autumn Leaves -->
        <path d="M 278 106 Q 246 98 220 110" stroke="#4a2813" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        ${d(234, 102, -32, "#ea580c", 0.92)}
        ${d(252, 109, 28, "#f59e0b", 0.88)}
        ${d(48, 174, -40, "#d97706", 0.9)}
        ${d(66, 198, 130, "#ea580c", 0.85)}
        ${d(238, 188, 52, "#f59e0b", 0.92)}
        ${d(254, 168, -22, "#c2410c", 0.86)}

        <!-- Gnarled Oak Branch -->
        <path d="M 20 202 Q 82 178 150 185 Q 216 192 280 172 L 280 186 Q 216 205 150 198 Q 82 192 20 214 Z" fill="url(#sleepy_owl_bark_grad)" stroke="#241206" stroke-width="0.9"/>
        <path d="M 184 190 Q 204 202 220 216" stroke="#4a2813" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M 48 197 Q 90 186 124 189 M 168 192 Q 212 193 252 181" stroke="#9c6236" stroke-width="0.9" fill="none" opacity="0.5"/>

        <!-- Cozy Plump Slate-Indigo/Violet Owl -->
        <g filter="url(#sleepy_owl_shadow)">
          <!-- Tufted Ear Feathers -->
          <path d="M 122 104 Q 112 88 131 94 Z" fill="#544f82" stroke="#2c284a" stroke-width="0.8"/>
          <path d="M 178 104 Q 188 88 169 94 Z" fill="#544f82" stroke="#2c284a" stroke-width="0.8"/>

          <!-- Plump Owl Body & Tucked Wings -->
          <ellipse cx="150" cy="142" rx="34" ry="42" fill="url(#sleepy_owl_owl_body)" stroke="#292547" stroke-width="1"/>
          <path d="M 116 132 Q 108 156 125 177 Q 133 160 128 132 Z" fill="#3b365e" stroke="#292547" stroke-width="0.8"/>
          <path d="M 184 132 Q 192 156 175 177 Q 167 160 172 132 Z" fill="#3b365e" stroke="#292547" stroke-width="0.8"/>

          <!-- Oatmeal-Cream Scalloped Belly -->
          <ellipse cx="150" cy="156" rx="22" ry="25" fill="url(#sleepy_owl_belly_grad)"/>
          ${n}

          <!-- Creamy Facial Feather Discs -->
          <circle cx="136" cy="117" r="14.5" fill="url(#sleepy_owl_disc_grad)" stroke="#cbb394" stroke-width="0.8"/>
          <circle cx="164" cy="117" r="14.5" fill="url(#sleepy_owl_disc_grad)" stroke="#cbb394" stroke-width="0.8"/>
          <path d="M 131 102 Q 150 112 169 102" fill="none" stroke="#6d689e" stroke-width="3" stroke-linecap="round"/>

          <!-- Expressive Half-Sleepy Warm Golden Eyes -->
          <circle cx="136" cy="118" r="7.2" fill="#f59e0b" opacity="0.28"/>
          <circle cx="164" cy="118" r="7.2" fill="#f59e0b" opacity="0.28"/>
          <path d="M 129.5 117.5 A 6.5 6.5 0 0 0 142.5 117.5 Z" fill="#f59e0b" stroke="#451a03" stroke-width="0.7"/>
          <path d="M 157.5 117.5 A 6.5 6.5 0 0 0 170.5 117.5 Z" fill="#f59e0b" stroke="#451a03" stroke-width="0.7"/>
          <circle cx="136" cy="119.5" r="2.6" fill="#2e1808"/>
          <circle cx="164" cy="119.5" r="2.6" fill="#2e1808"/>
          <circle cx="134.8" cy="118.8" r="0.9" fill="#fffbeb"/>
          <circle cx="162.8" cy="118.8" r="0.9" fill="#fffbeb"/>
          <!-- Sleepy Eyelids -->
          <path d="M 128.5 117 Q 136 121.5 143.5 117" fill="none" stroke="#332f54" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M 156.5 117 Q 164 121.5 171.5 117" fill="none" stroke="#332f54" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Rosy Cheeks & Little Orange Beak -->
          <ellipse cx="126.5" cy="124" rx="3.8" ry="2.2" fill="#f472b6" opacity="0.42"/>
          <ellipse cx="173.5" cy="124" rx="3.8" ry="2.2" fill="#f472b6" opacity="0.42"/>
          <polygon points="150,119 146.5,123.5 150,128.5 153.5,123.5" fill="#fb923c" stroke="#9a3412" stroke-width="0.6"/>

          <!-- Gripping Talons on Oak Branch -->
          <g fill="#f59e0b" stroke="#78350f" stroke-width="0.6">
            <rect x="135" y="180" width="3" height="6.5" rx="1.4"/>
            <rect x="139" y="180.5" width="3" height="6.5" rx="1.4"/>
            <rect x="143" y="180" width="3" height="6" rx="1.4"/>
            <rect x="154" y="180" width="3" height="6" rx="1.4"/>
            <rect x="158" y="180.5" width="3" height="6.5" rx="1.4"/>
            <rect x="162" y="180" width="3" height="6.5" rx="1.4"/>
          </g>
        </g>

        <!-- Subtle Vignette Ring -->
        <circle cx="150" cy="150" r="120" fill="none" stroke="#080a1c" stroke-width="14" opacity="0.32"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1.3"/>
      <g class="ticks">${s}</g>
      <g class="numerals">${i}</g>

      <!-- Storybook Plaque -->
      <rect x="82" y="220" width="136" height="15" rx="7.5" fill="#131733" fill-opacity="0.88" stroke="${e.dialBorder}" stroke-width="0.9"/>
      <text x="150" y="230.2" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="#fef3c7" letter-spacing="1">${k}</text>
    `;
  },
  renderHands(t, e, l) {
    const s = t.showSeconds !== !1;
    return `
      <!-- Sculpted Acorn Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${l.hourAngle} 150 150)" filter="url(#sleepy_owl_shadow)">
        <path d="M 148.2 150 L 147.6 100 L 152.4 100 L 151.8 150 Z" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <ellipse cx="150" cy="86" rx="5.5" ry="7.2" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.8"/>
        <path d="M 143.8 92 C 144 97 156 97 156.2 92 C 154 88 146 88 143.8 92 Z" fill="${e.accent}" stroke="#451a03" stroke-width="0.8"/>
        <polygon points="150,76 148.2,81 151.8,81" fill="${e.accent}"/>
      </g>

      <!-- Carved Woodland Twig & Leaf Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${l.minuteAngle} 150 150)" filter="url(#sleepy_owl_shadow)">
        <path d="M 148.4 152 L 148.8 44 L 150 38 L 151.2 44 L 151.6 152 Z" fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.8"/>
        <path d="M 150 62 Q 157 56 155 48 Q 149 52 150 62 Z" fill="${e.accent}" stroke="#451a03" stroke-width="0.6"/>
        <path d="M 150 84 Q 144 79 145 73 Q 150 76 150 84 Z" fill="${e.accent}" stroke="#451a03" stroke-width="0.6"/>
      </g>

      ${s ? `
      <!-- Firefly Starlight Second Hand -->
      <g class="hand second-hand" transform="rotate(${l.secondAngle} 150 150)">
        <line x1="150" y1="178" x2="150" y2="28" stroke="${e.secondHand}" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="150" cy="30" r="2.4" fill="#fffbeb" stroke="${e.secondHand}" stroke-width="0.9"/>
        <circle cx="150" cy="172" r="3.6" fill="${e.secondHand}" stroke="#fffbeb" stroke-width="0.7"/>
      </g>
      ` : ""}

      <!-- Carved Wood & Brass Hub -->
      <circle cx="150" cy="150" r="7" fill="#2d1709" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${e.secondHand}"/>
    `;
  }
};
export {
  $ as sleepy_owlTheme
};
