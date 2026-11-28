/*
  موسيقى العوالم: مولّدة بالكود (Web Audio) بدون ملفات، فتعمل بدون إنترنت ولا تثقّل الجوال.
  ------------------------------------------------------------
  كل عالم يسجّل «أغنية» بوصف موسيقي بسيط: SA.Music.song('tuwaiq', {...})
    bpm        السرعة
    root       النغمة الأساسية (Hz)
    scale      درجات المقام بأنصاف النغمات من الأساس
    bars       طول الدورة بالمازورات (تتكرر مع تنويع)
    chords     درجة القرار لكل مازورة (من scale)
    drone      { vol, type }        قرار هادئ مستمر
    lead       { vol, type, decay, density, octave, seed }  لحن متولد من المقام (نقر مثل العود)
    drum       { vol, pattern: 'D..T..T.' }   إيقاع: D دُم، T تك، . سكون (8 نبضات للمازورة)
  الإعدادات: تشغيل/إيقاف ومستوى الصوت (تُحفظ على الجهاز)، وكتم الصوت العام يكتمها أيضًا.
*/
window.SA = window.SA || {};

SA.Music = (function () {
  'use strict';

  var songs = {};
  var ON_KEY = 'sa_music_on', VOL_KEY = 'sa_music_vol';
  var MAX = 0.22;                 // أعلى مستوى فعلي (الموسيقى أخفض من المؤثرات)
  var ctx = null, out = null, current = null, wanted = null;
  var timer = null, nextTime = 0, step = 0, rnd = null;
  var noiseBuf = null;

  function enabled() { return SA.Store.get(ON_KEY) !== '0'; }
  function volume() { var v = parseInt(SA.Store.get(VOL_KEY), 10); return isNaN(v) ? 60 : Math.max(0, Math.min(100, v)); }
  function level() { return (SA.Sound.isMuted() || !enabled()) ? 0 : MAX * volume() / 100; }

  function seeded(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function setup() {
    if (ctx) return ctx;
    ctx = SA.Sound.context();
    if (!ctx) return null;
    out = ctx.createGain();
    out.gain.value = 0;
    // تنعيم بسيط حتى تبقى هادئة وخلفية
    var lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 2600;
    out.connect(lp); lp.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function hz(song, degree, octave) {
    var sc = song.scale, n = sc.length;
    var o = Math.floor(degree / n), k = ((degree % n) + n) % n;
    return song.root * Math.pow(2, (sc[k] + 12 * (o + (octave || 0))) / 12);
  }

  function note(freq, t, dur, vol, type, attack) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + (attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function hit(t, kind, vol) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = 'bandpass';
    f.frequency.value = kind === 'D' ? 140 : 900;
    f.Q.value = kind === 'D' ? 1.2 : 2.5;
    g.gain.setValueAtTime(vol * (kind === 'D' ? 1.6 : 0.8), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'D' ? 0.22 : 0.08));
    s.connect(f); f.connect(g); g.connect(out);
    s.start(t); s.stop(t + 0.25);
    if (kind === 'D') note(70, t, 0.25, vol * 1.4, 'sine', 0.005); // جسم الدُّم
  }

  // جدولة نبضة واحدة (ثُمن مازورة)
  function schedule(song, t) {
    var beat = 60 / song.bpm / 2;              // 8 نبضات في المازورة
    var bar = Math.floor(step / 8) % song.bars, b = step % 8;
    var chord = song.chords[bar % song.chords.length];
    if (b === 0 && song.drone) {
      note(hz(song, chord, -2), t, beat * 8.4, song.drone.vol, song.drone.type || 'sine', 0.6);
      note(hz(song, chord + 4, -2), t, beat * 8.4, song.drone.vol * 0.5, song.drone.type || 'sine', 0.6);
    }
    if (song.drum && song.drum.pattern[b] !== '.') hit(t, song.drum.pattern[b], song.drum.vol);
    var L = song.lead;
    if (L && rnd() < L.density[b]) {
      // لحن يتحرك خطوة خطوة على المقام حول درجة القرار
      song._deg = Math.max(-2, Math.min(9, (song._deg || chord) + Math.round((rnd() - 0.5) * 3)));
      if (b === 0) song._deg = chord + (rnd() < 0.5 ? 0 : 2);
      note(hz(song, song._deg, L.octave || 0), t, L.decay, L.vol, L.type || 'triangle', 0.004);
      if (L.echo) note(hz(song, song._deg, L.octave || 0), t + beat * 1.5, L.decay * 0.8, L.vol * L.echo, L.type || 'triangle', 0.004);
    }
    step++;
  }

  function tick() {
    if (!current || !ctx) return;
    var beat = 60 / current.bpm / 2;
    while (nextTime < ctx.currentTime + 0.35) {
      schedule(current, nextTime);
      nextTime += beat;
    }
  }

  function startSong(id) {
    var song = songs[id];
    if (!song || !setup()) return;
    current = song;
    rnd = seeded(song.lead && song.lead.seed || 7);
    song._deg = 0;
    step = 0;
    nextTime = ctx.currentTime + 0.08;
    out.gain.cancelScheduledValues(ctx.currentTime);
    out.gain.setValueAtTime(out.gain.value, ctx.currentTime);
    out.gain.linearRampToValueAtTime(level(), ctx.currentTime + 1.2);
    clearInterval(timer);
    timer = setInterval(tick, 120);
    tick();
  }

  function stopSong() {
    if (!current) return;
    current = null;
    clearInterval(timer); timer = null;
    if (ctx && out) {
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setValueAtTime(out.gain.value, ctx.currentTime);
      out.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
    }
  }

  return {
    song: function (id, def) { songs[id] = def; },
    has: function (id) { return !!songs[id]; },
    // ما يجب أن يعمل الآن (null = صمت). يُستدعى من اللعبة؛ لا يعيد التشغيل إذا لم يتغير شيء
    want: function (id) {
      id = id && songs[id] && level() > 0 ? id : null;
      if (id === wanted && (!id || current)) return;
      wanted = id;
      if (!id) stopSong();
      else startSong(id);
    },
    playing: function () { return current ? Object.keys(songs).filter(function (k) { return songs[k] === current; })[0] : null; },
    // بعد تغيير الكتم أو المستوى
    sync: function () {
      if (!ctx || !out) return;
      var v = level();
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setValueAtTime(out.gain.value, ctx.currentTime);
      out.gain.linearRampToValueAtTime(current ? v : 0, ctx.currentTime + 0.25);
      if (v === 0 && current) { var w = wanted; stopSong(); wanted = w; }
    },
    enabled: enabled,
    volume: volume,
    setEnabled: function (on) { SA.Store.set(ON_KEY, on ? '1' : '0'); var w = wanted; wanted = null; if (on && w) this.want(w); else this.sync(); if (!on) stopSong(); },
    setVolume: function (v) { SA.Store.set(VOL_KEY, String(Math.round(v))); this.sync(); }
  };
})();
