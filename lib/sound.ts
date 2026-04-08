/**
 * AegisX Autonomous Sound Engine
 * Uses pure Web Audio API to generate alert beeps without external assets.
 */

let audioCtx: AudioContext | null = null;
let lastPlayed = 0;
const COOLDOWN_MS = 1000;

/**
 * Initializes the AudioContext on first user interaction.
 */
function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as Window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays a single synthesized beep.
 * @param frequency - Frequency in Hz
 * @param duration - Duration in seconds
 * @param volume - Gain level (0.0 to 1.0)
 */
function playBeep(ctx: AudioContext, frequency: number, duration: number, volume: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine'; // Clean cyber sound
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);

  // Envelope to prevent clicking
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

/**
 * Public trigger for alert sounds.
 * @param isCritical - If true, plays a double-beep.
 */
export function playAlertBeep(isCritical: boolean = false) {
  const now = Date.now();
  if (now - lastPlayed < COOLDOWN_MS) return;

  try {
    const ctx = initAudio();
    lastPlayed = now;

    if (isCritical) {
      // Double beep for critical
      playBeep(ctx, 880, 0.15, 0.1); // A5
      setTimeout(() => {
        playBeep(ctx, 880, 0.15, 0.1);
      }, 200);
    } else {
      // Single beep for warning
      playBeep(ctx, 440, 0.2, 0.1); // A4
    }
  } catch (err) {
    console.warn('AegisX Audio: Failed to play alert beep.', err);
  }
}
