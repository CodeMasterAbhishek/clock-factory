import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export const chrono_portalTheme: ClockThemeRenderer = {
  name: 'chrono_portal',
  description: 'Futuristic white ceramic test-chamber clock with opposing glowing cyan and molten-orange spatial warp portals framing a suspended companion cube',
  defaultColors: {
    face: '#f1f5f9',
    dialBorder: '#334155',
    hourTicks: '#0f172a',
    minuteTicks: '#64748b',
    numbers: '#0f172a',
    hourHand: '#0284c7',
    minuteHand: '#0f172a',
    secondHand: '#f97316',
    accent: '#06b6d4',
    centerCap: '#f97316',
    subdialBg: '#e2e8f0'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<rect x="148.5" y="14" width="3" height="8" rx="0.8" fill="${colors.hourTicks}" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<line x1="150" y1="16" x2="150" y2="20" stroke="${colors.minuteTicks}" stroke-width="0.9" opacity="0.6" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 114 * Math.cos(rad);
        const ry = 150 + 114 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}">${txt}</text>`;
      }
    }

    const labelText = options.label || 'TEST CHAMBER · 19';

    return `
      <defs>
        <clipPath id="chrono_portal_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <pattern id="chrono_portal_panels" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="none" stroke="#cbd5e1" stroke-width="1"/>
          <circle cx="4" cy="4" r="0.9" fill="#94a3b8"/>
        </pattern>
        <filter id="chrono_portal_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="chrono_portal_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f172a" flood-opacity="0.45"/>
        </filter>
        <linearGradient id="chrono_portal_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="50%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
        <radialGradient id="chrono_portal_blue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="65%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0ea5e9"/>
        </radialGradient>
        <radialGradient id="chrono_portal_orange" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="65%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#f97316"/>
        </radialGradient>
      </defs>

      <!-- Brushed Lab-Steel Instrument Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#chrono_portal_bezel)" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="150" cy="150" r="141" fill="#ffffff" stroke="${colors.dialBorder}" stroke-width="1.2"/>

      <g clip-path="url(#chrono_portal_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}"/>
        <rect x="20" y="20" width="260" height="260" fill="url(#chrono_portal_panels)"/>

        <!-- Left Cyan Entrance Spatial Portal at 9 o'clock -->
        <g filter="url(#chrono_portal_glow)">
          <ellipse cx="78" cy="150" rx="16" ry="38" fill="url(#chrono_portal_blue)" stroke="#38bdf8" stroke-width="3"/>
          <ellipse cx="78" cy="150" rx="8" ry="26" fill="#0c4a6e" opacity="0.65"/>
        </g>

        <!-- Right Molten-Orange Exit Spatial Portal at 3 o'clock -->
        <g filter="url(#chrono_portal_glow)">
          <ellipse cx="222" cy="150" rx="16" ry="38" fill="url(#chrono_portal_orange)" stroke="#fb923c" stroke-width="3"/>
          <ellipse cx="222" cy="150" rx="8" ry="26" fill="#7c2d12" opacity="0.65"/>
        </g>

        <!-- Quantum Energy Beam Linking Both Portals -->
        <line x1="94" y1="150" x2="128" y2="150" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>
        <line x1="172" y1="150" x2="206" y2="150" stroke="#f97316" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>

        <!-- Suspended Weighted Companion Cube at Center -->
        <g transform="translate(150, 150)">
          <rect x="-18" y="-18" width="36" height="36" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <rect x="-12" y="-12" width="24" height="24" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="0.9"/>
          <polygon points="-18,-18 -10,-18 -18,-10" fill="#475569"/>
          <polygon points="18,-18 10,-18 18,-10" fill="#475569"/>
          <polygon points="-18,18 -10,18 -18,10" fill="#475569"/>
          <polygon points="18,18 10,18 18,10" fill="#475569"/>
          <path d="M 0 6 C -6 2 -8 -3 -4 -6 C -2 -8 0 -5 0 -4 C 0 -5 2 -8 4 -6 C 8 -3 6 2 0 6 Z" fill="#f472b6" stroke="#be185d" stroke-width="0.7"/>
        </g>
      </g>

      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <rect x="86" y="218" width="128" height="14" rx="2" fill="#0f172a" stroke="#475569" stroke-width="0.9"/>
      <text x="150" y="227.5" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="700" fill="#f8fafc" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Blue Portal-Gun Conduit Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#chrono_portal_shadow)">
        <polygon points="150,76 144.8,144 150,153 155.2,144" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.9"/>
        <line x1="150" y1="84" x2="150" y2="140" stroke="#ffffff" stroke-width="1.2"/>
      </g>

      <!-- Ceramic Lab Precision Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#chrono_portal_shadow)">
        <polygon points="150,38 146.5,146 150,154 153.5,146" fill="${colors.minuteHand}" stroke="#ffffff" stroke-width="0.8"/>
      </g>

      ${showSeconds ? `
      <!-- Molten Orange Exit-Portal Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="180" x2="150" y2="27" stroke="${colors.secondHand}" stroke-width="1.7"/>
        <circle cx="150" cy="171" r="4" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.8"/>
        <circle cx="150" cy="30" r="2.2" fill="${colors.secondHand}"/>
      </g>
      ` : ''}

      <!-- Aperture Lens Pivot -->
      <circle cx="150" cy="150" r="7" fill="#0f172a" stroke="#e2e8f0" stroke-width="2"/>
      <circle cx="150" cy="150" r="2.8" fill="${colors.centerCap}"/>
    `;
  }
};
