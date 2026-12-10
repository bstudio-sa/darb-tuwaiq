/*
  شاشة العالم: تظهر عند دخول منطقة مفتوحة من خريطة المملكة.
  اسم المنطقة، ومشهدها، ووصفها، وبطاقات مراحلها (مكتملة / مفتوحة / قادمة / مقفلة).
  البيانات من js/regions.js و js/worlds-data.js، والحالات من js/worlds.js — هذا الملف للواجهة فقط.
*/
window.SA = window.SA || {};

SA.World = (function () {
  'use strict';

  var el = {}, built = false, isOpen = false, worldId = null, app = null;

  var ICON = {
    lock: '<svg viewBox="0 0 8 9" aria-hidden="true"><rect x="2" y="0" width="4" height="1" fill="currentColor"/><rect x="1" y="1" width="1" height="3" fill="currentColor"/><rect x="6" y="1" width="1" height="3" fill="currentColor"/><rect x="0" y="4" width="8" height="5" fill="currentColor"/><rect x="3" y="5" width="2" height="2" fill="#24140c"/></svg>',
    check: '<svg viewBox="0 0 9 7" aria-hidden="true"><path fill="currentColor" d="M7 0h2v2H8v1H7v1H6v1H5v1H4v1H3V6H2V5H1V4H0V3h2v1h1v1h1V4h1V3h1V2h1z"/></svg>',
    medal: '<svg viewBox="0 0 9 11" aria-hidden="true"><path fill="#c62a3d" d="M2 0h2v3H3V2H2zM5 0h2v2H6v1H5z"/><path fill="#8b1a2a" d="M3 2h1v1H3zM5 2h1v1H5z"/><path fill="#7a4e26" d="M3 3h3v1h1v1h1v3H7v1H6v1H3V9H2V8H1V5h1V4h1z"/><path fill="#f2c76a" d="M3 4h3v1h1v3H6v1H3V8H2V5h1z"/><path fill="#fff1c4" d="M3 5h1v1H3z"/></svg>',
    star: '<svg viewBox="0 0 9 9" aria-hidden="true"><path fill="currentColor" d="M4 0h1v2h1v1h3v1H8v1H7v1h1v3H7V8H6V7H3v1H2v1H1V6h1V5H1V4H0V3h3V2h1z"/></svg>'
  };

  function build() {
    el.root = document.getElementById('worldScreen');
    ['worldBack', 'worldTitle', 'worldTag', 'worldCount', 'worldScene', 'worldDesc', 'worldBar', 'worldProgressText', 'worldStages', 'worldChars']
      .forEach(function (id) { el[id] = document.getElementById(id); });
    el.worldBack.addEventListener('click', function (e) { e.preventDefault(); back(); });
    // مطلق ونورة فوق المرحلة الحالية
    var cv = el.worldChars.querySelectorAll('canvas');
    ['boy', 'girl'].forEach(function (ch, i) {
      var rows = SA.Art.CHARACTERS[ch].idle, s = 2, c = cv[i].getContext('2d');
      cv[i].width = rows[0].length * s; cv[i].height = rows.length * s;
      rows.forEach(function (row, y) {
        for (var x = 0; x < row.length; x++) {
          if (row[x] === '.') continue;
          c.fillStyle = SA.Art.PAL[row[x]];
          c.fillRect(x * s, y * s, s, s);
        }
      });
    });
    built = true;
  }

  function stars(n) {
    var out = '';
    for (var i = 0; i < 3; i++) out += '<span class="st' + (i < n ? ' on' : '') + '">' + ICON.star + '</span>';
    return out;
  }

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function render() {
    var r = SA.Regions.list[worldId], data = SA.WorldsData[worldId];
    var ws = SA.Worlds.worldState(worldId), list = SA.Worlds.stagesOf(worldId);
    var cur = SA.Worlds.current();
    // هوية العالم: ألوان منطقته
    el.root.style.setProperty('--w-fill', r.map.fill);
    el.root.style.setProperty('--w-dark', r.map.dark);
    el.root.style.setProperty('--w-sky', r.thumb.sky[0]);
    el.worldTitle.textContent = r.name;
    el.worldTag.textContent = data.tagline || '';
    el.worldDesc.textContent = r.desc;
    SA.SceneArt.draw(el.worldScene, r.thumb);
    el.worldCount.innerHTML = ICON.star + '<span>' + ws.done + ' / ' + ws.total + '</span>';
    el.worldCount.setAttribute('aria-label', 'المراحل المكتملة: ' + ws.done + ' من ' + ws.total);
    el.worldBar.style.width = Math.round(ws.done / ws.total * 100) + '%';
    el.worldProgressText.textContent = ws.complete ? 'أكملت كل مراحل هذه المنطقة!' :
      'أكملت ' + ws.done + ' من ' + ws.total + ' مراحل' + (ws.playable < ws.total ? ' · ' + (ws.total - ws.playable) + ' قادمة قريبًا' : '');

    el.worldStages.innerHTML = '';
    var here = null;
    list.forEach(function (st, i) {
      var ss = SA.Worlds.stageState(st), d = st.data;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'stage-card is-' + ss.status;
      b.setAttribute('data-stage', st.id);
      b.style.setProperty('--i', i);
      var meta;
      if (ss.status === 'done') meta = '<span class="stars">' + stars(ss.stars) + '</span><span class="best">' + ss.best + '</span>';
      else if (ss.status === 'open') meta = '<span class="play">العب</span>' + (ss.best !== null ? '<span class="best">' + ss.best + '</span>' : '');
      else if (ss.status === 'soon') meta = '<span class="soon">قادمة</span>';
      else meta = '<span class="locked-txt">مقفلة</span>';
      b.innerHTML =
        '<span class="stage-frame"><canvas class="stage-thumb" aria-hidden="true"></canvas>' +
        '<span class="stage-num">' + st.n + '</span>' +
        (ss.status === 'done' ? '<span class="stage-badge ok">' + ICON.check + '</span>' : '') +
        (ss.badge ? '<span class="stage-medal" title="وسام المرحلة">' + ICON.medal + '</span>' : '') +
        (ss.status === 'soon' || ss.status === 'locked' ? '<span class="stage-badge lock">' + ICON.lock + '</span>' : '') +
        '</span>' +
        (data.dests && d.dest ? '<span class="stage-dest d-' + d.dest + '">' + data.dests[d.dest].name + '</span>' : '') + // الوجهة داخل العالم
        '<span class="stage-name">' + d.name + '</span>' +
        '<span class="stage-desc">' + d.desc + '</span>' +
        '<span class="stage-meta">' + meta + '</span>';
      var label = (data.dests && d.dest ? data.dests[d.dest].name + ': ' : '') + d.name + ' — ' + ({ done: 'مكتملة', open: 'مفتوحة', soon: 'قادمة قريبًا', locked: 'مقفلة' })[ss.status];
      if (ss.status === 'done') label += '، أعلى نتيجة ' + ss.best + (ss.bestTime ? '، أسرع وقت ' + fmtTime(ss.bestTime) : '') + (ss.badge ? '، معها الوسام' : '');
      b.setAttribute('aria-label', label);
      if (ss.status === 'soon' || ss.status === 'locked') b.setAttribute('aria-disabled', 'true');
      SA.SceneArt.draw(b.querySelector('canvas'), d.scene);
      b.addEventListener('click', function (e) { e.preventDefault(); choose(st.id); });
      el.worldStages.appendChild(b);
      if (cur && cur.id === st.id) here = b;
    });
    // الشخصيتان فوق المرحلة الحالية (أو أول مرحلة)
    var target = here || el.worldStages.firstChild;
    target.classList.add('here');
    target.querySelector('.stage-frame').appendChild(el.worldChars);
    el.worldChars.hidden = false;
  }

  function choose(stageId) {
    var st = SA.Worlds.stage(stageId), ss = SA.Worlds.stageState(st);
    var card = el.worldStages.querySelector('[data-stage="' + stageId + '"]');
    if (ss.status === 'open' || ss.status === 'done') {
      SA.Sound.play('coin');
      SA.Progress.setMapAt(worldId);
      card.classList.add('go');
      setTimeout(function () { close(true); app.start(st.levelId); }, 220);
      return true;
    }
    card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    SA.Sound.play('hurt');
    SA.UI.toast(ss.status === 'soon' ? '«' + st.data.name + '»: قادمة قريبًا' : ss.reason);
    return false;
  }

  function open(id, a) {
    app = a || app || SA.App;
    if (!built) build();
    worldId = id;
    isOpen = true;
    render();
    SA.UI.show('world');
    if (app.game) app.game.scene.pause('Game');
    el.root.classList.remove('enter'); void el.root.offsetWidth; el.root.classList.add('enter');
    el.worldStages.scrollLeft = 0; el.worldStages.scrollTop = 0;
    var here = el.worldStages.querySelector('.here');
    if (here) {
      if (here.scrollIntoView) here.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      try { if (!SA.UI.isTouch()) here.focus({ preventScroll: true }); } catch (e) { /* */ }
    }
  }

  function close(starting) {
    if (!isOpen) return;
    isOpen = false;
    if (!starting && app && app.game) app.game.scene.resume('Game');
  }

  // رجوع لخريطة المملكة (المنطقة نفسها مختارة)
  function back() {
    if (!isOpen) return;
    var id = worldId;
    close(true);
    SA.Map.open(app, id);
  }

  return {
    open: open,
    back: back,
    isOpen: function () { return isOpen; },
    current: function () { return worldId; },
    // Enter: يشغّل البطاقة المركّزة، أو المرحلة المفتوحة الحالية
    confirm: function () {
      if (!isOpen) return false;
      var f = document.activeElement;
      if (f && f.classList && f.classList.contains('stage-card')) { choose(f.getAttribute('data-stage')); return true; }
      var cur = SA.Worlds.current();
      if (cur && cur.worldId === worldId) choose(cur.id);
      return true;
    }
  };
})();
