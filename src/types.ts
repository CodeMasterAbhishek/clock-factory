export type BuiltInTheme =
  | 'abyssal_diver'
  | 'abyssal-diver'
  | 'abyssal diver'
  | 'alpine_compass'
  | 'alpine-compass'
  | 'alpine compass'
  | 'angkor_wat'
  | 'angkor-wat'
  | 'angkor wat'
  | 'arcade_cabinet'
  | 'arcade-cabinet'
  | 'arcade cabinet'
  | 'argentina'
  | 'aurora_fjord'
  | 'aurora-fjord'
  | 'aurora fjord'
  | 'australia'
  | 'aviation_altimeter'
  | 'aviation-altimeter'
  | 'aviation altimeter'
  | 'black_hole'
  | 'black-hole'
  | 'black hole'
  | 'boba_panda'
  | 'boba-panda'
  | 'boba panda'
  | 'brazil'
  | 'canada'
  | 'cherry_blossom'
  | 'cherry-blossom'
  | 'cherry blossom'
  | 'chichen_itza'
  | 'chichen-itza'
  | 'chichen itza'
  | 'chrono_reactor'
  | 'chrono-reactor'
  | 'chrono reactor'
  | 'chronograph_panda'
  | 'chronograph-panda'
  | 'chronograph panda'
  | 'colosseum'
  | 'coral_lagoon'
  | 'coral-lagoon'
  | 'coral lagoon'
  | 'creeper_redstone'
  | 'creeper-redstone'
  | 'creeper redstone'
  | 'cyber_terminal'
  | 'cyber-terminal'
  | 'cyber terminal'
  | 'diamond_cave'
  | 'diamond-cave'
  | 'diamond cave'
  | 'earth_orbit'
  | 'earth-orbit'
  | 'earth orbit'
  | 'egypt'
  | 'end_stronghold'
  | 'end-stronghold'
  | 'end stronghold'
  | 'fantasy_grimoire'
  | 'fantasy-grimoire'
  | 'fantasy grimoire'
  | 'france'
  | 'germany'
  | 'great_wall'
  | 'great-wall'
  | 'great wall'
  | 'greece'
  | 'guilloche_emerald'
  | 'guilloche-emerald'
  | 'guilloche emerald'
  | 'india'
  | 'indonesia'
  | 'isometric_voxel'
  | 'isometric-voxel'
  | 'isometric voxel'
  | 'israel'
  | 'italy'
  | 'japan'
  | 'matcha_cat'
  | 'matcha-cat'
  | 'matcha cat'
  | 'mecha_cockpit'
  | 'mecha-cockpit'
  | 'mecha cockpit'
  | 'mexico'
  | 'minecraft_clock'
  | 'minecraft-clock'
  | 'minecraft clock'
  | 'monarch_meadow'
  | 'monarch-meadow'
  | 'monarch meadow'
  | 'moon_bunny'
  | 'moon-bunny'
  | 'moon bunny'
  | 'moonphase_ivory'
  | 'moonphase-ivory'
  | 'moonphase ivory'
  | 'mushroom_cottage'
  | 'mushroom-cottage'
  | 'mushroom cottage'
  | 'nebula_pillars'
  | 'nebula-pillars'
  | 'nebula pillars'
  | 'nether_portal'
  | 'nether-portal'
  | 'nether portal'
  | 'netherlands'
  | 'newZealand'
  | 'newzealand'
  | 'new_zealand'
  | 'new-zealand'
  | 'new zealand'
  | 'norway'
  | 'orbital_hud'
  | 'orbital-hud'
  | 'orbital hud'
  | 'petra'
  | 'pixel_quest'
  | 'pixel-quest'
  | 'pixel quest'
  | 'quantum_astrolabe'
  | 'quantum-astrolabe'
  | 'quantum astrolabe'
  | 'redwood_mist'
  | 'redwood-mist'
  | 'redwood mist'
  | 'regatta_yacht'
  | 'regatta-yacht'
  | 'regatta yacht'
  | 'russia'
  | 'saturn_rings'
  | 'saturn-rings'
  | 'saturn rings'
  | 'singapore'
  | 'sleepy_owl'
  | 'sleepy-owl'
  | 'sleepy owl'
  | 'southAfrica'
  | 'southafrica'
  | 'south_africa'
  | 'south-africa'
  | 'south africa'
  | 'southKorea'
  | 'southkorea'
  | 'south_korea'
  | 'south-korea'
  | 'south korea'
  | 'spain'
  | 'stadium_pitch'
  | 'stadium-pitch'
  | 'stadium pitch'
  | 'sun_corona'
  | 'sun-corona'
  | 'sun corona'
  | 'sweden'
  | 'switzerland'
  | 'synth_horizon'
  | 'synth-horizon'
  | 'synth horizon'
  | 'telemetry_tach'
  | 'telemetry-tach'
  | 'telemetry tach'
  | 'thailand'
  | 'tourbillon_skeleton'
  | 'tourbillon-skeleton'
  | 'tourbillon skeleton'
  | 'uae'
  | 'uk'
  | 'usa'
  | 'vietnam';

export interface ClockOptions {
  theme?: BuiltInTheme | string;
  timezone?: string;
  smooth?: boolean;
  size?: string;
  accentColor?: string;
  faceColor?: string;
  handColor?: string;
  showSeconds?: boolean;
  showNumbers?: boolean | "arabic" | "roman";
  showDate?: boolean;
  showTicks?: boolean;
  label?: string;
  blink?: boolean;
}

export interface TimeData {
  hour?: number;
  minute?: number;
  second?: number;
  date?: number;
  day?: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
  hourAngle: number;
  minuteAngle: number;
  secondAngle: number;
  dateString: string;
  dayString: string;
  monthString: string;
  timeString12: string;
  timeString24: string;
  timezoneName: string;
  isPm: boolean;
}

export interface ThemeColors {
  face: string;
  dialBorder: string;
  hourTicks: string;
  minuteTicks: string;
  numbers: string;
  hourHand: string;
  minuteHand: string;
  secondHand: string;
  accent: string;
  centerCap: string;
  subdialBg?: string;
  glow?: string;
  shadow?: string;
}

export interface ClockThemeRenderer {
  name: string;
  description?: string;
  defaultColors: Partial<ThemeColors>;
  renderDial: (options: ClockOptions, colors: ThemeColors, time: TimeData) => string;
  renderHands: (options: ClockOptions, colors: ThemeColors, time: TimeData) => string;
  renderOverlay?: (options: ClockOptions, colors: ThemeColors, time: TimeData) => string;
  getStyles?: (colors: ThemeColors) => string;
}
