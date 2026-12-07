import { ITEMS, ROUTE } from './content.js';
import { addClue, addItem, currentObjective, hasItem, isSceneUnlocked } from './state.js';
import { adjustLensMinute, beginPuzzle, choosePuzzleOption, submitLensAlignment } from './puzzles.js';

function speak(state, speaker, text, queue = []) {
  state.dialogue = { speaker, text, queue };
}

function receiveItem(state, id) {
  const alreadyOwned = hasItem(state, id);
  addItem(state, id);
  if (!alreadyOwned) state.sceneStatus = `${ITEMS[id].name} added to the satchel.`;
}

function useItem(state, hotspotId, itemId) {
  state.selectedItems = [];
  state.sceneStatus = '';
  state.pose = 'use';
  if (state.scene === 'harbor' && hotspotId === 'parcel-locker') {
    if (itemId !== 'brassToken') return speak(state, 'Courier', 'The slot is too narrow for that object. The brass token has the right rim.');
    if (state.flags.lockerOpen) return speak(state, 'Courier', 'The locker is open. The route slip is already in the satchel.');
    state.flags.lockerOpen = true;
    receiveItem(state, 'routeSlip');
    addClue(state, 'route-order', 'A route slip', 'Three marks are pressed into the paper: star, gull, tide.');
    return speak(state, 'Courier', 'The token turns. A damp route slip slides into my hand.');
  }
  if (state.scene === 'postOffice' && hotspotId === 'mail-slots' && itemId === 'letter') {
    state.flags.letterShown = true;
    addClue(state, 'reflected-clerk', 'A face in the glass', 'The reflected clerk points inland: “The clockmaker kept the last route.”');
    return speak(state, 'Reflection', '“Not this slot. The clockmaker kept the route for the last light.”');
  }
  if (state.scene === 'clockmaker' && hotspotId === 'clock-cabinet' && itemId === 'brassKey') {
    if (state.flags.cabinetOpen) return speak(state, 'Courier', 'The cabinet is open. The chime rail is waiting.');
    state.flags.cabinetOpen = true;
    return speak(state, 'Courier', 'The key fits. Three chimes sit behind a pane of salt-clouded glass.');
  }
  if (state.scene === 'clockmaker' && hotspotId === 'stopped-clock' && itemId === 'clockHand') {
    if (!state.flags.cabinetOpen) return speak(state, 'Courier', 'The clock hand needs a tool from the chime cabinet first.');
    if (state.flags.chimesTuned) return speak(state, 'Courier', 'The hand is seated. The clock holds at 08:17.');
    beginPuzzle(state, 'chimes');
    return speak(state, 'Courier', 'The loose hand catches. Three chimes answer from inside the clock.');
  }
  if (state.scene === 'arcade' && hotspotId === 'fuse-box' && itemId === 'fuse') {
    if (state.flags.arcadePowered) return speak(state, 'Courier', 'The cabinets are lit. The tide has left their reflections behind.');
    state.flags.arcadePowered = true;
    addClue(state, 'arcade-power', 'The arcade wakes', 'A dry fuse restores the cabinets. Their symbols drift upside down in the floor water.');
    return speak(state, 'Courier', 'The fuse seats with a click. Amber light wakes beneath the water.');
  }
  if (state.scene === 'arcade' && hotspotId === 'mirror-pool' && itemId === 'lensPrism') {
    if (!state.flags.arcadePowered) return speak(state, 'Courier', 'The water is too dark. The cabinets need power before a reflection can form.');
    if (state.flags.mirrorRead) return speak(state, 'Courier', 'The name is clear in the water now: Elena Vale, Lighthouse Archive.');
    state.flags.mirrorRead = true;
    addClue(state, 'mirror-address', 'A name in the water', 'Through the prism, the reflection reads: Elena Vale, Lighthouse Archive.');
    return speak(state, 'Reflection', '“Elena Vale. The archive is above the lamp.”');
  }
  if (state.scene === 'lighthouse' && hotspotId === 'fresnel-lens' && itemId === 'lensPrism') {
    if (state.flags.lensAligned) return speak(state, 'Courier', 'The prism is set. The lens is already holding the postmark.');
    beginPuzzle(state, 'lens');
    return speak(state, 'Courier', 'The shard fits the empty notch. The minute ring is five marks short.');
  }
  if (state.scene === 'lighthouse' && hotspotId === 'archive-drawer' && itemId === 'letter') {
    if (!state.flags.lensAligned) return speak(state, 'Courier', 'The archive drawer is sealed by a dark lens. I need to wake the light first.');
    if (!state.flags.mirrorRead) return speak(state, 'Courier', 'I know the letter belongs here, but the name is still hidden.');
    state.flags.delivered = true;
    state.ending = true;
    addClue(state, 'delivery', 'Delivered', 'The letter reaches Elena Vale. Brinefall’s stopped clock begins to move.');
    return speak(state, 'Elena', '“I kept the light on because I knew someone would bring this home.”');
  }
  return speak(state, 'Courier', `The ${ITEMS[itemId]?.name.toLowerCase() ?? 'object'} has no use there.`);
}

export function interactHotspot(state, hotspotId) {
  if (state.puzzle || state.overlay || state.ending) return;
  state.sceneStatus = '';
  if (state.selectedItems.length > 1) {
    speak(state, 'Courier', 'Choose one object to use, or combine the two in your satchel.');
    return;
  }
  if (state.selectedItems.length === 1) return useItem(state, hotspotId, state.selectedItems[0]);
  state.pose = 'inspect';
  if (state.scene === 'harbor') {
    if (hotspotId === 'tide-notice') {
      state.flags.noticeRead = true;
      addClue(state, 'tide-notice', 'The tide notice', '“Star low, gull high, tide low. Ring them in the route slip’s order.”');
      return speak(state, 'Courier', 'Someone wrote the chime pattern here: star low, gull high, tide low.');
    }
    if (hotspotId === 'parcel-locker') {
      return speak(state, 'Courier', state.flags.lockerOpen ? 'The small locker stands open.' : 'A round token slot is stamped into the locker door.');
    }
    if (hotspotId === 'ferry-bell') {
      return speak(state, 'Courier', state.flags.noticeRead ? 'Three notes hang in the bell’s hollow: low, high, low.' : 'The ferry bell is green with salt. Its clapper is still.');
    }
  }
  if (state.scene === 'postOffice') {
    if (hotspotId === 'sorting-desk') {
      if (state.flags.sortingSolved) return speak(state, 'Courier', 'The route drawer is open. The brass key and clock hand are gone.');
      if (!hasItem(state, 'routeSlip')) return speak(state, 'Courier', 'The drawer has three stamped wells. I need the torn route slip.');
      beginPuzzle(state, 'sorting');
      return speak(state, 'Courier', 'The three wells match the marks on the slip. I should sort them in that order.');
    }
    if (hotspotId === 'mail-slots') return speak(state, 'Courier', state.flags.letterShown ? 'The reflection has gone. The clockmaker’s route is next.' : 'One brass slot bears a lighthouse stamp. The letter might fit there.');
    if (hotspotId === 'glass-window') {
      addClue(state, 'window-reflection', 'The rain glass', 'A clerk’s reflection watches the postmark, then points toward the old workshop.');
      return speak(state, 'Reflection', '“08:17. That was when the harbor clock stopped.”');
    }
  }
  if (state.scene === 'clockmaker') {
    if (hotspotId === 'clock-cabinet') return speak(state, 'Courier', state.flags.cabinetOpen ? 'The key opened the cabinet. Three chimes remain.' : 'The cabinet lock has three narrow teeth.');
    if (hotspotId === 'stopped-clock') return speak(state, 'Courier', state.flags.chimesTuned ? 'The minute hand rests at 08:17.' : 'The clock has no minute hand. The postmark gives its last time: 08:17.');
    if (hotspotId === 'chime-rail') {
      if (!state.flags.cabinetOpen) return speak(state, 'Courier', 'A glass panel covers the chime rail. The brass key should open it.');
      if (state.flags.chimesTuned) return speak(state, 'Courier', 'The last note fades into a steady tick.');
      return speak(state, 'Courier', 'The route slip gives the order; the tide notice gives each note.');
    }
  }
  if (state.scene === 'arcade') {
    if (hotspotId === 'fuse-box') return speak(state, 'Courier', state.flags.arcadePowered ? 'The new fuse is holding.' : 'One fuse is missing. The water has not reached this box.');
    if (hotspotId === 'mirror-pool') return speak(state, 'Courier', state.flags.mirrorRead ? 'Elena Vale. Lighthouse Archive.' : 'Letters ripple on the surface, but I cannot hold them still.');
    if (hotspotId === 'arcade-cabinets') return speak(state, 'Reflection', state.flags.arcadePowered ? 'Three cabinet lamps blink beneath their own reflections.' : 'The old cabinets are dark. A dry fuse would bring them back.');
  }
  if (state.scene === 'lighthouse') {
    if (hotspotId === 'fresnel-lens') return speak(state, 'Courier', state.flags.lensAligned ? 'The lens holds a narrow beam at 08:17.' : 'The lens is missing a prism. The clock has given me the minute.');
    if (hotspotId === 'archive-drawer') return speak(state, 'Courier', state.flags.delivered ? 'The drawer is empty now. Elena has the letter.' : 'The brass plate reads: Elena Vale, Lighthouse Archive.');
    if (hotspotId === 'spiral-stair') return speak(state, 'Courier', 'The stair curls around the lens room. Each step is dry near the light.');
  }
  speak(state, 'Courier', 'The rain has worn away anything else worth reading.');
}

export function toggleInventoryItem(state, id) {
  if (!hasItem(state, id) || state.puzzle || state.overlay || state.ending) return;
  const index = state.selectedItems.indexOf(id);
  if (index >= 0) state.selectedItems.splice(index, 1);
  else if (state.selectedItems.length < 2) state.selectedItems.push(id);
  else {
    state.selectedItems = [state.selectedItems[1], id];
  }
}

export function combineSelectedItems(state) {
  if (state.selectedItems.length !== 2) return;
  const pair = [...state.selectedItems].sort().join('+');
  state.selectedItems = [];
  if (pair === 'letter+routeSlip') {
    state.flags.clueCombined = true;
    addClue(state, 'salt-overlay', 'Ink beneath the salt', 'The slip’s damp edge lifts a faded line on the envelope: “When the clock reads 08:17, take the last route.”');
    speak(state, 'Courier', 'The wet paper lifts a second line: “When the clock reads 08:17, take the last route.”');
    return;
  }
  speak(state, 'Courier', 'The two objects do not belong together. Nothing is lost.');
}

export function travelTo(state, sceneId) {
  const place = ROUTE.find((entry) => entry.id === sceneId);
  if (!place) return;
  if (state.ending) return speak(state, 'Courier', 'The letter has found its home.');
  if (!isSceneUnlocked(state, sceneId)) {
    const names = { postOffice: 'the locker’s route slip', clockmaker: 'the sorted route drawer', arcade: 'the tuned clock', lighthouse: 'the name in the mirror-water' };
    return speak(state, 'Courier', `That way is still closed. I need ${names[sceneId] ?? 'another clue'} first.`);
  }
  state.scene = sceneId;
  state.sceneStatus = '';
  state.selectedItems = [];
  state.puzzle = null;
  state.pose = 'idle';
  const lines = {
    harbor: 'The low tide has left a path between the pilings.',
    postOffice: 'The old sorting room smells of wet paper and lamp oil.',
    clockmaker: 'The workshop has stopped at the same minute as the harbor clock.',
    arcade: 'The flooded cabinets keep their old light under the water.',
    lighthouse: 'A familiar face waits in the glass above the sea.',
  };
  speak(state, 'Courier', lines[sceneId]);
}

export function requestHint(state) {
  const hints = !state.flags.lockerOpen
    ? ['A small brass mark sits beside the locker’s round slot.', 'The token and the locker have the same three-cut rim.', 'Select the Brass token, then click the Parcel locker.']
    : !state.flags.sortingSolved
      ? ['The route slip has three marks in a row.', 'The sorter expects the marks in the same order they appear on the slip.', 'Choose Star, then Gull, then Tide on the sorting desk.']
      : !state.flags.cabinetOpen
        ? ['The clockmaker left one lock untouched.', 'The key from the sorting drawer is cut for the chime cabinet.', 'Select the Clockmaker’s key and use it on the Chime cabinet.']
        : !state.flags.chimesTuned
          ? ['The harbor notice names both the order and the pitch.', 'Follow the route marks: star low, gull high, tide low.', 'Use the Loose clock hand on the stopped clock, then play Low, High, Low.']
          : !state.flags.arcadePowered
            ? ['The arcade’s fuse box is dry above the waterline.', 'The chime cabinet held a ceramic fuse.', 'Select the Ceramic fuse and use it on the Fuse box.']
            : !state.flags.mirrorRead
              ? ['The cabinet lamps are writing on the floor.', 'The prism can gather the broken letters into one line.', 'Select the Prism shard and use it on the Mirror pool.']
              : !state.flags.lensAligned
                ? ['The letter’s postmark is also a setting.', 'The outer ring is already at eight; the minute ring needs five marks.', 'Set the lighthouse lens to 08:17 and lock it.']
                : ['The name is clear in the archive now.', 'The letter belongs in Elena Vale’s drawer.', 'Select the Sealed letter and use it on the Archive shelf.'];
  const level = Math.min(state.hintLevel, hints.length - 1);
  state.hintText = hints[level];
  state.hintLevel = (level + 1) % hints.length;
}

export function closePuzzle(state) {
  state.puzzle = null;
}

export function choosePuzzle(state, choice) {
  choosePuzzleOption(state, choice);
}

export function adjustLens(state, delta) {
  adjustLensMinute(state, delta);
}

export function lockLens(state) {
  submitLensAlignment(state);
}

export function openJournal(state) {
  state.overlay = state.overlay === 'journal' ? null : 'journal';
}

export function pauseGame(state) {
  state.overlay = state.overlay === 'pause' ? null : 'pause';
}

export function toggleSound(state) {
  state.soundEnabled = !state.soundEnabled;
}

export function toggleReducedMotion(state) {
  state.reducedMotion = !state.reducedMotion;
}

export function requestRestart(state) {
  state.confirmRestart = true;
}

export function cancelRestart(state) {
  state.confirmRestart = false;
}

export function advanceDialogue(state) {
  if (state.dialogue.queue?.length) {
    const [text, ...queue] = state.dialogue.queue;
    state.dialogue = { ...state.dialogue, text, queue };
  } else if (state.dialogue.text) {
    state.dialogue = { ...state.dialogue, queue: [] };
  }
}

export function objectiveFor(state) {
  return currentObjective(state);
}
