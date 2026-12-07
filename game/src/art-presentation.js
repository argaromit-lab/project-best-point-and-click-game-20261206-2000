// Only presentation data. Puzzle state, inventory identifiers and saves live elsewhere.
const ACTORS = './assets/integrated/';
export const SCENE_ART = {
  harbor: './assets/painted/harbor.webp',
  postOffice: './assets/painted/post-office.webp',
  clockmaker: './assets/painted/clockmaker.webp',
  arcade: './assets/painted/arcade.webp',
  lighthouse: './assets/painted/lighthouse.webp',
};

// Coordinates belong to the undistorted 16:9 painting, not the browser viewport.
// Actor x/y anchors refer to the midpoint BETWEEN THE SOLES, not the image corner.
export const SCENE_LAYOUT = {
  harbor: {
    courier: { x: 41, y: 89, height: 36 },
    hotspots: {
      'tide-notice': { x: 12, y: 35, w: 18, h: 43 },
      'parcel-locker': { x: 57, y: 48, w: 15, h: 36 },
      'ferry-bell': { x: 80, y: 35, w: 13, h: 47 },
    },
  },
  postOffice: {
    courier: { x: 86, y: 91, height: 39 },
    reflection: { x: 19, y: 55, height: 26, surface: 'window' },
    hotspots: {
      'sorting-desk': { x: 32, y: 48, w: 32, h: 37 },
      'mail-slots': { x: 64, y: 18, w: 24, h: 44 },
      'glass-window': { x: 9, y: 13, w: 23, h: 43 },
    },
  },
  clockmaker: {
    courier: { x: 89, y: 92, height: 40 },
    reflection: { x: 24, y: 51, height: 23, surface: 'clock' },
    hotspots: {
      'clock-cabinet': { x: 70, y: 57, w: 16, h: 28 },
      'stopped-clock': { x: 15, y: 11, w: 20, h: 65 },
      'chime-rail': { x: 39, y: 12, w: 29, h: 35 },
    },
  },
  arcade: {
    courier: { x: 17, y: 89, height: 37 },
    reflection: { x: 51, y: 86, height: 19, surface: 'water' },
    hotspots: {
      'fuse-box': { x: 75, y: 22, w: 15, h: 38 },
      'mirror-pool': { x: 35, y: 62, w: 32, h: 24 },
      'arcade-cabinets': { x: 32, y: 20, w: 34, h: 39 },
    },
  },
  lighthouse: {
    courier: { x: 86, y: 92, height: 39 },
    elena: { x: 55, y: 88, height: 37 },
    hotspots: {
      'fresnel-lens': { x: 21, y: 15, w: 23, h: 64 },
      'archive-drawer': { x: 58, y: 30, w: 23, h: 54 },
      'spiral-stair': { x: 1, y: 8, w: 17, h: 73 },
    },
  },
};

let lastScene = '';
let lastDialogue = '';
let motion = null;
let walking = null;
let sprite = '';

function setSprite(actor, name) {
  if (sprite === name) return;
  sprite = name;
  actor.src = ACTORS + name + '.png';
}

function place(element, anchor) {
  element.style.left = `${anchor.x}%`;
  element.style.top = `${anchor.y}%`;
  element.style.height = `${anchor.height}%`;
}

export function paintActors(state) {
  const stage = document.getElementById('scene-stage');
  const world = document.getElementById('scene-world');
  const courier = document.getElementById('courier');
  const layout = SCENE_LAYOUT[state.scene];
  place(courier, layout.courier);
  const text = state.dialogue.text;
  const pose = state.selectedItems.includes('letter') ? 'read_letter'
    : /bell|too dark/i.test(text) ? 'lantern'
    : /steps out/i.test(text) ? 'startled'
    : /last slot opens|fuse seats|key fits/i.test(text) ? 'relieved'
    : state.pose === 'use' ? 'use' : state.pose === 'inspect' ? 'inspect' : '';
  const restingSprite = 'courier' + (pose ? '-' + pose : '');
  setSprite(courier, restingSprite);
  const shadow = document.getElementById('courier-shadow');
  shadow.style.left = `${layout.courier.x}%`;
  shadow.style.top = `${layout.courier.y}%`;
  shadow.style.width = `${layout.courier.height * .20}%`;

  const isReflection = state.dialogue.speaker === 'Reflection';
  const isElena = state.dialogue.speaker === 'Elena';
  const speakerMark = document.getElementById('speaker-mark');
  let portrait = document.getElementById('speaker-portrait');
  if (!portrait) {
    portrait = document.createElement('img');
    portrait.id = 'speaker-portrait';
    portrait.setAttribute('data-illustration', '');
    speakerMark.replaceChildren(portrait);
  }
  portrait.src = ACTORS + (isReflection || isElena ? 'elena-portrait.png' : 'courier-portrait.png');
  portrait.alt = '';

  let npc = document.getElementById('elena-figure');
  if (!npc) {
    npc = document.createElement('img');
    npc.id = 'elena-figure';
    npc.className = 'elena-figure';
    npc.setAttribute('data-illustration', '');
    npc.src = ACTORS + 'elena.png';
    npc.alt = 'Elena Vale';
    world.insertBefore(npc, courier);
  }
  const solid = state.scene === 'lighthouse' && (state.flags.lensAligned || isElena);
  const reflected = !solid && isReflection && layout.reflection;
  npc.hidden = !(solid || reflected);
  npc.className = `elena-figure${reflected ? ' reflected-figure' : ''}`;
  npc.dataset.surface = reflected ? layout.reflection.surface : 'floor';
  if (!npc.hidden) place(npc, solid ? layout.elena : layout.reflection);
  const npcShadow = document.getElementById('elena-shadow');
  npcShadow.hidden = !solid;
  if (solid) {
    npcShadow.style.left = `${layout.elena.x}%`;
    npcShadow.style.top = `${layout.elena.y}%`;
    npcShadow.style.width = `${layout.elena.height * .20}%`;
  }

  // The story explicitly calls these earlier appearances reflections. Confine them
  // to glass/water. Elena becomes a fully opaque, grounded person at the reveal.
  const freshScene = lastScene !== state.scene;
  const freshLine = lastDialogue !== state.dialogue.text;
  const reduced = state.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motion) motion.cancel();
  if (walking) cancelAnimationFrame(walking);
  walking = null;
  motion = null;
  courier.classList.remove('is-arriving');
  if (!reduced && freshScene) {
    motion = courier.animate([
      { transform: 'translate(-50%, -100%) translateX(-7px)' },
      { transform: 'translate(-50%, -100%) translateX(0)' },
    ], { duration: 640, easing: 'linear' });
    const start = performance.now();
    const step = now => {
      const elapsed = now - start;
      if (elapsed >= 640) {
        setSprite(courier, restingSprite);
        walking = null;
        return;
      }
      setSprite(courier, `courier-walk-${String(Math.min(5,Math.floor(elapsed*9/1000))).padStart(2,'0')}`);
      walking = requestAnimationFrame(step);
    };
    walking = requestAnimationFrame(step);
  } else if (!reduced && freshLine && state.pose !== 'idle') {
    motion = courier.animate([
      { transform: 'translate(-50%, -100%) rotate(0deg)' },
      { transform: `translate(-50%, -100%) rotate(${state.pose === 'use' ? .7 : -.4}deg)` },
      { transform: 'translate(-50%, -100%) rotate(0deg)' },
    ], { duration: 420, easing: 'ease-out' });
  }
  lastScene = state.scene;
  lastDialogue = state.dialogue.text;
  stage.classList.toggle('locker-open', state.flags.lockerOpen);
  stage.classList.toggle('arcade-lit', state.flags.arcadePowered);
  stage.classList.toggle('lens-lit', state.flags.lensAligned);
  stage.classList.toggle('has-selected-item', state.selectedItems.length === 1);
  stage.classList.toggle('scene-is-paused', Boolean(state.overlay || state.confirmRestart || state.ending));
}
