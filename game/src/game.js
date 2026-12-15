'use strict';
/* 雙畫偵探社 — game state, input, HUD, scoring, hints and screen flow.
   Scenes are painted by scenes-a.js / scenes-b.js from levels.js data;
   this file owns everything interactive. */
const Game = (() => {
  const $ = (id) => document.getElementById(id);
  const screens = { menu: $('screen-menu'), play: $('screen-play'), clear: $('screen-clear') };
  const boards = { left: $('board-left'), right: $('board-right') };
  const SAVE_KEY = 'twin-picture-detectives-v1';

  let save = loadSave();
  let levelIndex = 0;
  let found = new Set();
  let mistakes = 0;
  let hintsLeft = 3;
  let hintsUsed = 0;
  let score = 0;
  let combo = 0;
  let startedAt = 0;
  let penaltySeconds = 0;
  let timerId = null;
  let hintTarget = null;      // {diff, until}
  let wrongMark = null;       // {side, x, y, until}
  let popMarks = new Map();   // diff id -> timestamp found
  let rafId = null;
  let playing = false;

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* private mode: play without saving */ }
    return { unlocked: 1, stars: {}, best: {} };
  }

  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ }
  }

  function show(name) {
    for (const key of Object.keys(screens)) {
      screens[key].classList.toggle('hidden', key !== name);
    }
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function elapsed() {
    return (Date.now() - startedAt) / 1000 + penaltySeconds;
  }

  /* ---------------- menu ---------------- */
  function renderMenu() {
    const grid = $('level-grid');
    grid.innerHTML = '';
    let totalStars = 0;
    Levels.forEach((level, i) => {
      const locked = i >= save.unlocked;
      const stars = save.stars[level.id] || 0;
      totalStars += stars;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'level-card' + (locked ? ' locked' : '');
      const thumb = document.createElement('canvas');
      thumb.width = 320;
      thumb.height = 240;
      const tctx = thumb.getContext('2d');
      tctx.scale(0.5, 0.5);
      level.paint(tctx, new Set());
      if (locked) {
        tctx.fillStyle = 'rgba(43,33,24,0.45)';
        tctx.fillRect(0, 0, 640, 480);
        Paint.text(tctx, '未解鎖', 320, 240, 44, '#fff6e0');
      }
      card.appendChild(thumb);
      const meta = document.createElement('div');
      meta.innerHTML =
        '<div class="lv-no">CASE ' + (i + 1) + ' · ' + level.en.toUpperCase() + '</div>' +
        '<div class="lv-name">' + level.name + '</div>' +
        '<div class="lv-meta">' + level.intro + '<br>差異 ' + level.diffs.length +
        ' 處' + (save.best[level.id] ? ' · 最佳 ' + save.best[level.id] + ' 分' : '') + '</div>' +
        '<div class="lv-stars">' + '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars) + '</div>';
      card.appendChild(meta);
      card.addEventListener('click', () => {
        SoundKit.unlock();
        if (locked) { toastMenu('先完成前一關才能解鎖這一關'); SoundKit.wrong(); return; }
        SoundKit.start();
        startLevel(i);
      });
      grid.appendChild(card);
    });
    $('menu-stats').textContent =
      '已收集星星 ' + totalStars + ' / ' + Levels.length * 3 +
      ' · 已解鎖 ' + Math.min(save.unlocked, Levels.length) + ' / ' + Levels.length + ' 關';
    show('menu');
  }

  function toastMenu(msg) {
    $('menu-foot').textContent = msg;
  }

  /* ---------------- play ---------------- */
  function startLevel(i) {
    levelIndex = i;
    found = new Set();
    mistakes = 0;
    hintsLeft = 3;
    hintsUsed = 0;
    score = 0;
    combo = 0;
    penaltySeconds = 0;
    hintTarget = null;
    wrongMark = null;
    popMarks = new Map();
    startedAt = Date.now();
    playing = true;
    const level = Levels[i];
    $('hud-level-name').textContent = '第 ' + (i + 1) + ' 關 · CASE ' + (i + 1);
    $('hud-level-sub').textContent = level.name;
    buildDots();
    show('play');
    setToast('找出 ' + level.diffs.length + ' 處不同，點擊任一幅圖標記', false);
    updateHud();
    drawBoards();
    clearInterval(timerId);
    timerId = setInterval(() => { if (playing) $('hud-time').textContent = fmtTime(elapsed()); }, 250);
  }

  function buildDots() {
    const wrap = $('hud-dots');
    wrap.innerHTML = '';
    Levels[levelIndex].diffs.forEach(() => {
      const dot = document.createElement('span');
      dot.className = 'dot';
      wrap.appendChild(dot);
    });
  }

  function updateHud() {
    const level = Levels[levelIndex];
    const left = level.diffs.length - found.size;
    $('hud-remaining').textContent = left;
    $('hud-found').textContent = '已找到 ' + found.size + ' / ' + level.diffs.length;
    $('hud-score').textContent = score;
    $('hud-miss').textContent = mistakes;
    $('hud-time').textContent = fmtTime(elapsed());
    $('hint-count').textContent = '×' + hintsLeft;
    $('btn-hint').disabled = hintsLeft <= 0 || left === 0;
    [...$('hud-dots').children].forEach((dot, i) => {
      dot.classList.toggle('found', i < found.size);
    });
  }

  function setToast(msg, bad) {
    const toast = $('toast');
    toast.textContent = msg;
    toast.classList.toggle('bad', !!bad);
  }

  /* ---------------- drawing ---------------- */
  function drawMarker(c, diff, now) {
    const popped = popMarks.get(diff.id);
    let scale = 1;
    if (popped && now - popped < 380) {
      const t = (now - popped) / 380;
      scale = 1.65 - 0.65 * (1 - Math.pow(1 - t, 3));
    }
    const r = Math.max(26, diff.r * 0.78) * scale;
    c.save();
    c.lineWidth = 7;
    c.strokeStyle = 'rgba(255,248,234,0.95)';
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 4.5;
    c.strokeStyle = '#d94f30';
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, Math.PI * 2); c.stroke();
    // check badge at the ring's shoulder
    const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
    Paint.circle(c, bx, by, 12, '#1f7a6d');
    c.strokeStyle = '#fff8ea';
    c.lineWidth = 3.4;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(bx - 5.5, by);
    c.lineTo(bx - 1.5, by + 4.5);
    c.lineTo(bx + 6, by - 4.5);
    c.stroke();
    c.restore();
  }

  function drawHintPulse(c, diff, now) {
    const t = (now % 900) / 900;
    const r = 20 + t * 34;
    c.save();
    c.globalAlpha = 1 - t;
    c.lineWidth = 5;
    c.strokeStyle = '#e9a13b';
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, Math.PI * 2); c.stroke();
    c.globalAlpha = 0.9;
    c.lineWidth = 3.5;
    c.setLineDash([8, 7]);
    c.beginPath(); c.arc(diff.x, diff.y, Math.max(28, diff.r * 0.8), 0, Math.PI * 2); c.stroke();
    c.restore();
  }

  function drawWrong(c, mark, now) {
    const remain = mark.until - now;
    if (remain <= 0) return;
    c.save();
    c.globalAlpha = Math.min(1, remain / 350);
    c.strokeStyle = '#d94f30';
    c.lineWidth = 6;
    c.lineCap = 'round';
    const s = 15;
    c.beginPath();
    c.moveTo(mark.x - s, mark.y - s); c.lineTo(mark.x + s, mark.y + s);
    c.moveTo(mark.x + s, mark.y - s); c.lineTo(mark.x - s, mark.y + s);
    c.stroke();
    c.restore();
  }

  function drawBoards() {
    const level = Levels[levelIndex];
    const now = performance.now();
    const allIds = new Set(level.diffs.map((d) => d.id));
    const jobs = [
      [boards.left, new Set()],
      [boards.right, allIds],
    ];
    for (const [canvas, ids] of jobs) {
      const c = canvas.getContext('2d');
      c.clearRect(0, 0, 640, 480);
      level.paint(c, ids);
      for (const diff of level.diffs) {
        if (found.has(diff.id)) drawMarker(c, diff, now);
      }
      if (hintTarget && now < hintTarget.until && !found.has(hintTarget.diff.id)) {
        drawHintPulse(c, hintTarget.diff, now);
      }
    }
    if (wrongMark) {
      drawWrong(boards[wrongMark.side].getContext('2d'), wrongMark, now);
    }
  }

  function animate() {
    drawBoards();
    const now = performance.now();
    const busy =
      (hintTarget && now < hintTarget.until) ||
      (wrongMark && now < wrongMark.until) ||
      [...popMarks.values()].some((t) => now - t < 400);
    rafId = busy ? requestAnimationFrame(animate) : null;
    if (!busy) drawBoards();
  }

  function kickAnimation() {
    if (!rafId) rafId = requestAnimationFrame(animate);
  }

  /* ---------------- input ---------------- */
  function boardPoint(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 640,
      y: ((event.clientY - rect.top) / rect.height) * 480,
    };
  }

  function onBoardClick(side, event) {
    if (!playing) return;
    SoundKit.unlock();
    const level = Levels[levelIndex];
    const p = boardPoint(boards[side], event);
    let best = null;
    let bestDist = Infinity;
    for (const diff of level.diffs) {
      if (found.has(diff.id)) continue;
      const dist = Math.hypot(p.x - diff.x, p.y - diff.y);
      if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
    }
    if (best) {
      found.add(best.id);
      popMarks.set(best.id, performance.now());
      combo += 1;
      const gained = 100 + (combo - 1) * 15;
      score += gained;
      if (hintTarget && hintTarget.diff.id === best.id) hintTarget = null;
      SoundKit.found(combo);
      const left = level.diffs.length - found.size;
      setToast(left > 0
        ? '找到了：' + best.label + '！+' + gained + ' 分，還剩 ' + left + ' 處'
        : '最後一處也找到了：' + best.label + '！', false);
      updateHud();
      kickAnimation();
      if (left === 0) setTimeout(finishLevel, 900);
    } else {
      mistakes += 1;
      combo = 0;
      score = Math.max(0, score - 25);
      penaltySeconds += 3;
      wrongMark = { side, x: p.x, y: p.y, until: performance.now() + 650 };
      SoundKit.wrong();
      setToast('這裡兩邊一樣喔，扣 25 分、加時 3 秒', true);
      const wrap = boards[side].parentElement;
      wrap.classList.remove('shake');
      void wrap.offsetWidth;
      wrap.classList.add('shake');
      updateHud();
      kickAnimation();
    }
  }

  function useHint() {
    if (!playing || hintsLeft <= 0) return;
    const level = Levels[levelIndex];
    const remaining = level.diffs.filter((d) => !found.has(d.id));
    if (!remaining.length) return;
    hintsLeft -= 1;
    hintsUsed += 1;
    score = Math.max(0, score - 50);
    hintTarget = {
      diff: remaining[Math.floor(Math.random() * remaining.length)],
      until: performance.now() + 2600,
    };
    SoundKit.hint();
    setToast('提示：盯著金色圈圈看，扣 50 分', false);
    updateHud();
    kickAnimation();
  }

  /* ---------------- clear ---------------- */
  function finishLevel() {
    if (!playing) return;
    playing = false;
    clearInterval(timerId);
    const level = Levels[levelIndex];
    const time = elapsed();
    const timeBonus = Math.max(0, Math.round((level.par * 1.6 - time) * 2));
    const total = score + timeBonus;
    let stars = 1;
    if (mistakes <= 4 && time <= level.par * 2) stars = 2;
    if (mistakes <= 1 && hintsUsed === 0 && time <= level.par * 1.25) stars = 3;
    save.stars[level.id] = Math.max(save.stars[level.id] || 0, stars);
    save.best[level.id] = Math.max(save.best[level.id] || 0, total);
    save.unlocked = Math.max(save.unlocked, Math.min(Levels.length, levelIndex + 2));
    persist();
    SoundKit.clear();
    $('clear-title').textContent = level.name + ' · 全部找到了！';
    $('clear-stars').innerHTML =
      '★'.repeat(stars) + '<span class="off">' + '★'.repeat(3 - stars) + '</span>';
    $('clear-rows').innerHTML = [
      ['用時', fmtTime(time) + '（含加時 ' + penaltySeconds + ' 秒）'],
      ['找到差異', level.diffs.length + ' / ' + level.diffs.length],
      ['失誤', mistakes + ' 次'],
      ['使用提示', hintsUsed + ' 次'],
      ['時間獎勵', '+' + timeBonus + ' 分'],
      ['本關總分', total + ' 分'],
    ].map(([k, v]) => '<div class="clear-row"><span>' + k + '</span><b>' + v + '</b></div>').join('');
    $('clear-diff-list').innerHTML =
      '本關破綻清單<br>' + level.diffs.map((d) => '<span class="chip">' + d.label + '</span>').join('');
    const isLast = levelIndex >= Levels.length - 1;
    $('btn-next').textContent = isLast ? '回到選關（全破！）' : '下一關：' + Levels[levelIndex + 1].name;
    show('clear');
  }

  /* ---------------- wiring ---------------- */
  boards.left.addEventListener('click', (e) => onBoardClick('left', e));
  boards.right.addEventListener('click', (e) => onBoardClick('right', e));
  $('btn-hint').addEventListener('click', useHint);
  $('btn-restart').addEventListener('click', () => { SoundKit.click(); startLevel(levelIndex); });
  $('btn-menu').addEventListener('click', () => {
    SoundKit.click();
    playing = false;
    clearInterval(timerId);
    renderMenu();
  });
  $('btn-sound').addEventListener('click', (e) => {
    const on = SoundKit.toggle();
    e.currentTarget.textContent = '音效：' + (on ? '開' : '關');
  });
  $('btn-next').addEventListener('click', () => {
    SoundKit.click();
    if (levelIndex >= Levels.length - 1) renderMenu();
    else startLevel(levelIndex + 1);
  });
  $('btn-replay').addEventListener('click', () => { SoundKit.click(); startLevel(levelIndex); });
  $('btn-clear-menu').addEventListener('click', () => { SoundKit.click(); renderMenu(); });
  document.addEventListener('keydown', (e) => {
    if (screens.play.classList.contains('hidden')) return;
    if (e.key === 'h' || e.key === 'H') useHint();
    if (e.key === 'r' || e.key === 'R') startLevel(levelIndex);
    if (e.key === 'Escape') { playing = false; clearInterval(timerId); renderMenu(); }
  });

  renderMenu();
  return { startLevel, renderMenu };
})();
