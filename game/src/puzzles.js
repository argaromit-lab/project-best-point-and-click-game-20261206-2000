import { addClue, addItem } from './state.js';

const SEQUENCES = {
  sorting: ['star', 'gull', 'tide'],
  chimes: ['low', 'high', 'low'],
};

export function beginPuzzle(state, id) {
  state.puzzle = {
    id,
    choices: [],
    hour: 8,
    minute: 12,
  };
}

function completeSequence(state, id) {
  state.puzzle = null;
  if (id === 'sorting') {
    state.flags.sortingSolved = true;
    addItem(state, 'brassKey');
    addItem(state, 'clockHand');
    addClue(state, 'sorted-route', 'The route is sorted', 'Star, gull, tide. The drawer holds a clockmaker’s key and the missing minute hand.');
    state.dialogue = { speaker: 'Courier', text: 'The last slot opens. A key and a bent clock hand rest inside.', queue: [] };
    return;
  }
  state.flags.chimesTuned = true;
  addItem(state, 'fuse');
  addItem(state, 'lensPrism');
  addClue(state, 'chime-code', 'The clock remembers', 'The old chimes answer low, high, low. Behind them: a ceramic fuse and a prism shard.');
  state.dialogue = { speaker: 'Reflection', text: 'The clock returns to 08:17. “The light can find her now.”', queue: [] };
}

export function choosePuzzleOption(state, choice) {
  if (!state.puzzle) return;
  const { id } = state.puzzle;
  const answer = SEQUENCES[id];
  if (!answer) return;
  const next = [...state.puzzle.choices, choice];
  const index = next.length - 1;
  if (answer[index] !== choice) {
    state.puzzle.choices = [];
    state.dialogue = {
      speaker: id === 'sorting' ? 'Courier' : 'Reflection',
      text: id === 'sorting'
        ? 'That mark belongs elsewhere. The damp slip shows the route order.'
        : 'The clock refuses that note. Listen to the harbor clue again.',
      queue: [],
    };
    return;
  }
  state.puzzle.choices = next;
  if (next.length === answer.length) completeSequence(state, id);
}

export function adjustLensMinute(state, delta) {
  if (state.puzzle?.id !== 'lens') return;
  state.puzzle.minute = (state.puzzle.minute + delta + 60) % 60;
}

export function submitLensAlignment(state) {
  if (state.puzzle?.id !== 'lens') return;
  if (state.puzzle.hour !== 8 || state.puzzle.minute !== 17) {
    state.dialogue = { speaker: 'Courier', text: 'The beam catches the wrong hour. Read the postmark once more.', queue: [] };
    return;
  }
  state.puzzle = null;
  state.flags.lensAligned = true;
  addClue(state, 'lens-aligned', 'The last light', 'The lens settles at 08:17. A narrow beam falls on the archive shelf.');
  state.dialogue = { speaker: 'Reflection', text: 'A woman steps out of the glass. “You brought it all this way.”', queue: [] };
}

