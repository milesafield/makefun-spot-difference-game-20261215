'use strict';
/* WebAudio synthesized sound effects — no audio files, everything is oscillators. */
const SoundKit = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gainPeak, slideTo) {
    const ac = ensureContext();
    if (!ac || !enabled) return;
    const t0 = ac.currentTime + start;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.16, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  function noiseBurst(start, dur, gainPeak) {
    const ac = ensureContext();
    if (!ac || !enabled) return;
    const t0 = ac.currentTime + start;
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buffer = ac.createBuffer(1, len, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(gainPeak || 0.1, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(gain).connect(ac.destination);
    src.start(t0);
  }

  return {
    get enabled() { return enabled; },
    toggle() { enabled = !enabled; if (enabled) this.click(); return enabled; },
    unlock() { ensureContext(); },
    click() { tone(660, 0, 0.07, 'triangle', 0.1, 880); },
    found(combo) {
      const base = 620 + Math.min(combo || 0, 6) * 60;
      tone(base, 0, 0.14, 'sine', 0.2);
      tone(base * 1.335, 0.07, 0.16, 'sine', 0.2);
      tone(base * 2, 0.14, 0.22, 'triangle', 0.16);
      noiseBurst(0, 0.12, 0.05);
    },
    wrong() {
      tone(210, 0, 0.2, 'sawtooth', 0.07, 140);
      tone(155, 0.02, 0.22, 'square', 0.045, 110);
    },
    hint() {
      tone(1180, 0, 0.3, 'sine', 0.12, 1560);
      tone(1560, 0.12, 0.34, 'sine', 0.09, 1180);
    },
    clear() {
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
        tone(f, i * 0.11, 0.34, 'triangle', 0.18));
      noiseBurst(0.35, 0.4, 0.06);
    },
    start() {
      tone(440, 0, 0.12, 'triangle', 0.14);
      tone(660, 0.09, 0.16, 'triangle', 0.14);
    },
  };
})();
