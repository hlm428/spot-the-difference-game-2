// AFTERIMAGE ATLAS: Twin Restoration
// 7 radically distinct worlds x 4 named scenes = 28 curated atlas plates.

export const TOTAL_WORLDS = 7;
export const SCENES_PER_WORLD = 4;
export const TOTAL_SCENES = TOTAL_WORLDS * SCENES_PER_WORLD;
export const DIFFS_PER_SCENE = 7;
export const TOTAL_DIFFS = TOTAL_SCENES * DIFFS_PER_SCENE;

export const WORLDS = [
  {
    id: 'sunken-kingdom',
    index: 0,
    roman: 'I',
    name: 'Sunken Kingdom',
    tagline: 'Sunlit Turquoise Reefs & Coral Colonnades',
    badge: 'Tide Restorer',
    emblemKind: 'coralDome',
    palette: {
      skyTop: '#64e8de',
      skyBottom: '#1c8db8',
      mid: '#156a94',
      ground: '#f3d28c',
      groundShade: '#d9a75c',
      accent: '#ff3b6b',
      accent2: '#ffd43b',
      accent3: '#00f5d4',
      structure: '#fff1d6',
      ink: '#102a43',
      cardBg: 'linear-gradient(135deg, #0f5d7a 0%, #1ba6b8 55%, #49d7d0 100%)',
      cardBorder: '#7af0e4',
    },
    scenes: [
      { id: 'coral-archway-market', name: 'Coral Archway Market', subtitle: 'Twin coral vaults over sunlit sand', seed: 101, landmark: 'archway' },
      { id: 'triton-bell-plaza', name: 'Triton Bell Plaza', subtitle: 'Submerged belfry and sea-glass lanes', seed: 102, landmark: 'belfry' },
      { id: 'pearl-lantern-reef', name: 'Pearl Lantern Reef', subtitle: 'Glowing oyster terraces at high tide', seed: 103, landmark: 'terrace' },
      { id: 'sunken-crown-vault', name: 'Sunken Crown Vault', subtitle: 'Royal amphora hall beneath sunbeams', seed: 104, landmark: 'vault' },
    ],
  },
  {
    id: 'glass-gardens',
    index: 1,
    roman: 'II',
    name: 'Glass Gardens',
    tagline: 'Emerald Conservatories & Stained-Glass Blooms',
    badge: 'Botanical Keeper',
    emblemKind: 'stainedRose',
    palette: {
      skyTop: '#fff4cf',
      skyBottom: '#bce7c5',
      mid: '#2d8a68',
      ground: '#c8e6a0',
      groundShade: '#84b86a',
      accent: '#ff4d6d',
      accent2: '#ffb703',
      accent3: '#3a86ff',
      structure: '#f8f4e3',
      ink: '#1b3a2d',
      cardBg: 'linear-gradient(135deg, #1b6b4f 0%, #2ea376 55%, #8fd694 100%)',
      cardBorder: '#b8f2b6',
    },
    scenes: [
      { id: 'sunlit-orchid-atrium', name: 'Sunlit Orchid Atrium', subtitle: 'Wrought-iron arches and golden petals', seed: 201, landmark: 'atrium' },
      { id: 'stained-glass-fountain', name: 'Stained-Glass Fountain', subtitle: 'Prismatic basin of koi and lilies', seed: 202, landmark: 'fountain' },
      { id: 'monarch-terrarium', name: 'Monarch Terrarium', subtitle: 'Amber wings beneath glass ribs', seed: 203, landmark: 'terrarium' },
      { id: 'emerald-bell-conservatory', name: 'Emerald Bell Conservatory', subtitle: 'Grand cupola of hanging ferns', seed: 204, landmark: 'cupola' },
    ],
  },
  {
    id: 'last-platform',
    index: 2,
    roman: 'III',
    name: 'Last Platform',
    tagline: 'Amber Sunset Viaducts & Brass Steam Express',
    badge: 'Line Conductor',
    emblemKind: 'locomotive',
    palette: {
      skyTop: '#ffba52',
      skyBottom: '#e8515d',
      mid: '#6a2d4c',
      ground: '#d9c5b2',
      groundShade: '#9e8570',
      accent: '#d92638',
      accent2: '#ffd166',
      accent3: '#38a3a5',
      structure: '#2b3252',
      ink: '#1a1b2e',
      cardBg: 'linear-gradient(135deg, #5e233b 0%, #b83b4d 55%, #f49d47 100%)',
      cardBorder: '#ffcb77',
    },
    scenes: [
      { id: 'sunset-express-bay', name: 'Sunset Express Bay', subtitle: 'Platform Nine under golden canopies', seed: 301, landmark: 'canopy' },
      { id: 'clocktower-overpass', name: 'Clocktower Overpass', subtitle: 'Iron footbridge over twin tracks', seed: 302, landmark: 'overpass' },
      { id: 'brass-ticket-concourse', name: 'Brass Ticket Concourse', subtitle: 'Departure boards and luggage carts', seed: 303, landmark: 'concourse' },
      { id: 'viaduct-signal-yard', name: 'Viaduct Signal Yard', subtitle: 'Red semaphores at dusk departure', seed: 304, landmark: 'viaduct' },
    ],
  },
  {
    id: 'dust-of-stars',
    index: 3,
    roman: 'IV',
    name: 'Dust of Stars',
    tagline: 'Indigo Desert Observatories & Golden Astrolabes',
    badge: 'Star Cartographer',
    emblemKind: 'ringedPlanet',
    palette: {
      skyTop: '#23256e',
      skyBottom: '#6a39b8',
      mid: '#44267c',
      ground: '#f0b87c',
      groundShade: '#c9864c',
      accent: '#ffd166',
      accent2: '#4cc9f0',
      accent3: '#ff5d8f',
      structure: '#f5e1c0',
      ink: '#161138',
      cardBg: 'linear-gradient(135deg, #1d1e5c 0%, #4d2c91 58%, #c9864c 100%)',
      cardBorder: '#b8a9ff',
    },
    scenes: [
      { id: 'astrolabe-dune-dome', name: 'Astrolabe Dune Dome', subtitle: 'Brass observatory on ochre ridges', seed: 401, landmark: 'observatory' },
      { id: 'comet-mirror-oasis', name: 'Comet Mirror Oasis', subtitle: 'Starlight pool framed by sandstone', seed: 402, landmark: 'oasis' },
      { id: 'ringed-horizon-terrace', name: 'Ringed Horizon Terrace', subtitle: 'Planetary arches above desert sands', seed: 403, landmark: 'terrace' },
      { id: 'nebula-sundial-court', name: 'Nebula Sundial Court', subtitle: 'Gilded gnomon beneath twin moons', seed: 404, landmark: 'sundial' },
    ],
  },
  {
    id: 'skyborne',
    index: 4,
    roman: 'V',
    name: 'Skyborne',
    tagline: 'Azure Cloud Islands & Striped Hot-Air Fleets',
    badge: 'Cloud Navigator',
    emblemKind: 'hotAirBalloon',
    palette: {
      skyTop: '#2ea8ff',
      skyBottom: '#b8ecff',
      mid: '#ffffff',
      ground: '#59c97a',
      groundShade: '#359457',
      accent: '#ff385c',
      accent2: '#ffd93d',
      accent3: '#7b2cbf',
      structure: '#fff8ec',
      ink: '#17375e',
      cardBg: 'linear-gradient(135deg, #1b78c7 0%, #3fb5f5 58%, #8be0ff 100%)',
      cardBorder: '#c2f0ff',
    },
    scenes: [
      { id: 'balloon-harbor-spire', name: 'Balloon Harbor Spire', subtitle: 'Mooring tower above cumulus cliffs', seed: 501, landmark: 'harbor' },
      { id: 'windmill-cloud-bridge', name: 'Windmill Cloud Bridge', subtitle: 'Rope span between floating meadows', seed: 502, landmark: 'bridge' },
      { id: 'zeppelin-lighthouse', name: 'Zeppelin Lighthouse', subtitle: 'Beacon dome guiding brass airships', seed: 503, landmark: 'lighthouse' },
      { id: 'stratosphere-regatta', name: 'Stratosphere Regatta', subtitle: 'Festival sails across high winds', seed: 504, landmark: 'regatta' },
    ],
  },
  {
    id: 'crystal-veins',
    index: 5,
    roman: 'VI',
    name: 'Crystal Veins',
    tagline: 'Prismatic Geode Caverns & Radiant Mineral Spires',
    badge: 'Prism Lapidary',
    emblemKind: 'crystalCluster',
    palette: {
      skyTop: '#241247',
      skyBottom: '#4b1e82',
      mid: '#31145c',
      ground: '#5f3799',
      groundShade: '#391b66',
      accent: '#00f5d4',
      accent2: '#ff2e93',
      accent3: '#ffd166',
      structure: '#c7a4ff',
      ink: '#14082b',
      cardBg: 'linear-gradient(135deg, #27104e 0%, #5e2094 55%, #00c4b4 100%)',
      cardBorder: '#72f8e8',
    },
    scenes: [
      { id: 'prism-geode-bridge', name: 'Prism Geode Bridge', subtitle: 'Faceted span over luminous chasms', seed: 601, landmark: 'geodeBridge' },
      { id: 'amethyst-rail-junction', name: 'Amethyst Rail Junction', subtitle: 'Crystal ore carts and lantern tracks', seed: 602, landmark: 'rail' },
      { id: 'quartz-lantern-falls', name: 'Quartz Lantern Falls', subtitle: 'Turquoise cascade through amethyst', seed: 603, landmark: 'falls' },
      { id: 'diamond-heart-spire', name: 'Diamond Heart Spire', subtitle: 'Cathedral chamber of singing quartz', seed: 604, landmark: 'spire' },
    ],
  },
  {
    id: 'clockwork-eclipse',
    index: 6,
    roman: 'VII',
    name: 'Clockwork Eclipse',
    tagline: 'Gilded Solar Orreries & Obsidian Corona Dials',
    badge: 'Eclipse Horologist',
    emblemKind: 'eclipseDial',
    palette: {
      skyTop: '#24193d',
      skyBottom: '#e0533c',
      mid: '#f4a236',
      ground: '#e6cfa3',
      groundShade: '#b8945e',
      accent: '#ffbe0b',
      accent2: '#e63946',
      accent3: '#3a86ff',
      structure: '#d9a452',
      ink: '#171226',
      cardBg: 'linear-gradient(135deg, #1d1633 0%, #8f2d38 52%, #f4b324 100%)',
      cardBorder: '#ffe07d',
    },
    scenes: [
      { id: 'grand-orrery-courtyard', name: 'Grand Orrery Courtyard', subtitle: 'Planetary rings under golden corona', seed: 701, landmark: 'orrery' },
      { id: 'pendulum-gear-gallery', name: 'Pendulum Gear Gallery', subtitle: 'Interlocking brass wheels in motion', seed: 702, landmark: 'gallery' },
      { id: 'eclipse-dial-citadel', name: 'Eclipse Dial Citadel', subtitle: 'Obsidian sun disc and ivory numerals', seed: 703, landmark: 'citadel' },
      { id: 'chronometer-crown-hall', name: 'Chronometer Crown Hall', subtitle: 'Final vault of the twin restoration', seed: 704, landmark: 'crownHall' },
    ],
  },
];

export function getWorld(worldIdx) {
  return WORLDS[((worldIdx % TOTAL_WORLDS) + TOTAL_WORLDS) % TOTAL_WORLDS];
}

export function getSceneMeta(worldIdx, sceneIdx) {
  const world = getWorld(worldIdx);
  const scene = world.scenes[((sceneIdx % SCENES_PER_WORLD) + SCENES_PER_WORLD) % SCENES_PER_WORLD];
  return { world, scene, worldIdx: world.index, sceneIdx: ((sceneIdx % SCENES_PER_WORLD) + SCENES_PER_WORLD) % SCENES_PER_WORLD };
}

export function getAllScenes() {
  const list = [];
  for (const world of WORLDS) {
    world.scenes.forEach((scene, sceneIdx) => {
      list.push({ world, scene, worldIdx: world.index, sceneIdx, globalIdx: world.index * SCENES_PER_WORLD + sceneIdx });
    });
  }
  return list;
}
