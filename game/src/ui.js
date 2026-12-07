import { ITEMS, ROUTE, SCENES } from './content.js';
import { currentObjective } from './state.js';
import { paintActors, SCENE_ART, SCENE_LAYOUT } from './art-presentation.js';

const byId = (id) => document.getElementById(id);
let displayedScene = '';
let overlayKey = '';
let returnFocus = '';
let lastHintText = '';
let hintObjective = '';

function focusSelector(element) {
  if (!element || element === document.body) return '';
  for (const key of ['data-action','data-hotspot','data-item','data-scene','data-overlay-action','data-puzzle-action','data-puzzle-choice']) {
    if (element.hasAttribute?.(key)) return `[${key}="${CSS.escape(element.getAttribute(key))}"]`;
  }
  return element.id ? `#${CSS.escape(element.id)}` : '';
}

// Preserve native button activation and keep keyboard input inside modal inspections.
document.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.closest?.('button')) event.stopPropagation();
  const modal = document.querySelector('#overlay-root [role="dialog"]');
  if (!modal || event.key !== 'Tab') return;
  const controls = [...modal.querySelectorAll('button:not([disabled]),[href],input,select,textarea,[tabindex="0"]')].filter(e => e.getClientRects().length);
  if (!controls.length) return;
  const first = controls[0], last = controls.at(-1);
  if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
}, true);

const ICONS = {
  letter: '<path d="M8 17h40v28H8z"/><path d="m8 20 20 15 20-15"/><path d="m9 44 13-12m26 12L35 32"/><circle cx="29" cy="35" r="3"/>',
  brassToken: '<circle cx="28" cy="31" r="19"/><circle cx="28" cy="31" r="13"/><path d="M28 17v7m0 14v7M14 31h7m14 0h7"/><path d="m23 31 4 4 7-9"/>',
  routeSlip: '<path d="M13 10h31v39H13z"/><path d="m18 17 6 0m8 0 12 0M18 27h6m8 0h12M18 37h6m8 0h12"/><path d="m23 17 3 3-3 3m10 1 3 3-3 3m-4 4 3 3-3 3"/>',
  brassKey: '<circle cx="20" cy="22" r="9"/><circle cx="20" cy="22" r="3"/><path d="m27 28 20 20m-8-8 5-5m-11-1 5-5"/>',
  clockHand: '<circle cx="28" cy="31" r="20"/><path d="M28 18v14l12 7"/><circle cx="28" cy="31" r="2.5"/><path d="M28 14v3m17 14h-3M28 48v-3M11 31h3"/>',
  fuse: '<path d="M15 24h27v15H15z"/><path d="M15 28H9v7h6m27-7h6v7h-6"/><path d="m23 34 5-8-1 6h5l-5 8 1-6z"/>',
  lensPrism: '<path d="m10 42 18-29 19 29z"/><path d="m28 13 0 29m-9-14h19"/><path d="m17 47 22 0"/>',
};

function iconFor(id) {
  return `<img class="painted-item" data-icon src="./assets/items/${id}.png" alt="" width="60" height="60">`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function hotspotMarkup(scene, state) {
  return scene.hotspots.map((hotspot) => {
    const box = SCENE_LAYOUT[state.scene].hotspots[hotspot.id] ?? hotspot;
    return `<button class="hotspot" type="button" data-hotspot="${hotspot.id}" aria-label="Inspect ${escapeHtml(hotspot.label)}" style="--x:${box.x}%;--y:${box.y}%;--w:${box.w}%;--h:${box.h}%"><span class="hotspot-ring" aria-hidden="true"><i></i></span><span class="hotspot-label">${escapeHtml(hotspot.label)}</span></button>`;
  }).join('');
}

function routeMarkup(state) {
  return ROUTE.map((place) => {
    const isHere = state.scene === place.id;
    const available = place.unlock(state);
    return `<button class="route-stop${isHere ? ' is-current' : ''}${available ? '' : ' is-locked'}" type="button" data-scene="${place.id}" aria-current="${isHere ? 'location' : 'false'}" aria-label="${place.short}${available ? '' : ', route clue needed'}"><span class="route-dot" aria-hidden="true"></span><span>${place.short}</span>${available ? '' : '<span class="route-lock" aria-hidden="true">·</span>'}</button>`;
  }).join('');
}

function inventoryMarkup(state, handlers) {
  const list = byId('inventory-list');
  list.innerHTML = state.inventory.map((id) => {
    const item = ITEMS[id];
    const selected = state.selectedItems.includes(id);
    return `<button class="inventory-item${selected ? ' is-selected' : ''}" type="button" role="listitem" data-item="${id}" aria-pressed="${selected}" title="${escapeHtml(item.description)}"><span class="item-icon">${iconFor(id)}</span><span class="item-name">${escapeHtml(item.short)}</span></button>`;
  }).join('');
  list.querySelectorAll('[data-item]').forEach((button) => {
    button.addEventListener('click', () => handlers.item(button.dataset.item));
  });

  const count = state.inventory.length;
  byId('inventory-count').textContent = `${count} ${count === 1 ? 'object' : 'objects'}`;
  const instruction = state.selectedItems.length === 2
    ? 'Two objects selected. Combine them or choose a place.'
    : state.selectedItems.length === 1
      ? `${ITEMS[state.selectedItems[0]].name} selected. Choose a place or another object.`
      : 'Choose an object, then a place to use it.';
  byId('inventory-instruction').textContent = instruction;
  let combine = byId('combine-button');
  if (state.selectedItems.length === 2) {
    if (!combine) {
      combine = document.createElement('button');
      combine.id = 'combine-button';
      combine.className = 'text-button combine-button';
      combine.type = 'button';
      combine.textContent = 'Combine objects';
      byId('inventory-panel').append(combine);
    }
    combine.onclick = handlers.combine;
  } else if (combine) combine.remove();
}

function puzzleMarkup(state) {
  const puzzle = state.puzzle;
  if (!puzzle) return '';
  if (puzzle.id === 'sorting') {
    const labels = { star: 'Star', gull: 'Gull', tide: 'Tide' };
    const progress = [0, 1, 2].map((index) => `<span class="sequence-slot">${labels[puzzle.choices[index]] ?? '—'}</span>`).join('');
    return `<div class="modal-backdrop"><section class="puzzle-card" role="dialog" aria-modal="true" aria-labelledby="puzzle-title"><p class="paper-kicker">Sorting desk</p><h2 id="puzzle-title">Put the route in order</h2><p class="puzzle-copy">The three wells take the marks from the torn slip, north to south.</p><div class="sequence-slots">${progress}</div><div class="puzzle-choices"><button type="button" class="choice-button" data-puzzle-choice="star"><span class="choice-star" aria-hidden="true">✦</span>Star</button><button type="button" class="choice-button" data-puzzle-choice="gull"><span class="choice-gull" aria-hidden="true">⌁</span>Gull</button><button type="button" class="choice-button" data-puzzle-choice="tide"><span class="choice-tide" aria-hidden="true">≈</span>Tide</button></div><div class="puzzle-footer"><span>Choose one mark at a time.</span><button type="button" class="text-button" data-puzzle-action="close">Leave the desk</button></div></section></div>`;
  }
  if (puzzle.id === 'chimes') {
    const labels = { low: 'Low', high: 'High' };
    const progress = [0, 1, 2].map((index) => `<span class="sequence-slot">${labels[puzzle.choices[index]] ?? '—'}</span>`).join('');
    return `<div class="modal-backdrop"><section class="puzzle-card" role="dialog" aria-modal="true" aria-labelledby="puzzle-title"><p class="paper-kicker">Clockmaker’s rail</p><h2 id="puzzle-title">Answer the tide chimes</h2><p class="puzzle-copy">The notice gives the pitches. The route slip gives their order.</p><div class="sequence-slots">${progress}</div><div class="puzzle-choices"><button type="button" class="choice-button note-low" data-puzzle-choice="low"><span class="note-symbol" aria-hidden="true">⌄</span>Low note</button><button type="button" class="choice-button note-high" data-puzzle-choice="high"><span class="note-symbol" aria-hidden="true">⌃</span>High note</button></div><div class="puzzle-footer"><span>The clock hand is seated at VIII.</span><button type="button" class="text-button" data-puzzle-action="close">Leave the rail</button></div></section></div>`;
  }
  if (puzzle.id === 'lens') {
    return `<div class="modal-backdrop"><section class="puzzle-card lens-card" role="dialog" aria-modal="true" aria-labelledby="puzzle-title"><p class="paper-kicker">Lighthouse lens</p><h2 id="puzzle-title">Set the final minute</h2><p class="puzzle-copy">The outer ring holds VIII. Bring the minute ring to the postmark.</p><div class="lens-readout"><span class="lens-hour">${String(puzzle.hour).padStart(2, '0')}</span><span class="lens-colon">:</span><span class="lens-minute">${String(puzzle.minute).padStart(2, '0')}</span></div><div class="lens-controls"><button type="button" class="dial-button" data-puzzle-action="minute-down" aria-label="Move minute ring back one mark">−</button><span>minute ring</span><button type="button" class="dial-button" data-puzzle-action="minute-up" aria-label="Move minute ring forward one mark">+</button></div><div class="puzzle-footer"><span>Postmark: 08:17</span><div><button type="button" class="text-button" data-puzzle-action="close">Step away</button><button type="button" class="button button-primary" data-puzzle-action="lock-lens">Lock the lens</button></div></div></section></div>`;
  }
  return '';
}

function journalMarkup(state) {
  return `<div class="modal-backdrop"><section class="journal-card" role="dialog" aria-modal="true" aria-labelledby="journal-title"><div class="journal-top"><div><p class="paper-kicker">Field notes · ${state.journal.length} clues</p><h2 id="journal-title">Courier’s journal</h2></div><button type="button" class="close-button" data-overlay-action="close" aria-label="Close journal">×</button></div><div class="journal-list">${state.journal.map((clue) => `<article class="journal-entry"><h3>${escapeHtml(clue.title)}</h3><p>${escapeHtml(clue.text)}</p></article>`).join('')}</div></section></div>`;
}

function pauseMarkup(state) {
  return `<div class="modal-backdrop"><section class="pause-card" role="dialog" aria-modal="true" aria-labelledby="pause-title"><p class="paper-kicker">The route can wait</p><h2 id="pause-title">Paused</h2><p class="puzzle-copy">Your clues and satchel are saved on this device.</p><div class="setting-row"><div><strong>Sound</strong><span>Short bells and paper sounds</span></div><button class="setting-switch${state.soundEnabled ? ' is-on' : ''}" type="button" data-overlay-action="sound" aria-pressed="${state.soundEnabled}">${state.soundEnabled ? 'On' : 'Off'}</button></div><div class="setting-row"><div><strong>Reduced motion</strong><span>Still water, steady lantern</span></div><button class="setting-switch${state.reducedMotion ? ' is-on' : ''}" type="button" data-overlay-action="motion" aria-pressed="${state.reducedMotion}">${state.reducedMotion ? 'On' : 'Off'}</button></div><div class="modal-actions"><button type="button" class="button button-primary" data-overlay-action="resume">Return to the route</button><button type="button" class="text-button" data-overlay-action="restart">Restart from the pier</button></div></section></div>`;
}

function restartMarkup() {
  return `<div class="modal-backdrop"><section class="pause-card confirm-card" role="dialog" aria-modal="true" aria-labelledby="restart-title"><p class="paper-kicker">Start over</p><h2 id="restart-title">Return to the pier?</h2><p class="puzzle-copy">This clears the saved route and returns the letter, token and clues to the beginning.</p><div class="modal-actions"><button type="button" class="button button-primary" data-overlay-action="confirm-restart">Restart route</button><button type="button" class="text-button" data-overlay-action="cancel-restart">Keep going</button></div></section></div>`;
}

function endingMarkup(state) {
  const clueCount = state.journal.length;
  return `<div class="modal-backdrop ending-backdrop"><section class="ending-card" role="dialog" aria-modal="true" aria-labelledby="ending-title"><div class="ending-stamp" aria-hidden="true">DELIVERED<br>08:17</div><p class="paper-kicker">Lighthouse archive</p><h2 id="ending-title">Elena Vale was waiting.</h2><p class="ending-copy">The clock begins to move. Across Brinefall, faces leave the glass and return to the rooms that kept their light.</p><blockquote>“I kept the lamp on because I knew someone would bring this home.”</blockquote><p class="ending-summary">${clueCount} clues filed · 5 places crossed · 1 letter delivered</p><button type="button" class="button button-primary" data-overlay-action="restart">Deliver another letter</button></section></div>`;
}

function bindOverlayActions(handlers) {
  document.querySelectorAll('[data-overlay-action]').forEach((button) => {
    button.onclick = () => {
      if (button.dataset.overlayAction === 'restart' && button.closest('.pause-card') && !button.closest('.confirm-card')) handlers.action('restart');
      else handlers.overlay(button.dataset.overlayAction);
    };
  });
}

export function renderGame(state, handlers) {
  const focused = focusSelector(document.activeElement);
  const hadOverlay = overlayKey;
  const nextOverlay = state.ending ? 'ending' : state.confirmRestart ? 'restart' : state.overlay ?? state.puzzle?.id ?? '';
  if (nextOverlay && !hadOverlay) returnFocus = focused;
  const screen = byId('game-screen');
  screen.hidden = false;
  screen.classList.toggle('is-paused', state.overlay === 'pause');
  document.documentElement.classList.toggle('reduce-motion', state.reducedMotion);
  const scene = SCENES[state.scene];
  byId('location-name').textContent = scene.title;
  byId('objective-line').textContent = currentObjective(state);
  byId('scene-caption-title').textContent = scene.caption;
  byId('scene-caption-weather').textContent = scene.weather;
  if (displayedScene !== state.scene) {
    displayedScene = state.scene;
    const art = byId('scene-art');
    art.src = SCENE_ART[state.scene] ?? scene.art;
    art.alt = `${scene.caption}. ${scene.weather}.`;
    byId('scene-stage').dataset.scene = state.scene;
  }
  byId('courier').className = `courier pose-${state.pose}`;
  byId('hotspot-layer').innerHTML = hotspotMarkup(scene, state);
  document.querySelectorAll('[data-hotspot]').forEach((button) => {
    button.onclick = () => handlers.hotspot(button.dataset.hotspot);
  });

  byId('speaker-name').textContent = state.dialogue.speaker;
  byId('dialogue-text').textContent = state.dialogue.text;
  byId('speaker-mark').textContent = state.dialogue.speaker === 'Reflection' ? 'R' : state.dialogue.speaker === 'Elena' ? 'E' : 'C';
  paintActors(state);
  const cue = document.querySelector('.dialogue-cue');
  cue.textContent = state.dialogue.queue?.length ? 'Click to continue' : 'Click to inspect';
  byId('scene-status').textContent = state.sceneStatus ?? '';
  byId('screen-reader-status').textContent = `${scene.title}. ${currentObjective(state)} ${state.dialogue.text}`;

  byId('route-nav').innerHTML = routeMarkup(state);
  document.querySelectorAll('#route-nav [data-scene]').forEach((button) => {
    button.onclick = () => handlers.travel(button.dataset.scene);
  });
  inventoryMarkup(state, handlers);

  if (state.hintText !== lastHintText) {
    lastHintText = state.hintText;
    hintObjective = currentObjective(state);
  }
  const visibleHint = hintObjective === currentObjective(state) ? state.hintText : '';
  byId('hint-readout').textContent = visibleHint;
  byId('hint-readout').hidden = !visibleHint;
  const soundButton = document.querySelector('.sound-button');
  soundButton.setAttribute('aria-label', state.soundEnabled ? 'Turn sound off' : 'Turn sound on');
  soundButton.querySelector('span:last-child').textContent = state.soundEnabled ? 'Sound on' : 'Sound off';

  document.querySelectorAll('[data-action]').forEach((button) => {
    const action = button.dataset.action;
    button.onclick = () => handlers.action(action);
  });

  const overlayRoot = byId('overlay-root');
  if (state.ending) overlayRoot.innerHTML = endingMarkup(state);
  else if (state.confirmRestart) overlayRoot.innerHTML = restartMarkup();
  else if (state.overlay === 'pause') overlayRoot.innerHTML = pauseMarkup(state);
  else if (state.overlay === 'journal') overlayRoot.innerHTML = journalMarkup(state);
  else if (state.puzzle) overlayRoot.innerHTML = puzzleMarkup(state);
  else overlayRoot.innerHTML = '';
  bindOverlayActions(handlers);
  document.querySelectorAll('[data-puzzle-choice]').forEach((button) => {
    button.onclick = () => handlers.puzzleChoice(button.dataset.puzzleChoice);
  });
  document.querySelectorAll('[data-puzzle-action]').forEach((button) => {
    button.onclick = () => handlers.puzzleAction(button.dataset.puzzleAction);
  });
  overlayKey = nextOverlay;
  for (const element of [document.querySelector('.topbar'), byId('scene-stage'), document.querySelector('.lower-dock')]) element.inert = Boolean(nextOverlay);
  if (nextOverlay) {
    const target = (hadOverlay && focused ? overlayRoot.querySelector(focused) : null) ?? overlayRoot.querySelector('button');
    target?.focus({preventScroll:true});
  } else if (hadOverlay) {
    document.querySelector(returnFocus || '[data-action="journal"]')?.focus({preventScroll:true});
  } else if (focused) document.querySelector(focused)?.focus({preventScroll:true});
}
