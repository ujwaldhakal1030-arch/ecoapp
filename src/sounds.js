// Synthesized sound effects via Web Audio API — no external audio files needed.
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", gainPeak = 0.08, delay = 0) {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const t0 = ctx.currentTime + delay;
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  } catch (e) {
    // Audio not available — fail silently
  }
}

export const SOUND_LIB = {
  click: () => playTone(740, 0.07, "sine", 0.05),
  navigate: () => playTone(520, 0.09, "sine", 0.05),
  bookmark: () => {
    playTone(660, 0.08, "triangle", 0.06);
    playTone(990, 0.09, "triangle", 0.045, 0.05);
  },
  bookmarkOff: () => playTone(420, 0.08, "triangle", 0.05),
  complete: () => {
    playTone(523, 0.12, "sine", 0.07);
    playTone(659, 0.12, "sine", 0.06, 0.08);
    playTone(784, 0.18, "sine", 0.06, 0.16);
  },
  uncomplete: () => playTone(380, 0.1, "sine", 0.045),
  splashChime: () => {
    playTone(440, 0.4, "sine", 0.04, 0);
    playTone(659, 0.5, "sine", 0.035, 0.15);
    playTone(880, 0.6, "sine", 0.03, 0.3);
  },
  allDone: () => {
    // Celebration arpeggio for 100% completion
    [523, 659, 784, 1047].forEach((f, i) => playTone(f, 0.22, "sine", 0.06, i * 0.09));
  },
  whoosh: () => playTone(220, 0.1, "sine", 0.03),
  toggle: () => playTone(600, 0.05, "square", 0.03)
};

export function playSound(name) {
  const fn = SOUND_LIB[name];
  if (fn) fn();
}
