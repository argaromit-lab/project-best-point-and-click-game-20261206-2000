let context = null;

function getContext() {
  if (context) return context;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  context = new AudioContextClass();
  return context;
}

export function playCue(enabled, name) {
  if (!enabled) return;
  const audio = getContext();
  if (!audio) return;
  if (audio.state === 'suspended') audio.resume();

  const presets = {
    paper: [520, 0.045, 'triangle'],
    token: [760, 0.075, 'sine'],
    bell: [660, 0.28, 'sine'],
    water: [240, 0.12, 'triangle'],
    solve: [880, 0.16, 'sine'],
    click: [430, 0.025, 'sine'],
  };
  const [frequency, duration, type] = presets[name] ?? presets.click;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audio.currentTime);
  if (name === 'bell' || name === 'solve') {
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.72, audio.currentTime + duration);
  }
  gain.gain.setValueAtTime(0.0001, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.045, audio.currentTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + duration + 0.02);
}

