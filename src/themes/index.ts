import { ClockThemeRenderer } from '../types';
import {
  builtInThemes,
  registerBuiltInThemes,
  getTheme,
  registerTheme,
  getAvailableThemes
} from './registry';

import { abyssal_diverTheme } from './abyssal_diver';
import { alpine_compassTheme } from './alpine_compass';
import { angkor_watTheme } from './angkor_wat';
import { arcade_cabinetTheme } from './arcade_cabinet';
import { argentinaTheme } from './argentina';
import { aurora_fjordTheme } from './aurora_fjord';
import { australiaTheme } from './australia';
import { aviation_altimeterTheme } from './aviation_altimeter';
import { black_holeTheme } from './black_hole';
import { boba_pandaTheme } from './boba_panda';
import { brazilTheme } from './brazil';
import { canadaTheme } from './canada';
import { cherry_blossomTheme } from './cherry_blossom';
import { chichen_itzaTheme } from './chichen_itza';
import { chrono_reactorTheme } from './chrono_reactor';
import { chronograph_pandaTheme } from './chronograph_panda';
import { colosseumTheme } from './colosseum';
import { coral_lagoonTheme } from './coral_lagoon';
import { creeper_redstoneTheme } from './creeper_redstone';
import { cyber_terminalTheme } from './cyber_terminal';
import { diamond_caveTheme } from './diamond_cave';
import { earth_orbitTheme } from './earth_orbit';
import { egyptTheme } from './egypt';
import { end_strongholdTheme } from './end_stronghold';
import { fantasy_grimoireTheme } from './fantasy_grimoire';
import { franceTheme } from './france';
import { germanyTheme } from './germany';
import { great_wallTheme } from './great_wall';
import { greeceTheme } from './greece';
import { guilloche_emeraldTheme } from './guilloche_emerald';
import { indiaTheme } from './india';
import { indonesiaTheme } from './indonesia';
import { isometric_voxelTheme } from './isometric_voxel';
import { israelTheme } from './israel';
import { italyTheme } from './italy';
import { japanTheme } from './japan';
import { matcha_catTheme } from './matcha_cat';
import { mecha_cockpitTheme } from './mecha_cockpit';
import { mexicoTheme } from './mexico';
import { minecraft_clockTheme } from './minecraft_clock';
import { monarch_meadowTheme } from './monarch_meadow';
import { moon_bunnyTheme } from './moon_bunny';
import { moonphase_ivoryTheme } from './moonphase_ivory';
import { mushroom_cottageTheme } from './mushroom_cottage';
import { nebula_pillarsTheme } from './nebula_pillars';
import { nether_portalTheme } from './nether_portal';
import { netherlandsTheme } from './netherlands';
import { newZealandTheme } from './newZealand';
import { norwayTheme } from './norway';
import { orbital_hudTheme } from './orbital_hud';
import { petraTheme } from './petra';
import { pixel_questTheme } from './pixel_quest';
import { quantum_astrolabeTheme } from './quantum_astrolabe';
import { redwood_mistTheme } from './redwood_mist';
import { regatta_yachtTheme } from './regatta_yacht';
import { russiaTheme } from './russia';
import { saturn_ringsTheme } from './saturn_rings';
import { singaporeTheme } from './singapore';
import { sleepy_owlTheme } from './sleepy_owl';
import { southAfricaTheme } from './southAfrica';
import { southKoreaTheme } from './southKorea';
import { spainTheme } from './spain';
import { stadium_pitchTheme } from './stadium_pitch';
import { sun_coronaTheme } from './sun_corona';
import { swedenTheme } from './sweden';
import { switzerlandTheme } from './switzerland';
import { synth_horizonTheme } from './synth_horizon';
import { telemetry_tachTheme } from './telemetry_tach';
import { thailandTheme } from './thailand';
import { tourbillon_skeletonTheme } from './tourbillon_skeleton';
import { uaeTheme } from './uae';
import { ukTheme } from './uk';
import { usaTheme } from './usa';
import { vietnamTheme } from './vietnam';

const allBuiltInThemes: Record<string, ClockThemeRenderer> = {
  'abyssal_diver': abyssal_diverTheme,
  'abyssal-diver': abyssal_diverTheme,
  'abyssal diver': abyssal_diverTheme,
  'alpine_compass': alpine_compassTheme,
  'alpine-compass': alpine_compassTheme,
  'alpine compass': alpine_compassTheme,
  'angkor_wat': angkor_watTheme,
  'angkor-wat': angkor_watTheme,
  'angkor wat': angkor_watTheme,
  'arcade_cabinet': arcade_cabinetTheme,
  'arcade-cabinet': arcade_cabinetTheme,
  'arcade cabinet': arcade_cabinetTheme,
  'argentina': argentinaTheme,
  'aurora_fjord': aurora_fjordTheme,
  'aurora-fjord': aurora_fjordTheme,
  'aurora fjord': aurora_fjordTheme,
  'australia': australiaTheme,
  'aviation_altimeter': aviation_altimeterTheme,
  'aviation-altimeter': aviation_altimeterTheme,
  'aviation altimeter': aviation_altimeterTheme,
  'black_hole': black_holeTheme,
  'black-hole': black_holeTheme,
  'black hole': black_holeTheme,
  'boba_panda': boba_pandaTheme,
  'boba-panda': boba_pandaTheme,
  'boba panda': boba_pandaTheme,
  'brazil': brazilTheme,
  'canada': canadaTheme,
  'cherry_blossom': cherry_blossomTheme,
  'cherry-blossom': cherry_blossomTheme,
  'cherry blossom': cherry_blossomTheme,
  'chichen_itza': chichen_itzaTheme,
  'chichen-itza': chichen_itzaTheme,
  'chichen itza': chichen_itzaTheme,
  'chrono_reactor': chrono_reactorTheme,
  'chrono-reactor': chrono_reactorTheme,
  'chrono reactor': chrono_reactorTheme,
  'chronograph_panda': chronograph_pandaTheme,
  'chronograph-panda': chronograph_pandaTheme,
  'chronograph panda': chronograph_pandaTheme,
  'colosseum': colosseumTheme,
  'coral_lagoon': coral_lagoonTheme,
  'coral-lagoon': coral_lagoonTheme,
  'coral lagoon': coral_lagoonTheme,
  'creeper_redstone': creeper_redstoneTheme,
  'creeper-redstone': creeper_redstoneTheme,
  'creeper redstone': creeper_redstoneTheme,
  'cyber_terminal': cyber_terminalTheme,
  'cyber-terminal': cyber_terminalTheme,
  'cyber terminal': cyber_terminalTheme,
  'diamond_cave': diamond_caveTheme,
  'diamond-cave': diamond_caveTheme,
  'diamond cave': diamond_caveTheme,
  'earth_orbit': earth_orbitTheme,
  'earth-orbit': earth_orbitTheme,
  'earth orbit': earth_orbitTheme,
  'egypt': egyptTheme,
  'end_stronghold': end_strongholdTheme,
  'end-stronghold': end_strongholdTheme,
  'end stronghold': end_strongholdTheme,
  'fantasy_grimoire': fantasy_grimoireTheme,
  'fantasy-grimoire': fantasy_grimoireTheme,
  'fantasy grimoire': fantasy_grimoireTheme,
  'france': franceTheme,
  'germany': germanyTheme,
  'great_wall': great_wallTheme,
  'great-wall': great_wallTheme,
  'great wall': great_wallTheme,
  'greece': greeceTheme,
  'guilloche_emerald': guilloche_emeraldTheme,
  'guilloche-emerald': guilloche_emeraldTheme,
  'guilloche emerald': guilloche_emeraldTheme,
  'india': indiaTheme,
  'indonesia': indonesiaTheme,
  'isometric_voxel': isometric_voxelTheme,
  'isometric-voxel': isometric_voxelTheme,
  'isometric voxel': isometric_voxelTheme,
  'israel': israelTheme,
  'italy': italyTheme,
  'japan': japanTheme,
  'matcha_cat': matcha_catTheme,
  'matcha-cat': matcha_catTheme,
  'matcha cat': matcha_catTheme,
  'mecha_cockpit': mecha_cockpitTheme,
  'mecha-cockpit': mecha_cockpitTheme,
  'mecha cockpit': mecha_cockpitTheme,
  'mexico': mexicoTheme,
  'minecraft_clock': minecraft_clockTheme,
  'minecraft-clock': minecraft_clockTheme,
  'minecraft clock': minecraft_clockTheme,
  'monarch_meadow': monarch_meadowTheme,
  'monarch-meadow': monarch_meadowTheme,
  'monarch meadow': monarch_meadowTheme,
  'moon_bunny': moon_bunnyTheme,
  'moon-bunny': moon_bunnyTheme,
  'moon bunny': moon_bunnyTheme,
  'moonphase_ivory': moonphase_ivoryTheme,
  'moonphase-ivory': moonphase_ivoryTheme,
  'moonphase ivory': moonphase_ivoryTheme,
  'mushroom_cottage': mushroom_cottageTheme,
  'mushroom-cottage': mushroom_cottageTheme,
  'mushroom cottage': mushroom_cottageTheme,
  'nebula_pillars': nebula_pillarsTheme,
  'nebula-pillars': nebula_pillarsTheme,
  'nebula pillars': nebula_pillarsTheme,
  'nether_portal': nether_portalTheme,
  'nether-portal': nether_portalTheme,
  'nether portal': nether_portalTheme,
  'netherlands': netherlandsTheme,
  'newZealand': newZealandTheme,
  'newzealand': newZealandTheme,
  'new_zealand': newZealandTheme,
  'new-zealand': newZealandTheme,
  'new zealand': newZealandTheme,
  'norway': norwayTheme,
  'orbital_hud': orbital_hudTheme,
  'orbital-hud': orbital_hudTheme,
  'orbital hud': orbital_hudTheme,
  'petra': petraTheme,
  'pixel_quest': pixel_questTheme,
  'pixel-quest': pixel_questTheme,
  'pixel quest': pixel_questTheme,
  'quantum_astrolabe': quantum_astrolabeTheme,
  'quantum-astrolabe': quantum_astrolabeTheme,
  'quantum astrolabe': quantum_astrolabeTheme,
  'redwood_mist': redwood_mistTheme,
  'redwood-mist': redwood_mistTheme,
  'redwood mist': redwood_mistTheme,
  'regatta_yacht': regatta_yachtTheme,
  'regatta-yacht': regatta_yachtTheme,
  'regatta yacht': regatta_yachtTheme,
  'russia': russiaTheme,
  'saturn_rings': saturn_ringsTheme,
  'saturn-rings': saturn_ringsTheme,
  'saturn rings': saturn_ringsTheme,
  'singapore': singaporeTheme,
  'sleepy_owl': sleepy_owlTheme,
  'sleepy-owl': sleepy_owlTheme,
  'sleepy owl': sleepy_owlTheme,
  'southAfrica': southAfricaTheme,
  'southafrica': southAfricaTheme,
  'south_africa': southAfricaTheme,
  'south-africa': southAfricaTheme,
  'south africa': southAfricaTheme,
  'southKorea': southKoreaTheme,
  'southkorea': southKoreaTheme,
  'south_korea': southKoreaTheme,
  'south-korea': southKoreaTheme,
  'south korea': southKoreaTheme,
  'spain': spainTheme,
  'stadium_pitch': stadium_pitchTheme,
  'stadium-pitch': stadium_pitchTheme,
  'stadium pitch': stadium_pitchTheme,
  'sun_corona': sun_coronaTheme,
  'sun-corona': sun_coronaTheme,
  'sun corona': sun_coronaTheme,
  'sweden': swedenTheme,
  'switzerland': switzerlandTheme,
  'synth_horizon': synth_horizonTheme,
  'synth-horizon': synth_horizonTheme,
  'synth horizon': synth_horizonTheme,
  'telemetry_tach': telemetry_tachTheme,
  'telemetry-tach': telemetry_tachTheme,
  'telemetry tach': telemetry_tachTheme,
  'thailand': thailandTheme,
  'tourbillon_skeleton': tourbillon_skeletonTheme,
  'tourbillon-skeleton': tourbillon_skeletonTheme,
  'tourbillon skeleton': tourbillon_skeletonTheme,
  'uae': uaeTheme,
  'uk': ukTheme,
  'usa': usaTheme,
  'vietnam': vietnamTheme,
};

registerBuiltInThemes(allBuiltInThemes);

export {
  builtInThemes,
  getTheme,
  registerTheme,
  getAvailableThemes
};

export {
  abyssal_diverTheme,
  alpine_compassTheme,
  angkor_watTheme,
  arcade_cabinetTheme,
  argentinaTheme,
  aurora_fjordTheme,
  australiaTheme,
  aviation_altimeterTheme,
  black_holeTheme,
  boba_pandaTheme,
  brazilTheme,
  canadaTheme,
  cherry_blossomTheme,
  chichen_itzaTheme,
  chrono_reactorTheme,
  chronograph_pandaTheme,
  colosseumTheme,
  coral_lagoonTheme,
  creeper_redstoneTheme,
  cyber_terminalTheme,
  diamond_caveTheme,
  earth_orbitTheme,
  egyptTheme,
  end_strongholdTheme,
  fantasy_grimoireTheme,
  franceTheme,
  germanyTheme,
  great_wallTheme,
  greeceTheme,
  guilloche_emeraldTheme,
  indiaTheme,
  indonesiaTheme,
  isometric_voxelTheme,
  israelTheme,
  italyTheme,
  japanTheme,
  matcha_catTheme,
  mecha_cockpitTheme,
  mexicoTheme,
  minecraft_clockTheme,
  monarch_meadowTheme,
  moon_bunnyTheme,
  moonphase_ivoryTheme,
  mushroom_cottageTheme,
  nebula_pillarsTheme,
  nether_portalTheme,
  netherlandsTheme,
  newZealandTheme,
  norwayTheme,
  orbital_hudTheme,
  petraTheme,
  pixel_questTheme,
  quantum_astrolabeTheme,
  redwood_mistTheme,
  regatta_yachtTheme,
  russiaTheme,
  saturn_ringsTheme,
  singaporeTheme,
  sleepy_owlTheme,
  southAfricaTheme,
  southKoreaTheme,
  spainTheme,
  stadium_pitchTheme,
  sun_coronaTheme,
  swedenTheme,
  switzerlandTheme,
  synth_horizonTheme,
  telemetry_tachTheme,
  thailandTheme,
  tourbillon_skeletonTheme,
  uaeTheme,
  ukTheme,
  usaTheme,
  vietnamTheme,
};
