import { ROUTE } from './content.js';

export const SAVE_KEY = 'last-postmark.route.v1';

const freshFlags = () => ({
  noticeRead: false,
  lockerOpen: false,
  clueCombined: false,
  sortingSolved: false,
  letterShown: false,
  cabinetOpen: false,
  chimesTuned: false,
  arcadePowered: false,
  mirrorRead: false,
  lensAligned: false,
  delivered: false,
});

export function createInitialState() {
  return {
    started: true,
    scene: 'harbor',
    inventory: ['letter', 'brassToken'],
    selectedItems: [],
    flags: freshFlags(),
    journal: [{
      id: 'postmark',
      title: 'The washed address',
      text: 'The letter is sealed. Its only clear mark is a postmark: 08:17.',
    }],
    dialogue: {
      speaker: 'Courier',
      text: 'The destination has washed away. The postmark still says 08:17.',
      queue: [
        'The clock has stopped at the same minute.',
        'Only the windows still show anyone inside.',
      ],
    },
    puzzle: null,
    overlay: null,
    hintLevel: 0,
    hintText: '',
    pose: 'idle',
    soundEnabled: false,
    reducedMotion: false,
    ending: false,
    confirmRestart: false,
  };
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function addClue(state, id, title, text) {
  if (state.journal.some((clue) => clue.id === id)) return;
  state.journal.unshift({ id, title, text });
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function isSceneUnlocked(state, sceneId) {
  return ROUTE.find((place) => place.id === sceneId)?.unlock(state) ?? false;
}

export function currentObjective(state) {
  if (state.flags.delivered) return 'The letter has reached the person who kept the last light.';
  if (!state.flags.lockerOpen) return 'Open the parcel locker. The brass token fits its stamped slot.';
  if (!state.flags.sortingSolved) return 'Carry the route slip to the old sorting desk.';
  if (!state.flags.cabinetOpen) return 'Open the clockmaker’s chime cabinet with the brass key.';
  if (!state.flags.chimesTuned) return 'Set the loose hand, then answer the three tide chimes.';
  if (!state.flags.arcadePowered) return 'Restore power in the flooded arcade.';
  if (!state.flags.mirrorRead) return 'Use the prism to steady the words in the water.';
  if (!state.flags.lensAligned) return 'Set the lighthouse lens to the letter’s postmark.';
  return 'Deliver the letter to the archive shelf.';
}

export function loadSavedState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (saved?.version !== 1 || !saved.state?.flags || !Array.isArray(saved.state.inventory)) return null;
    const state = { ...createInitialState(), ...saved.state };
    state.flags = { ...freshFlags(), ...saved.state.flags };
    state.inventory = [...new Set(saved.state.inventory)];
    state.selectedItems = [];
    state.puzzle = null;
    state.overlay = null;
    state.confirmRestart = false;
    state.started = true;
    if (!isSceneUnlocked(state, state.scene)) state.scene = 'harbor';
    return state;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    const saved = {
      version: 1,
      state: {
        scene: state.scene,
        inventory: state.inventory,
        flags: state.flags,
        journal: state.journal,
        dialogue: state.dialogue,
        hintLevel: state.hintLevel,
        soundEnabled: state.soundEnabled,
        reducedMotion: state.reducedMotion,
        ending: state.ending,
      },
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
  } catch {
    // The route remains playable when storage is disabled or full.
  }
}
