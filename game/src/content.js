export const ITEMS = {
  letter: {
    name: 'Sealed letter',
    short: 'Letter',
    description: 'A salt-stiff envelope. The address has run, but the postmark reads 08:17.',
  },
  brassToken: {
    name: 'Brass token',
    short: 'Token',
    description: 'A ferry token with three shallow marks around its rim.',
  },
  routeSlip: {
    name: 'Torn route slip',
    short: 'Route slip',
    description: 'Three route marks: star, gull, tide. The old sorters still know them.',
  },
  brassKey: {
    name: 'Clockmaker’s key',
    short: 'Key',
    description: 'A narrow brass key cut for the cabinet beneath the stopped clock.',
  },
  clockHand: {
    name: 'Loose clock hand',
    short: 'Clock hand',
    description: 'The minute hand from Brinefall’s harbor clock, bent but true.',
  },
  fuse: {
    name: 'Ceramic fuse',
    short: 'Fuse',
    description: 'A dry ceramic fuse from the clockmaker’s chime cabinet.',
  },
  lensPrism: {
    name: 'Prism shard',
    short: 'Prism',
    description: 'A cut-glass prism that gathers a reflection into a readable line.',
  },
};

export const SCENES = {
  harbor: {
    title: 'Harbor arrival',
    caption: 'The low-tide pier',
    weather: 'Rain on the harbor road',
    art: './assets/scenes/harbor.svg',
    courier: { left: 37, height: 57 },
    hotspots: [
      { id: 'tide-notice', label: 'Tide notice', x: 12, y: 39, w: 19, h: 31 },
      { id: 'parcel-locker', label: 'Parcel locker', x: 55, y: 44, w: 18, h: 34 },
      { id: 'ferry-bell', label: 'Ferry bell', x: 79, y: 51, w: 13, h: 31 },
    ],
  },
  postOffice: {
    title: 'Old post office',
    caption: 'The sorting room',
    weather: 'A warm room with cold windows',
    art: './assets/scenes/post-office.svg',
    courier: { left: 88, height: 58 },
    hotspots: [
      { id: 'sorting-desk', label: 'Sorting desk', x: 35, y: 51, w: 26, h: 30 },
      { id: 'mail-slots', label: 'Mail slots', x: 65, y: 19, w: 21, h: 41 },
      { id: 'glass-window', label: 'Rain glass', x: 9, y: 17, w: 19, h: 36 },
    ],
  },
  clockmaker: {
    title: 'Clockmaker’s workshop',
    caption: 'The room of stopped hours',
    weather: 'Gears tick without turning',
    art: './assets/scenes/clockmaker.svg',
    courier: { left: 89, height: 57 },
    hotspots: [
      { id: 'clock-cabinet', label: 'Chime cabinet', x: 72, y: 60, w: 18, h: 27 },
      { id: 'stopped-clock', label: 'Stopped clock', x: 14, y: 17, w: 19, h: 49 },
      { id: 'chime-rail', label: 'Chime rail', x: 39, y: 13, w: 32, h: 37 },
    ],
  },
  arcade: {
    title: 'Flooded arcade',
    caption: 'The mirror-water room',
    weather: 'The tide has reached the cabinets',
    art: './assets/scenes/arcade.svg',
    courier: { left: 4, height: 57 },
    hotspots: [
      { id: 'fuse-box', label: 'Fuse box', x: 75, y: 24, w: 15, h: 38 },
      { id: 'mirror-pool', label: 'Mirror pool', x: 35, y: 59, w: 33, h: 24 },
      { id: 'arcade-cabinets', label: 'Silent cabinets', x: 34, y: 23, w: 32, h: 38 },
    ],
  },
  lighthouse: {
    title: 'Lighthouse archive',
    caption: 'The last light',
    weather: 'The sea is holding its breath',
    art: './assets/scenes/lighthouse.svg',
    courier: { left: 84, height: 58 },
    hotspots: [
      { id: 'fresnel-lens', label: 'Fresnel lens', x: 18, y: 16, w: 26, h: 49 },
      { id: 'archive-drawer', label: 'Archive shelf', x: 55, y: 39, w: 25, h: 36 },
      { id: 'spiral-stair', label: 'Spiral stair', x: 2, y: 19, w: 15, h: 57 },
    ],
  },
};

export const ROUTE = [
  { id: 'harbor', short: 'Harbor', unlock: () => true },
  { id: 'postOffice', short: 'Post office', unlock: (s) => s.flags.lockerOpen },
  { id: 'clockmaker', short: 'Clockmaker', unlock: (s) => s.flags.sortingSolved },
  { id: 'arcade', short: 'Arcade', unlock: (s) => s.flags.chimesTuned },
  { id: 'lighthouse', short: 'Lighthouse', unlock: (s) => s.flags.mirrorRead },
];
