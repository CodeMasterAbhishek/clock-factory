import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const NEW_THEMES = [
  // Places (5)
  'petra', 'colosseum', 'chichen_itza', 'angkor_wat', 'great_wall',
  // Planets (5)
  'sun_corona', 'earth_orbit', 'saturn_rings', 'black_hole', 'nebula_pillars',
  // Nature (5)
  'cherry_blossom', 'coral_lagoon', 'redwood_mist', 'aurora_fjord', 'monarch_meadow',
  // Sci-Fi (5)
  'orbital_hud', 'synth_horizon', 'chrono_reactor', 'quantum_astrolabe', 'cyber_terminal',
  // Cute (5)
  'sleepy_owl', 'matcha_cat', 'moon_bunny', 'mushroom_cottage', 'boba_panda',
  // Gaming (5)
  'pixel_quest', 'arcade_cabinet', 'fantasy_grimoire', 'isometric_voxel', 'mecha_cockpit',
  // Minecraft (5)
  'minecraft_clock', 'creeper_redstone', 'nether_portal', 'diamond_cave', 'end_stronghold',
  // Luxury (5)
  'tourbillon_skeleton', 'moonphase_ivory', 'chronograph_panda', 'abyssal_diver', 'guilloche_emerald',
  // Sport (5)
  'telemetry_tach', 'aviation_altimeter', 'regatta_yacht', 'stadium_pitch', 'alpine_compass'
];

test('SSR ESM & CJS imports succeed without browser DOM globals', async () => {
  const cjs = require('../dist/index.cjs');
  assert.equal(typeof cjs.AnalogClock, 'function');
  assert.equal(typeof cjs.createClock, 'function');
  assert.equal(typeof cjs.getTimeData, 'function');
  assert.equal(typeof cjs.renderClockSVG, 'function');

  const esm = await import('../dist/index.js');
  assert.equal(typeof esm.AnalogClock, 'function');

  const core = await import('../dist/core.js');
  assert.equal(typeof core.AnalogClock, 'function');
  assert.equal(typeof core.registerTheme, 'function');

  const indiaMod = await import('../dist/themes/india.js');
  assert.equal(indiaMod.indiaTheme.name, 'india');

  // Verify package.json self-referencing subpath exports
  const pkgRoot = await import('clock-factory');
  const pkgCore = await import('clock-factory/core');
  const pkgIndia = await import('clock-factory/themes/india');
  const pkgSaturn = await import('clock-factory/themes/saturn_rings');
  const cjsCore = require('clock-factory/core');
  const bundlePath = require.resolve('clock-factory/bundle');
  assert.equal(typeof pkgRoot.AnalogClock, 'function');
  assert.equal(typeof pkgCore.renderClockSVG, 'function');
  assert.equal(pkgCore.builtInThemes, undefined);
  assert.equal(pkgIndia.indiaTheme.name, 'india');
  assert.equal(pkgSaturn.saturn_ringsTheme.name, 'saturn_rings');
  assert.equal(typeof cjsCore.AnalogClock, 'function');
  assert.equal(bundlePath.endsWith('analog-clock.min.js'), true);
});

test('getTheme and registerTheme resist prototype property lookups and poisoning', async () => {
  const { getTheme, registerTheme } = await import('../dist/index.js');

  for (const unsafe of ['constructor', '__proto__', 'toString', 'valueOf', 'hasOwnProperty', 'nonexistent']) {
    const resolved = getTheme(unsafe);
    assert.equal(resolved.name, 'india');
  }

  // Country & category hyphen/space alias resolution
  assert.equal(getTheme('southKorea').name, 'south-korea');
  assert.equal(getTheme('south_korea').name, 'south-korea');
  assert.equal(getTheme('south-korea').name, 'south-korea');
  assert.equal(getTheme('southAfrica').name, 'south-africa');
  assert.equal(getTheme('south-africa').name, 'south-africa');
  assert.equal(getTheme('newZealand').name, 'new-zealand');
  assert.equal(getTheme('new-zealand').name, 'new-zealand');
  assert.equal(getTheme('chichen-itza').name, 'chichen_itza');
  assert.equal(getTheme('angkor-wat').name, 'angkor_wat');
  assert.equal(getTheme('great-wall').name, 'great_wall');
  assert.equal(getTheme('saturn-rings').name, 'saturn_rings');
  assert.equal(getTheme('cherry blossom').name, 'cherry_blossom');
  assert.equal(getTheme('tourbillon-skeleton').name, 'tourbillon_skeleton');
  assert.equal(getTheme('alpine-compass').name, 'alpine_compass');
  assert.equal(getTheme('minecraft-clock').name, 'minecraft_clock');
  assert.equal(getTheme('creeper redstone').name, 'creeper_redstone');
  assert.equal(getTheme('nether-portal').name, 'nether_portal');
  assert.equal(getTheme('diamond cave').name, 'diamond_cave');
  assert.equal(getTheme('end-stronghold').name, 'end_stronghold');

  assert.throws(() => registerTheme({ name: '__proto__', defaultColors: {}, renderDial: () => '', renderHands: () => '' }), /Invalid clock theme name/);
  assert.throws(() => registerTheme({ name: 'constructor', defaultColors: {}, renderDial: () => '', renderHands: () => '' }), /Invalid clock theme name/);
  assert.throws(() => registerTheme({}), /Invalid clock theme/);
});

test('renderClockSVG escapes XML attributes/text and sanitizes color overrides', async () => {
  const { renderClockSVG, getTimeData } = await import('../dist/index.js');
  const baseTime = getTimeData('UTC', true);

  const svg = renderClockSVG(
    {
      theme: 'switzerland',
      label: '"/><img src=x onerror=alert(1)>',
      faceColor: 'red" onclick="alert(1)',
      accentColor: 'url(https://evil.example/payload)',
      handColor: '<script>alert(1)</script>'
    },
    { ...baseTime, timezoneName: '<svg onload=alert(1)>' }
  );

  assert.equal(svg.includes('<img'), false);
  assert.equal(svg.includes('<script>'), false);
  assert.equal(svg.includes('onclick="alert'), false);
  assert.equal(svg.includes('https://evil.example'), false);
  assert.equal(svg.includes('&quot;/&gt;&lt;img src=x onerror=alert(1)&gt;'), true);
  assert.equal(svg.includes('&lt;svg onload=alert(1)&gt;'), true);
});

test('All 74 built-in themes produce balanced SVG with valid <defs> and <use> refs', async () => {
  const { builtInThemes, renderClockSVG, getTimeData } = await import('../dist/index.js');
  const uniqueThemes = new Map();
  for (const [k, t] of Object.entries(builtInThemes)) {
    if (!uniqueThemes.has(t)) uniqueThemes.set(t, k);
  }
  assert.equal(uniqueThemes.size, 74);

  const sampleTime = {
    ...getTimeData('UTC', true),
    hours: 10,
    minutes: 15,
    seconds: 30,
    date: 9,
    hourAngle: 307.75,
    minuteAngle: 93,
    secondAngle: 180
  };

  for (const [, key] of uniqueThemes.entries()) {
    const svg = renderClockSVG({ theme: key, smooth: true, showSeconds: true, showTicks: true, showNumbers: true }, sampleTime);

    assert.equal(/\bundefined\b/.test(svg), false, `${key} output contains 'undefined'`);
    assert.equal(/\bNaN\b/.test(svg), false, `${key} output contains 'NaN'`);
    assert.equal(/\bnull\b/.test(svg), false, `${key} output contains 'null'`);

    const definedIds = new Set([...svg.matchAll(/\bid=['"]([^'"]+)['"]/g)].map(m => m[1]));
    const urlRefs = [...svg.matchAll(/url\(\s*#([^)\s'"]+)\s*\)/g)].map(m => m[1]);
    const hrefRefs = [...svg.matchAll(/(?:xlink:)?href=['"]#([^'"]+)['"]/g)].map(m => m[1]);

    for (const ref of [...urlRefs, ...hrefRefs]) {
      assert.equal(definedIds.has(ref), true, `${key} references missing SVG ID #${ref}`);
    }

    const allIds = [...svg.matchAll(/\bid=['"]([^'"]+)['"]/g)].map(m => m[1]);
    const dups = allIds.filter((id, idx) => allIds.indexOf(id) !== idx);
    assert.deepEqual(dups, [], `${key} has duplicate IDs: ${dups.join(', ')}`);

    const noComments = svg.replace(/<!--[\s\S]*?-->/g, '');
    const stack = [];
    const tagRegex = /<\/?([a-zA-Z0-9:_-]+)(?:\s+[^<>]*?)?\s*(\/?)>/g;
    let m;
    while ((m = tagRegex.exec(noComments)) !== null) {
      if (m[0].startsWith('</')) {
        assert.equal(stack.pop(), m[1], `${key} mismatched closing </${m[1]}>`);
      } else if (m[2] !== '/') {
        stack.push(m[1]);
      }
    }
    assert.deepEqual(stack, [], `${key} unclosed tags: ${stack.join(',')}`);

    const svgNoSec = renderClockSVG({ theme: key, showSeconds: false }, sampleTime);
    assert.notEqual(svgNoSec, svg, `${key} did not hide second hand when showSeconds=false`);
  }
});

test('All 45 bespoke themes honor overrides/toggles, live complications, and getTimeData works cleanly', async () => {
  const { renderClockSVG, getTimeData } = await import('../dist/index.js');
  const tSample = {
    ...getTimeData('UTC', false),
    hours: 10,
    minutes: 15,
    seconds: 30,
    date: 9,
    hourAngle: 307.75,
    minuteAngle: 93,
    secondAngle: 180
  };

  const invalidTz = getTimeData('Invalid/Zone_Test', false);
  assert.equal(invalidTz.timezoneName, 'Local');

  for (const theme of ['india', 'japan', 'usa', 'uk', 'switzerland', 'brazil', ...NEW_THEMES]) {
    const base = renderClockSVG({ theme }, tSample);
    assert.notEqual(renderClockSVG({ theme, handColor: '#12ab34' }, tSample), base, `${theme} should honor handColor`);
    assert.notEqual(renderClockSVG({ theme, accentColor: '#cd56ef' }, tSample), base, `${theme} should honor accentColor`);
  }

  for (const theme of NEW_THEMES) {
    const base = renderClockSVG({ theme }, tSample);
    assert.notEqual(renderClockSVG({ theme, faceColor: '#1f2937' }, tSample), base, `${theme} should honor faceColor`);
    assert.notEqual(renderClockSVG({ theme, showNumbers: false }, tSample), base, `${theme} should support showNumbers=false`);
    assert.notEqual(renderClockSVG({ theme, showTicks: false }, tSample), base, `${theme} should support showTicks=false`);
    assert.notEqual(renderClockSVG({ theme, showNumbers: 'roman' }, tSample), renderClockSVG({ theme, showNumbers: 'arabic' }, tSample), `${theme} should switch between arabic and roman numerals`);
    const customLabel = renderClockSVG({ theme, label: 'CUSTOM DIAL' }, tSample);
    assert.equal(customLabel.includes('CUSTOM DIAL'), true, `${theme} should render custom label`);
  }

  // Live chronograph sub-dials & date windows
  const panda = renderClockSVG({ theme: 'chronograph_panda' }, tSample);
  assert.equal(panda.includes('>9</text>'), true);
  assert.equal(panda.includes('rotate(180 100 150)'), true);
  assert.equal(panda.includes('rotate(186.00 200 150)'), true);

  const diver = renderClockSVG({ theme: 'abyssal_diver' }, tSample);
  assert.equal(diver.includes('>9</text>'), true);

  // Live Minecraft Day/Night cycle disc and Redstone active hour lamp
  const mcNoon = renderClockSVG({ theme: 'minecraft_clock' }, { ...tSample, hours: 12, minutes: 0 });
  const mcMidnight = renderClockSVG({ theme: 'minecraft_clock' }, { ...tSample, hours: 0, minutes: 0 });
  assert.equal(mcNoon.includes('rotate(0.00 150 100)'), true);
  assert.equal(mcMidnight.includes('rotate(180.00 150 100)'), true);
  assert.notEqual(mcNoon, mcMidnight);

  const creeper10 = renderClockSVG({ theme: 'creeper_redstone' }, { ...tSample, hours: 10 });
  const creeper4 = renderClockSVG({ theme: 'creeper_redstone' }, { ...tSample, hours: 4 });
  assert.notEqual(creeper10, creeper4);

  const indiaCjs = require('../dist/themes/india.cjs');
  assert.equal(indiaCjs.indiaTheme.name, 'india');
});
