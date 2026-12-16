// AFTERIMAGE ATLAS: Twin Restoration
// Explicit 7 worlds x 4 scenes x 7 differences = 196 real clickable differences.
// Organized into 5 difference-type modules: missing, color, shape, size_count, position.

import { WORLDS, TOTAL_WORLDS, SCENES_PER_WORLD, DIFFS_PER_SCENE } from './worlds.js';

export const DIFF_TYPE_MODULES = {
  missing: {
    id: 'missing',
    label: 'Vanished Object',
    apply(item, diff, side) {
      const present = side === 'orig' ? (diff.orig.present !== false) : (diff.after.present !== false);
      return present ? { ...item, ...(side === 'orig' ? diff.orig : diff.after) } : null;
    },
  },
  color: {
    id: 'color',
    label: 'Chromatic Shift',
    apply(item, diff, side) {
      return { ...item, ...(side === 'orig' ? diff.orig : diff.after) };
    },
  },
  shape: {
    id: 'shape',
    label: 'Silhouette Morph',
    apply(item, diff, side) {
      return { ...item, ...(side === 'orig' ? diff.orig : diff.after) };
    },
  },
  size_count: {
    id: 'size_count',
    label: 'Scale & Count',
    apply(item, diff, side) {
      return { ...item, ...(side === 'orig' ? diff.orig : diff.after) };
    },
  },
  position: {
    id: 'position',
    label: 'Spatial Drift',
    apply(item, diff, side) {
      const patch = side === 'orig' ? diff.orig : diff.after;
      return { ...item, ...patch, x: item.x + (patch.dx || 0), y: item.y + (patch.dy || 0) };
    },
  },
};

export function resolveDiffDrawable(diff, side) {
  const mod = DIFF_TYPE_MODULES[diff.type] || DIFF_TYPE_MODULES.color;
  const base = {
    kind: diff.kind, x: diff.x, y: diff.y, size: diff.size || 0.11,
    color: diff.color || '#ff4d6d', color2: diff.color2 || '#ffd43b',
    variant: diff.variant || 'a', count: diff.count || 3, flip: false, angle: 0,
  };
  return mod.apply(base, diff, side);
}

// Typed difference builders for clean explicit 196-diff declarations
const p = (kind, x, y, size, color, color2 = '#ffd43b', ex = {}) => ({ kind, x, y, size, color, color2, ...ex });
const miss = (id, label, x, y, r, kind, size, c1, c2, ex = {}) => ({
  id, label, type: 'missing', x, y, r, kind, size,
  orig: { present: true, color: c1, color2: c2, ...ex }, after: { present: false },
});
const col = (id, label, x, y, r, kind, size, o1, o2, a1, a2, ex = {}) => ({
  id, label, type: 'color', x, y, r, kind, size,
  orig: { color: o1, color2: o2, ...ex }, after: { color: a1, color2: a2, ...ex },
});
const shp = (id, label, x, y, r, kind, size, vo, va, c1, c2) => ({
  id, label, type: 'shape', x, y, r, kind, size,
  orig: { variant: vo, color: c1, color2: c2 }, after: { variant: va, color: c1, color2: c2 },
});
const cnt = (id, label, x, y, r, kind, size, c1, c2, oPatch, aPatch) => ({
  id, label, type: 'size_count', x, y, r, kind, size,
  orig: { color: c1, color2: c2, ...oPatch }, after: { color: c1, color2: c2, ...aPatch },
});
const pos = (id, label, x, y, r, kind, size, c1, c2, oPatch, aPatch) => ({
  id, label, type: 'position', x, y, r, kind, size,
  orig: { color: c1, color2: c2, ...oPatch }, after: { color: c1, color2: c2, ...aPatch },
});

// 28 curated scenes (7 worlds x 4 named scenes) x 7 explicit differences = 196 total.
export const SCENE_TABLES = {
  // ==================== WORLD I: SUNKEN KINGDOM (28 diffs) ====================
  'coral-archway-market': {
    props: [
      p('coralPillar', 0.14, 0.56, 0.13, '#fff1d6', '#d9a75c'),
      p('coralPillar', 0.86, 0.56, 0.13, '#fff1d6', '#d9a75c'),
      p('seaweedFan', 0.08, 0.78, 0.11, '#2ec4b6', '#ff5e7e'),
      p('seaweedFan', 0.92, 0.76, 0.11, '#2ec4b6', '#ff9f43'),
      p('coralBush', 0.34, 0.82, 0.09, '#ff6b9d', '#ffd43b'),
      p('coralBush', 0.66, 0.84, 0.09, '#ff9f43', '#ff5e7e'),
      p('treasureChest', 0.36, 0.64, 0.08, '#c97a2b', '#ffd43b'),
    ],
    diffs: [
      miss('w1s1-d1', 'Reef Jellyfish Lantern', 0.17, 0.25, 0.078, 'jellyfish', 0.12, '#ff5ea8', '#ffe066'),
      cnt('w1s1-d2', 'Pearl Clam Treasury', 0.81, 0.75, 0.082, 'pearlClam', 0.125, '#ff70a6', '#fff9db', { count: 3, size: 0.13 }, { count: 1, size: 0.10 }),
      col('w1s1-d3', 'Sunken Amphora Jar', 0.21, 0.77, 0.078, 'amphora', 0.115, '#2b59c3', '#ffd43b', '#2bd97c', '#ffd43b'),
      col('w1s1-d4', 'Grand Coral Dome', 0.50, 0.30, 0.092, 'coralDome', 0.185, '#ff244c', '#fff1d6', '#ffe033', '#fff1d6'),
      miss('w1s1-d5', 'Sunburst Sea Banner', 0.81, 0.25, 0.082, 'reefBanner', 0.135, '#ff3870', '#ffd43b'),
      col('w1s1-d6', 'Voyager Sea Turtle', 0.49, 0.75, 0.086, 'seaTurtle', 0.145, '#ff7b00', '#ffd43b', '#8f3dff', '#00f5d4'),
      shp('w1s1-d7', 'Trident Arch Crest', 0.65, 0.50, 0.072, 'crestEmblem', 0.10, 'star', 'crescent', '#ffd43b', '#ff3b6b'),
    ],
  },
  'triton-bell-plaza': {
    props: [
      p('coralPillar', 0.24, 0.55, 0.13, '#fff1d6', '#c99b52'),
      p('coralPillar', 0.76, 0.55, 0.13, '#fff1d6', '#c99b52'),
      p('seaweedFan', 0.10, 0.80, 0.12, '#00c49a', '#ff5e7e'),
      p('seaweedFan', 0.90, 0.80, 0.12, '#00c49a', '#ffd43b'),
      p('coralBush', 0.50, 0.86, 0.10, '#ff4d6d', '#ffe066'),
      p('amphora', 0.36, 0.78, 0.09, '#e85d04', '#ffd43b'),
    ],
    diffs: [
      col('w1s2-d1', 'Bronze Tide Bell', 0.50, 0.28, 0.085, 'coralDome', 0.16, '#ff9f1c', '#fff1d6', '#3a86ff', '#fff1d6'),
      pos('w1s2-d2', 'Drifting Jellyfish', 0.18, 0.30, 0.078, 'jellyfish', 0.115, '#ff4d94', '#fff3b0', { dx: -0.02, dy: -0.04 }, { dx: 0.03, dy: 0.05 }),
      miss('w1s2-d3', 'Plaza Pearl Shell', 0.82, 0.72, 0.076, 'pearlClam', 0.115, '#ff5d8f', '#ffffff', { count: 3 }),
      cnt('w1s2-d4', 'Sunken Coffer', 0.22, 0.74, 0.076, 'treasureChest', 0.105, '#d97706', '#ffe066', { size: 0.12 }, { size: 0.07 }),
      shp('w1s2-d5', 'Royal Trident Flag', 0.78, 0.28, 0.076, 'reefBanner', 0.125, 'swallowtail', 'shield', '#ff2a54', '#ffd43b'),
      pos('w1s2-d6', 'Cruising Sea Turtle', 0.52, 0.62, 0.08, 'seaTurtle', 0.125, '#2ec4b6', '#ffe066', { flip: false, dx: -0.03 }, { flip: true, dx: 0.04, dy: 0.02 }),
      col('w1s2-d7', 'Coral Crest', 0.66, 0.79, 0.072, 'crestEmblem', 0.095, '#ffbe0b', '#ff006e', '#00f5d4', '#3a0ca3', { variant: 'star' }),
    ],
  },
  'pearl-lantern-reef': {
    props: [
      p('coralDome', 0.22, 0.44, 0.13, '#ff6b6b', '#fff1d6'),
      p('coralDome', 0.78, 0.44, 0.13, '#ff9f43', '#fff1d6'),
      p('seaweedFan', 0.12, 0.79, 0.12, '#06d6a0', '#ff5e7e'),
      p('seaweedFan', 0.88, 0.79, 0.12, '#06d6a0', '#ffd166'),
      p('coralBush', 0.50, 0.82, 0.11, '#ff4d6d', '#fff3b0'),
    ],
    diffs: [
      cnt('w1s3-d1', 'Oyster Pearl Cluster', 0.50, 0.56, 0.082, 'pearlClam', 0.135, '#e63946', '#ffffff', { count: 3 }, { count: 1 }),
      col('w1s3-d2', 'High-Tide Jellyfish', 0.50, 0.24, 0.08, 'jellyfish', 0.125, '#ff006e', '#ffbe0b', '#00f5d4', '#3a86ff'),
      miss('w1s3-d3', 'Left Reef Amphora', 0.22, 0.75, 0.075, 'amphora', 0.11, '#3a86ff', '#ffd43b'),
      col('w1s3-d4', 'Right Reef Banner', 0.80, 0.24, 0.078, 'reefBanner', 0.12, '#ffbe0b', '#fb5607', '#9b5de5', '#00f5d4'),
      shp('w1s3-d5', 'Sunbeam Crest', 0.20, 0.24, 0.076, 'crestEmblem', 0.105, 'star', 'diamond', '#ffd43b', '#ff3b6b'),
      pos('w1s3-d6', 'Lantern Chest', 0.76, 0.74, 0.078, 'treasureChest', 0.105, '#c97a2b', '#ffd43b', { dx: -0.04 }, { dx: 0.04, dy: -0.03 }),
      cnt('w1s3-d7', 'Glide Turtle', 0.35, 0.68, 0.076, 'seaTurtle', 0.12, '#ff9f1c', '#fff3b0', { size: 0.135 }, { size: 0.08 }),
    ],
  },
  'sunken-crown-vault': {
    props: [
      p('coralPillar', 0.16, 0.54, 0.14, '#fff1d6', '#e0a96d'),
      p('coralPillar', 0.84, 0.54, 0.14, '#fff1d6', '#e0a96d'),
      p('coralBush', 0.34, 0.82, 0.10, '#ff4d6d', '#ffd43b'),
      p('coralBush', 0.66, 0.82, 0.10, '#ff9f43', '#00f5d4'),
      p('seaweedFan', 0.08, 0.76, 0.10, '#00b4d8', '#ffd43b'),
      p('seaweedFan', 0.92, 0.76, 0.10, '#00b4d8', '#ff5e7e'),
    ],
    diffs: [
      shp('w1s4-d1', 'Vault Crown Dome', 0.50, 0.28, 0.088, 'coralDome', 0.17, 'round', 'pointed', '#ff3b6b', '#fff1d6'),
      col('w1s4-d2', 'Royal Amphora', 0.30, 0.64, 0.076, 'amphora', 0.115, '#ffbe0b', '#ff006e', '#00bbf9', '#fee440'),
      miss('w1s4-d3', 'Vault Treasure', 0.50, 0.76, 0.082, 'treasureChest', 0.12, '#d97706', '#ffe066'),
      col('w1s4-d4', 'Guardian Turtle', 0.72, 0.64, 0.08, 'seaTurtle', 0.13, '#06d6a0', '#ffd166', '#ff3864', '#fff3b0'),
      cnt('w1s4-d5', 'Upper Jellyfish', 0.22, 0.25, 0.076, 'jellyfish', 0.12, '#ff5ea8', '#ffe066', { size: 0.13 }, { size: 0.075 }),
      pos('w1s4-d6', 'Vault Pennant', 0.78, 0.26, 0.076, 'reefBanner', 0.12, '#ff9f1c', '#fff1d6', { dy: -0.04 }, { dy: 0.05 }),
      cnt('w1s4-d7', 'Shell Relic', 0.80, 0.78, 0.076, 'pearlClam', 0.115, '#8338ec', '#ffffff', { count: 3 }, { count: 1 }),
    ],
  },

  // ==================== WORLD II: GLASS GARDENS (28 diffs) ====================
  'sunlit-orchid-atrium': {
    props: [
      p('glassArch', 0.20, 0.52, 0.15, '#1f9d6e', '#fff4cf'),
      p('glassArch', 0.80, 0.52, 0.15, '#1f9d6e', '#fff4cf'),
      p('gardenBush', 0.10, 0.80, 0.11, '#2b9348', '#ff4d6d'),
      p('gardenBush', 0.90, 0.80, 0.11, '#2b9348', '#ffb703'),
      p('terracottaPot', 0.35, 0.79, 0.09, '#d96b43', '#2b9348'),
      p('terracottaPot', 0.65, 0.79, 0.09, '#d96b43', '#2b9348'),
    ],
    diffs: [
      col('w2s1-d1', 'Atrium Rose Window', 0.50, 0.27, 0.088, 'stainedRose', 0.165, '#ff3b6b', '#ffb703', '#3a86ff', '#00f5d4'),
      cnt('w2s1-d2', 'Giant Sunflowers', 0.20, 0.73, 0.08, 'sunflower', 0.125, '#ffb703', '#582f0e', { count: 3 }, { count: 1 }),
      miss('w2s1-d3', 'Monarch Wing Pair', 0.80, 0.26, 0.078, 'butterfly', 0.115, '#ff7b00', '#1b3a2d'),
      shp('w2s1-d4', 'Brass Koi Fountain', 0.50, 0.70, 0.084, 'koiFountain', 0.14, 'tiered', 'chalice', '#4cc9f0', '#d97706'),
      pos('w2s1-d5', 'Hanging Orchid Lamp', 0.20, 0.26, 0.076, 'gardenLantern', 0.11, '#ff4d6d', '#fff4cf', { dy: -0.04 }, { dy: 0.05 }),
      col('w2s1-d6', 'Tulip Urn', 0.80, 0.74, 0.078, 'terracottaPot', 0.115, '#e63946', '#ffbe0b', '#7209b7', '#4cc9f0'),
      shp('w2s1-d7', 'Conservatory Crest', 0.66, 0.48, 0.072, 'crestEmblem', 0.095, 'star', 'diamond', '#ffb703', '#1f9d6e'),
    ],
  },
  'stained-glass-fountain': {
    props: [
      p('glassArch', 0.16, 0.50, 0.14, '#2d8a68', '#fff4cf'),
      p('glassArch', 0.84, 0.50, 0.14, '#2d8a68', '#fff4cf'),
      p('gardenBush', 0.26, 0.83, 0.10, '#38b000', '#ff4d6d'),
      p('gardenBush', 0.74, 0.83, 0.10, '#38b000', '#3a86ff'),
    ],
    diffs: [
      col('w2s2-d1', 'Central Koi Basin', 0.50, 0.66, 0.088, 'koiFountain', 0.16, '#00b4d8', '#ff6b35', '#ff4d6d', '#ffd166'),
      shp('w2s2-d2', 'Upper Prism Rose', 0.50, 0.25, 0.082, 'stainedRose', 0.145, 'round', 'diamond', '#ff4d6d', '#3a86ff'),
      pos('w2s2-d3', 'Left Butterfly', 0.22, 0.30, 0.076, 'butterfly', 0.115, '#ffbe0b', '#1b3a2d', { dx: -0.03, dy: -0.03 }, { dx: 0.04, dy: 0.04 }),
      cnt('w2s2-d4', 'Right Sunflower Bed', 0.80, 0.72, 0.08, 'sunflower', 0.125, '#ff9f1c', '#4a2511', { count: 3 }, { count: 1 }),
      miss('w2s2-d5', 'Glasshouse Lantern', 0.79, 0.26, 0.076, 'gardenLantern', 0.11, '#ff006e', '#fff4cf'),
      col('w2s2-d6', 'Orchid Planter', 0.20, 0.72, 0.078, 'terracottaPot', 0.115, '#e76f51', '#ffbe0b', '#2a9d8f', '#ff4d6d'),
      miss('w2s2-d7', 'Fountain Emblem', 0.34, 0.45, 0.072, 'crestEmblem', 0.095, '#ffb703', '#ff4d6d', { variant: 'star' }),
    ],
  },
  'monarch-terrarium': {
    props: [
      p('stainedRose', 0.50, 0.24, 0.13, '#ffb703', '#ff4d6d'),
      p('gardenBush', 0.12, 0.82, 0.11, '#2b9348', '#ffb703'),
      p('gardenBush', 0.88, 0.82, 0.11, '#2b9348', '#ff4d6d'),
      p('terracottaPot', 0.50, 0.82, 0.10, '#d96b43', '#2b9348'),
    ],
    diffs: [
      col('w2s3-d1', 'Giant Monarch', 0.24, 0.34, 0.084, 'butterfly', 0.145, '#ff7b00', '#1b3a2d', '#00bbf9', '#1b3a2d'),
      miss('w2s3-d2', 'East Monarch', 0.78, 0.34, 0.082, 'butterfly', 0.135, '#ff4d6d', '#1b3a2d'),
      cnt('w2s3-d3', 'Sunbloom Stalks', 0.24, 0.72, 0.08, 'sunflower', 0.13, '#ffd166', '#5c3317', { count: 3 }, { count: 1 }),
      col('w2s3-d4', 'Terrarium Fountain', 0.50, 0.56, 0.082, 'koiFountain', 0.135, '#4cc9f0', '#f4a261', '#b5179e', '#ffd166'),
      pos('w2s3-d5', 'Glass Rib Lantern', 0.76, 0.72, 0.078, 'gardenLantern', 0.115, '#ffbe0b', '#1f9d6e', { dx: -0.04 }, { dx: 0.04, dy: -0.03 }),
      shp('w2s3-d6', 'Terrarium Crest', 0.34, 0.52, 0.076, 'crestEmblem', 0.095, 'crescent', 'star', '#ff4d6d', '#fff4cf'),
      cnt('w2s3-d7', 'Potted Fern', 0.68, 0.54, 0.075, 'terracottaPot', 0.11, '#e76f51', '#2b9348', { size: 0.12 }, { size: 0.07 }),
    ],
  },
  'emerald-bell-conservatory': {
    props: [
      p('glassArch', 0.22, 0.52, 0.15, '#1f9d6e', '#fff4cf'),
      p('glassArch', 0.78, 0.52, 0.15, '#1f9d6e', '#fff4cf'),
      p('gardenBush', 0.50, 0.84, 0.12, '#2d8a68', '#ff4d6d'),
    ],
    diffs: [
      col('w2s4-d1', 'Cupola Stained Dome', 0.50, 0.26, 0.088, 'stainedRose', 0.165, '#ffbe0b', '#ff006e', '#00f5d4', '#8338ec'),
      pos('w2s4-d2', 'West Hanging Bell', 0.20, 0.28, 0.078, 'gardenLantern', 0.115, '#ff4d6d', '#fff4cf', { dy: -0.04 }, { dy: 0.05 }),
      miss('w2s4-d3', 'East Hanging Bell', 0.80, 0.28, 0.078, 'gardenLantern', 0.115, '#ffb703', '#fff4cf'),
      col('w2s4-d4', 'Golden Sunflowers', 0.22, 0.74, 0.08, 'sunflower', 0.125, '#ffb703', '#5c3317', '#ff4d6d', '#5c3317', { count: 2 }),
      cnt('w2s4-d5', 'Emerald Basin', 0.50, 0.62, 0.082, 'koiFountain', 0.135, '#4cc9f0', '#d97706', { size: 0.145 }, { size: 0.09 }),
      shp('w2s4-d6', 'Conservatory Monarch', 0.78, 0.72, 0.078, 'butterfly', 0.12, 'spread', 'folded', '#ff7b00', '#1b3a2d'),
      col('w2s4-d7', 'Botanical Planter', 0.66, 0.48, 0.074, 'terracottaPot', 0.10, '#d96b43', '#ffd166', '#3a86ff', '#ffd166'),
    ],
  },

  // ==================== WORLD III: LAST PLATFORM (28 diffs) ====================
  'sunset-express-bay': {
    props: [
      p('stationPillar', 0.12, 0.56, 0.14, '#2b3252', '#ffd166'),
      p('stationPillar', 0.88, 0.56, 0.14, '#2b3252', '#ffd166'),
      p('platformBench', 0.34, 0.82, 0.10, '#8d5524', '#ffd166'),
      p('platformBench', 0.68, 0.82, 0.10, '#8d5524', '#ffd166'),
    ],
    diffs: [
      col('w3s1-d1', 'Express Locomotive', 0.34, 0.60, 0.09, 'locomotive', 0.175, '#d92638', '#ffd166', '#1d7874', '#ffd166'),
      shp('w3s1-d2', 'Grand Station Clock', 0.50, 0.26, 0.084, 'stationClock', 0.145, 'ten', 'four', '#fff8e7', '#d92638'),
      pos('w3s1-d3', 'Track Semaphore', 0.78, 0.30, 0.08, 'semaphore', 0.135, '#ff3b30', '#ffd166', { angle: -0.35 }, { angle: 0.4 }),
      cnt('w3s1-d4', 'Luggage Tower', 0.76, 0.74, 0.082, 'suitcaseStack', 0.125, '#c8553d', '#ffd166', { count: 3 }, { count: 1 }),
      miss('w3s1-d5', 'Canopy Gas Lamp', 0.21, 0.27, 0.078, 'gardenLantern', 0.115, '#ffd166', '#2b3252'),
      col('w3s1-d6', 'Platform Sign', 0.62, 0.55, 0.078, 'reefBanner', 0.115, '#2b3252', '#ffd166', '#e63946', '#ffffff'),
      miss('w3s1-d7', 'Porter Trunk', 0.17, 0.76, 0.076, 'suitcaseStack', 0.105, '#3a86ff', '#ffd166', { count: 2 }),
    ],
  },
  'clocktower-overpass': {
    props: [
      p('stationPillar', 0.16, 0.56, 0.14, '#2b3252', '#ffd166'),
      p('stationPillar', 0.84, 0.56, 0.14, '#2b3252', '#ffd166'),
      p('platformBench', 0.50, 0.83, 0.11, '#8d5524', '#ffd166'),
    ],
    diffs: [
      col('w3s2-d1', 'Overpass Clock Face', 0.50, 0.27, 0.086, 'stationClock', 0.155, '#fff8e7', '#2b3252', '#ffd166', '#d92638', { variant: 'ten' }),
      miss('w3s2-d2', 'West Semaphore', 0.22, 0.28, 0.078, 'semaphore', 0.125, '#e63946', '#ffd166'),
      pos('w3s2-d3', 'Steam Engine', 0.66, 0.62, 0.088, 'locomotive', 0.16, '#e63946', '#ffd166', { dx: -0.04 }, { dx: 0.04 }),
      cnt('w3s2-d4', 'Traveler Cases', 0.24, 0.74, 0.08, 'suitcaseStack', 0.12, '#38a3a5', '#ffd166', { count: 3 }, { count: 1 }),
      col('w3s2-d5', 'East Bridge Lamp', 0.78, 0.28, 0.076, 'gardenLantern', 0.11, '#ffd166', '#2b3252', '#00f5d4', '#2b3252'),
      shp('w3s2-d6', 'Railway Crest', 0.36, 0.48, 0.074, 'crestEmblem', 0.095, 'star', 'crescent', '#ffd166', '#d92638'),
      miss('w3s2-d7', 'Trackside Trunk', 0.80, 0.78, 0.074, 'suitcaseStack', 0.10, '#c8553d', '#ffd166', { count: 2 }),
    ],
  },
  'brass-ticket-concourse': {
    props: [
      p('stationPillar', 0.14, 0.54, 0.14, '#2b3252', '#ffd166'),
      p('stationPillar', 0.86, 0.54, 0.14, '#2b3252', '#ffd166'),
      p('platformBench', 0.26, 0.82, 0.10, '#8d5524', '#ffd166'),
      p('platformBench', 0.74, 0.82, 0.10, '#8d5524', '#ffd166'),
    ],
    diffs: [
      shp('w3s3-d1', 'Concourse Chronometer', 0.50, 0.26, 0.085, 'stationClock', 0.15, 'ten', 'four', '#fff8e7', '#d92638'),
      col('w3s3-d2', 'Departure Banner', 0.24, 0.30, 0.078, 'reefBanner', 0.125, '#d92638', '#ffd166', '#3a86ff', '#ffd166'),
      cnt('w3s3-d3', 'Concourse Baggage', 0.50, 0.72, 0.084, 'suitcaseStack', 0.135, '#e76f51', '#ffd166', { count: 3 }, { count: 1 }),
      pos('w3s3-d4', 'Ticket Signal', 0.78, 0.30, 0.078, 'semaphore', 0.125, '#ff3b30', '#ffd166', { angle: -0.35 }, { angle: 0.35 }),
      col('w3s3-d5', 'Model Express', 0.70, 0.60, 0.084, 'locomotive', 0.14, '#2b3252', '#ffd166', '#ff9f1c', '#2b3252'),
      miss('w3s3-d6', 'Brass Lamp', 0.32, 0.56, 0.074, 'gardenLantern', 0.105, '#ffd166', '#2b3252'),
      shp('w3s3-d7', 'Rail Medallion', 0.18, 0.74, 0.074, 'crestEmblem', 0.095, 'diamond', 'star', '#ffd166', '#d92638'),
    ],
  },
  'viaduct-signal-yard': {
    props: [
      p('stationPillar', 0.18, 0.56, 0.13, '#2b3252', '#ffd166'),
      p('stationPillar', 0.82, 0.56, 0.13, '#2b3252', '#ffd166'),
      p('platformBench', 0.50, 0.84, 0.10, '#8d5524', '#ffd166'),
    ],
    diffs: [
      col('w3s4-d1', 'Viaduct Engine', 0.44, 0.62, 0.09, 'locomotive', 0.17, '#e63946', '#ffd166', '#7209b7', '#ffd166'),
      col('w3s4-d2', 'High Signal Arm', 0.22, 0.28, 0.078, 'semaphore', 0.13, '#ff3b30', '#ffd166', '#06d6a0', '#ffd166'),
      cnt('w3s4-d3', 'Yard Tower Clock', 0.54, 0.26, 0.082, 'stationClock', 0.14, '#fff8e7', '#d92638', { variant: 'ten', size: 0.15 }, { variant: 'ten', size: 0.095 }),
      miss('w3s4-d4', 'East Signal Banner', 0.80, 0.28, 0.078, 'reefBanner', 0.125, '#ffd166', '#d92638'),
      pos('w3s4-d5', 'Freight Cases', 0.76, 0.74, 0.08, 'suitcaseStack', 0.12, '#c8553d', '#ffd166', { count: 3, dx: -0.04 }, { count: 3, dx: 0.04 }),
      col('w3s4-d6', 'Yard Lantern', 0.18, 0.74, 0.076, 'gardenLantern', 0.11, '#ffd166', '#2b3252', '#ff4d6d', '#2b3252'),
      shp('w3s4-d7', 'Switch Crest', 0.72, 0.50, 0.074, 'crestEmblem', 0.095, 'star', 'diamond', '#ffd166', '#2b3252'),
    ],
  },

  // ==================== WORLD IV: DUST OF STARS (28 diffs) ====================
  'astrolabe-dune-dome': {
    props: [
      p('sandDome', 0.16, 0.62, 0.13, '#f5e1c0', '#c9864c'),
      p('sandDome', 0.84, 0.62, 0.13, '#f5e1c0', '#c9864c'),
      p('duneCactus', 0.10, 0.82, 0.09, '#2a9d8f', '#ffd166'),
      p('duneCactus', 0.90, 0.82, 0.09, '#2a9d8f', '#ffd166'),
    ],
    diffs: [
      col('w4s1-d1', 'Ringed Zenith Planet', 0.50, 0.24, 0.088, 'ringedPlanet', 0.165, '#ffd166', '#ff5d8f', '#4cc9f0', '#00f5d4'),
      pos('w4s1-d2', 'Brass Telescope', 0.36, 0.58, 0.084, 'telescope', 0.145, '#ffd166', '#4cc9f0', { angle: -0.45 }, { angle: 0.25 }),
      miss('w4s1-d3', 'Starlight Lantern', 0.20, 0.28, 0.078, 'starLantern', 0.115, '#ffd166', '#ff5d8f'),
      shp('w4s1-d4', 'Astrolabe Rings', 0.66, 0.56, 0.082, 'astrolabe', 0.135, 'triple', 'compass', '#ffd166', '#4cc9f0'),
      col('w4s1-d5', 'Dune Star Banner', 0.80, 0.28, 0.078, 'reefBanner', 0.12, '#ff5d8f', '#ffd166', '#00f5d4', '#ffd166'),
      cnt('w4s1-d6', 'Oasis Amphorae', 0.24, 0.78, 0.078, 'amphora', 0.115, '#4cc9f0', '#ffd166', { size: 0.125 }, { size: 0.075 }),
      col('w4s1-d7', 'Crescent Sundial', 0.74, 0.78, 0.078, 'crestEmblem', 0.105, '#ffd166', '#6a39b8', '#ff5d8f', '#6a39b8', { variant: 'crescent' }),
    ],
  },
  'comet-mirror-oasis': {
    props: [
      p('sandDome', 0.22, 0.58, 0.13, '#f5e1c0', '#c9864c'),
      p('sandDome', 0.78, 0.58, 0.13, '#f5e1c0', '#c9864c'),
      p('duneCactus', 0.12, 0.82, 0.09, '#2a9d8f', '#ffd166'),
      p('duneCactus', 0.88, 0.82, 0.09, '#2a9d8f', '#ffd166'),
    ],
    diffs: [
      shp('w4s2-d1', 'Mirrored Planet', 0.50, 0.25, 0.086, 'ringedPlanet', 0.155, 'ringed', 'crescent', '#4cc9f0', '#ffd166'),
      col('w4s2-d2', 'West Star Lantern', 0.20, 0.28, 0.078, 'starLantern', 0.115, '#ffd166', '#4cc9f0', '#ff5d8f', '#ffd166'),
      miss('w4s2-d3', 'Oasis Astrolabe', 0.50, 0.62, 0.084, 'astrolabe', 0.14, '#ffd166', '#ff5d8f'),
      col('w4s2-d4', 'Desert Scope', 0.76, 0.72, 0.08, 'telescope', 0.13, '#ffd166', '#ff5d8f', '#00f5d4', '#4cc9f0'),
      pos('w4s2-d5', 'Comet Banner', 0.80, 0.27, 0.078, 'reefBanner', 0.12, '#ffd166', '#6a39b8', { dy: -0.04 }, { dy: 0.05 }),
      cnt('w4s2-d6', 'Oasis Jar', 0.26, 0.76, 0.076, 'amphora', 0.115, '#ff5d8f', '#ffd166', { size: 0.125 }, { size: 0.075 }),
      shp('w4s2-d7', 'Star Sigil', 0.36, 0.44, 0.072, 'crestEmblem', 0.095, 'star', 'diamond', '#ffd166', '#4cc9f0'),
    ],
  },
  'ringed-horizon-terrace': {
    props: [
      p('sandDome', 0.50, 0.68, 0.14, '#f5e1c0', '#c9864c'),
      p('duneCactus', 0.10, 0.82, 0.09, '#2a9d8f', '#ffd166'),
      p('duneCactus', 0.90, 0.82, 0.09, '#2a9d8f', '#ffd166'),
    ],
    diffs: [
      col('w4s3-d1', 'Twin-Ring Saturn', 0.24, 0.25, 0.084, 'ringedPlanet', 0.145, '#ff5d8f', '#ffd166', '#00f5d4', '#ffd166'),
      miss('w4s3-d2', 'East Planet', 0.78, 0.25, 0.082, 'ringedPlanet', 0.135, '#ffd166', '#4cc9f0'),
      pos('w4s3-d3', 'Terrace Scope', 0.24, 0.62, 0.082, 'telescope', 0.135, '#ffd166', '#4cc9f0', { angle: -0.4 }, { angle: 0.3 }),
      cnt('w4s3-d4', 'Golden Astrolabe', 0.76, 0.62, 0.082, 'astrolabe', 0.135, '#ffd166', '#ff5d8f', { size: 0.145 }, { size: 0.085 }),
      col('w4s3-d5', 'Zenith Lantern', 0.50, 0.28, 0.078, 'starLantern', 0.115, '#ffd166', '#ff5d8f', '#4cc9f0', '#ffffff'),
      shp('w4s3-d6', 'Terrace Crest', 0.34, 0.78, 0.076, 'crestEmblem', 0.10, 'crescent', 'star', '#ffd166', '#6a39b8'),
      col('w4s3-d7', 'Sandstone Urn', 0.68, 0.78, 0.076, 'amphora', 0.105, '#4cc9f0', '#ffd166', '#ff5d8f', '#ffd166'),
    ],
  },
  'nebula-sundial-court': {
    props: [
      p('sandDome', 0.18, 0.60, 0.13, '#f5e1c0', '#c9864c'),
      p('sandDome', 0.82, 0.60, 0.13, '#f5e1c0', '#c9864c'),
      p('duneCactus', 0.50, 0.85, 0.09, '#2a9d8f', '#ffd166'),
    ],
    diffs: [
      col('w4s4-d1', 'Nebula Sphere', 0.50, 0.24, 0.088, 'ringedPlanet', 0.16, '#ff5d8f', '#4cc9f0', '#ffd166', '#00f5d4'),
      shp('w4s4-d2', 'Court Astrolabe', 0.50, 0.58, 0.084, 'astrolabe', 0.145, 'triple', 'compass', '#ffd166', '#4cc9f0'),
      pos('w4s4-d3', 'West Lantern', 0.22, 0.28, 0.078, 'starLantern', 0.115, '#ffd166', '#ff5d8f', { dy: -0.04 }, { dy: 0.05 }),
      miss('w4s4-d4', 'East Lantern', 0.78, 0.28, 0.078, 'starLantern', 0.115, '#4cc9f0', '#ffd166'),
      cnt('w4s4-d5', 'Court Telescope', 0.24, 0.76, 0.08, 'telescope', 0.13, '#ffd166', '#ff5d8f', { size: 0.14 }, { size: 0.085 }),
      col('w4s4-d6', 'Star Pennant', 0.76, 0.74, 0.078, 'reefBanner', 0.12, '#ff5d8f', '#ffd166', '#4cc9f0', '#ffd166'),
      miss('w4s4-d7', 'Court Amphora', 0.36, 0.74, 0.074, 'amphora', 0.10, '#ffd166', '#6a39b8'),
    ],
  },

  // ==================== WORLD V: SKYBORNE (28 diffs) ====================
  'balloon-harbor-spire': {
    props: [
      p('cloudPuff', 0.14, 0.42, 0.12, '#ffffff', '#d8f3ff'),
      p('cloudPuff', 0.86, 0.44, 0.12, '#ffffff', '#d8f3ff'),
      p('skyIsland', 0.22, 0.78, 0.14, '#59c97a', '#b07d4f'),
      p('skyIsland', 0.78, 0.78, 0.14, '#59c97a', '#b07d4f'),
    ],
    diffs: [
      col('w5s1-d1', 'Royal Flagship Balloon', 0.50, 0.28, 0.092, 'hotAirBalloon', 0.175, '#ff2e55', '#ffd93d', '#7b2cbf', '#00f5d4'),
      shp('w5s1-d2', 'West Windmill', 0.22, 0.62, 0.084, 'windmill', 0.145, 'four', 'six', '#fff8ec', '#ff385c'),
      miss('w5s1-d3', 'Brass Skyship', 0.80, 0.26, 0.084, 'skyship', 0.145, '#ff9f1c', '#fff8ec'),
      pos('w5s1-d4', 'East Mooring Balloon', 0.78, 0.62, 0.082, 'hotAirBalloon', 0.13, '#00bbf9', '#ffd93d', { dy: -0.05 }, { dy: 0.05 }),
      col('w5s1-d5', 'Harbor Beacon', 0.50, 0.72, 0.082, 'lighthouse', 0.135, '#ff385c', '#ffffff', '#2ec4b6', '#ffd93d'),
      miss('w5s1-d6', 'Wind Pennant', 0.18, 0.24, 0.078, 'reefBanner', 0.12, '#ffd93d', '#ff385c'),
      cnt('w5s1-d7', 'Sky Regatta Crest', 0.36, 0.50, 0.074, 'crestEmblem', 0.10, '#ffd93d', '#ff385c', { variant: 'star', size: 0.11 }, { variant: 'star', size: 0.065 }),
    ],
  },
  'windmill-cloud-bridge': {
    props: [
      p('cloudPuff', 0.50, 0.42, 0.13, '#ffffff', '#d8f3ff'),
      p('skyIsland', 0.20, 0.78, 0.15, '#59c97a', '#b07d4f'),
      p('skyIsland', 0.80, 0.78, 0.15, '#59c97a', '#b07d4f'),
    ],
    diffs: [
      col('w5s2-d1', 'Twin-Blade Mill', 0.22, 0.58, 0.086, 'windmill', 0.155, '#fff8ec', '#ff385c', '#fff8ec', '#00bbf9'),
      shp('w5s2-d2', 'East Windmill', 0.78, 0.58, 0.086, 'windmill', 0.155, 'four', 'six', '#fff8ec', '#ffd93d'),
      pos('w5s2-d3', 'Bridge Airship', 0.50, 0.25, 0.086, 'skyship', 0.155, '#ff385c', '#ffd93d', { dx: -0.05 }, { dx: 0.05 }),
      col('w5s2-d4', 'Striped Balloon', 0.18, 0.25, 0.08, 'hotAirBalloon', 0.13, '#ff9f1c', '#ffffff', '#9b5de5', '#ffffff'),
      miss('w5s2-d5', 'Cloud Beacon', 0.50, 0.72, 0.08, 'lighthouse', 0.13, '#ff385c', '#ffffff'),
      cnt('w5s2-d6', 'East Kite Banner', 0.82, 0.25, 0.078, 'reefBanner', 0.125, '#7b2cbf', '#ffd93d', { size: 0.135 }, { size: 0.08 }),
      shp('w5s2-d7', 'Bridge Crest', 0.36, 0.74, 0.074, 'crestEmblem', 0.095, 'diamond', 'star', '#ffd93d', '#17375e'),
    ],
  },
  'zeppelin-lighthouse': {
    props: [
      p('cloudPuff', 0.16, 0.45, 0.13, '#ffffff', '#d8f3ff'),
      p('cloudPuff', 0.84, 0.45, 0.13, '#ffffff', '#d8f3ff'),
      p('skyIsland', 0.50, 0.80, 0.16, '#59c97a', '#b07d4f'),
    ],
    diffs: [
      col('w5s3-d1', 'Grand Lighthouse', 0.50, 0.54, 0.09, 'lighthouse', 0.175, '#ff385c', '#ffffff', '#ffb703', '#17375e'),
      col('w5s3-d2', 'West Zeppelin', 0.24, 0.26, 0.086, 'skyship', 0.155, '#ffb703', '#ff385c', '#00bbf9', '#ffffff'),
      miss('w5s3-d3', 'East Zeppelin', 0.78, 0.26, 0.084, 'skyship', 0.145, '#7b2cbf', '#ffd93d'),
      cnt('w5s3-d4', 'Lower Balloon', 0.22, 0.70, 0.082, 'hotAirBalloon', 0.13, '#ff385c', '#ffd93d', { size: 0.145 }, { size: 0.085 }),
      shp('w5s3-d5', 'Signal Mill', 0.78, 0.68, 0.082, 'windmill', 0.135, 'four', 'six', '#fff8ec', '#ff385c'),
      pos('w5s3-d6', 'Sky Pennant', 0.50, 0.20, 0.076, 'reefBanner', 0.115, '#ff385c', '#ffd93d', { dx: -0.04 }, { dx: 0.04 }),
      col('w5s3-d7', 'Harbor Emblem', 0.34, 0.80, 0.074, 'crestEmblem', 0.095, '#ffd93d', '#ff385c', '#00f5d4', '#7b2cbf', { variant: 'star' }),
    ],
  },
  'stratosphere-regatta': {
    props: [
      p('cloudPuff', 0.20, 0.60, 0.13, '#ffffff', '#d8f3ff'),
      p('cloudPuff', 0.80, 0.60, 0.13, '#ffffff', '#d8f3ff'),
      p('skyIsland', 0.50, 0.82, 0.15, '#59c97a', '#b07d4f'),
    ],
    diffs: [
      col('w5s4-d1', 'Lead Regatta Balloon', 0.50, 0.30, 0.09, 'hotAirBalloon', 0.17, '#ff385c', '#ffd93d', '#06d6a0', '#ffffff'),
      pos('w5s4-d2', 'Portside Balloon', 0.20, 0.32, 0.082, 'hotAirBalloon', 0.135, '#7b2cbf', '#ffd93d', { dy: -0.05 }, { dy: 0.05 }),
      miss('w5s4-d3', 'Starboard Balloon', 0.80, 0.32, 0.082, 'hotAirBalloon', 0.135, '#ff9f1c', '#ffffff'),
      col('w5s4-d4', 'Finish Skyship', 0.50, 0.68, 0.086, 'skyship', 0.15, '#ff385c', '#ffd93d', '#3a86ff', '#ffd93d'),
      cnt('w5s4-d5', 'West Beacon', 0.22, 0.74, 0.08, 'lighthouse', 0.125, '#ff385c', '#ffffff', { size: 0.135 }, { size: 0.085 }),
      shp('w5s4-d6', 'East Mill', 0.78, 0.74, 0.08, 'windmill', 0.13, 'four', 'six', '#fff8ec', '#7b2cbf'),
      shp('w5s4-d7', 'Trophy Crest', 0.35, 0.52, 0.074, 'crestEmblem', 0.095, 'star', 'crescent', '#ffd93d', '#ff385c'),
    ],
  },

  // ==================== WORLD VI: CRYSTAL VEINS (28 diffs) ====================
  'prism-geode-bridge': {
    props: [
      p('crystalArch', 0.16, 0.54, 0.14, '#5f3799', '#00f5d4'),
      p('crystalArch', 0.84, 0.54, 0.14, '#5f3799', '#ff2e93'),
      p('runeStone', 0.34, 0.82, 0.09, '#c7a4ff', '#00f5d4'),
      p('runeStone', 0.66, 0.82, 0.09, '#c7a4ff', '#ff2e93'),
    ],
    diffs: [
      col('w6s1-d1', 'Heart Crystal Spire', 0.50, 0.30, 0.09, 'crystalCluster', 0.17, '#00f5d4', '#ffffff', '#ff2e93', '#ffd166'),
      cnt('w6s1-d2', 'Quartz Ore Cart', 0.50, 0.72, 0.084, 'minecart', 0.145, '#ffd166', '#00f5d4', { count: 3 }, { count: 1 }),
      miss('w6s1-d3', 'Cavern Rune Lantern', 0.22, 0.28, 0.078, 'starLantern', 0.12, '#00f5d4', '#ffd166'),
      shp('w6s1-d4', 'East Prism Obelisk', 0.78, 0.56, 0.082, 'prismObelisk', 0.14, 'faceted', 'stepped', '#ff2e93', '#ffd166'),
      col('w6s1-d5', 'West Geode Cluster', 0.22, 0.70, 0.082, 'crystalCluster', 0.13, '#ff2e93', '#ffffff', '#ffd166', '#ffffff'),
      pos('w6s1-d6', 'Hanging Geode Lamp', 0.78, 0.26, 0.078, 'starLantern', 0.115, '#ffd166', '#ff2e93', { dy: -0.04 }, { dy: 0.05 }),
      shp('w6s1-d7', 'Bridge Sigil', 0.34, 0.50, 0.074, 'crestEmblem', 0.095, 'diamond', 'star', '#00f5d4', '#ffd166'),
    ],
  },
  'amethyst-rail-junction': {
    props: [
      p('crystalArch', 0.18, 0.52, 0.14, '#5f3799', '#ff2e93'),
      p('crystalArch', 0.82, 0.52, 0.14, '#5f3799', '#00f5d4'),
      p('runeStone', 0.50, 0.84, 0.10, '#c7a4ff', '#ffd166'),
    ],
    diffs: [
      col('w6s2-d1', 'Junction Ore Cart', 0.34, 0.66, 0.088, 'minecart', 0.16, '#00f5d4', '#ffd166', '#ff2e93', '#ffd166', { count: 3 }),
      cnt('w6s2-d2', 'Ceiling Crystal', 0.50, 0.25, 0.086, 'crystalCluster', 0.15, '#ff2e93', '#ffffff', { size: 0.16 }, { size: 0.095 }),
      pos('w6s2-d3', 'Rail Obelisk', 0.74, 0.64, 0.082, 'prismObelisk', 0.14, '#00f5d4', '#ffffff', { dx: -0.04 }, { dx: 0.04 }),
      miss('w6s2-d4', 'Track Signal Lamp', 0.22, 0.28, 0.078, 'starLantern', 0.115, '#ffd166', '#00f5d4'),
      col('w6s2-d5', 'East Banner', 0.80, 0.28, 0.078, 'reefBanner', 0.12, '#ff2e93', '#ffd166', '#00f5d4', '#ffd166'),
      shp('w6s2-d6', 'Side Geode', 0.18, 0.78, 0.076, 'crestEmblem', 0.10, 'diamond', 'crescent', '#ffd166', '#ff2e93'),
      miss('w6s2-d7', 'Rail Shard', 0.66, 0.44, 0.076, 'crystalCluster', 0.105, '#ffd166', '#ffffff'),
    ],
  },
  'quartz-lantern-falls': {
    props: [
      p('crystalArch', 0.14, 0.54, 0.14, '#5f3799', '#00f5d4'),
      p('crystalArch', 0.86, 0.54, 0.14, '#5f3799', '#ffd166'),
      p('runeStone', 0.26, 0.82, 0.10, '#c7a4ff', '#00f5d4'),
      p('runeStone', 0.74, 0.82, 0.10, '#c7a4ff', '#ff2e93'),
    ],
    diffs: [
      col('w6s3-d1', 'Cascade Crystal', 0.50, 0.54, 0.09, 'crystalCluster', 0.165, '#00f5d4', '#ffffff', '#ffd166', '#ff2e93'),
      shp('w6s3-d2', 'Falls Obelisk', 0.24, 0.56, 0.082, 'prismObelisk', 0.14, 'faceted', 'stepped', '#ff2e93', '#ffffff'),
      pos('w6s3-d3', 'Upper Lantern', 0.50, 0.22, 0.08, 'starLantern', 0.12, '#ffd166', '#00f5d4', { dx: -0.05 }, { dx: 0.05 }),
      cnt('w6s3-d4', 'East Quartz Cart', 0.76, 0.66, 0.082, 'minecart', 0.135, '#ff2e93', '#ffd166', { count: 3 }, { count: 1 }),
      miss('w6s3-d5', 'West Lantern', 0.22, 0.26, 0.078, 'starLantern', 0.115, '#00f5d4', '#ffffff'),
      col('w6s3-d6', 'East Lantern', 0.78, 0.26, 0.078, 'starLantern', 0.115, '#ff2e93', '#ffd166', '#00f5d4', '#ffd166'),
      shp('w6s3-d7', 'Waterfall Seal', 0.50, 0.80, 0.076, 'crestEmblem', 0.10, 'star', 'diamond', '#ffd166', '#00f5d4'),
    ],
  },
  'diamond-heart-spire': {
    props: [
      p('crystalArch', 0.20, 0.52, 0.14, '#5f3799', '#00f5d4'),
      p('crystalArch', 0.80, 0.52, 0.14, '#5f3799', '#ff2e93'),
      p('runeStone', 0.50, 0.84, 0.10, '#c7a4ff', '#00f5d4'),
    ],
    diffs: [
      shp('w6s4-d1', 'Cathedral Diamond', 0.50, 0.28, 0.09, 'prismObelisk', 0.17, 'faceted', 'stepped', '#00f5d4', '#ffffff'),
      col('w6s4-d2', 'West Spire Cluster', 0.22, 0.68, 0.084, 'crystalCluster', 0.145, '#ff2e93', '#ffd166', '#00f5d4', '#ffffff'),
      cnt('w6s4-d3', 'East Spire Cluster', 0.78, 0.68, 0.084, 'crystalCluster', 0.145, '#ffd166', '#ffffff', { size: 0.155 }, { size: 0.09 }),
      miss('w6s4-d4', 'Sanctum Cart', 0.50, 0.68, 0.082, 'minecart', 0.135, '#00f5d4', '#ffd166', { count: 3 }),
      pos('w6s4-d5', 'High Rune Lamp', 0.22, 0.26, 0.078, 'starLantern', 0.115, '#ffd166', '#ff2e93', { dy: -0.04 }, { dy: 0.05 }),
      col('w6s4-d6', 'East Banner', 0.78, 0.26, 0.078, 'reefBanner', 0.12, '#00f5d4', '#ffd166', '#ff2e93', '#ffd166'),
      col('w6s4-d7', 'Vault Rune', 0.36, 0.48, 0.074, 'crestEmblem', 0.095, '#ffd166', '#00f5d4', '#ff2e93', '#ffffff', { variant: 'diamond' }),
    ],
  },

  // ==================== WORLD VII: CLOCKWORK ECLIPSE (28 diffs) ====================
  'grand-orrery-courtyard': {
    props: [
      p('brassColumn', 0.14, 0.56, 0.14, '#d9a452', '#171226'),
      p('brassColumn', 0.86, 0.56, 0.14, '#d9a452', '#171226'),
      p('brassGear', 0.12, 0.80, 0.10, '#c8923b', '#171226'),
      p('brassGear', 0.88, 0.80, 0.10, '#c8923b', '#171226'),
    ],
    diffs: [
      col('w7s1-d1', 'Solar Eclipse Dial', 0.50, 0.28, 0.092, 'eclipseDial', 0.175, '#ffbe0b', '#141226', '#3a86ff', '#141226'),
      miss('w7s1-d2', 'Clockwork Owl', 0.24, 0.30, 0.08, 'mechOwl', 0.125, '#ffbe0b', '#e63946'),
      cnt('w7s1-d3', 'Great Brass Gear', 0.76, 0.68, 0.084, 'brassGear', 0.14, '#f4a236', '#e63946', { size: 0.155 }, { size: 0.09 }),
      shp('w7s1-d4', 'Orrery Astrolabe', 0.50, 0.70, 0.084, 'astrolabe', 0.145, 'triple', 'compass', '#ffbe0b', '#e63946'),
      pos('w7s1-d5', 'Pendulum Weight', 0.78, 0.28, 0.08, 'pendulum', 0.13, '#ffbe0b', '#e63946', { angle: -0.35 }, { angle: 0.35 }),
      col('w7s1-d6', 'Citadel Pennant', 0.24, 0.70, 0.08, 'reefBanner', 0.125, '#e63946', '#ffbe0b', '#00bbf9', '#ffbe0b'),
      shp('w7s1-d7', 'Corona Crest', 0.34, 0.50, 0.074, 'crestEmblem', 0.095, 'star', 'crescent', '#ffbe0b', '#e63946'),
    ],
  },
  'pendulum-gear-gallery': {
    props: [
      p('brassColumn', 0.16, 0.54, 0.14, '#d9a452', '#171226'),
      p('brassColumn', 0.84, 0.54, 0.14, '#d9a452', '#171226'),
      p('brassGear', 0.50, 0.84, 0.11, '#c8923b', '#171226'),
    ],
    diffs: [
      pos('w7s2-d1', 'Gallery Pendulum', 0.50, 0.34, 0.088, 'pendulum', 0.165, '#ffbe0b', '#e63946', { angle: -0.38 }, { angle: 0.38 }),
      col('w7s2-d2', 'West Drive Wheel', 0.24, 0.62, 0.084, 'brassGear', 0.145, '#ffbe0b', '#e63946', '#3a86ff', '#ffbe0b'),
      cnt('w7s2-d3', 'East Drive Wheel', 0.76, 0.62, 0.084, 'brassGear', 0.145, '#e63946', '#ffbe0b', { size: 0.155 }, { size: 0.09 }),
      col('w7s2-d4', 'Perching Mech Owl', 0.24, 0.26, 0.08, 'mechOwl', 0.125, '#ffbe0b', '#e63946', '#00f5d4', '#171226'),
      miss('w7s2-d5', 'Eclipse Medallion', 0.78, 0.26, 0.08, 'eclipseDial', 0.125, '#ffbe0b', '#141226'),
      shp('w7s2-d6', 'Gallery Clock', 0.50, 0.66, 0.08, 'stationClock', 0.13, 'ten', 'four', '#fff8e7', '#e63946'),
      col('w7s2-d7', 'Gear Seal', 0.34, 0.80, 0.074, 'crestEmblem', 0.095, '#ffbe0b', '#e63946', '#00f5d4', '#171226', { variant: 'star' }),
    ],
  },
  'eclipse-dial-citadel': {
    props: [
      p('brassColumn', 0.14, 0.56, 0.14, '#d9a452', '#171226'),
      p('brassColumn', 0.86, 0.56, 0.14, '#d9a452', '#171226'),
      p('brassGear', 0.24, 0.82, 0.10, '#c8923b', '#171226'),
      p('brassGear', 0.76, 0.82, 0.10, '#c8923b', '#171226'),
    ],
    diffs: [
      shp('w7s3-d1', 'Obsidian Sun Dial', 0.50, 0.28, 0.092, 'eclipseDial', 0.175, 'corona', 'crescent', '#ffbe0b', '#141226'),
      pos('w7s3-d2', 'West Sentry Owl', 0.22, 0.30, 0.08, 'mechOwl', 0.125, '#ffbe0b', '#e63946', { dy: -0.04 }, { dy: 0.05 }),
      miss('w7s3-d3', 'East Sentry Owl', 0.78, 0.30, 0.08, 'mechOwl', 0.125, '#e63946', '#ffbe0b'),
      col('w7s3-d4', 'Citadel Orrery', 0.50, 0.68, 0.086, 'astrolabe', 0.15, '#ffbe0b', '#e63946', '#00f5d4', '#3a86ff'),
      col('w7s3-d5', 'Brass Banner', 0.24, 0.62, 0.078, 'reefBanner', 0.12, '#e63946', '#ffbe0b', '#7209b7', '#ffbe0b'),
      cnt('w7s3-d6', 'Pendulum Arm', 0.76, 0.62, 0.08, 'pendulum', 0.13, '#ffbe0b', '#e63946', { size: 0.14 }, { size: 0.085 }),
      miss('w7s3-d7', 'Citadel Lantern', 0.36, 0.48, 0.074, 'starLantern', 0.10, '#ffbe0b', '#e63946'),
    ],
  },
  'chronometer-crown-hall': {
    props: [
      p('brassColumn', 0.16, 0.54, 0.14, '#d9a452', '#171226'),
      p('brassColumn', 0.84, 0.54, 0.14, '#d9a452', '#171226'),
      p('brassGear', 0.14, 0.80, 0.10, '#c8923b', '#171226'),
      p('brassGear', 0.86, 0.80, 0.10, '#c8923b', '#171226'),
    ],
    diffs: [
      col('w7s4-d1', 'Crown Chronometer', 0.50, 0.26, 0.092, 'eclipseDial', 0.175, '#ffbe0b', '#141226', '#ff2e93', '#141226'),
      pos('w7s4-d2', 'Master Pendulum', 0.50, 0.66, 0.086, 'pendulum', 0.155, '#ffbe0b', '#e63946', { angle: -0.35 }, { angle: 0.35 }),
      col('w7s4-d3', 'Royal Mech Owl', 0.24, 0.62, 0.082, 'mechOwl', 0.135, '#ffbe0b', '#e63946', '#3a86ff', '#ffbe0b'),
      cnt('w7s4-d4', 'Crown Gear', 0.76, 0.62, 0.082, 'brassGear', 0.14, '#f4a236', '#e63946', { size: 0.155 }, { size: 0.09 }),
      miss('w7s4-d5', 'West Hall Lantern', 0.22, 0.26, 0.078, 'starLantern', 0.115, '#ffbe0b', '#e63946'),
      shp('w7s4-d6', 'East Hall Clock', 0.78, 0.26, 0.08, 'stationClock', 0.125, 'ten', 'four', '#fff8e7', '#e63946'),
      shp('w7s4-d7', 'Final Atlas Crest', 0.36, 0.78, 0.076, 'crestEmblem', 0.10, 'star', 'diamond', '#ffbe0b', '#e63946'),
    ],
  },
};

export function getSceneBlueprint(worldIdx, sceneIdx) {
  const world = WORLDS[((worldIdx % TOTAL_WORLDS) + TOTAL_WORLDS) % TOTAL_WORLDS];
  const scene = world.scenes[((sceneIdx % SCENES_PER_WORLD) + SCENES_PER_WORLD) % SCENES_PER_WORLD];
  const table = SCENE_TABLES[scene.id];
  if (!table) throw new Error(`Missing blueprint for scene: ${scene.id}`);
  return { world, scene, props: table.props, diffs: table.diffs };
}

export function countAllDifferences() {
  let total = 0;
  const byType = { missing: 0, color: 0, shape: 0, size_count: 0, position: 0 };
  const byWorld = [];
  for (const world of WORLDS) {
    let wCount = 0;
    for (const scene of world.scenes) {
      const table = SCENE_TABLES[scene.id];
      if (!table || table.diffs.length !== DIFFS_PER_SCENE) {
        throw new Error(`Scene ${scene.id} must have ${DIFFS_PER_SCENE} diffs`);
      }
      for (const diff of table.diffs) {
        total++;
        wCount++;
        byType[diff.type] = (byType[diff.type] || 0) + 1;
      }
    }
    byWorld.push({ id: world.id, name: world.name, scenes: world.scenes.length, diffs: wCount });
  }
  return { total, worlds: WORLDS.length, scenes: WORLDS.length * SCENES_PER_WORLD, byType, byWorld };
}
