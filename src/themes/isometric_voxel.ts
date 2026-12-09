import { ClockThemeRenderer, ThemeColors, ClockOptions, TimeData } from '../types';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

interface VoxelSpec {
  ix: number;
  iy: number;
  iz: number;
  kind: 'grass' | 'soil' | 'stone' | 'water' | 'trunk' | 'leaf';
}

function isoProject(ix: number, iy: number, iz: number, ox: number, oy: number, s: number): { cx: number; cy: number } {
  const dx = s * 0.866;
  const dy = s * 0.5;
  return {
    cx: ox + (ix - iy) * dx,
    cy: oy + (ix + iy) * dy - iz * s
  };
}

function renderIsoCube(
  cx: number,
  cy: number,
  s: number,
  topFill: string,
  leftFill: string,
  rightFill: string,
  stroke = '#1e293b',
  grassLip = false
): string {
  const dx = s * 0.866;
  const dy = s * 0.5;
  const topPts = `${cx.toFixed(1)},${(cy - dy).toFixed(1)} ${(cx + dx).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + dy).toFixed(1)} ${(cx - dx).toFixed(1)},${cy.toFixed(1)}`;
  const leftPts = `${(cx - dx).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + dy).toFixed(1)} ${cx.toFixed(1)},${(cy + dy + s).toFixed(1)} ${(cx - dx).toFixed(1)},${(cy + s).toFixed(1)}`;
  const rightPts = `${cx.toFixed(1)},${(cy + dy).toFixed(1)} ${(cx + dx).toFixed(1)},${cy.toFixed(1)} ${(cx + dx).toFixed(1)},${(cy + s).toFixed(1)} ${cx.toFixed(1)},${(cy + dy + s).toFixed(1)}`;

  let lip = '';
  if (grassLip) {
    const lh = s * 0.28;
    const leftLip = `${(cx - dx).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + dy).toFixed(1)} ${cx.toFixed(1)},${(cy + dy + lh).toFixed(1)} ${(cx - dx).toFixed(1)},${(cy + lh).toFixed(1)}`;
    const rightLip = `${cx.toFixed(1)},${(cy + dy).toFixed(1)} ${(cx + dx).toFixed(1)},${cy.toFixed(1)} ${(cx + dx).toFixed(1)},${(cy + lh).toFixed(1)} ${cx.toFixed(1)},${(cy + dy + lh).toFixed(1)}`;
    lip = `<polygon points="${leftLip}" fill="#22c55e"/><polygon points="${rightLip}" fill="#16a34a"/>`;
  }

  return `
    <g>
      <polygon points="${topPts}" fill="${topFill}" stroke="${stroke}" stroke-width="0.45" stroke-linejoin="round"/>
      <polygon points="${leftPts}" fill="${leftFill}" stroke="${stroke}" stroke-width="0.45" stroke-linejoin="round"/>
      <polygon points="${rightPts}" fill="${rightFill}" stroke="${stroke}" stroke-width="0.45" stroke-linejoin="round"/>
      ${lip}
    </g>
  `;
}

function renderCloudCluster(x: number, y: number, w: number, h: number): string {
  return `
    <g opacity="0.92">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#ffffff"/>
      <rect x="${x + w * 0.18}" y="${y - h * 0.55}" width="${w * 0.58}" height="${h * 0.7}" rx="1.5" fill="#ffffff"/>
      <rect x="${x + 2}" y="${y + h * 0.68}" width="${w - 4}" height="${h * 0.35}" rx="1" fill="#bae6fd"/>
    </g>
  `;
}

export const isometric_voxelTheme: ClockThemeRenderer = {
  name: 'isometric_voxel',
  description: 'Skyblock Voxel Island floating 3D isometric cube terrain with shaded grass voxels, oak tree, floating lantern block, cascading cyan waterfall, and cobblestone bezel',
  defaultColors: {
    face: '#0284c7',
    dialBorder: '#94a3b8',
    hourTicks: '#38bdf8',
    minuteTicks: '#e2e8f0',
    numbers: '#f8fafc',
    hourHand: '#38bdf8',
    minuteHand: '#fde047',
    secondHand: '#f97316',
    accent: '#22d3ee',
    centerCap: '#64748b',
    subdialBg: '#0f172a'
  },
  renderDial(options: ClockOptions, colors: ThemeColors, _time: TimeData): string {
    // Carved Cobblestone Dungeon Bezel Block Seams
    let cobbleJoints = '';
    for (let i = 0; i < 24; i++) {
      const angle = i * 15;
      cobbleJoints += `
        <g transform="rotate(${angle} 150 150)">
          <line x1="150" y1="2.5" x2="150" y2="18.5" stroke="#0f172a" stroke-width="1.3" opacity="0.72"/>
          <line x1="151.2" y1="4" x2="151.2" y2="17" stroke="#cbd5e1" stroke-width="0.6" opacity="0.35"/>
          <rect x="152.5" y="${i % 2 === 0 ? '4.5' : '11.5'}" width="11" height="4.5" rx="0.8" fill="#94a3b8" opacity="0.16"/>
        </g>
      `;
    }

    // Build Isometric Skyblock Island Voxels
    const voxels: VoxelSpec[] = [];
    // Underside deep stone stalactite core (iz = -2)
    for (const [ix, iy] of [[1, 1], [2, 1], [1, 2], [2, 2]]) {
      voxels.push({ ix, iy, iz: -2, kind: 'stone' });
    }
    // Underside warm earth layer (iz = -1)
    for (let ix = 0; ix <= 3; ix++) {
      for (let iy = 0; iy <= 3; iy++) {
        if ((ix === 0 && iy === 0) || (ix === 3 && iy === 3) || (ix === 0 && iy === 3)) continue;
        voxels.push({ ix, iy, iz: -1, kind: (ix + iy) % 2 === 0 ? 'soil' : 'stone' });
      }
    }
    // Main top grass & spring plateau (iz = 0)
    for (let ix = 0; ix <= 3; ix++) {
      for (let iy = 0; iy <= 3; iy++) {
        if (ix === 3 && iy === 3) continue;
        const isWater = (ix === 2 && iy === 1) || (ix === 3 && iy === 1);
        voxels.push({ ix, iy, iz: 0, kind: isWater ? 'water' : 'grass' });
      }
    }
    // Raised grassy knoll & oak tree on upper-left quadrant
    voxels.push({ ix: 0, iy: 1, iz: 1, kind: 'grass' });
    voxels.push({ ix: 0, iy: 2, iz: 1, kind: 'trunk' });
    voxels.push({ ix: 0, iy: 2, iz: 2, kind: 'trunk' });
    for (const [lx, ly] of [[-1, 2], [0, 1], [0, 2], [0, 3], [1, 2], [1, 1], [-1, 1]]) {
      voxels.push({ ix: lx, iy: ly, iz: 3, kind: 'leaf' });
    }
    voxels.push({ ix: 0, iy: 2, iz: 4, kind: 'leaf' });

    // Painter's depth sort: back-to-front (ix + iy), then bottom-to-top (iz)
    voxels.sort((a, b) => a.ix + a.iy - (b.ix + b.iy) || a.iz - b.iz);

    const s = 12.2;
    const ox = 148;
    const oy = 126;
    let islandMarkup = '';
    for (const v of voxels) {
      const { cx, cy } = isoProject(v.ix, v.iy, v.iz, ox, oy, s);
      if (v.kind === 'grass') {
        islandMarkup += renderIsoCube(cx, cy, s, '#4ade80', '#92400e', '#78350f', '#1c1917', true);
      } else if (v.kind === 'soil') {
        islandMarkup += renderIsoCube(cx, cy, s, '#a16207', '#92400e', '#78350f', '#1c1917', false);
      } else if (v.kind === 'stone') {
        islandMarkup += renderIsoCube(cx, cy, s, '#94a3b8', '#64748b', '#475569', '#1e293b', false);
      } else if (v.kind === 'water') {
        islandMarkup += renderIsoCube(cx, cy, s, '#67e8f9', '#22d3ee', '#06b6d4', '#0e7490', false);
      } else if (v.kind === 'trunk') {
        islandMarkup += renderIsoCube(cx, cy, s, '#a16207', '#78350f', '#451a03', '#1c1917', false);
      } else {
        islandMarkup += renderIsoCube(cx, cy, s, '#4ade80', '#22c55e', '#15803d', '#064e3b', false);
      }
    }

    // Blocky Cascading Cyan Waterfall from cliff edge voxel (3, 1, 0)
    const wfOrigin = isoProject(3, 1, 0, ox, oy, s);
    const wx = wfOrigin.cx + s * 0.35;
    const wy = wfOrigin.cy + s * 0.45;
    const waterfallMarkup = `
      <g>
        <rect x="${(wx - 4).toFixed(1)}" y="${wy.toFixed(1)}" width="9" height="44" fill="#06b6d4" stroke="#0891b2" stroke-width="0.6" opacity="0.9"/>
        <rect x="${(wx - 2.5).toFixed(1)}" y="${(wy + 2).toFixed(1)}" width="3" height="40" fill="#67e8f9" opacity="0.85"/>
        <rect x="${(wx + 1.5).toFixed(1)}" y="${(wy + 6).toFixed(1)}" width="2" height="34" fill="#cffafe" opacity="0.75"/>
        <!-- Waterfall Foam Splash Blocks -->
        <rect x="${(wx - 7).toFixed(1)}" y="${(wy + 40).toFixed(1)}" width="6" height="5" fill="#cffafe"/>
        <rect x="${(wx + 2).toFixed(1)}" y="${(wy + 42).toFixed(1)}" width="5" height="4" fill="#ffffff"/>
        <rect x="${(wx - 2).toFixed(1)}" y="${(wy + 44).toFixed(1)}" width="6" height="5" fill="#67e8f9"/>
      </g>
    `;

    // Floating Voxel Lantern Block (to the right of island)
    const lanternMarkup = `
      <g>
        <circle cx="204" cy="118" r="16" fill="#fbbf24" opacity="0.28" filter="url(#isometric_voxel_glow)"/>
        <line x1="204" y1="101" x2="204" y2="107" stroke="#334155" stroke-width="1.2"/>
        ${renderIsoCube(204, 114, 7.5, '#fef08a', '#fbbf24', '#f59e0b', '#334155', false)}
        <rect x="197.5" y="106.5" width="13" height="2.4" fill="#334155" stroke="#0f172a" stroke-width="0.5"/>
        <rect x="198.5" y="122" width="11" height="2.2" fill="#334155" stroke="#0f172a" stroke-width="0.5"/>
      </g>
    `;

    // 60 Voxel Ticks
    let ticks = '';
    if (options.showTicks !== false) {
      for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
          ticks += `<polygon points="150,24.5 147.3,28.5 150,32.5 152.7,28.5" fill="${colors.hourTicks}" stroke="#0f172a" stroke-width="0.6" transform="rotate(${angle} 150 150)"/>`;
        } else {
          ticks += `<rect x="149" y="27" width="2" height="2.6" fill="${colors.minuteTicks}" opacity="0.85" transform="rotate(${angle} 150 150)"/>`;
        }
      }
    }

    // Numerals
    let numerals = '';
    if (options.showNumbers !== false) {
      const useRoman = options.showNumbers === 'roman';
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const rx = 150 + 109 * Math.cos(rad);
        const ry = 150 + 109 * Math.sin(rad) + 3.6;
        const txt = useRoman ? ROMAN_NUMERALS[i] : String(i === 0 ? 12 : i);
        numerals += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="${useRoman ? '9' : '10.5'}" font-weight="800" fill="${colors.numbers}" stroke="#0f172a" stroke-width="2.2" paint-order="stroke">${txt}</text>`;
      }
    }

    const labelText = options.label || 'SKYBLOCK VOXEL ISLAND';

    return `
      <defs>
        <clipPath id="isometric_voxel_dial_clip">
          <circle cx="150" cy="150" r="127"/>
        </clipPath>
        <filter id="isometric_voxel_glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="isometric_voxel_shadow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="340">
          <feDropShadow dx="1" dy="2" stdDeviation="2" flood-color="#0f172a" flood-opacity="0.7"/>
        </filter>
        <linearGradient id="isometric_voxel_stone_bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="35%" stop-color="#475569"/>
          <stop offset="70%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="isometric_voxel_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0369a1"/>
          <stop offset="45%" stop-color="#0ea5e9"/>
          <stop offset="82%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>

      <!-- Carved Cobblestone Dungeon Bezel -->
      <circle cx="150" cy="150" r="148" fill="url(#isometric_voxel_stone_bezel)" stroke="#0f172a" stroke-width="2"/>
      ${cobbleJoints}
      <circle cx="150" cy="150" r="133" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="2"/>
      <circle cx="150" cy="150" r="128" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Clipped Isometric Skyblock World -->
      <g clip-path="url(#isometric_voxel_dial_clip)">
        <rect x="20" y="20" width="260" height="260" fill="url(#isometric_voxel_sky)"/>
        <rect x="20" y="20" width="260" height="260" fill="${colors.face}" opacity="0.22"/>

        <!-- Upper Stepped Voxel Clouds -->
        ${renderCloudCluster(62, 74, 34, 9)}
        ${renderCloudCluster(192, 68, 36, 9)}

        <!-- Isometric 3D Floating Skyblock Island + Waterfall + Lantern -->
        ${islandMarkup}
        ${waterfallMarkup}
        ${lanternMarkup}

        <!-- Soft Voxel Clouds Drifting Below the Island -->
        ${renderCloudCluster(54, 194, 42, 11)}
        ${renderCloudCluster(196, 198, 44, 11)}
        ${renderCloudCluster(112, 208, 68, 12)}

        <!-- Subtle Sky Rim Vignette for Crisp Numerals -->
        <circle cx="150" cy="150" r="115" fill="none" stroke="#0c4a6e" stroke-width="20" opacity="0.28"/>
      </g>

      <!-- Rim, Ticks & Numerals -->
      <circle cx="150" cy="150" r="127" fill="none" stroke="${colors.dialBorder}" stroke-width="1.4"/>
      <g class="ticks">${ticks}</g>
      <g class="numerals">${numerals}</g>

      <!-- Carved Dungeon Slate Plaque -->
      <rect x="82" y="217" width="136" height="16" rx="2.5" fill="#1e293b" fill-opacity="0.92" stroke="${colors.dialBorder}" stroke-width="1.2"/>
      <text x="150" y="228" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-size="7" font-weight="800" fill="#e0f2fe" letter-spacing="1">${labelText}</text>
    `;
  },
  renderHands(options: ClockOptions, colors: ThemeColors, time: TimeData): string {
    const showSeconds = options.showSeconds !== false;
    return `
      <!-- Pixel Diamond-Pickaxe Hour Hand -->
      <g class="hand hour-hand" transform="rotate(${time.hourAngle} 150 150)" filter="url(#isometric_voxel_shadow)">
        <rect x="148" y="84" width="4" height="72" fill="#92400e" stroke="#1c1917" stroke-width="0.8"/>
        <rect x="146" y="80" width="8" height="7" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.8"/>
        <polygon points="135,91 140,83 146,81 146,86 141,88 138,93" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.7"/>
        <polygon points="165,91 160,83 154,81 154,86 159,88 162,93" fill="${colors.hourHand}" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="148.5" y="81.5" width="3" height="4" fill="${colors.accent}"/>
        <rect x="137" y="88" width="3" height="3" fill="#ffffff" opacity="0.65"/>
      </g>

      <!-- Voxel Torch Minute Hand -->
      <g class="hand minute-hand" transform="rotate(${time.minuteAngle} 150 150)" filter="url(#isometric_voxel_shadow)">
        <rect x="147.8" y="54" width="4.4" height="104" fill="${colors.minuteHand}" stroke="#1c1917" stroke-width="0.8"/>
        <rect x="146" y="50" width="8" height="5" fill="#475569" stroke="#0f172a" stroke-width="0.7"/>
        <rect x="145.5" y="40" width="9" height="10" fill="#f97316"/>
        <rect x="147" y="36" width="6" height="8" fill="${colors.accent}"/>
        <rect x="148.5" y="33" width="3" height="7" fill="#fef08a"/>
      </g>

      ${showSeconds ? `
      <!-- Stepped Voxel Compass Pointer Second Hand -->
      <g class="hand second-hand" transform="rotate(${time.secondAngle} 150 150)">
        <rect x="149" y="31" width="2" height="145" fill="${colors.secondHand}"/>
        <polygon points="150,25 147,32 153,32" fill="${colors.secondHand}" stroke="#0f172a" stroke-width="0.5"/>
        <rect x="147" y="169" width="6" height="6" fill="${colors.accent}" stroke="#0f172a" stroke-width="0.6"/>
      </g>
      ` : ''}

      <!-- Isometric Cube Center Cap -->
      ${renderIsoCube(150, 148, 7, colors.accent, colors.centerCap, '#334155', '#0f172a', false)}
    `;
  }
};
