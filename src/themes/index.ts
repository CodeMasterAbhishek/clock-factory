import { ClockThemeRenderer } from '../types';
import {
  builtInThemes,
  registerBuiltInThemes,
  getTheme,
  registerTheme,
  getAvailableThemes
} from './registry';

import { abandoned_asylumTheme } from './abandoned_asylum';
import { abyssal_diverTheme } from './abyssal_diver';
import { alchemy_potionTheme } from './alchemy_potion';
import { alpine_compassTheme } from './alpine_compass';
import { angkor_watTheme } from './angkor_wat';
import { arcade_cabinetTheme } from './arcade_cabinet';
import { arena_fighterTheme } from './arena_fighter';
import { argentinaTheme } from './argentina';
import { astro_landerTheme } from './astro_lander';
import { aurora_fjordTheme } from './aurora_fjord';
import { australiaTheme } from './australia';
import { aviation_altimeterTheme } from './aviation_altimeter';
import { black_holeTheme } from './black_hole';
import { boba_pandaTheme } from './boba_panda';
import { brazilTheme } from './brazil';
import { brick_puzzleTheme } from './brick_puzzle';
import { canadaTheme } from './canada';
import { cartridge_synthTheme } from './cartridge_synth';
import { cherry_blossomTheme } from './cherry_blossom';
import { chichen_itzaTheme } from './chichen_itza';
import { chrono_portalTheme } from './chrono_portal';
import { chrono_reactorTheme } from './chrono_reactor';
import { chronograph_pandaTheme } from './chronograph_panda';
import { colosseumTheme } from './colosseum';
import { coral_lagoonTheme } from './coral_lagoon';
import { cozy_farmsteadTheme } from './cozy_farmstead';
import { cyber_netrunnerTheme } from './cyber_netrunner';
import { cyber_terminalTheme } from './cyber_terminal';
import { deep_submersibleTheme } from './deep_submersible';
import { dragon_hoardTheme } from './dragon_hoard';
import { drift_tougeTheme } from './drift_touge';
import { earth_orbitTheme } from './earth_orbit';
import { egyptTheme } from './egypt';
import { extraction_airlockTheme } from './extraction_airlock';
import { fantasy_grimoireTheme } from './fantasy_grimoire';
import { flight_horizonTheme } from './flight_horizon';
import { franceTheme } from './france';
import { frostpunk_generatorTheme } from './frostpunk_generator';
import { germanyTheme } from './germany';
import { grandmaster_chessTheme } from './grandmaster_chess';
import { great_wallTheme } from './great_wall';
import { greeceTheme } from './greece';
import { guilloche_emeraldTheme } from './guilloche_emerald';
import { holo_chessTheme } from './holo_chess';
import { indiaTheme } from './india';
import { indonesiaTheme } from './indonesia';
import { isometric_voxelTheme } from './isometric_voxel';
import { israelTheme } from './israel';
import { italyTheme } from './italy';
import { japanTheme } from './japan';
import { matcha_catTheme } from './matcha_cat';
import { mecha_cockpitTheme } from './mecha_cockpit';
import { mexicoTheme } from './mexico';
import { monarch_meadowTheme } from './monarch_meadow';
import { moon_bunnyTheme } from './moon_bunny';
import { moonphase_ivoryTheme } from './moonphase_ivory';
import { mushroom_cottageTheme } from './mushroom_cottage';
import { nebula_pillarsTheme } from './nebula_pillars';
import { netherlandsTheme } from './netherlands';
import { newZealandTheme } from './newZealand';
import { norwayTheme } from './norway';
import { orbital_hudTheme } from './orbital_hud';
import { petraTheme } from './petra';
import { pinball_chromeTheme } from './pinball_chrome';
import { pirate_galleonTheme } from './pirate_galleon';
import { pixel_questTheme } from './pixel_quest';
import { pocket_handheldTheme } from './pocket_handheld';
import { polyhedral_diceTheme } from './polyhedral_dice';
import { quantum_astrolabeTheme } from './quantum_astrolabe';
import { redwood_mistTheme } from './redwood_mist';
import { regatta_yachtTheme } from './regatta_yacht';
import { rhythm_neonTheme } from './rhythm_neon';
import { russiaTheme } from './russia';
import { samurai_dojoTheme } from './samurai_dojo';
import { saturn_ringsTheme } from './saturn_rings';
import { singaporeTheme } from './singapore';
import { sleepy_owlTheme } from './sleepy_owl';
import { souls_bonfireTheme } from './souls_bonfire';
import { southAfricaTheme } from './southAfrica';
import { southKoreaTheme } from './southKorea';
import { space_shmupTheme } from './space_shmup';
import { spainTheme } from './spain';
import { stadium_pitchTheme } from './stadium_pitch';
import { steampunk_airshipTheme } from './steampunk_airship';
import { sun_coronaTheme } from './sun_corona';
import { swedenTheme } from './sweden';
import { switzerlandTheme } from './switzerland';
import { synth_horizonTheme } from './synth_horizon';
import { tactical_radarTheme } from './tactical_radar';
import { tarot_arcanaTheme } from './tarot_arcana';
import { tavern_hearthTheme } from './tavern_hearth';
import { telemetry_tachTheme } from './telemetry_tach';
import { thailandTheme } from './thailand';
import { tourbillon_skeletonTheme } from './tourbillon_skeleton';
import { uaeTheme } from './uae';
import { ukTheme } from './uk';
import { usaTheme } from './usa';
import { vietnamTheme } from './vietnam';
import { zombie_bunkerTheme } from './zombie_bunker';

const allBuiltInThemes: Record<string, ClockThemeRenderer> = {
  'abandoned_asylum': abandoned_asylumTheme,
  'abandoned-asylum': abandoned_asylumTheme,
  'abandoned asylum': abandoned_asylumTheme,
  'abyssal_diver': abyssal_diverTheme,
  'abyssal-diver': abyssal_diverTheme,
  'abyssal diver': abyssal_diverTheme,
  'alchemy_potion': alchemy_potionTheme,
  'alchemy-potion': alchemy_potionTheme,
  'alchemy potion': alchemy_potionTheme,
  'alpine_compass': alpine_compassTheme,
  'alpine-compass': alpine_compassTheme,
  'alpine compass': alpine_compassTheme,
  'angkor_wat': angkor_watTheme,
  'angkor-wat': angkor_watTheme,
  'angkor wat': angkor_watTheme,
  'arcade_cabinet': arcade_cabinetTheme,
  'arcade-cabinet': arcade_cabinetTheme,
  'arcade cabinet': arcade_cabinetTheme,
  'arena_fighter': arena_fighterTheme,
  'arena-fighter': arena_fighterTheme,
  'arena fighter': arena_fighterTheme,
  'argentina': argentinaTheme,
  'astro_lander': astro_landerTheme,
  'astro-lander': astro_landerTheme,
  'astro lander': astro_landerTheme,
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
  'brick_puzzle': brick_puzzleTheme,
  'brick-puzzle': brick_puzzleTheme,
  'brick puzzle': brick_puzzleTheme,
  'canada': canadaTheme,
  'cartridge_synth': cartridge_synthTheme,
  'cartridge-synth': cartridge_synthTheme,
  'cartridge synth': cartridge_synthTheme,
  'cherry_blossom': cherry_blossomTheme,
  'cherry-blossom': cherry_blossomTheme,
  'cherry blossom': cherry_blossomTheme,
  'chichen_itza': chichen_itzaTheme,
  'chichen-itza': chichen_itzaTheme,
  'chichen itza': chichen_itzaTheme,
  'chrono_portal': chrono_portalTheme,
  'chrono-portal': chrono_portalTheme,
  'chrono portal': chrono_portalTheme,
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
  'cozy_farmstead': cozy_farmsteadTheme,
  'cozy-farmstead': cozy_farmsteadTheme,
  'cozy farmstead': cozy_farmsteadTheme,
  'cyber_netrunner': cyber_netrunnerTheme,
  'cyber-netrunner': cyber_netrunnerTheme,
  'cyber netrunner': cyber_netrunnerTheme,
  'cyber_terminal': cyber_terminalTheme,
  'cyber-terminal': cyber_terminalTheme,
  'cyber terminal': cyber_terminalTheme,
  'deep_submersible': deep_submersibleTheme,
  'deep-submersible': deep_submersibleTheme,
  'deep submersible': deep_submersibleTheme,
  'dragon_hoard': dragon_hoardTheme,
  'dragon-hoard': dragon_hoardTheme,
  'dragon hoard': dragon_hoardTheme,
  'drift_touge': drift_tougeTheme,
  'drift-touge': drift_tougeTheme,
  'drift touge': drift_tougeTheme,
  'earth_orbit': earth_orbitTheme,
  'earth-orbit': earth_orbitTheme,
  'earth orbit': earth_orbitTheme,
  'egypt': egyptTheme,
  'extraction_airlock': extraction_airlockTheme,
  'extraction-airlock': extraction_airlockTheme,
  'extraction airlock': extraction_airlockTheme,
  'fantasy_grimoire': fantasy_grimoireTheme,
  'fantasy-grimoire': fantasy_grimoireTheme,
  'fantasy grimoire': fantasy_grimoireTheme,
  'flight_horizon': flight_horizonTheme,
  'flight-horizon': flight_horizonTheme,
  'flight horizon': flight_horizonTheme,
  'france': franceTheme,
  'frostpunk_generator': frostpunk_generatorTheme,
  'frostpunk-generator': frostpunk_generatorTheme,
  'frostpunk generator': frostpunk_generatorTheme,
  'germany': germanyTheme,
  'grandmaster_chess': grandmaster_chessTheme,
  'grandmaster-chess': grandmaster_chessTheme,
  'grandmaster chess': grandmaster_chessTheme,
  'great_wall': great_wallTheme,
  'great-wall': great_wallTheme,
  'great wall': great_wallTheme,
  'greece': greeceTheme,
  'guilloche_emerald': guilloche_emeraldTheme,
  'guilloche-emerald': guilloche_emeraldTheme,
  'guilloche emerald': guilloche_emeraldTheme,
  'holo_chess': holo_chessTheme,
  'holo-chess': holo_chessTheme,
  'holo chess': holo_chessTheme,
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
  'pinball_chrome': pinball_chromeTheme,
  'pinball-chrome': pinball_chromeTheme,
  'pinball chrome': pinball_chromeTheme,
  'pirate_galleon': pirate_galleonTheme,
  'pirate-galleon': pirate_galleonTheme,
  'pirate galleon': pirate_galleonTheme,
  'pixel_quest': pixel_questTheme,
  'pixel-quest': pixel_questTheme,
  'pixel quest': pixel_questTheme,
  'pocket_handheld': pocket_handheldTheme,
  'pocket-handheld': pocket_handheldTheme,
  'pocket handheld': pocket_handheldTheme,
  'polyhedral_dice': polyhedral_diceTheme,
  'polyhedral-dice': polyhedral_diceTheme,
  'polyhedral dice': polyhedral_diceTheme,
  'quantum_astrolabe': quantum_astrolabeTheme,
  'quantum-astrolabe': quantum_astrolabeTheme,
  'quantum astrolabe': quantum_astrolabeTheme,
  'redwood_mist': redwood_mistTheme,
  'redwood-mist': redwood_mistTheme,
  'redwood mist': redwood_mistTheme,
  'regatta_yacht': regatta_yachtTheme,
  'regatta-yacht': regatta_yachtTheme,
  'regatta yacht': regatta_yachtTheme,
  'rhythm_neon': rhythm_neonTheme,
  'rhythm-neon': rhythm_neonTheme,
  'rhythm neon': rhythm_neonTheme,
  'russia': russiaTheme,
  'samurai_dojo': samurai_dojoTheme,
  'samurai-dojo': samurai_dojoTheme,
  'samurai dojo': samurai_dojoTheme,
  'saturn_rings': saturn_ringsTheme,
  'saturn-rings': saturn_ringsTheme,
  'saturn rings': saturn_ringsTheme,
  'singapore': singaporeTheme,
  'sleepy_owl': sleepy_owlTheme,
  'sleepy-owl': sleepy_owlTheme,
  'sleepy owl': sleepy_owlTheme,
  'souls_bonfire': souls_bonfireTheme,
  'souls-bonfire': souls_bonfireTheme,
  'souls bonfire': souls_bonfireTheme,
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
  'space_shmup': space_shmupTheme,
  'space-shmup': space_shmupTheme,
  'space shmup': space_shmupTheme,
  'spain': spainTheme,
  'stadium_pitch': stadium_pitchTheme,
  'stadium-pitch': stadium_pitchTheme,
  'stadium pitch': stadium_pitchTheme,
  'steampunk_airship': steampunk_airshipTheme,
  'steampunk-airship': steampunk_airshipTheme,
  'steampunk airship': steampunk_airshipTheme,
  'sun_corona': sun_coronaTheme,
  'sun-corona': sun_coronaTheme,
  'sun corona': sun_coronaTheme,
  'sweden': swedenTheme,
  'switzerland': switzerlandTheme,
  'synth_horizon': synth_horizonTheme,
  'synth-horizon': synth_horizonTheme,
  'synth horizon': synth_horizonTheme,
  'tactical_radar': tactical_radarTheme,
  'tactical-radar': tactical_radarTheme,
  'tactical radar': tactical_radarTheme,
  'tarot_arcana': tarot_arcanaTheme,
  'tarot-arcana': tarot_arcanaTheme,
  'tarot arcana': tarot_arcanaTheme,
  'tavern_hearth': tavern_hearthTheme,
  'tavern-hearth': tavern_hearthTheme,
  'tavern hearth': tavern_hearthTheme,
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
  'zombie_bunker': zombie_bunkerTheme,
  'zombie-bunker': zombie_bunkerTheme,
  'zombie bunker': zombie_bunkerTheme,
};

registerBuiltInThemes(allBuiltInThemes);

export {
  builtInThemes,
  getTheme,
  registerTheme,
  getAvailableThemes
};

export {
  abandoned_asylumTheme,
  abyssal_diverTheme,
  alchemy_potionTheme,
  alpine_compassTheme,
  angkor_watTheme,
  arcade_cabinetTheme,
  arena_fighterTheme,
  argentinaTheme,
  astro_landerTheme,
  aurora_fjordTheme,
  australiaTheme,
  aviation_altimeterTheme,
  black_holeTheme,
  boba_pandaTheme,
  brazilTheme,
  brick_puzzleTheme,
  canadaTheme,
  cartridge_synthTheme,
  cherry_blossomTheme,
  chichen_itzaTheme,
  chrono_portalTheme,
  chrono_reactorTheme,
  chronograph_pandaTheme,
  colosseumTheme,
  coral_lagoonTheme,
  cozy_farmsteadTheme,
  cyber_netrunnerTheme,
  cyber_terminalTheme,
  deep_submersibleTheme,
  dragon_hoardTheme,
  drift_tougeTheme,
  earth_orbitTheme,
  egyptTheme,
  extraction_airlockTheme,
  fantasy_grimoireTheme,
  flight_horizonTheme,
  franceTheme,
  frostpunk_generatorTheme,
  germanyTheme,
  grandmaster_chessTheme,
  great_wallTheme,
  greeceTheme,
  guilloche_emeraldTheme,
  holo_chessTheme,
  indiaTheme,
  indonesiaTheme,
  isometric_voxelTheme,
  israelTheme,
  italyTheme,
  japanTheme,
  matcha_catTheme,
  mecha_cockpitTheme,
  mexicoTheme,
  monarch_meadowTheme,
  moon_bunnyTheme,
  moonphase_ivoryTheme,
  mushroom_cottageTheme,
  nebula_pillarsTheme,
  netherlandsTheme,
  newZealandTheme,
  norwayTheme,
  orbital_hudTheme,
  petraTheme,
  pinball_chromeTheme,
  pirate_galleonTheme,
  pixel_questTheme,
  pocket_handheldTheme,
  polyhedral_diceTheme,
  quantum_astrolabeTheme,
  redwood_mistTheme,
  regatta_yachtTheme,
  rhythm_neonTheme,
  russiaTheme,
  samurai_dojoTheme,
  saturn_ringsTheme,
  singaporeTheme,
  sleepy_owlTheme,
  souls_bonfireTheme,
  southAfricaTheme,
  southKoreaTheme,
  space_shmupTheme,
  spainTheme,
  stadium_pitchTheme,
  steampunk_airshipTheme,
  sun_coronaTheme,
  swedenTheme,
  switzerlandTheme,
  synth_horizonTheme,
  tactical_radarTheme,
  tarot_arcanaTheme,
  tavern_hearthTheme,
  telemetry_tachTheme,
  thailandTheme,
  tourbillon_skeletonTheme,
  uaeTheme,
  ukTheme,
  usaTheme,
  vietnamTheme,
  zombie_bunkerTheme,
};
