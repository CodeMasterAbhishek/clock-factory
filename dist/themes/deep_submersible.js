const p = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], u = {
  name: "deep_submersible",
  description: "Abyssal ocean exploration bathysphere porthole clock with bolted cast-bronze rim, submersible floodlights, glowing jellyfish, and depth needle hands",
  defaultColors: {
    face: "#021226",
    dialBorder: "#d97706",
    hourTicks: "#fde047",
    minuteTicks: "#38bdf8",
    numbers: "#e0f2fe",
    hourHand: "#fde047",
    minuteHand: "#f8fafc",
    secondHand: "#22d3ee",
    accent: "#d97706",
    centerCap: "#fde047",
    subdialBg: "#010a17"
  },
  renderDial(r, e, s) {
    let o = "";
    if (r.showTicks !== !1)
      for (let t = 0; t < 60; t++) {
        const i = t * 6;
        t % 5 === 0 ? o += `<line x1="150" y1="15" x2="150" y2="24" stroke="${e.hourTicks}" stroke-width="2" transform="rotate(${i} 150 150)"/>` : o += `<line x1="150" y1="17" x2="150" y2="20.5" stroke="${e.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${i} 150 150)"/>`;
      }
    let l = "";
    if (r.showNumbers !== !1) {
      const t = r.showNumbers === "roman";
      for (let i = 0; i < 12; i++) {
        const n = (i * 30 - 90) * (Math.PI / 180), c = 150 + 114 * Math.cos(n), f = 150 + 114 * Math.sin(n) + 3.6, h = t ? p[i] : String(i === 0 ? 12 : i);
        l += `<text x="${c.toFixed(1)}" y="${f.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${t ? "9" : "10"}" font-weight="800" fill="${e.numbers}" stroke="#010a17" stroke-width="1" paint-order="stroke">${h}</text>`;
      }
    }
    let a = "";
    for (let t = 0; t < 12; t++)
      a += `<circle cx="150" cy="10.5" r="2.6" fill="#78350f" stroke="#fde68a" stroke-width="0.6" transform="rotate(${t * 30} 150 150)"/>`;
    const d = r.label || "BATHYSPHERE · -3800M";
    return `
      <defs>
        <clipPath id="deep_submersible_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="deep_submersible_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="deep_submersible_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.75"/>
        </filter>
        <linearGradient id="deep_submersible_bronze" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="40%" stop-color="#b45309"/>
          <stop offset="75%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="deep_submersible_beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#021226" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Cast Bronze 12-Rivet Bathysphere Porthole Housing -->
      <circle cx="150" cy="150" r="148" fill="url(#deep_submersible_bronze)" stroke="#451a03" stroke-width="1.6"/>
      ${a}
      <circle cx="150" cy="150" r="140" fill="${e.face}" stroke="${e.dialBorder}" stroke-width="1.3"/>

      <g clip-path="url(#deep_submersible_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${e.face}"/>

        <!-- Abyssal Floodlight Cones Cutting Into Midnight Trench -->
        <polygon points="56,96 176,178 134,218" fill="url(#deep_submersible_beam)"/>
        <polygon points="244,96 124,178 166,218" fill="url(#deep_submersible_beam)"/>

        <!-- Jagged Abyssal Ocean Floor & Thermal Vent Smoke Plume -->
        <path d="M 20 202 L 74 188 L 122 204 L 188 184 L 242 198 L 280 186 L 280 280 L 20 280 Z" fill="#010913" stroke="#0c4a6e" stroke-width="0.9"/>

        <!-- Glowing Bioluminescent Abyssal Jellyfish inside Floodlight -->
        <g transform="translate(150, 114)" filter="url(#deep_submersible_glow)">
          <path d="M -18 4 A 18 16 0 0 1 18 4 Z" fill="#22d3ee" fill-opacity="0.7" stroke="#a5f3fc" stroke-width="1"/>
          <path d="M -10 4 Q -12 18 -8 28 M -3 4 Q -1 20 -5 30 M 5 4 Q 7 20 3 29 M 12 4 Q 14 18 10 26" fill="none" stroke="#67e8f9" stroke-width="1.2" opacity="0.8"/>
        </g>

        <!-- Rising Marine Snow & Pressure Bubbles -->
        <circle cx="96" cy="142" r="1.5" fill="#7dd3fc" opacity="0.65"/>
        <circle cx="204" cy="138" r="1.8" fill="#7dd3fc" opacity="0.65"/>
        <circle cx="114" cy="172" r="1.2" fill="#e0f2fe" opacity="0.5"/>
        <circle cx="192" cy="168" r="1.4" fill="#e0f2fe" opacity="0.5"/>

        <!-- Heavy Porthole Rim Glass Reflection -->
        <path d="M 64 78 A 96 96 0 0 1 112 48" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.25"/>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${e.dialBorder}" stroke-width="1"/>
      <g class="ticks">${o}</g>
      <g class="numerals">${l}</g>

      <rect x="84" y="218" width="132" height="14" rx="7" fill="#010a17" fill-opacity="0.92" stroke="${e.dialBorder}" stroke-width="0.8"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.6" font-weight="700" fill="#fde047" letter-spacing="1">${d}</text>
    `;
  },
  renderHands(r, e, s) {
    const o = r.showSeconds !== !1;
    return `
      <!-- Brass Depth-Gauge Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${s.hourAngle} 150 150)" filter="url(#deep_submersible_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${e.hourHand}" stroke="#451a03" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#451a03" stroke-width="1.2"/>
      </g>

      <!-- Floodlight Needle Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${s.minuteAngle} 150 150)" filter="url(#deep_submersible_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${e.minuteHand}" stroke="#451a03" stroke-width="0.9"/>
      </g>

      ${o ? `
      <!-- Bioluminescent Sonar Second Hand -->
      <g class="hand second-hand" transform="rotate(${s.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${e.secondHand}" stroke-width="1.6"/>
        <circle cx="150" cy="171" r="4" fill="${e.accent}" stroke="#010a17" stroke-width="0.7"/>
        <circle cx="150" cy="30" r="2.2" fill="${e.secondHand}"/>
      </g>
      ` : ""}

      <!-- Bronze Bathysphere Hatch Hub -->
      <circle cx="150" cy="150" r="7" fill="#451a03" stroke="${e.centerCap}" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.6" fill="${e.secondHand}"/>
    `;
  }
};
export {
  u as deep_submersibleTheme
};
