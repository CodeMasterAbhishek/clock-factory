const $ = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], m = {
  name: "abyssal_diver",
  description: "Abyssal 300M ceramic tool diver with scalloped unidirectional 60-minute dive bezel, engraved wave-guilloche dial, luminous markers, and broad-arrow hands",
  defaultColors: {
    face: "#061a36",
    dialBorder: "#0b1322",
    hourTicks: "#e6fff5",
    minuteTicks: "#94a3b8",
    numbers: "#f1f5f9",
    hourHand: "#e2e8f0",
    minuteHand: "#f8fafc",
    secondHand: "#38bdf8",
    accent: "#22d3ee",
    centerCap: "#cbd5e1",
    subdialBg: "#040e1f"
  },
  renderDial(r, t, s) {
    let l = "";
    for (let e = 0; e < 48; e++) {
      const i = e * 7.5;
      l += `<circle cx="150" cy="3.2" r="2.7" fill="#0f172a" transform="rotate(${i} 150 150)"/>`;
    }
    let a = "";
    for (let e = 1; e < 60; e++) {
      const i = e * 6, o = e % 10 === 0, h = e % 5 === 0, c = e <= 15;
      if (o) {
        const d = (i - 90) * (Math.PI / 180), p = 150 + 132.5 * Math.cos(d), g = 150 + 132.5 * Math.sin(d) + 3.2;
        a += `<text x="${p.toFixed(1)}" y="${g.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="9.5" font-weight="800" fill="#f8fafc" transform="rotate(${i} ${p.toFixed(1)} ${(g - 3.2).toFixed(1)})">${e}</text>`;
      } else h ? a += `<rect x="148.8" y="12.5" width="2.4" height="10" rx="0.8" fill="${c ? t.accent : "#e2e8f0"}" transform="rotate(${i} 150 150)"/>` : c && (a += `<line x1="150" y1="13.5" x2="150" y2="21.5" stroke="${t.accent}" stroke-width="1.35" stroke-linecap="round" transform="rotate(${i} 150 150)"/>`);
    }
    let f = "";
    for (let e = 34; e <= 266; e += 11) {
      const i = `M 24 ${e} Q 55 ${e - 5} 86 ${e} T 148 ${e} T 210 ${e} T 272 ${e}`;
      f += `<path d="${i}" fill="none" stroke="#38bdf8" stroke-width="1.05" opacity="0.16"/>`, f += `<path d="M 24 ${e + 2} Q 55 ${e - 3} 86 ${e + 2} T 148 ${e + 2} T 210 ${e + 2} T 272 ${e + 2}" fill="none" stroke="#020617" stroke-width="1.2" opacity="0.45"/>`;
    }
    let y = "";
    if (r.showTicks !== !1)
      for (let e = 0; e < 60; e++) {
        const i = e * 6, o = e % 5 === 0;
        y += `<line x1="150" y1="30.5" x2="150" y2="${o ? "37.5" : "35"}" stroke="${o ? t.hourTicks : t.minuteTicks}" stroke-width="${o ? "1.6" : "0.85"}" opacity="${o ? "0.95" : "0.78"}" transform="rotate(${i} 150 150)"/>`;
      }
    let n = "";
    for (let e = 0; e < 12; e++) {
      if (e === 3) continue;
      const i = e * 30;
      e === 0 ? n += `
          <g filter="url(#abyssal_diver_lume_glow)">
            <polygon points="141.5,41 158.5,41 150,60" fill="${t.hourTicks}" stroke="#64748b" stroke-width="1.4" stroke-linejoin="round"/>
          </g>
        ` : e === 6 || e === 9 ? n += `
          <g transform="rotate(${i} 150 150)" filter="url(#abyssal_diver_lume_glow)">
            <rect x="146.5" y="41" width="7" height="16" rx="1.4" fill="${t.hourTicks}" stroke="#64748b" stroke-width="1.2"/>
          </g>
        ` : n += `
          <g transform="rotate(${i} 150 150)" filter="url(#abyssal_diver_lume_glow)">
            <circle cx="150" cy="49" r="5.6" fill="${t.hourTicks}" stroke="#64748b" stroke-width="1.3"/>
          </g>
        `;
    }
    let u = "";
    if (r.showNumbers !== !1) {
      const e = r.showNumbers === "roman";
      for (let i = 0; i < 12; i++) {
        const o = (i * 30 - 90) * (Math.PI / 180), h = 150 + 72 * Math.cos(o), c = 150 + 72 * Math.sin(o) + 2.8, d = e ? $[i] : String(i === 0 ? 12 : i);
        u += `<text x="${h.toFixed(1)}" y="${c.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${e ? "7.5" : "8.2"}" font-weight="800" fill="${t.numbers}" opacity="0.88">${d}</text>`;
      }
    }
    const x = s.date ?? 12, k = r.label || "ABYSSAL 300M CERAMIC DIVER";
    return `
      <defs>
        <clipPath id="abyssal_diver_dial_clip">
          <circle cx="150" cy="150" r="120"/>
        </clipPath>
        <filter id="abyssal_diver_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
        <filter id="abyssal_diver_lume_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="0" stdDeviation="1.8" flood-color="#38bdf8" flood-opacity="0.45"/>
        </filter>
        <linearGradient id="abyssal_diver_steel_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="35%" stop-color="#94a3b8"/>
          <stop offset="70%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="abyssal_diver_ceramic_insert" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="45%" stop-color="#0a1120"/>
          <stop offset="100%" stop-color="#172554"/>
        </linearGradient>
        <radialGradient id="abyssal_diver_depth_vignette" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.22"/>
          <stop offset="68%" stop-color="#061a36" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="0.72"/>
        </radialGradient>
      </defs>

      <!-- Scalloped Marine Stainless Steel Unidirectional Dive Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#abyssal_diver_steel_bezel)" stroke="#0f172a" stroke-width="1"/>
      <g class="bezel-scallops">${l}</g>
      <circle cx="150" cy="150" r="143" fill="url(#abyssal_diver_ceramic_insert)" stroke="${t.dialBorder}" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="122" fill="none" stroke="#94a3b8" stroke-width="1.4"/>

      <!-- Ceramic Dive Bezel Scale & Luminous 12 O'Clock Pyramid Pip -->
      <g class="dive-bezel-scale">
        ${a}
        <polygon points="143,10 157,10 150,23.5" fill="#94a3b8" stroke="#0f172a" stroke-width="0.7"/>
        <circle cx="150" cy="15.2" r="2.7" fill="${t.accent}" stroke="#f8fafc" stroke-width="0.8" filter="url(#abyssal_diver_lume_glow)"/>
      </g>

      <!-- Clipped Deep Abyssal-Navy Wave-Guilloche Dial -->
      <g clip-path="url(#abyssal_diver_dial_clip)">
        <rect x="24" y="24" width="252" height="252" fill="${t.face}"/>
        <rect x="24" y="24" width="252" height="252" fill="url(#abyssal_diver_depth_vignette)"/>

        <!-- Engraved Sinusoidal Wave Guilloche -->
        <g class="wave-guilloche">${f}</g>

        <!-- Angled Inner Rehaut Ring -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#020617" stroke-width="9" opacity="0.5"/>
        <circle cx="150" cy="150" r="110.5" fill="none" stroke="#64748b" stroke-width="0.7" opacity="0.75"/>

        <!-- Depth Rating & Marine Dial Signatures -->
        <text x="150" y="102" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.6" font-weight="800" fill="${t.numbers}" letter-spacing="2.2">ABYSSAL</text>
        <text x="150" y="112" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6" font-weight="800" fill="${t.accent}" letter-spacing="1.2">300M / 1000FT</text>
        <text x="150" y="191" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.8" font-weight="700" fill="${t.numbers}" letter-spacing="0.9">${k}</text>

        <!-- Bevelled Live Date Aperture at 3 o'clock -->
        <g>
          <rect x="228" y="140" width="26" height="20" rx="2.4" fill="url(#abyssal_diver_steel_bezel)" stroke="#0f172a" stroke-width="0.8"/>
          <rect x="230.5" y="142.5" width="21" height="15" rx="1.2" fill="#f8fafc" stroke="#334155" stroke-width="0.6"/>
          <text x="241" y="153.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#0f172a">${x}</text>
        </g>
      </g>

      <!-- Rehaut Ticks, Beveled Luminous Markers & Numerals -->
      <g class="ticks">${y}</g>
      <g class="markers">${n}</g>
      <g class="numerals">${u}</g>
    `;
  },
  renderHands(r, t, s) {
    const l = r.showSeconds !== !1;
    return `
      <!-- Bold Luminous Broad-Arrow Diver Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${s.hourAngle} 150 150)" filter="url(#abyssal_diver_shadow)">
        <polygon points="150,70 140.5,91 146.5,91 146.2,162 153.8,162 153.5,91 159.5,91" fill="${t.hourHand}" stroke="#0f172a" stroke-width="0.9" stroke-linejoin="round"/>
        <polygon points="150,74 143.5,88.5 156.5,88.5" fill="${t.hourTicks}"/>
        <rect x="148.2" y="92" width="3.6" height="46" rx="0.8" fill="${t.hourTicks}"/>
      </g>

      <!-- Bold Luminous Sword Diver Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${s.minuteAngle} 150 150)" filter="url(#abyssal_diver_shadow)">
        <polygon points="150,32 145.5,48 146.5,163 153.5,163 154.5,48" fill="${t.minuteHand}" stroke="#0f172a" stroke-width="0.9" stroke-linejoin="round"/>
        <polygon points="150,37 147.6,50 148.1,138 151.9,138 152.4,50" fill="${t.hourTicks}"/>
        <line x1="150" y1="36" x2="150" y2="140" stroke="#94a3b8" stroke-width="0.45" opacity="0.65"/>
      </g>

      ${l ? `
      <!-- High-Visibility Marine Lollipop Second Hand -->
      <g class="hand second-hand" transform="rotate(${s.secondAngle} 150 150)" filter="url(#abyssal_diver_shadow)">
        <line x1="150" y1="28" x2="150" y2="178" stroke="${t.secondHand}" stroke-width="1.65" stroke-linecap="round"/>
        <circle cx="150" cy="54" r="4.6" fill="${t.accent}" stroke="#0f172a" stroke-width="1"/>
        <circle cx="150" cy="175" r="2.8" fill="${t.secondHand}" stroke="#0f172a" stroke-width="0.7"/>
      </g>
      ` : ""}

      <!-- Brushed Marine Steel Center Cap -->
      <circle cx="150" cy="150" r="6.5" fill="${t.centerCap}" stroke="#0f172a" stroke-width="0.9"/>
      <circle cx="150" cy="150" r="2.6" fill="#1e293b"/>
    `;
  }
};
export {
  m as abyssal_diverTheme
};
