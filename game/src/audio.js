// audio.js — tiny WebAudio bleeps, generated in code. No audio files are loaded.
let audioContext = null;

export function ensureAudio() {
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") void audioContext.resume();
  } catch {
    audioContext = null;
  }
  return audioContext;
}

function blip(frequency, durationMs, type, volume) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationMs / 1000);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Sound is garnish; a silent game is still a complete game.
  }
}

export function playPickup() {
  blip(660, 90, "sine", 0.12);
  setTimeout(() => blip(990, 120, "sine", 0.1), 90);
}

export function playTalk() {
  blip(330, 70, "triangle", 0.08);
}

export function playCombine() {
  blip(520, 80, "triangle", 0.1);
  setTimeout(() => blip(780, 140, "triangle", 0.1), 90);
}

export function playDenied() {
  blip(180, 160, "sawtooth", 0.05);
}

export function playWin() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((note, index) => setTimeout(() => blip(note, 260, "sine", 0.12), index * 140));
}
