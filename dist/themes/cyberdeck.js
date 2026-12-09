const l = {
  name: "cyberdeck",
  description: "Neon yellow circuit board traces and microchip hub",
  defaultColors: {},
  renderDial(c, i, e) {
    let t = "";
    for (let r = 0; r < 12; r++)
      t += `<rect x="147" y="10" width="6" height="10" fill="#eab308" transform="rotate(${r * 30} 150 150)"/>`, t += `<line x1="150" y1="20" x2="150" y2="25" stroke="#ca8a04" stroke-width="2" transform="rotate(${r * 30} 150 150)"/>`;
    return `
      
      
      <circle cx="150" cy="150" r="145" fill="#09090b" stroke="#eab308" stroke-width="2"/>
      <!-- Circuit Traces -->
      <g fill="none" stroke="#a16207" stroke-width="2">
        <path d="M 150 150 L 100 100 L 40 100" />
        <circle cx="40" cy="100" r="3" fill="#eab308"/>
        <path d="M 150 150 L 200 100 L 200 40" />
        <circle cx="200" cy="40" r="3" fill="#eab308"/>
        <path d="M 150 150 L 100 200 L 100 260" />
        <circle cx="100" cy="260" r="3" fill="#eab308"/>
        <path d="M 150 150 L 200 200 L 260 200" />
        <circle cx="260" cy="200" r="3" fill="#eab308"/>
      </g>
    
      <g class="ticks">${t}</g>
    `;
  },
  renderHands(c, i, e) {
    return `
      
      <!-- Traces as hands -->
      <path d="M 148 150 L 148 80 L 152 80 L 152 150 Z" fill="#facc15" transform="rotate(${e.hourAngle} 150 150)"/>
      <path d="M 149 150 L 149 40 L 151 40 L 151 150 Z" fill="#fde047" transform="rotate(${e.minuteAngle} 150 150)"/>
      ${c.showSeconds !== !1 ? `
        <g transform="rotate(${e.secondAngle} 150 150)">
          <line x1="150" y1="160" x2="150" y2="25" stroke="#ef4444" stroke-width="1.5"/>
          <rect x="148" y="25" width="4" height="4" fill="#ef4444"/>
        </g>
      ` : ""}
      <!-- Microchip Center -->
      <rect x="140" y="140" width="20" height="20" fill="#18181b" stroke="#eab308" stroke-width="2"/>
    
    
    `;
  }
};
export {
  l as cyberdeckTheme
};
