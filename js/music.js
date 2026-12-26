/* ==========================================================
   Studio Sound — original generative music in Web Audio.
   Three tracks composed in code; nothing is sampled or licensed.
   Exposes window.StudioMusic and window.__audioLevel (0..1).
   ========================================================== */
(function () {
  'use strict';

  const TRACKS = [
    { title: 'Champagne Hours', bpm: 64 },
    { title: 'Karachi Rain', bpm: 78 },
    { title: 'Orbit', bpm: 112 },
  ];

  let ctx = null, master, comp, analyser, reverb, revSend, delay, delSend, noiseBuf;
  let bus = null;            // per-play gain node, faded out on stop
  let rain = null;           // continuous rain noise for track 2
  let timer = null, step = 0, nextTime = 0, startedAt = 0;
  let current = 0, playing = false, volume = 0.7;
  // Phones: small speakers, slower CPUs, iOS silent switch.
  const MOBILE = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const LOOKAHEAD = MOBILE ? 0.4 : 0.15;   // seconds of notes queued ahead, so a busy phone doesn't stutter
  const BASS_UP = 0;                        // keep the bass where it was written (moving it up sounded boxy)
  const IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let silentEl = null, levelOn = false, starting = false;
  const listeners = new Set();
  window.__audioLevel = 0;

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const rnd = (a) => a[(Math.random() * a.length) | 0];

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { ctx = new AC(); }
    // iOS: play as media, not as a ringtone, so the silent switch doesn't mute it
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ctx.addEventListener && ctx.addEventListener('statechange', () => { if (playing && ctx.state !== 'running') ctx.resume().catch(() => {}); });
    master = ctx.createGain(); master.gain.value = volume;
    const air = ctx.createBiquadFilter(); air.type = 'lowpass'; air.frequency.value = 7500; air.Q.value = 0.5; // soften hiss and fizz
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 18; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
    analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.82;
    if (MOBILE) {
      // cut the sub-bass a phone speaker can't play (it only causes distortion and pumping)
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 55; hp.Q.value = 0.5;
      master.connect(hp); hp.connect(air);
    } else master.connect(air);
    air.connect(comp); comp.connect(analyser); analyser.connect(ctx.destination);

    // reverb: generated impulse, long and soft
    reverb = ctx.createConvolver();
    const len = ctx.sampleRate * (MOBILE ? 1.8 : 3.2), ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    reverb.buffer = ir;
    revSend = ctx.createGain(); revSend.gain.value = 0.9;
    revSend.connect(reverb); reverb.connect(master);

    // tape-ish delay
    delay = ctx.createDelay(2); const fb = ctx.createGain(), dlp = ctx.createBiquadFilter();
    dlp.type = 'lowpass'; dlp.frequency.value = 2600; fb.gain.value = 0.38;
    delSend = ctx.createGain(); delSend.gain.value = 0.5;
    delSend.connect(delay); delay.connect(dlp); dlp.connect(fb); fb.connect(delay); dlp.connect(master); dlp.connect(revSend);

    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  }

  /* ---------------- instruments ---------------- */
  function out(node, dry, rev, del) {
    if (dry) { const g = ctx.createGain(); g.gain.value = dry; node.connect(g); g.connect(bus); }
    if (rev) { const g = ctx.createGain(); g.gain.value = rev; node.connect(g); g.connect(revSend); }
    if (del) { const g = ctx.createGain(); g.gain.value = del; node.connect(g); g.connect(delSend); }
  }
  function env(g, t, a, peak, d, sustain, rel, end) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.setTargetAtTime(sustain, t + a, d);
    g.gain.setTargetAtTime(0.0001, end, rel);
  }

  function pad(t, notes, dur, vol) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(1500, t + dur * 0.5); lp.frequency.linearRampToValueAtTime(700, t + dur);
    const g = ctx.createGain(); env(g, t, 1.6, vol, 1, vol * 0.85, 1.2, t + dur);
    lp.connect(g); out(g, 0.7, 0.8);
    notes.forEach((m) => {
      [-7, 7].forEach((det) => {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = det;
        const og = ctx.createGain(); og.gain.value = 0.11 / notes.length;
        o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 5);
      });
    });
  }
  function bell(t, m, vol) {
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    [[1, 1], [2.76, 0.3], [5.4, 0.08]].forEach(([r, a]) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m) * r;
      const og = ctx.createGain(); og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 3.4);
    });
    out(g, 0.5, 0.9, 0.35);
  }
  function keys(t, notes, dur, vol) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1900;
    const g = ctx.createGain(); env(g, t, 0.012, vol, 0.35, vol * 0.35, 0.35, t + dur);
    // gentle tremolo
    const trem = ctx.createGain(), lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    lfo.frequency.value = 3.2; lfoG.gain.value = 0.035; lfo.connect(lfoG); lfoG.connect(trem.gain); trem.gain.value = 0.97;
    lp.connect(trem); trem.connect(g); out(g, 0.85, 0.45);
    lfo.start(t); lfo.stop(t + dur + 2);
    notes.forEach((m, i) => {
      const tt = t + i * 0.012; // slight strum
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m);
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = mtof(m + 12);
      const og = ctx.createGain(); og.gain.value = 0.32 / notes.length; const og2 = ctx.createGain(); og2.gain.value = 0.1 / notes.length;
      o.connect(og); o2.connect(og2); og.connect(lp); og2.connect(lp);
      o.start(tt); o2.start(tt); o.stop(t + dur + 2); o2.stop(t + dur + 2);
    });
  }
  function kick(t, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(MOBILE ? 150 : 130, t); o.frequency.exponentialRampToValueAtTime(MOBILE ? 58 : 42, t + 0.16);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    o.connect(g); out(g, 1); o.start(t); o.stop(t + 0.45);
  }
  function noiseHit(t, type, freq, q, vol, dec, rev) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    s.connect(f); f.connect(g); out(g, 1, rev || 0); s.start(t, Math.random()); s.stop(t + dec + 0.05);
  }
  const snare = (t, v) => { noiseHit(t, 'bandpass', 1700, 1, v * 0.7, 0.16, 0.25); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 190; g.gain.setValueAtTime(v * 0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g); out(g, 1); o.start(t); o.stop(t + 0.1); };
  const hat = (t, v, open) => noiseHit(t, 'bandpass', 6000, 0.9, v * 0.45, open ? 0.16 : 0.035);
  function bass(t, m, dur, vol) {
    m += BASS_UP;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m);
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = mtof(m);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    const g = ctx.createGain(); env(g, t, 0.01, vol, 0.2, vol * 0.7, 0.08, t + dur);
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    o.connect(g); o2.connect(g2); g2.connect(lp); lp.connect(g); out(g, 1);
    o.start(t); o2.start(t); o.stop(t + dur + 0.6); o2.stop(t + dur + 0.6);
  }
  function arp(t, m, vol) {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1;
    lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.18);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    o.connect(lp); lp.connect(g); out(g, 0.7, 0.3, 0.45); o.start(t); o.stop(t + 0.26);
  }
  function startRain(t) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.018, t + 2.5);
    s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(bus); s.start(t);
    rain = s;
  }

  /* ---------------- compositions ---------------- */
  const SEQ = [
    // 0 — Champagne Hours: slow pads in D, glassy bells, a soft heartbeat
    function (t, s, sp) {
      const chords = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 64], [43, 50, 54, 59, 61], [45, 52, 57, 62, 66]];
      const bar = Math.floor(s / 16), pos = s % 32;
      const ch = chords[Math.floor(bar / 2) % 4];
      if (pos === 0) { pad(t, ch, sp * 32, 0.5); bass(t, ch[0] - 12, sp * 30, 0.22); }
      if (s % 16 === 0) kick(t, 0.18);
      if (s % 16 === 8) kick(t, 0.09);
      const scale = [74, 76, 78, 81, 83, 86];
      if (pos === 0 || (s % 2 === 0 && Math.random() < 0.16)) bell(t, rnd(scale), 0.09 + Math.random() * 0.05);
    },
    // 1 — Lahore Rain: lo-fi keys in C, lazy swing, rain on the window
    function (t, s, sp) {
      const prog = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60, 64], [48, 52, 55, 59]];
      const bar = Math.floor(s / 16) % 4, p = s % 16, ch = prog[bar];
      const sw = (p % 2 === 1) ? sp * 0.22 : 0; const tt = t + sw;
      if (p === 0) keys(tt, ch, sp * 9, 0.42);
      if (p === 10) keys(tt, ch.slice(1), sp * 5, 0.22);
      if (p === 0 || p === 7 || p === 10) kick(tt, p === 0 ? 0.75 : 0.5);
      if (p === 4 || p === 12) snare(tt, 0.32);
      if (p % 2 === 0) hat(tt, p % 4 === 2 ? 0.07 : 0.045, p === 14);
      if (p === 0) bass(tt, ch[0] - 12, sp * 6, 0.5);
      if (p === 10) bass(tt, ch[0] - 12 + (bar === 2 ? 3 : 0), sp * 4, 0.42);
      if (p === 6 && Math.random() < 0.5) bell(tt, rnd([72, 74, 76, 79, 81]), 0.05);
    },
    // 2 — Orbit: pulsing arpeggios in A minor, four on the floor
    function (t, s, sp) {
      const prog = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]];
      const bar = Math.floor(s / 16) % 4, p = s % 16, ch = prog[bar];
      const pat = [0, 1, 2, 3, 2, 1, 0, 2, 1, 3, 2, 3, 1, 2, 0, 3];
      const oct = (Math.floor(s / 64) % 2) ? 12 : 0;
      arp(t, ch[pat[p]] + 12 + (p > 11 ? oct : 0), 0.11);
      if (p % 4 === 0) kick(t, 0.85);
      if (p === 4 || p === 12) snare(t, 0.22);
      if (p % 4 === 2) hat(t, 0.08, p === 14);
      if (p % 2 === 0) bass(t, ch[0] - 24, sp * 1.6, p % 4 === 0 ? 0.25 : 0.45);
      if (p === 0 && bar % 2 === 0) pad(t, ch.map((m) => m - 12), sp * 32, 0.26);
    },
  ];

  function schedule() {
    const sp = 60 / TRACKS[current].bpm / 4;
    if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05; // the page stalled: skip ahead instead of firing late notes
    while (nextTime < ctx.currentTime + LOOKAHEAD) {
      SEQ[current](nextTime, step, sp);
      nextTime += sp; step++;
    }
  }

  function tickLevel() {
    if (levelOn) return; levelOn = true;
    const td = new Uint8Array(analyser.fftSize);
    let lvl = 0;
    (function loop() {
      if (!playing && lvl < 0.002) { window.__audioLevel = 0; levelOn = false; return; }
      analyser.getByteTimeDomainData(td);
      let sum = 0; for (let i = 0; i < td.length; i += 2) { const v = (td[i] - 128) / 128; sum += v * v; }
      const rms = Math.sqrt(sum / (td.length / 2));
      const target = playing ? Math.min(1, rms * 3.2) : 0;
      lvl += (target - lvl) * (target > lvl ? 0.35 : 0.08);
      window.__audioLevel = lvl;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- transport ---------------- */
  function stopBus() {
    if (timer) { clearInterval(timer); timer = null; }
    if (bus) {
      const old = bus, t = ctx.currentTime;
      old.gain.cancelScheduledValues(t); old.gain.setValueAtTime(old.gain.value, t); old.gain.linearRampToValueAtTime(0, t + 0.6);
      setTimeout(() => old.disconnect(), 1200);
      bus = null;
    }
    if (rain) { try { rain.stop(ctx.currentTime + 0.7); } catch (e) {} rain = null; }
  }
  function start() {
    stopBus();
    bus = ctx.createGain(); bus.gain.value = 1; bus.connect(master);
    step = 0; nextTime = ctx.currentTime + 0.08; startedAt = ctx.currentTime;
    if (current === 1) startRain(nextTime);
    schedule(); timer = setInterval(schedule, 25);
  }
  function emit() { listeners.forEach((fn) => fn({ playing, current, title: TRACKS[current].title })); }

  // iOS without audioSession: a silent looping <audio> switches the page to media playback
  function unlockMedia() {
    if (!IOS || navigator.audioSession || silentEl) return; // Android doesn't need this (it would only show a media notification)
    try {
      silentEl = document.createElement('audio');
      silentEl.setAttribute('x-webkit-airplay', 'deny'); silentEl.preload = 'auto'; silentEl.loop = true; silentEl.volume = 0.01;
      silentEl.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
      const p = silentEl.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  }
  function resumeCtx() {
    if (!ctx || ctx.state === 'running') return Promise.resolve();
    // iOS can leave resume() hanging: don't wait for it forever
    return Promise.race([ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
  }

  const api = {
    tracks: TRACKS,
    get playing() { return playing; },
    get current() { return current; },
    get analyser() { return analyser; },
    elapsed() { return playing && ctx ? ctx.currentTime - startedAt : 0; },
    async play(i, opts) {
      if (starting) return false;
      starting = true;
      try {
      init(); unlockMedia();
      await resumeCtx();
      if (opts && opts.auto && ctx.state !== 'running') return false;
      if (typeof i === 'number') current = (i + TRACKS.length) % TRACKS.length;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      if (opts && opts.fade) { master.gain.setValueAtTime(0.0001, t); master.gain.linearRampToValueAtTime(volume, t + opts.fade); }
      else master.gain.setValueAtTime(volume, t);
      playing = true; start(); tickLevel(); emit();
      return true;
      } finally { starting = false; }
    },
    pause() { if (!ctx) return; playing = false; stopBus(); if (silentEl) silentEl.pause(); try { localStorage.setItem('ft-sound', 'off'); } catch (e) {} emit(); },
    toggle() { return playing ? api.pause() : api.play(); },
    next() { return api.play(current + 1); },
    prev() { return api.play(current - 1); },
    select(i) { if (playing) return api.play(i); current = i; emit(); },
    setVolume(v) { volume = v; if (master) master.gain.setTargetAtTime(v, ctx.currentTime, 0.05); },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
  // Music is opt-in: it only plays when the visitor taps the sound button or the player.
  // (Auto-starting on the first tap anywhere felt intrusive.)
  let autoArmed = false;
  try { if (localStorage.getItem('ft-sound') === 'off') autoArmed = false; } catch (e) {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) autoArmed = false;
  const SKIP = '#soundPill, #player, .tracks, #vol';
  function firstTouch(e) {
    if (!autoArmed) return disarm();
    if (e.target && e.target.closest && e.target.closest(SKIP)) return disarm();
    if (e.type === 'keydown' && (e.metaKey || e.ctrlKey || e.altKey)) return;
    if (playing || starting) return;
    // A scroll that ends on the page isn't allowed to start sound; keep listening
    // until a real tap actually gets the audio running.
    api.play(0, { fade: 3, auto: true }).then((ok) => { if (ok) disarm(); });
  }
  function disarm() {
    autoArmed = false;
    ['click', 'keydown', 'touchend'].forEach((ev) => removeEventListener(ev, firstTouch, true));
  }
  ['click', 'keydown', 'touchend'].forEach((ev) => addEventListener(ev, firstTouch, true));
  // If the phone paused audio (call, alarm, locking), any tap brings it back.
  ['touchend', 'click'].forEach((ev) => addEventListener(ev, () => { if (playing && ctx && ctx.state !== 'running') resumeCtx(); }, true));

  let hiddenPause = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) { hiddenPause = true; playing = false; stopBus(); emit(); }
    else if (!document.hidden && hiddenPause) { hiddenPause = false; api.play(current, { fade: 1.5 }); }
  });
  window.StudioMusic = api;
})();
