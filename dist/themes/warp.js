const a = {
  name: "warp",
  description: "Pulsing energy reactor with metallic struts",
  defaultColors: {},
  renderDial(o, s, r) {
    let e = "";
    for (let t = 0; t < 12; t++)
      e += `<rect x="146" y="10" width="8" height="15" fill="#94a3b8" transform="rotate(${t * 30} 150 150)"/>`;
    return `
      
      
      <defs>
        <clipPath id="warp_dial_clip">
          <circle cx="150" cy="150" r="145"/>
        </clipPath>
        <filter id="hand_shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.5"/>
        </filter>
        <radialGradient id="warp_grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="20%" stop-color="#3b82f6"/>
          <stop offset="60%" stop-color="#1e3a8a"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
      </defs>
      <circle cx="150" cy="150" r="145" fill="url(#warp_grad)" />
      <!-- Struts -->
      <path d="M 150 150 L 150 5 Z M 150 150 L 295 150 Z M 150 150 L 150 295 Z M 150 150 L 5 150 Z" stroke="#334155" stroke-width="8"/>
      <circle cx="150" cy="150" r="145" fill="none" stroke="#475569" stroke-width="10"/>
      <circle cx="150" cy="150" r="60" fill="none" stroke="#60a5fa" stroke-width="4" stroke-dasharray="10 15"/>
    
      <g class="ticks">${e}</g>
    `;
  },
  renderHands(o, s, r) {
    return `
      
      <line x1="150" y1="150" x2="150" y2="70" stroke="#ffffff" stroke-width="8" stroke-linecap="round" filter="drop-shadow(0 0 4px #3b82f6)" transform="rotate(${r.hourAngle} 150 150)"/>
      <line x1="150" y1="150" x2="150" y2="35" stroke="#bfdbfe" stroke-width="4" stroke-linecap="round" filter="drop-shadow(0 0 6px #60a5fa)" transform="rotate(${r.minuteAngle} 150 150)"/>
      ${o.showSeconds !== !1 ? `<line x1="150" y1="160" x2="150" y2="15" stroke="#93c5fd" stroke-width="2" transform="rotate(${r.secondAngle} 150 150)"/>` : ""}
      <circle cx="150" cy="150" r="15" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2"/>
    
    
    `;
  }
};
export {
  a as warpTheme
};
