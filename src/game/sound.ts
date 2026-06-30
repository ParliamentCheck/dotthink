let ctx: AudioContext | null = null;

function getContext(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function playTone(freq: number, durationMs: number, delayMs = 0, type: OscillatorType = "sine") {
  const audioCtx = getContext();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = 0.08;
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  const start = audioCtx.currentTime + delayMs / 1000;
  osc.start(start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationMs / 1000);
  osc.stop(start + durationMs / 1000);
}

export function playCorrectSound() {
  playTone(880, 120);
  playTone(1320, 150, 90);
}

export function playPassSound() {
  playTone(440, 160);
}

export function playClearSound() {
  playTone(660, 120);
  playTone(880, 120, 110);
  playTone(1100, 220, 220);
}

export function playMedalSound() {
  playTone(660, 150);
  playTone(880, 150, 130);
  playTone(1100, 150, 260);
  playTone(1320, 300, 390);
}

export function speak(word: string) {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
