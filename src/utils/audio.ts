/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;
let droneOscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
let masterGain: GainNode | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes a realistic, rich metallic Temple Bell chime (TQNNNNNNGGGGGG.....)
 * Uses additive synthesis with multiple inharmonic frequencies, bandpass filter, and exponential decay.
 */
export function playBellChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Frequencies representing the complex timbre of a heavy brass temple bell
    // Fundamental + overtones (characteristic bell harmonics are slightly inharmonic)
    const partials = [
      { freq: 440, gain: 0.8, decay: 3.5 }, // Fundamental (deep hum)
      { freq: 554, gain: 0.5, decay: 2.8 }, // Minor third overtone
      { freq: 784, gain: 0.6, decay: 2.0 }, // Fifth-ish overtone
      { freq: 980, gain: 0.4, decay: 1.5 }, // High metallic ring
      { freq: 1320, gain: 0.3, decay: 1.0 }, // High bell strike crack
      { freq: 1760, gain: 0.2, decay: 0.6 }  // Pure high sizzle
    ];

    const bellOutputGain = ctx.createGain();
    bellOutputGain.gain.setValueAtTime(0.001, now);
    bellOutputGain.gain.exponentialRampToValueAtTime(0.6, now + 0.02); // Sharp attack
    bellOutputGain.gain.exponentialRampToValueAtTime(0.1, now + 0.8);  // Initial decay
    bellOutputGain.gain.exponentialRampToValueAtTime(0.001, now + 4.0); // Long tail resonance
    bellOutputGain.connect(ctx.destination);

    // Filter to sweeten the metallic sound
    const filter = ctx.createBiquadFilter();
    filter.type = "peaking";
    filter.frequency.setValueAtTime(1000, now);
    filter.Q.setValueAtTime(1.5, now);
    filter.gain.setValueAtTime(3, now);
    filter.connect(bellOutputGain);

    partials.forEach((p) => {
      // Direct oscillator for tone stability
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      // Mix of sine (pure) and triangle (warmth)
      osc.type = p.freq < 600 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(p.freq, now);
      
      // Fine-frequency modulation for beautiful chorus / beating effect
      // gives realistic "spinning" bronze bell vibe
      osc.frequency.linearRampToValueAtTime(p.freq - 3, now + pDecayCorrection(p.freq));

      oscGain.gain.setValueAtTime(0.001, now);
      oscGain.gain.exponentialRampToValueAtTime(p.gain * 0.5, now + 0.015);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + p.decay * 1.2);

      osc.connect(oscGain);
      oscGain.connect(filter);

      osc.start(now);
      osc.stop(now + p.decay * 2);
    });

    // Subtly add a white-noise-like click at startup for the clapper clank!
    const strikeNoise = ctx.createBufferSource();
    const bufferSize = ctx.sampleRate * 0.05; // 50ms strike noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    strikeNoise.buffer = buffer;
    
    const strikeFilter = ctx.createBiquadFilter();
    strikeFilter.type = "bandpass";
    strikeFilter.frequency.setValueAtTime(1200, now);
    strikeFilter.Q.setValueAtTime(4, now);

    const strikeGain = ctx.createGain();
    strikeGain.gain.setValueAtTime(0.12, now);
    strikeGain.gain.linearRampToValueAtTime(0.001, now + 0.04);

    strikeNoise.connect(strikeFilter);
    strikeFilter.connect(strikeGain);
    strikeGain.connect(bellOutputGain);

    strikeNoise.start(now);
    strikeNoise.stop(now + 0.05);

  } catch (e) {
    console.warn("Audio Context init/playback failed or bypassed: ", e);
  }
}

// Simple decay helper
function pDecayCorrection(f: number) {
  return f > 1000 ? 0.3 : 1.2;
}

/**
 * Plays a continuous, warm meditative Tanpura/Harmonium chord (C3 + G3 + C4 + E4) at extremely low volume.
 * Provides a serene background spiritual vibration.
 */
export function startSpiritualDrone() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (droneOscillators.length > 0) return; // Already running

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.05, now + 4.0); // Gentle 4 seconds fade-in
    masterGain.connect(ctx.destination);

    // Warm, soothing low-pass filter to remove harshness and create deep rumbling peace
    const lpFilter = ctx.createBiquadFilter();
    lpFilter.type = "lowpass";
    lpFilter.frequency.setValueAtTime(320, now);
    lpFilter.connect(masterGain);

    // Harmonium chord: Frequencies in C major / drone tones
    // C3 (130.81Hz), G3 (196.00Hz), C4 (261.63Hz), E4 (329.63Hz)
    const notes = [130.81, 196.00, 261.63, 329.63];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      // Low frequency modulation (LFO) for a warm, organic breathing effect like real bellows
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.2 + idx * 0.05, now); // ultra slow drift
      lfoGain.gain.setValueAtTime(2.0, now); // subtle pitch vibration
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      // Subtle volume drift
      gain.gain.setValueAtTime(idx === 0 ? 0.4 : 0.25, now);

      osc.connect(gain);
      gain.connect(lpFilter);

      lfo.start(now);
      osc.start(now);

      droneOscillators.push({ osc, gain });
    });

  } catch (e) {
    console.warn("Drone audio initiation failed: ", e);
  }
}

/**
 * Fade out and completely stop the drone oscillators.
 */
export function stopSpiritualDrone() {
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;

  try {
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5); // Smooth 1.5 seconds fade out

    setTimeout(() => {
      droneOscillators.forEach((d) => {
        try {
          d.osc.stop();
        } catch (_) {}
      });
      droneOscillators = [];
      masterGain = null;
    }, 1600);

  } catch (e) {
    console.warn("Drone stopping failed: ", e);
  }
}
