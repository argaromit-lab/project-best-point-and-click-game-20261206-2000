import { ITEMS } from './content.js';
import { playCue } from './audio.js';
import {
  advanceDialogue,
  adjustLens,
  cancelRestart,
  choosePuzzle,
  closePuzzle,
  combineSelectedItems,
  interactHotspot,
  lockLens,
  openJournal,
  pauseGame,
  requestHint,
  requestRestart,
  toggleInventoryItem,
  toggleReducedMotion,
  toggleSound,
  travelTo,
} from './actions.js';
import { createInitialState, loadSavedState, saveState } from './state.js';
import { renderGame } from './ui.js';

let state = null;
const titleScreen = document.getElementById('title-screen');
const gameScreen = document.getElementById('game-screen');
const continueButton = document.querySelector('[data-start="continue"]');
let savedRoute = loadSavedState();
continueButton.hidden = !savedRoute;

function persistAndRender(cue = null) {
  if (!state) return;
  if (cue) playCue(state.soundEnabled, cue);
  saveState(state);
  renderGame(state, handlers);
}

function startRoute(nextState) {
  state = nextState;
  state.started = true;
  state.sceneStatus = '';
  titleScreen.hidden = true;
  gameScreen.hidden = false;
  persistAndRender();
}

function newRoute() {
  savedRoute = null;
  state = createInitialState();
  startRoute(state);
}

const handlers = {
  hotspot(id) {
    interactHotspot(state, id);
    persistAndRender(state.puzzle ? 'bell' : 'paper');
  },
  item(id) {
    toggleInventoryItem(state, id);
    state.sceneStatus = state.selectedItems.length ? `${ITEMS[id].name} selected.` : '';
    persistAndRender('click');
  },
  combine() {
    combineSelectedItems(state);
    persistAndRender('paper');
  },
  travel(id) {
    travelTo(state, id);
    persistAndRender('water');
  },
  action(name) {
    if (name === 'journal') openJournal(state);
    if (name === 'hint') requestHint(state);
    if (name === 'sound') toggleSound(state);
    if (name === 'pause') pauseGame(state);
    if (name === 'restart') requestRestart(state);
    if (name === 'advance') advanceDialogue(state);
    persistAndRender(name === 'hint' ? null : 'click');
  },
  overlay(name) {
    if (name === 'close' || name === 'resume') state.overlay = null;
    if (name === 'sound') toggleSound(state);
    if (name === 'motion') toggleReducedMotion(state);
    if (name === 'restart') {
      state.ending = false;
      state.confirmRestart = false;
      localStorage.removeItem('last-postmark.route.v1');
      newRoute();
      return;
    }
    if (name === 'confirm-restart') {
      localStorage.removeItem('last-postmark.route.v1');
      newRoute();
      return;
    }
    if (name === 'cancel-restart') cancelRestart(state);
    persistAndRender(name === 'sound' ? 'click' : null);
  },
  puzzleChoice(choice) {
    choosePuzzle(state, choice);
    persistAndRender(state.puzzle ? 'bell' : 'solve');
  },
  puzzleAction(action) {
    if (action === 'close') closePuzzle(state);
    if (action === 'minute-up') adjustLens(state, 1);
    if (action === 'minute-down') adjustLens(state, -1);
    if (action === 'lock-lens') lockLens(state);
    persistAndRender(action === 'minute-up' || action === 'minute-down' ? 'click' : 'solve');
  },
};

document.querySelector('[data-start="new"]').addEventListener('click', newRoute);
continueButton.addEventListener('click', () => {
  if (savedRoute) startRoute(savedRoute);
  else newRoute();
});

document.addEventListener('keydown', (event) => {
  if (!state) return;
  const target = event.target;
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
  if (event.key === 'Escape') {
    if (state.overlay === 'pause') state.overlay = null;
    else state.overlay = 'pause';
    persistAndRender('click');
  } else if (event.key.toLowerCase() === 'j') {
    openJournal(state);
    persistAndRender();
  } else if (event.key.toLowerCase() === 'h') {
    requestHint(state);
    persistAndRender();
  } else if (event.key === 'Enter' && !state.puzzle) {
    advanceDialogue(state);
    persistAndRender();
  }
});

