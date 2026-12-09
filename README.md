<div align="center">

# clock-factory

<p align="center">
  <a href="https://codemasterabhishek.github.io/clock-factory/">
    <img src="https://raw.githubusercontent.com/CodeMasterAbhishek/clock-factory/main/assets/showcase.png" alt="Clock Factory Live Showcase" width="100%" />
  </a>
</p>

### Beautiful, buttery-smooth analog clocks for any web app.

Bring your dashboards, world clocks, landing pages, and apps to life with **74 handcrafted vector watch dials** across 10 curated categories. Just drop in a single `<analog-clock>` tag — no build tools required, no bulky dependencies, and it works seamlessly everywhere from plain HTML to React, Vue, and Svelte.

<p align="center">
  <a href="https://www.npmjs.com/package/clock-factory"><img src="https://img.shields.io/npm/v/clock-factory.svg?style=flat-square&color=3b82f6" alt="npm version"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-10b981.svg?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/TypeScript-Ready-2563eb.svg?style=flat-square" alt="TypeScript Ready">
  <a href="https://codemasterabhishek.github.io/clock-factory/"><img src="https://img.shields.io/badge/Live-Showcase-10b981.svg?style=flat-square" alt="Live Demo"></a>
</p>

<p align="center">
  <a href="https://codemasterabhishek.github.io/clock-factory/"><strong>Try the Interactive Demo</strong></a> &bull;
  <a href="#quick-start"><strong>Quick Start</strong></a> &bull;
  <a href="#available-themes"><strong>Browse 74 Themes</strong></a> &bull;
  <a href="#api-reference"><strong>API Reference</strong></a> &bull;
  <a href="#custom-theme-authoring"><strong>Build Custom Dials</strong></a>
</p>

</div>

---

## See It in Action

Play with all 74 dials, test world timezones live, tweak hand colors, and copy ready-to-use code directly from the interactive showcase:

**[codemasterabhishek.github.io/clock-factory](https://codemasterabhishek.github.io/clock-factory/)**

---

## Why Clock Factory?

- **Works Anywhere**: Native `<analog-clock>` web component. Drop it into plain HTML or your favorite framework (React, Next.js, Vue, Nuxt, Svelte, Astro) with zero wrappers or setup headaches.
- **74 Handcrafted Vector Designs**: Crisp, pure SVG dials across Places, Planets, Nature, Sci-Fi, Cute, Gaming, Minecraft, Luxury, Sport & Tool, and Countries that scale razor-sharp from compact dashboard widgets to giant 4K displays.
- **Effortless World Timezones**: Pass any IANA timezone (like `timezone="Asia/Tokyo"` or `America/New_York`) and the clock handles the conversions natively.
- **Buttery 60 FPS Sweep**: Toggle between a continuous, luxury mechanical sweep or a satisfying 1-second quartz stepping tick.
- **Zero Dependencies**: Completely self-contained with built-in styles and SVGs. No external CSS files to import, no font downloads, and no framework dependencies.
- **Fully Customizable**: Tweak face colors, hand accents, dial markers, or register your own completely bespoke SVG themes using simple JavaScript.

---

## Installation

### Package Manager

```bash
npm install clock-factory
```

### CDN / Direct Browser Import

Include the pre-bundled standalone script directly without any build configuration:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/clock-factory/dist/analog-clock.min.js"></script>
```

---

## Quick Start

Import the package once in your project entry point, then use `<analog-clock>` anywhere in your markup.

### Plain HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <script type="module" src="https://cdn.jsdelivr.net/npm/clock-factory/dist/analog-clock.min.js"></script>
</head>
<body>
  <!-- Switzerland Alpine Clock -->
  <analog-clock theme="switzerland" timezone="Europe/Zurich" size="240px" smooth></analog-clock>

  <!-- Petra Rose-Red Treasury -->
  <analog-clock theme="petra" timezone="Asia/Amman" size="280px" smooth></analog-clock>
</body>
</html>
```

### React / Next.js

```tsx
import React from 'react';
import 'clock-factory';

export default function WorldClock() {
  return (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      <analog-clock theme="usa" timezone="America/New_York" size="220px" smooth />
      <analog-clock theme="india" timezone="Asia/Kolkata" size="220px" smooth />
      <analog-clock theme="tourbillon_skeleton" timezone="Europe/Zurich" size="220px" smooth />
    </div>
  );
}
```

### Vue 3

```vue
<template>
  <div class="clock-container">
    <analog-clock :theme="currentTheme" :timezone="selectedZone" size="240px" smooth />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import 'clock-factory';

const currentTheme = ref('cherry_blossom');
const selectedZone = ref('Asia/Tokyo');
</script>
```

### Svelte

```svelte
<script>
  import 'clock-factory';
</script>

<analog-clock theme="saturn_rings" timezone="UTC" size="200px" smooth />
```

---

## API Reference

### Component Attributes

The `<analog-clock>` element accepts the following attributes:

| Attribute | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `theme` | `string` | `"india"` | Theme identifier from the built-in catalog (74 themes across 10 categories). |
| `timezone` | `string` | Local | Valid IANA timezone string (e.g., `"Asia/Kolkata"`, `"UTC"`). |
| `smooth` | `boolean` | `true` | `true` for continuous 60 FPS sweep, `false` for 1-second quartz stepping. |
| `size` | `string` | `"100%"` | Clock dimensions in CSS units (e.g., `"240px"`, `"16rem"`, `"100%"`). |
| `accent-color` | `string` | *Theme* | Override color for second hand, accents, and center cap (where supported by theme). |
| `face-color` | `string` | *Theme* | Override background color for the clock dial (where supported by theme). |
| `hand-color` | `string` | *Theme* | Override color for hour and minute hands (where supported by theme). |
| `show-seconds` | `boolean` | `true` | Show or hide the second hand. |
| `show-ticks` | `boolean` | `true` | Show or hide minute tick marks (where supported by theme). |
| `show-numbers` | `boolean \| "arabic" \| "roman"` | `true` | Show or hide hour numerals (on themes that render numerals). |
| `label` | `string` | *Theme* | Custom dial inscription text (on themes with dial labels). |

### Element Methods

Instances of `AnalogClock` expose the following methods via JavaScript:

| Method | Return Type | Description |
| :--- | :--- | :--- |
| `getTime()` | `TimeData` | Returns the current time calculation, angles, and formatted strings. |
| `getOptions()` | `ClockOptions` | Returns the current configuration options parsed from attributes. |
| `setTheme(name: string)` | `void` | Updates the active clock theme dynamically. |
| `setTimezone(tz: string)` | `void` | Updates the active clock timezone dynamically. |

---

## JavaScript Programmatic API

You can also instantiate and control clocks dynamically using the JavaScript API:

```javascript
import { createClock } from 'clock-factory';

const clock = createClock('#clock-container', {
  theme: 'india',
  timezone: 'Asia/Kolkata',
  size: '320px',
  smooth: true
});

// Dynamic updates
clock.setTheme('orbital_hud');
clock.setTimezone('Asia/Tokyo');
```

### Lightweight Tree-Shakable Subpath Imports

For smaller bundles when you only need specific themes, import from `clock-factory/core` and register only the themes you use:

```javascript
import { createClock, registerTheme } from 'clock-factory/core';
import { petraTheme } from 'clock-factory/themes/petra';

registerTheme(petraTheme);
createClock('#clock-container', { theme: 'petra', size: '240px' });
```

---

## Available Themes

### Places & World Wonders (5 Clocks)
*Architectural landmarks and Wonders of the World with perspective depth and regional dials*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `petra` | **Petra — The Rose-Red Treasury** | Al-Khazneh carved into rose sandstone Siq cliffs with Nabataean bronze bezel and glowing portal lantern light |
| `colosseum` | **Colosseum — Flavian Amphitheatre** | Warm Roman travertine amphitheatre arcades at golden dusk with porphyry chapter ring and gladius hands |
| `chichen_itza` | **Chichen Itza — El Castillo** | Mayan nine-terrace stepped pyramid in Yucatán jungle with equinox serpent shadow and solar calendar bezel |
| `angkor_wat` | **Angkor Wat — Khmer Sanctuary** | Five lotus-bud Khmer towers mirrored in the sacred reflection moat at saffron-violet dawn with lotus-petal bezel |
| `great_wall` | **Great Wall — Mountain Dragon Ridge** | Winding Ming crenellated battlements across misty shan-shui mountain ridges with watchtowers and lantern beacons |

### Cosmos & Planets (5 Clocks)
*Heliosphere astronomy, orbital planetary vistas, and deep-space singularities*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `sun_corona` | **Solar Corona Observatory** | Blazing heliosphere photosphere granulation, magnetic prominence loops, coronal rays, and gold astrolabe bezel |
| `earth_orbit` | **Orbital Blue Marble** | Earth viewed from low-Earth orbit with cyan atmospheric limb glow, cyclone cloud bands, and golden satellite track |
| `saturn_rings` | **Cassini Ringed Giant** | Tilted banded gas giant with layered A/B/C rings, Cassini Division gap, Enceladus/Titan moons, and brass astrolabe bezel |
| `black_hole` | **Event Horizon Accretion** | Supermassive singularity with gold-amber photon ring, warped lensing arches, Doppler plasma disk, and tungsten bezel |
| `nebula_pillars` | **Carina Nebula Observatory** | Cosmic dust pillars illuminated from within by newborn diffraction-spike star clusters and telescope crosshair hands |

### Nature & Botanical (5 Clocks)
*Living ecosystems, serene seasonal landscapes, and atmospheric light*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `cherry_blossom` | **Kyoto Sakura Pagoda** | Pastel dawn-pink spring sky behind a five-tiered pagoda, curved sakura boughs with drifting petals, and mother-of-pearl bezel |
| `coral_lagoon` | **Living Reef Lagoon** | Turquoise-to-cobalt water depth with sunlit caustic rays, staghorn & brain corals, sea fans, and tropical fish |
| `redwood_mist` | **Ancient Redwood Cathedral** | Fluted cinnamon-bark redwood trunks ascending into fog with diagonal golden god-rays, sword ferns, and bronze woodland bezel |
| `aurora_fjord` | **Arctic Fjord Aurora** | Polar starry night sky with flowing emerald-cyan-violet aurora curtains mirrored across icy fjord water and snow peaks |
| `monarch_meadow` | **Monarch Wildflower Meadow** | Golden-hour meadow layered with purple coneflowers, orange poppies, pollen bokeh, and three veined Monarch butterflies |

### Sci-Fi & Cybernetic (5 Clocks)
*Holographic spacecraft telemetry, retro outrun grids, and quantum clockwork*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `orbital_hud` | **Aegis Orbital Telemetry HUD** | Holographic cockpit display with segmented cyan rings, 30° radar sweep sector, pitch ladder, and tactical reticle hands |
| `synth_horizon` | **Neon Grid Horizon 1984** | Retro 80s horizontally sliced sunset descending over wireframe purple mountains and a glowing perspective grid horizon |
| `chrono_reactor` | **Chrono Plasma Reactor** | Tokamak fusion containment dial with glowing cyan plasma core, copper stator coils, cooling fins, and 8-bolt titanium bezel |
| `quantum_astrolabe` | **Quantum Astrolabe Matrix** | Overlapping cyan & brass celestial orbital ellipses, ecliptic degree rings, and glowing Lissajous harmonic nodes |
| `cyber_terminal` | **Neural Phosphor Terminal** | Deep CRT phosphor green hacker display with scanlines, concentric oscilloscope waveform ring, and glitch perimeter brackets |

### Cute & Storybook (5 Clocks)
*Charming character illustrations, cozy café aesthetics, and pastel worlds*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `sleepy_owl` | **Starry Night Cozy Owl** | Feathered woodland owl perched on a mossy oak branch beneath a buttercream crescent moon and twinkling stars |
| `matcha_cat` | **Matcha Café Kitten** | Overhead creamy sage-green matcha latte cup on a porcelain saucer with sleeping milk-foam kitten art and spoon/whisk hands |
| `moon_bunny` | **Celestial Mochi Bunny** | Pastel lavender twilight clouds and star garlands framing a fluffy mochi bunny curled atop a golden crescent moon |
| `mushroom_cottage` | **Enchanted Toadstool Cottage** | Crimson-spotted mushroom house tucked in emerald moss with arched oak door, warm leaded windows, and curling smoke hearts |
| `boba_panda` | **Honey Boba Bubble Panda** | Pastel strawberry-taro bubble tea cup layered with glossy boba pearls and a chubby panda peeking over in a strawberry beret |

### Gaming & Arcade Worlds (5 Clocks)
*Pixel cartridges, coin-op vector CRT grids, alchemy grimoires, and mecha cockpits*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `pixel_quest` | **8-Bit Castle Quest** | Crisp 8-bit pixel overworld castle towers, emerald stepped hillside, wooden treasure chest, heart containers, and cartridge bezel |
| `arcade_cabinet` | **Neon Synth Arcade 1982** | Glossy coin-op CRT marquee screen with cyan vector grid, geometric pixel starfighters, glowing track pellets, and red bezel |
| `fantasy_grimoire` | **Arcane Mana Grimoire** | Obsidian & aged-brass alchemy summoning circle etched with runes and glowing cyan/amethyst cardinal mana crystals |
| `isometric_voxel` | **Skyblock Voxel Island** | Isometric 3D floating cube sky-island with grass voxels, blocky oak tree, lantern, and cascading cyan waterfall |
| `mecha_cockpit` | **Titan Mech Hangar HUD** | Armored steel bulkhead plates with hazard caution stripes, glowing hex energy lattice, hydraulic gauge arcs, and V-fin hands |

### Minecraft Collection (5 Clocks)
*Overworld day-night horology, Redstone Creeper engineering, Nether obsidian portals, Deepslate diamond mines, and the End*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `minecraft_clock` | **Minecraft Overworld Gold Clock** | Stepped gold-ingot pixel bezel, live rotating Day/Night sun-moon cycle dial, blocky oak & birch landscape, crafting blocks, and diamond sword hands |
| `creeper_redstone` | **Creeper Redstone Circuit Watch** | Mossy emerald-ore stone bezel, 16x16 pixel Creeper camo mosaic, classic 8x8 Creeper face, live lit hour Redstone Lamps, TNT block, and battleaxe/blade hands |
| `nether_portal` | **Nether Obsidian Portal Watch** | Netherrack & gold-ore bezel framing a swirling amethyst obsidian portal, floating Ghast, cyan soul lanterns, lava falls, and Blaze/Netherite hands |
| `diamond_cave` | **Deepslate Diamond Mine Watch** | Ore-studded cobble & deepslate bezel with timber mineshaft torches, exposed diamond/emerald ores, amethyst geode cluster, minecart on rails, and diamond pickaxe hands |
| `end_stronghold` | **End Stronghold Portal Watch** | Stronghold End Portal bezel socketed with 12 glowing Eyes of Ender, Ender Dragon silhouette, Purpur spire, End crystals, Enderman, and Purpur/End Rod hands |

### Luxury Haute Horlogerie (5 Clocks)
*Fine mechanical complications, Grand Feu enamel, guilloché textures, and dive tools*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `tourbillon_skeleton` | **Openworked Flying Tourbillon** | Exposed rhodium Côtes-de-Genève plates, brass gear train, ruby jewel bearings, balance wheel cage, and blued Breguet hands |
| `moonphase_ivory` | **Grand Feu Enamel Moonphase** | Warm cream ivory dial with guilloché rings, lapis-lazuli star-studded moonphase aperture, rose-gold bezel, and leaf hands |
| `chronograph_panda` | **Bi-Compax Panda Chronometer** | Sunburst silver-white Panda dial with ceramic tachymeter bezel, twin matte-obsidian live sub-dials, and live date aperture |
| `abyssal_diver` | **Abyssal 300M Ceramic Diver** | Scalloped unidirectional 60-minute dive bezel, wave-guilloché abyssal-navy dial, luminous markers, and cyclops date window |
| `guilloche_emerald` | **Imperial Emerald Clous de Paris** | Deep sunburst emerald diamond-guilloché medallion, ivory-gold pearl railway ring, 18k Roman numerals, and Dauphine hands |

### Sport & Precision Instruments (5 Clocks)
*Motorsport telemetry, cockpit aviation, sailing regattas, and field navigation*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `telemetry_tach` | **Carbon Motorsport RPM Tachometer** | Diagonal woven carbon-fiber dial with calibrated 1–12 ×1000 RPM scale, glowing redline zone, checkered emblem, and 6-bolt bezel |
| `aviation_altimeter` | **Cockpit Altimeter Flieger** | Matte anti-glare pilot cockpit dial with Type-B inner ring, luminous 12 triangle, yellow-black warning shutter, and bolted frame |
| `regatta_yacht` | **Regatta Countdown Chronograph** | Brushed cobalt-blue and teak wood-planked dial with 5-minute circular regatta start ports, compass-rose star, and steel bezel |
| `stadium_pitch` | **Night Floodlight Championship Pitch** | Alternating mowed emerald stadium grass bands with crisp white chalk lines illuminated by four corner stadium floodlights |
| `alpine_compass` | **Summit Alpinist Topographic Compass** | Matte olive field dial with curved golden elevation contours, snow-peak emblem, compass azimuth ring, and syringe hands |

### Countries & National Heritage (29 Clocks)
*National flag colorways, cultural emblems, and national crest insignias*

| Theme ID | Name | Description |
| :--- | :--- | :--- |
| `india` | **India Tricolor Ashoka Chakra 24 Spoke Watch** | Grand Bharat Luxury Commemorative Watch with guilloché sunray dial, 24-spoke Ashoka Chakra, faceted Dauphine hands, and Tricolor chapter ring |
| `japan` | **Japan Hinomaru Rising Sun Sakura Watch** | Japan Hinomaru Rising Sun watch with crimson red central sun, cherry blossom (Sakura) indices, and minimalist Japanese styling |
| `usa` | **USA Freedom Star Spangled Banner Watch** | United States Freedom watch with Star-Spangled 12-star chapter ring, patriotic tricolor shield, and gold sword hands |
| `uk` | **United Kingdom Union Jack Big Ben Roman Watch** | United Kingdom Union Jack watch with royal blue dial, Big Ben Roman numerals, and Breguet moon hands |
| `brazil` | **Brazil Tropical Rhombus Ordem e Progresso Watch** | Brazil Tropical watch with yellow rhombus, blue starry celestial globe, and canary yellow hands |
| `germany` | **Germany Schwarz Rot Gold Precision Watch** | Germany Precision watch with Schwarz-Rot-Gold tricolor bezel, Bundesadler crest iconography, and Bauhaus typography |
| `france` | **France Haute Horlogerie Tricolore Paris Watch** | France Haute Horlogerie watch with French Tricolore ribbon, Eiffel Tower crest, and bold French motto typography |
| `italy` | **Italy Luxury Milano Gold Roman Watch** | Italy Luxury watch with Milanese gold Roman numerals, tricolore flag accents, and guilloché texture |
| `australia` | **Australia Southern Cross Golden Wattle Watch** | Australia Southern Cross watch with deep ocean blue dial, glowing Southern Cross constellation, and Golden Wattle accents |
| `canada` | **Canada Red Maple Leaf Great White North Watch** | Canada Maple Leaf watch with iconic 11-pointed red maple leaf emblem, crimson side bars, and snow white dial |
| `spain` | **Spain Royal Viva Espana Watch** | Spain Royal watch with crimson red and gold tricolor, royal crown crest, and applied gold hour markers |
| `south-korea` | **South Korea Taegeuk Yin Yang Trigram Watch** | South Korea Taegeuk Yin Yang Trigram Watch |
| `switzerland` | **Switzerland Swiss Cross Alpine Watch** | Switzerland Alpine watch with Swiss red dial, bold white Swiss Cross emblem, and precision Swiss markers |
| `mexico` | **Mexico Aztec Viva Mexico Golden Eagle Watch** | Mexico Aztec watch with green, white, and red tricolor clipped strictly inside dial bounds, and Golden Eagle emblem |
| `argentina` | **Argentina Sol de Mayo Sun of May Watch** | Argentina Sun of May watch with sky blue & white horizontal stripes, 32-ray golden Sol de Mayo, and gold accents |
| `egypt` | **Egypt Pharaoh Eagle of Saladin Onyx Gold Watch** | Egypt Pharaoh watch with Golden Eagle of Saladin emblem, hieroglyphic gold dial, and luxury onyx black bezel |
| `sweden` | **Sweden Sverige Nordic Cross Watch** | Sweden Scandinavian watch with vibrant blue dial, Nordic yellow cross band, and clean Swedish minimalist styling |
| `south-africa` | **South Africa Rainbow Nation Flag Watch** | South Africa Rainbow Nation Flag Watch |
| `uae` | **UAE Falcon United Arab Emirates Dubai Watch** | United Arab Emirates Falcon watch with pan-Arab quad-colors, Golden Falcon crest, and luxury gold hour markers |
| `russia` | **Russia Tricolor Double-Headed Eagle Watch** | Russia watch with white, blue, and red tricolor clipped strictly inside dial bounds, and Golden Double-Headed Eagle emblem |
| `israel` | **Israel Magen David Star of David Watch** | Israel watch with pure white dial, dual royal blue horizontal stripes, and central Star of David (Magen David) emblem |
| `singapore` | **Singapore Lion City Crescent Moon Watch** | Singapore watch with crimson red & white split dial, crescent moon & 5 five-pointed stars emblem |
| `netherlands` | **Netherlands Oranje-Nassau Dutch Crown Watch** | Netherlands watch with Oranje-Nassau royal orange face, Red-White-Blue tricolor rim, and Dutch Golden Crown emblem |
| `greece` | **Greece Ellada Aegean Cross Olive Wreath Watch** | Greece watch with Aegean sea blue & white 9-stripe pattern, white Greek cross canton, and golden olive branch wreath |
| `new-zealand` | **New Zealand Aotearoa Southern Cross Fern Watch** | New Zealand Aotearoa Southern Cross Fern Watch |
| `vietnam` | **Vietnam Crimson Red Golden Star Watch** | Vietnam watch with vibrant crimson red dial and central golden 5-pointed star emblem clipped strictly inside dial bounds |
| `thailand` | **Thailand Trairanga Royal Garuda Watch** | Thailand watch with Trairanga 5-stripe flag, Royal Blue central band, and Golden Garuda emblem |
| `norway` | **Norway Norge Nordic Cross Ribbon Watch** | Norway watch with crimson red dial, white and indigo blue Nordic cross ribbon, and Viking rune indices |
| `indonesia` | **Indonesia Sang Saka Merah Putih Garuda Watch** | Indonesia watch with Sang Saka Merah-Putih red and white split dial, clipped strictly inside dial bounds, and Golden Garuda Pancasila emblem |

---

## Custom Theme Authoring

You can register custom SVG themes dynamically using `registerTheme`:

```javascript
import { registerTheme } from 'clock-factory';

registerTheme({
  name: 'custom-dial',
  defaultColors: {
    face: '#ffffff',
    dialBorder: '#e2e8f0',
    hourTicks: '#0f172a',
    minuteTicks: '#94a3b8',
    numbers: '#0f172a',
    hourHand: '#0f172a',
    minuteHand: '#334155',
    secondHand: '#ef4444',
    accent: '#ef4444',
    centerCap: '#0f172a'
  },
  renderDial(options, colors, time) {
    return `
      <circle cx="150" cy="150" r="145" fill="${colors.face}" stroke="${colors.dialBorder}" stroke-width="4"/>
    `;
  },
  renderHands(options, colors, time) {
    return `
      <!-- Hour Hand -->
      <g transform="rotate(${time.hourAngle} 150 150)">
        <rect x="146" y="70" width="8" height="85" fill="${colors.hourHand}" rx="4"/>
      </g>
      <!-- Minute Hand -->
      <g transform="rotate(${time.minuteAngle} 150 150)">
        <rect x="147" y="40" width="6" height="115" fill="${colors.minuteHand}" rx="3"/>
      </g>
      <!-- Second Hand -->
      <g transform="rotate(${time.secondAngle} 150 150)">
        <line x1="150" y1="170" x2="150" y2="30" stroke="${colors.secondHand}" stroke-width="2"/>
      </g>
      <!-- Center Cap -->
      <circle cx="150" cy="150" r="6" fill="${colors.centerCap}"/>
    `;
  }
});
```

Once registered, use it anywhere:

```html
<analog-clock theme="custom-dial"></analog-clock>
```

---

## License

MIT License. Copyright (c) 2026 CodeMasterAbhishek. See [LICENSE](./LICENSE) for details.
