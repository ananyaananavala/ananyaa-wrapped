let ctx: AudioContext | null = null;
let enabled = false;

function audioContext(): AudioContext | null {
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (on) audioContext();
}

const SCALE = [220, 247, 262, 294, 330, 349, 392];

export function playSlideTone(index: number) {
  if (!enabled) return;
  const audio = audioContext();
  if (!audio) return;
  const now = audio.currentTime;
  const freq = SCALE[index % SCALE.length];
  const fundamental = audio.createOscillator();
  const overtone = audio.createOscillator();
  const gain = audio.createGain();
  fundamental.type = "sine";
  overtone.type = "triangle";
  fundamental.frequency.setValueAtTime(freq, now);
  overtone.frequency.setValueAtTime(freq * 2, now);
  fundamental.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.16);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
  fundamental.connect(gain);
  overtone.connect(gain);
  gain.connect(audio.destination);
  fundamental.start(now);
  overtone.start(now);
  fundamental.stop(now + 0.38);
  overtone.stop(now + 0.38);
}
