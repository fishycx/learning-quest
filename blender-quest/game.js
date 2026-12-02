/* ===========================================================
   BLENDER QUEST — 游戏逻辑
   无依赖、无构建，进度保存在 localStorage
   =========================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const STORAGE_KEY = 'blenderquest.save.v1';
  const MAX_XP = LEVELS.length * XP_FOR_STARS(3);
  const ICON_SOUND_ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8 8 0 0 1 0 12"/></svg>';
  const ICON_SOUND_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 5M21 9l-5 5"/></svg>';

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

  const pad = (n) => String(n).padStart(2, '0');

  /* ---------------- 存档 ---------------- */

  function freshSave() {
    return {
      v: 1,
      xp: 0,
      levels: {},
      lessons: [],
      achievements: [],
      sound: true,
      streak: 1,
      lastDay: '',
      bestCombo: 0,
      startedAt: Date.now()
    };
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return freshSave();
      const parsed = JSON.parse(raw);
      const s = freshSave();
      return {
        ...s,
        ...parsed,
        levels: parsed.levels && typeof parsed.levels === 'object' ? parsed.levels : {},
        lessons: Array.isArray(parsed.lessons) ? parsed.lessons : [],
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : []
      };
    } catch (err) {
      return freshSave();
    }
  }

  let save = loadSave();
  let run = null;
  let sessionCombo = 0;
  let lastFocused = null;
  let toastTimer = null;
  let audioCtx = null;

  const persist = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (err) {
      /* 隐私模式下可能失败，游戏仍可继续 */
    }
  };

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function touchStreak() {
    const today = todayKey();
    if (!save.lastDay) {
      save.streak = save.streak || 1;
      save.lastDay = today;
      persist();
      return;
    }
    if (save.lastDay === today) return;
    const prev = new Date(save.lastDay + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    const diff = Math.round((now - prev) / 86400000);
    save.streak = diff === 1 ? (save.streak || 1) + 1 : 1;
    save.lastDay = today;
    persist();
  }

  /* ---------------- 派生数据 ---------------- */

  const levelById = (id) => LEVELS.find((l) => l.id === id);
  const levelIndex = (id) => LEVELS.findIndex((l) => l.id === id);
  const isCleared = (id) => Boolean(save.levels[id] && save.levels[id].stars > 0);
  const totalStars = () =>
    LEVELS.reduce((sum, l) => sum + ((save.levels[l.id] && save.levels[l.id].stars) || 0), 0);
  const clearedCount = () => LEVELS.filter((l) => isCleared(l.id)).length;
  const badgeCount = () => save.achievements.length;
  const worldCleared = (world) => world.levels.every((l) => isCleared(l.id));

  function currentLevel() {
    return LEVELS.find((l) => !isCleared(l.id)) || LEVELS[LEVELS.length - 1];
  }

  function isUnlocked(id) {
    const idx = levelIndex(id);
    if (idx <= 0) return true;
    return isCleared(LEVELS[idx - 1].id) || isCleared(id);
  }

  function rankFor(xp) {
    let rank = RANKS[0];
    for (const r of RANKS) if (xp >= r.xp) rank = r;
    return rank;
  }

  function nextRank(xp) {
    return RANKS.find((r) => r.xp > xp) || null;
  }

  function rankInfo(xp) {
    const rank = rankFor(xp);
    const next = nextRank(xp);
    const levelNo = RANKS.indexOf(rank) + 1;
    const pct = next
      ? Math.min(100, Math.round(((xp - rank.xp) / (next.xp - rank.xp)) * 100))
      : 100;
    return { rank, next, levelNo, pct };
  }

  function starsMarkup(stars, size = '') {
    let html = `<span class="stars ${size}">`;
    for (let i = 0; i < 3; i++) {
      html += `<span class="star ${i < stars ? 'on' : ''}">★</span>`;
    }
    return html + '</span>';
  }

  function rankUpText() {
    return rankInfo(save.xp).rank;
  }

  /* ---------------- 语法高亮 ---------------- */

  const KEYWORDS = /^(?:const|let|var|function|return|if|else|await|async|import|from|export|default|type|interface|new|throw|try|catch|finally|for|of|in|while|switch|case|break|continue|extends|implements|typeof|instanceof|void|true|false|null|undefined|this|class)$/;

  function highlightCode(code) {
    const re = /(\/\/[^\n]*|#[^\n]*)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(<\/?[A-Z][\w.]*)|(\b\d+(?:[._]\d+)*(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(code)) !== null) {
      out += esc(code.slice(last, m.index));
      if (m[1]) out += `<span class="tok-com">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-str">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="tok-tag">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="tok-num">${esc(m[4])}</span>`;
      else if (m[5] && KEYWORDS.test(m[5])) out += `<span class="tok-kw">${esc(m[5])}</span>`;
      else out += esc(m[0]);
      last = m.index + m[0].length;
    }
    out += esc(code.slice(last));
    return out;
  }

  function codeBlock(code, id) {
    return `<div class="code-wrap">
      <div class="code-bar">
        <span class="code-dots"><i></i><i></i><i></i></span>
        <span class="code-lang">CODE</span>
        ${id ? `<button class="copy-btn" data-act="copy" data-code="${esc(id)}" type="button">复制</button>` : ''}
      </div>
      <pre class="code"><code>${highlightCode(code)}</code></pre>
    </div>`;
  }

  /* ---------------- HUD / 首屏 ---------------- */

  function renderHUD() {
    const info = rankInfo(save.xp);
    $('#hudRankIcon').textContent = info.rank.icon;
    $('#hudRankName').textContent = info.rank.name;
    $('#hudRankLv').textContent = `LV ${pad(info.levelNo)}`;
    $('#hudXpText').textContent = info.next
      ? `${save.xp} / ${info.next.xp} XP`
      : `${save.xp} / ${MAX_XP} XP · MAX`;
    $('#hudXpFill').style.width = info.pct + '%';
    $('#hudStars').textContent = `${totalStars()}/${LEVELS.length * 3}`;
    $('#hudBadges').textContent = `${badgeCount()}/${ACHIEVEMENTS.length}`;
    $('#hudStreak').textContent = save.streak;

    const soundBtn = $('#soundBtn');
    soundBtn.innerHTML = save.sound ? ICON_SOUND_ON : ICON_SOUND_OFF;
    soundBtn.setAttribute('aria-pressed', String(save.sound));
    soundBtn.setAttribute('aria-label', save.sound ? '关闭音效' : '开启音效');
  }

  function phoneMarkup() {
    const lvl = currentLevel();
    const world = WORLDS[lvl.worldIndex];
    const done = clearedCount();
    const pct = Math.round((done / LEVELS.length) * 100);
    const allDone = done === LEVELS.length;
    return `
      <div class="phone-wrap">
        <div class="phone-glow"></div>
        <div class="phone">
          <div class="phone-top">
            <span class="vp-dots"><i></i><i></i><i></i></span>
            <span class="vp-window-title">Viewport</span>
            <span class="phone-status">SCENE 01</span>
          </div>
          <div class="phone-screen">
            <div class="vp-scene" aria-hidden="true">
              <div class="vp-grid"></div>
              <div class="vp-mode"><span class="vp-rec"></span> Object Mode</div>
              <div class="vp-scene-label">Untitled · Cube</div>
              <div class="vp-cube">
                <i class="cf cf--front"></i>
                <i class="cf cf--back"></i>
                <i class="cf cf--right"></i>
                <i class="cf cf--left"></i>
                <i class="cf cf--top"></i>
                <i class="cf cf--bottom"></i>
              </div>
              <svg class="vp-axis" viewBox="0 0 64 64" aria-hidden="true">
                <line x1="10" y1="54" x2="54" y2="54" stroke="#ff6b6b" stroke-width="1.5" />
                <line x1="10" y1="54" x2="10" y2="12" stroke="#4ade80" stroke-width="1.5" />
                <line x1="10" y1="54" x2="38" y2="30" stroke="#4aa8ff" stroke-width="1.5" />
                <circle cx="10" cy="54" r="2.4" fill="#f4f1ea" />
                <text x="57" y="57" fill="#ff6b6b" font-size="9" font-family="monospace">X</text>
                <text x="5" y="10" fill="#4ade80" font-size="9" font-family="monospace">Y</text>
                <text x="40" y="28" fill="#4aa8ff" font-size="9" font-family="monospace">Z</text>
              </svg>
              <div class="vp-frame"></div>
            </div>
            <div class="quest-hud">
              <div class="phone-eyebrow">TODAY'S QUEST</div>
              <div class="phone-level">
                <span class="phone-icon">${allDone ? '👑' : lvl.icon}</span>
                <div>
                  <b>${allDone ? '全部通关' : esc(lvl.title)}</b>
                  <small>${allDone ? '你已成为 Blender 传奇' : `LEVEL ${pad(lvl.no)} · ${world.name}`}</small>
                </div>
              </div>
              <div class="phone-progress"><i style="width:${pct}%"></i></div>
              <div class="phone-row"><span>${done} / ${LEVELS.length} 关</span><span>${totalStars()} ⭐</span></div>
              <div class="phone-steps">
                ${allDone ? `
                  <div class="phone-step"><span>🏅</span><div><b>全部 15 关通关</b><small>${totalStars()} / ${LEVELS.length * 3} 星 · ${badgeCount()} 枚徽章</small></div></div>
                  <div class="phone-step"><span>📜</span><div><b>学习路线完成</b><small>下一步：把它做成作品集</small></div></div>
                ` : `
                  <div class="phone-step"><span>📖</span><div><b>2 张知识卡</b><small>概念 + 实战，读完再打</small></div></div>
                  <div class="phone-step"><span>⚔️</span><div><b>3 道挑战</b><small>答对 2 题即可通关</small></div></div>
                  <div class="phone-step"><span>⭐</span><div><b>最高 200 XP</b><small>全对解锁 3 星</small></div></div>
                `}
              </div>
              <button class="phone-btn" type="button" data-act="continue">
                ${allDone ? '查看战绩' : done ? '继续冒险' : '开始冒险'} <span>▶</span>
              </button>
              <div class="phone-hint">${allDone ? '👑 传说已写进场景' : '👆 点击继续，上一关随时可复习'}</div>
              <div class="phone-chips">
                <span>🔥 连击 ${save.bestCombo}</span>
                <span>🏅 ${badgeCount()} 徽章</span>
              </div>
            </div>
          </div>
        </div>
        <div class="float-card fc1"><span>🔥</span><b>${save.streak} 天</b><small>连续冒险</small></div>
        <div class="float-card fc2"><span>⭐</span><b>${totalStars()}</b><small>已收集星星</small></div>
      </div>`;
  }

  function renderHero() {
    $('#heroPhone').innerHTML = phoneMarkup();
    $('#heroDone').textContent = `${clearedCount()}/${LEVELS.length}`;
    $('#heroStars').textContent = `${totalStars()}/${LEVELS.length * 3}`;
    $('#heroBadges').textContent = `${badgeCount()}/${ACHIEVEMENTS.length}`;
    const info = rankInfo(save.xp);
    $('#heroRank').textContent = info.rank.name;
    $('#heroStart').textContent = clearedCount() === LEVELS.length ? '查看战绩' : clearedCount() ? '继续冒险' : '开始冒险';
  }

  function renderMap() {
    const map = $('#worldMap');
    map.innerHTML = WORLDS.map((world, wi) => {
      const done = world.levels.filter((l) => isCleared(l.id)).length;
      const pct = Math.round((done / world.levels.length) * 100);
      const current = currentLevel();
      const rows = world.levels.map((lvl) => {
        const cleared = isCleared(lvl.id);
        const unlocked = isUnlocked(lvl.id);
        const isCurrent = !cleared && unlocked && current.id === lvl.id;
        const stars = (save.levels[lvl.id] && save.levels[lvl.id].stars) || 0;
        const state = cleared ? 'cleared' : isCurrent ? 'current' : unlocked ? 'open' : 'locked';
        const stateLabel = cleared ? '已通关 · 可复习' : isCurrent ? '进行中' : unlocked ? '可挑战' : '未解锁';
        return `
          <article class="level level--${state}" data-level="${lvl.id}">
            <div class="node">
              <span class="node-icon">${unlocked ? lvl.icon : '🔒'}</span>
              <span class="node-no">${pad(lvl.no)}</span>
            </div>
            <button class="level-card" type="button" data-act="open" data-id="${lvl.id}" ${unlocked ? '' : 'aria-disabled="true"'}>
              <div class="level-line">
                <span class="level-kicker">LEVEL ${pad(lvl.no)}${lvl.id === 'l15' ? '<span class="boss-tag">BOSS</span>' : ''}</span>
                ${cleared ? starsMarkup(stars) : `<span class="level-state">${isCurrent ? '◆ 当前任务' : unlocked ? '◇ 待挑战' : '🔒 锁定'}</span>`}
              </div>
              <h3>${lvl.title}</h3>
              <p>${lvl.subtitle}</p>
              <div class="chips">${lvl.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
              <div class="level-foot">
                <span class="level-status">${stateLabel}</span>
                <span class="level-arrow">${unlocked ? (cleared ? '复习 →' : '开始 →') : '先通关上一关'}</span>
              </div>
            </button>
          </article>`;
      }).join('');

      return `
        <section class="world world--${world.id}" style="--accent:${world.color}">
          <div class="world-head">
            <div class="world-num">WORLD ${pad(wi + 1)} <span>· ${world.en}</span></div>
            <div class="world-title-row">
              <h2>${world.name}</h2>
              ${worldCleared(world) ? '<span class="world-badge">章节通关 ✦</span>' : ''}
            </div>
            <p class="world-desc">${world.desc}</p>
            <div class="world-meta">
              <div class="world-track"><i style="width:${pct}%"></i></div>
              <span class="world-count">${done}/${world.levels.length}</span>
              <span class="world-tag">${world.tagline}</span>
            </div>
          </div>
          <div class="track">${rows}</div>
        </section>`;
    }).join('');

  }

  function renderTrophies() {
    $('#trophyGrid').innerHTML = ACHIEVEMENTS.map((a) => {
      const unlocked = save.achievements.includes(a.id);
      return `<div class="trophy ${unlocked ? 'unlocked' : ''}" title="${esc(a.desc)}">
        <span class="trophy-icon">${unlocked ? a.icon : '🔒'}</span>
        <b>${a.name}</b>
        <small>${a.desc}</small>
      </div>`;
    }).join('');

    $('#statGrid').innerHTML = `
      <div class="stat"><b>${clearedCount()}<em>/${LEVELS.length}</em></b><span>已通关卡</span></div>
      <div class="stat"><b>${totalStars()}<em>/${LEVELS.length * 3}</em></b><span>收集星星</span></div>
      <div class="stat"><b>${save.bestCombo}</b><span>最高连击</span></div>
      <div class="stat"><b>${save.lessons.length}</b><span>阅读知识卡</span></div>`;
  }

  function renderAll() {
    renderHUD();
    renderHero();
    renderMap();
    renderTrophies();
  }

  /* ---------------- 弹层基础 ---------------- */

  const overlay = () => $('#overlay');

  function syncViewport() {
    const root = document.documentElement;
    const w = root.clientWidth;
    const h = root.clientHeight;
    if (w > 0) root.style.setProperty('--app-vw', w + 'px');
    if (h > 0) root.style.setProperty('--app-vh', h + 'px');
  }

  function openModal(html, size = 'wide') {
    const ov = overlay();
    const modal = $('#modal');
    if (ov.hidden) {
      lastFocused = document.activeElement;
      ov.hidden = false;
      document.body.classList.add('modal-open');
      syncViewport();
      requestAnimationFrame(() => ov.classList.add('open'));
    }
    modal.className = `modal modal--${size}`;
    $('#modalBody').innerHTML = html;
    $('#modalBody').scrollTop = 0;
    setTimeout(() => modal.focus({ preventScroll: true }), 30);
  }

  function closeModal() {
    const ov = overlay();
    if (ov.hidden) return;
    ov.classList.remove('open');
    document.body.classList.remove('modal-open');
    syncViewport();
    run = null;
    setTimeout(() => {
      ov.hidden = true;
      $('#modalBody').innerHTML = '';
    }, 220);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
    renderAll();
  }

  function setModalSize(size) {
    $('#modal').className = `modal modal--${size}`;
  }

  /* ---------------- 关卡简报 ---------------- */

  function openLevel(id) {
    const lvl = levelById(id);
    if (!lvl) return;
    if (!isUnlocked(id)) {
      const prev = LEVELS[levelIndex(id) - 1];
      toast('🔒', '关卡尚未解锁', prev ? `先通关「${prev.title}」再来挑战` : '先完成前面的关卡');
      return;
    }

    run = {
      levelId: id,
      stage: 'brief',
      qIndex: 0,
      hearts: 3,
      correct: 0,
      combo: 0,
      bestCombo: 0,
      locked: false,
      selected: null,
      lastOk: null,
      picked: [],
      pool: [],
      startedAt: Date.now(),
      newBadges: [],
      rankUp: null
    };

    // 阅读知识卡（去重）
    let changed = false;
    lvl.lessons.forEach((_, i) => {
      const key = `${lvl.id}:${i}`;
      if (!save.lessons.includes(key)) {
        save.lessons.push(key);
        changed = true;
      }
    });
    if (changed) {
      persist();
      checkAchievements();
      renderHUD();
      renderHero();
    }

    sfx('open');
    renderBrief();
  }

  function renderBrief() {
    const lvl = levelById(run.levelId);
    const world = WORLDS[lvl.worldIndex];
    const prev = save.levels[lvl.id];
    const bestStars = (prev && prev.stars) || 0;

    const html = `
      <div class="brief">
        <div class="brief-head">
          <div class="brief-kicker">
            <span class="dot" style="background:${world.color}"></span>
            WORLD ${world.roman} · ${world.name} · LEVEL ${pad(lvl.no)}
          </div>
          <div class="brief-title-row">
            <div class="brief-icon" style="--accent:${world.color}">${lvl.icon}</div>
            <div class="brief-title">
              <h2 id="modalTitle">${lvl.title}</h2>
              <p>${lvl.subtitle}</p>
            </div>
            <div class="brief-best">
              <span>最佳成绩</span>
              ${starsMarkup(bestStars, 'sm')}
            </div>
          </div>
        </div>

        ${prev ? `<div class="replay-flag">✦ 已通关，本次为复习模式。刷新更高星数可补领差额 XP。</div>` : ''}

        <div class="story">
          <span class="story-label">任务简报</span>
          <p>${esc(lvl.story)}</p>
        </div>

        <div class="skills-row">
          <span class="skills-label">本关技能</span>
          ${lvl.skills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}
        </div>

        <div class="lessons">
          ${lvl.lessons.map((lesson, i) => `
            <article class="lesson">
              <div class="lesson-top">
                <span class="lesson-no">知识卡 ${pad(i + 1)}</span>
                <span class="lesson-tag">${i === 0 ? '概念' : '实战'}</span>
              </div>
              <h3>${esc(lesson.title)}</h3>
              <p>${esc(lesson.body)}</p>
              ${codeBlock(lesson.code, `${lvl.id}:${i}`)}
              <div class="note"><span>💡</span><p>${esc(lesson.note)}</p></div>
            </article>`).join('')}
        </div>

        <div class="takeaway">
          <span class="takeaway-label">通关口诀</span>
          <p>“${esc(lvl.takeaway)}”</p>
        </div>

        <div class="mission">
          <span class="mission-label">⚔️ 实战任务</span>
          <p>${esc(lvl.mission)}</p>
          <span class="mission-tip">建议真的打开编辑器做一遍 —— 手指记住的，才是你的。</span>
        </div>

        <div class="brief-actions">
          <button class="btn btn--primary btn--lg" type="button" data-act="start">
            ${prev ? '再战一次' : '开始挑战'} <span class="btn-arrow">→</span>
          </button>
          <div class="brief-rules">
            <span>⚔️ 3 道挑战</span>
            <span>❤️ 3 颗心</span>
            <span>⭐ 全对 3 星</span>
          </div>
        </div>
      </div>`;

    setModalSize('wide');
    $('#modal').style.setProperty('--accent', world.color);
    if (run.stage === 'brief') {
      openModal(html, 'wide');
    } else {
      $('#modalBody').innerHTML = html;
    }
  }

  /* ---------------- 挑战 ---------------- */

  function startQuiz() {
    run.stage = 'quiz';
    run.qIndex = 0;
    run.hearts = 3;
    run.correct = 0;
    run.combo = sessionCombo;
    run.bestCombo = sessionCombo;
    run.startedAt = Date.now();
    loadQuestion();
    sfx('start');
  }

  function loadQuestion() {
    const lvl = levelById(run.levelId);
    const q = lvl.quiz[run.qIndex];
    run.locked = false;
    run.selected = null;
    run.lastOk = null;
    run.picked = [];
    if (q.type === 'order') {
      run.pool = shuffle(q.lines.map((text, i) => ({ id: i, text })));
      run.optionOrder = [];
    } else {
      run.pool = [];
      run.optionOrder = shuffle(q.options.map((_, i) => i));
    }
    setModalSize('quiz');
    renderQuestion();
    scrollModalTop();
  }

  function scrollModalTop() {
    const body = $('#modalBody');
    if (body) body.scrollTop = 0;
  }

  function scrollModalBottom() {
    const body = $('#modalBody');
    if (body) body.scrollTop = body.scrollHeight;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function heartsMarkup() {
    let out = '<span class="hearts" aria-label="剩余生命">';
    for (let i = 0; i < 3; i++) {
      out += `<span class="heart ${i < run.hearts ? 'on' : 'off'}">${i < run.hearts ? '❤' : '♡'}</span>`;
    }
    return out + '</span>';
  }

  function renderQuestion() {
    const lvl = levelById(run.levelId);
    const world = WORLDS[lvl.worldIndex];
    const q = lvl.quiz[run.qIndex];
    const answered = run.locked;
    const isRight = run.lastOk === true;

    let body = '';
    if (q.type === 'choice') {
      body = `<div class="choices" role="group" aria-label="选项">
        ${run.optionOrder.map((original, display) => {
          const opt = q.options[original];
          let cls = 'choice';
          if (answered) {
            if (original === q.answer) cls += ' is-correct';
            else if (original === run.selected) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          const mono = /[;{}()<>=]/.test(opt) || /\n/.test(opt);
          return `<button class="${cls}" type="button" data-act="answer" data-i="${original}" data-orig="${original}" ${answered ? 'disabled' : ''}>
            <span class="choice-key">${'ABCD'[display]}</span>
            <span class="choice-text ${mono ? 'mono' : ''}">${esc(opt).replace(/\n/g, '<br>')}</span>
            <span class="choice-mark">${answered && original === q.answer ? '✓' : answered && original === run.selected ? '✕' : ''}</span>
          </button>`;
        }).join('')}
      </div>`;
    } else {
      const picked = run.picked;
      const pool = run.pool.filter((item) => !picked.includes(item.id));
      body = `
        <div class="order-hint">按正确顺序依次点击代码行${answered ? '' : ' · 再点一次可取消'}</div>
        <div class="order-picked ${picked.length ? '' : 'empty'}">
          ${picked.length
            ? picked.map((id, idx) => `<button class="order-chip picked" type="button" data-act="unpick" data-id="${id}" ${answered ? 'disabled' : ''}>
                <span class="order-no">${idx + 1}</span>
                <code>${esc(q.lines[id])}</code>
              </button>`).join('')
            : '<span class="order-placeholder">点击下方代码行，把它们排成正确顺序…</span>'}
        </div>
        <div class="order-pool">
          ${pool.map((item) => `<button class="order-chip" type="button" data-act="pick" data-id="${item.id}" ${answered ? 'disabled' : ''}>
            <span class="order-plus">+</span><code>${esc(item.text)}</code>
          </button>`).join('')}
        </div>
        ${answered && !isRight ? `
          <div class="order-correct">
            <span>正确顺序</span>
            <ol>${q.lines.map((l) => `<li><code>${esc(l)}</code></li>`).join('')}</ol>
          </div>` : answered ? '' : `
          <button class="btn btn--primary order-confirm" type="button" data-act="confirm-order" ${picked.length === q.lines.length ? '' : 'disabled'}>
            确认顺序（${picked.length}/${q.lines.length}）
          </button>`}
      `;
    }

    const feedback = answered ? `
      <div class="feedback ${isRight ? 'is-ok' : 'is-bad'}">
        <div class="feedback-head">
          <b>${isRight ? '✅ 判断正确' : '💔 判断失误'}</b>
          <span>${isRight ? (run.combo > 1 ? `🔥 ${run.combo} 连击` : '+1 连击') : '-1 颗心'}</span>
        </div>
        <p>${esc(q.explain)}</p>
      </div>
      <div class="quiz-actions">
        <button class="btn btn--primary" type="button" data-act="next">
          ${run.qIndex === lvl.quiz.length - 1 ? '查看战果' : '下一题'} <span class="btn-arrow">→</span>
        </button>
      </div>` : '';

    const html = `
      <div class="quiz" style="--accent:${world.color}">
        <div class="quiz-top">
          <div class="quiz-meta">
            <span class="quiz-world">WORLD ${world.roman} · ${lvl.icon} ${esc(lvl.title)}</span>
            <span class="quiz-count">挑战 ${run.qIndex + 1} / ${lvl.quiz.length}</span>
          </div>
          <div class="quiz-hud">
            ${heartsMarkup()}
            <span class="combo ${run.combo > 1 ? 'on' : ''}">🔥 ${run.combo}</span>
          </div>
        </div>
        <div class="quiz-progress">${lvl.quiz.map((_, i) => `<i class="${i < run.qIndex ? 'done' : i === run.qIndex ? 'active' : ''}"></i>`).join('')}</div>

        <div class="quiz-question">
          <span class="q-kicker">CHALLENGE ${pad(run.qIndex + 1)}</span>
          <h2 id="modalTitle">${esc(q.q).replace(/\n/g, '<br>')}</h2>
          ${q.code ? codeBlock(q.code, '') : ''}
          ${body}
        </div>
        ${feedback}
      </div>`;

    $('#modalBody').innerHTML = html;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    requestAnimationFrame(() => {
      const el = $('.quiz-question');
      if (el) {
        el.classList.add('enter');
        setTimeout(() => el.classList.remove('enter'), 320);
      }
    });
  }

  function answerChoice(index) {
    if (run.locked) return;
    const lvl = levelById(run.levelId);
    const q = lvl.quiz[run.qIndex];
    const ok = index === q.answer;
    run.locked = true;
    run.selected = index;
    run.lastOk = ok;
    applyResult(ok);
  }

  function confirmOrder() {
    if (run.locked) return;
    const lvl = levelById(run.levelId);
    const q = lvl.quiz[run.qIndex];
    if (run.picked.length !== q.lines.length) return;
    const ok = run.picked.every((id, i) => id === i);
    run.locked = true;
    run.lastOk = ok;
    applyResult(ok);
    scrollModalBottom();
  }

  function applyResult(ok) {
    if (ok) {
      run.correct += 1;
      sessionCombo += 1;
      run.combo = sessionCombo;
      run.bestCombo = Math.max(run.bestCombo, sessionCombo);
      if (sessionCombo > save.bestCombo) {
        save.bestCombo = sessionCombo;
        persist();
      }
      sfx('correct');
      smallBurst(ok);
      checkAchievements();
    } else {
      if (run.hearts > 0) run.hearts -= 1;
      sessionCombo = 0;
      run.combo = 0;
      sfx('wrong');
    }
    renderHUD();
    renderQuestion();
    if (run.lastOk) {
      setTimeout(() => {
        const fb = $('.feedback');
        if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  }

  function nextQuestion() {
    if (!run || !run.locked) return;
    const lvl = levelById(run.levelId);
    if (run.qIndex < lvl.quiz.length - 1) {
      run.qIndex += 1;
      sfx('click');
      loadQuestion();
    } else {
      finishLevel();
    }
  }

  /* ---------------- 结算 ---------------- */

  function finishLevel() {
    const lvl = levelById(run.levelId);
    const world = WORLDS[lvl.worldIndex];
    const stars = run.correct;
    const passed = stars >= 2;
    const prev = save.levels[lvl.id] || { stars: 0, xp: 0, bestCombo: 0, plays: 0 };
    const oldRank = rankFor(save.xp);
    let gained = 0;

    if (passed) {
      const bestStars = Math.max(prev.stars || 0, stars);
      const targetXp = XP_FOR_STARS(bestStars);
      gained = Math.max(0, targetXp - (prev.xp || 0));
      save.levels[lvl.id] = {
        stars: bestStars,
        xp: targetXp,
        bestCombo: Math.max(prev.bestCombo || 0, run.bestCombo),
        plays: (prev.plays || 0) + 1,
        at: Date.now()
      };
      save.xp += gained;
    } else {
      save.levels[lvl.id] = {
        ...prev,
        plays: (prev.plays || 0) + 1
      };
    }

    persist();
    const newBadges = checkAchievements();
    const newRank = rankFor(save.xp);

    run.stage = 'result';
    run.stars = stars;
    run.passed = passed;
    run.gained = gained;
    run.newBadges = newBadges;
    run.rankUp = passed && oldRank !== newRank ? newRank : null;
    run.duration = Math.max(1, Math.round((Date.now() - run.startedAt) / 1000));

    renderAll();
    renderResult();
    sfx(passed ? 'level' : 'fail');
    if (passed) confetti(stars === 3 ? 160 : 100, world.color);
  }

  function renderResult() {
    const lvl = levelById(run.levelId);
    const world = WORLDS[lvl.worldIndex];
    const next = LEVELS[levelIndex(lvl.id) + 1];
    const stars = run.stars;
    const passed = run.passed;

    const badgeHtml = run.newBadges.length
      ? `<div class="new-badges">
          <span class="new-badges-label">🏅 新成就解锁</span>
          <div class="new-badges-row">
            ${run.newBadges.map((b) => `<div class="new-badge"><span>${b.icon}</span><div><b>${b.name}</b><small>${b.desc}</small></div></div>`).join('')}
          </div>
        </div>`
      : '';

    const html = `
      <div class="result ${passed ? 'is-pass' : 'is-fail'}" style="--accent:${world.color}">
        <div class="result-rays"></div>
        <div class="result-icon">${passed ? (stars === 3 ? '🏆' : '🎉') : '💔'}</div>
        <span class="result-kicker">LEVEL ${pad(lvl.no)} · ${world.name}</span>
        <h2 id="modalTitle">${passed ? (stars === 3 ? '完美通关！' : '关卡通过！') : '挑战失败'}</h2>
        <p class="result-sub">${passed
          ? (stars === 3 ? '全部答对，你把这关的知识刻进了肌肉记忆。' : '过关了！错题解析已经看完，下次可以冲 3 星。')
          : '答对 2 题才能通关。别灰心，看完解析再来一次。'}</p>

        <div class="result-stars">
          ${[0, 1, 2].map((i) => `<span class="big-star ${i < stars ? 'on' : ''}" style="--d:${i * 120}ms">★</span>`).join('')}
        </div>

        <div class="result-stats">
          <div><b>${run.correct}<em>/3</em></b><span>答对</span></div>
          <div><b>${run.bestCombo}</b><span>最高连击</span></div>
          <div><b>${run.duration}<em>s</em></b><span>用时</span></div>
          <div><b>${passed ? '+' + run.gained : '0'}</b><span>XP</span></div>
        </div>

        ${passed && run.gained === 0 ? '<div class="xp-note">本次没有新增 XP —— 你已经拿过这一关的最高奖励，成绩仍会保留最佳星级。</div>' : ''}

        ${run.rankUp ? `<div class="rank-up"><span>${run.rankUp.icon}</span><div><b>等级提升 · ${run.rankUp.name}</b><small>新的头衔已写入你的冒险档案</small></div></div>` : ''}

        ${badgeHtml}

        <div class="result-takeaway">
          <span>本关口诀</span>
          <p>“${esc(lvl.takeaway)}”</p>
        </div>
        <div class="result-mission">
          <span>${passed ? '⚔️ 现在去实战' : '⚔️ 练熟后再实战'}</span>
          <p>${esc(lvl.mission)}</p>
        </div>

        <div class="result-actions">
          <button class="btn btn--ghost" type="button" data-act="map">返回地图</button>
          ${passed
            ? (next
              ? `<button class="btn btn--primary" type="button" data-act="next-level" data-id="${next.id}">下一关：${esc(next.title)} <span class="btn-arrow">→</span></button>`
              : `<button class="btn btn--primary" type="button" data-act="legend">查看最终战绩 <span class="btn-arrow">→</span></button>`)
            : `<button class="btn btn--primary" type="button" data-act="retry">重新挑战 <span class="btn-arrow">→</span></button>`}
        </div>
        <button class="result-replay" type="button" data-act="retry">${passed ? (stars === 3 ? '再刷一次，巩固记忆' : '再刷一次，挑战 3 星') : '我准备好了，再来'}</button>
      </div>`;

    setModalSize('wide');
    $('#modal').style.setProperty('--accent', world.color);
    openModal(html, 'wide');
  }

  /* ---------------- 成就 ---------------- */

  function checkAchievements() {
    const before = save.achievements.slice();
    const add = (id) => {
      if (!save.achievements.includes(id)) save.achievements.push(id);
    };

    if (clearedCount() >= 1) add('first_step');
    if (save.lessons.length >= 10) add('scholar');
    if (save.bestCombo >= 5) add('combo5');
    if (save.bestCombo >= 10) add('combo10');
    if (LEVELS.some((l) => save.levels[l.id] && save.levels[l.id].stars === 3)) add('perfect');
    WORLDS.forEach((w) => {
      if (worldCleared(w)) add(w.id);
    });
    if (LEVELS.every((l) => save.levels[l.id] && save.levels[l.id].stars === 3)) add('perfectionist');
    if (LEVELS.every((l) => isCleared(l.id))) add('legend');

    const fresh = save.achievements.filter((id) => !before.includes(id));
    if (fresh.length) {
      persist();
      renderTrophies();
      renderHUD();
      const names = fresh.map((id) => ACHIEVEMENTS.find((a) => a.id === id)).filter(Boolean);
      names.forEach((a, i) => setTimeout(() => toast(a.icon, '成就解锁', a.name), i * 450));
    }
    return fresh.map((id) => ACHIEVEMENTS.find((a) => a.id === id)).filter(Boolean);
  }

  /* ---------------- 成就 / 帮助 / 重置 ---------------- */

  function openAchievements() {
    renderTrophies();
    const info = rankInfo(save.xp);
    const html = `
      <div class="panel">
        <span class="panel-kicker">ADVENTURER'S LOG</span>
        <h2 id="modalTitle">冒险档案</h2>
        <p class="panel-sub">所有进度保存在本地浏览器。清除站点数据会丢失存档。</p>

        <div class="profile">
          <div class="profile-rank">${info.rank.icon}</div>
          <div class="profile-main">
            <b>${info.rank.name} <span>LV ${pad(info.levelNo)}</span></b>
            <div class="profile-bar"><i style="width:${info.pct}%"></i></div>
            <small>${info.next ? `距离「${info.next.name}」还需 ${info.next.xp - save.xp} XP` : '已达到最高头衔'}</small>
          </div>
          <div class="profile-xp">${save.xp}<small>XP</small></div>
        </div>

        <div class="panel-stats">
          ${statBlocks()}
        </div>

        <h3 class="panel-h3">徽章墙 <span>${save.achievements.length}/${ACHIEVEMENTS.length}</span></h3>
        <div class="trophy-grid trophy-grid--modal">${trophyBlocks()}</div>

        <div class="panel-actions">
          <button class="btn btn--primary" type="button" data-act="close">继续冒险</button>
          <button class="btn btn--ghost" type="button" data-act="help">玩法说明</button>
        </div>
      </div>`;
    openModal(html, 'wide');
  }

  function statBlocks() {
    return `
      <div class="stat"><b>${clearedCount()}<em>/${LEVELS.length}</em></b><span>已通关卡</span></div>
      <div class="stat"><b>${totalStars()}<em>/${LEVELS.length * 3}</em></b><span>收集星星</span></div>
      <div class="stat"><b>${save.bestCombo}</b><span>最高连击</span></div>
      <div class="stat"><b>${save.lessons.length}</b><span>阅读知识卡</span></div>`;
  }

  function trophyBlocks() {
    return ACHIEVEMENTS.map((a) => {
      const unlocked = save.achievements.includes(a.id);
      return `<div class="trophy ${unlocked ? 'unlocked' : ''}">
        <span class="trophy-icon">${unlocked ? a.icon : '🔒'}</span>
        <b>${a.name}</b>
        <small>${a.desc}</small>
      </div>`;
    }).join('');
  }

  function openHelp() {
    const html = `
      <div class="panel">
        <span class="panel-kicker">HOW TO PLAY</span>
        <h2 id="modalTitle">玩法说明</h2>
        <div class="help-list">
          <div class="help-item"><span>🗺️</span><div><b>15 关，5 个世界</b><p>从视口导航一路走到建模、动画、渲染与游戏资产。通关上一关才会解锁下一关。</p></div></div>
          <div class="help-item"><span>📖</span><div><b>先读知识卡，再答题</b><p>每关 2 张知识卡，包含快捷键、工作流和实战提醒。读完再挑战，正确率会高很多。</p></div></div>
          <div class="help-item"><span>❤️</span><div><b>3 颗心，答错扣 1 颗</b><p>答对 2 题即通关；全对拿 3 星。失败不扣 XP，可以无限重试。</p></div></div>
          <div class="help-item"><span>🔥</span><div><b>连击</b><p>连续答对会累积连击，答错清零；连击跨关延续，最高纪录计入档案与成就。</p></div></div>
          <div class="help-item"><span>⭐</span><div><b>XP 与复习</b><p>首次通关按星级发放 XP；重刷只补差额，不会重复刷分。</p></div></div>
          <div class="help-item"><span>💾</span><div><b>自动存档</b><p>进度保存在浏览器 localStorage，刷新页面不会丢失。</p></div></div>
        </div>
        <div class="keyboard-hint">
          <span>⌨️ 快捷键</span>
          <div><kbd>1</kbd>–<kbd>4</kbd> 选择答案 · <kbd>Enter</kbd> 下一题 · <kbd>Esc</kbd> 关闭</div>
        </div>
        <div class="panel-actions">
          <button class="btn btn--primary" type="button" data-act="close">明白了，出发</button>
        </div>
      </div>`;
    openModal(html, 'medium');
  }

  function openReset() {
    const html = `
      <div class="panel panel--center">
        <span class="panel-kicker">DANGER ZONE</span>
        <h2 id="modalTitle">重置冒险进度？</h2>
        <p class="panel-sub">这会清空全部关卡星级、XP、徽章和连击记录。操作不可撤销。</p>
        <div class="reset-box">
          <b>${save.xp} XP</b> · <b>${totalStars()} 颗星</b> · <b>${badgeCount()} 枚徽章</b>
        </div>
        <div class="panel-actions panel-actions--column">
          <button class="btn btn--danger" type="button" data-act="reset-confirm">确认重置，一切归零</button>
          <button class="btn btn--ghost" type="button" data-act="close">我再想想</button>
        </div>
      </div>`;
    openModal(html, 'small');
  }

  function openLegend() {
    const html = `
      <div class="panel panel--center legend">
        <div class="legend-crown">👑</div>
        <span class="panel-kicker">LEGEND OF BLENDER QUEST</span>
        <h2 id="modalTitle">你通关了整个 Blender 创作路线</h2>
        <p class="panel-sub">从默认立方体，到最后一次 GLB 导出。15 个关卡、45 道挑战、${totalStars()} 颗星 —— 这不是结束，是你第一个真正 3D 作品的起点。</p>
        <div class="legend-stats">
          <div><b>${save.xp}</b><span>总 XP</span></div>
          <div><b>${save.bestCombo}</b><span>最高连击</span></div>
          <div><b>${badgeCount()}</b><span>徽章</span></div>
        </div>
        <div class="legend-note">下一步：新建一个空白场景，把这 15 关里的任意一个练习真正做出来，再放进你的作品集。打开 Blender，才算开始。</div>
        <div class="panel-actions">
          <button class="btn btn--primary" type="button" data-act="close">回到地图</button>
          <button class="btn btn--ghost" type="button" data-act="ach">查看成就</button>
        </div>
      </div>`;
    openModal(html, 'medium');
  }

  /* ---------------- 提示 / 音效 / 特效 ---------------- */

  function toast(icon, title, desc, tone = '') {
    const root = $('#toastRoot');
    const el = document.createElement('div');
    el.className = 'toast' + (tone ? ` toast--${tone}` : '');
    el.innerHTML = `<span class="toast-icon">${icon}</span><div><b>${esc(title)}</b><p>${esc(desc)}</p></div>`;
    root.appendChild(el);
    requestAnimationFrame(() => el.classList.add('in'));
    setTimeout(() => {
      el.classList.remove('in');
      setTimeout(() => el.remove(), 300);
    }, 3400);
    while (root.children.length > 3) root.firstElementChild.remove();
  }

  function audio() {
    if (!save.sound) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (err) {
      return null;
    }
  }

  function tone(freq, delay, duration, type, volume) {
    const ctx = audio();
    if (!ctx) return;
    const start = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.05, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  function sfx(name) {
    if (!save.sound) return;
    if (name === 'click') tone(520, 0, 0.06, 'triangle', 0.03);
    else if (name === 'open') {
      tone(392, 0, 0.08, 'sine', 0.035);
      tone(587, 0.06, 0.1, 'sine', 0.03);
    } else if (name === 'start') {
      tone(330, 0, 0.1, 'triangle', 0.04);
      tone(494, 0.08, 0.12, 'triangle', 0.04);
      tone(660, 0.16, 0.16, 'triangle', 0.04);
    } else if (name === 'correct') {
      tone(660, 0, 0.09, 'sine', 0.05);
      tone(880, 0.07, 0.14, 'sine', 0.045);
    } else if (name === 'wrong') {
      tone(196, 0, 0.16, 'sawtooth', 0.035);
      tone(146, 0.09, 0.2, 'sawtooth', 0.03);
    } else if (name === 'level') {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, 'triangle', 0.045));
    } else if (name === 'fail') {
      [330, 262, 196].forEach((f, i) => tone(f, i * 0.13, 0.25, 'sine', 0.04));
    } else if (name === 'star') {
      tone(1047, 0, 0.12, 'sine', 0.04);
    }
  }

  /* ---------------- 画布特效 ---------------- */

  const reduceMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initStars() {
    const canvas = $('#stars');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let w = 0;
    let h = 0;
    let raf = null;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(170, Math.max(60, Math.round((w * h) / 14000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.5 + 0.15,
        speed: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.78 ? 28 : 205
      }));
    };

    const draw = (animate) => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const alpha = animate ? s.a + Math.sin(t * s.speed + s.phase) * 0.22 : s.a;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${s.hue}, 90%, 78%, ${Math.max(0.05, alpha)})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (animate) raf = requestAnimationFrame(() => draw(true));
    };

    resize();
    draw(!reduceMotion());
    window.addEventListener('resize', () => {
      resize();
      if (!raf) draw(false);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = null;
      } else if (!raf && !reduceMotion()) {
        draw(true);
      }
    });
  }

  const fxCanvas = () => {
    const c = $('#fx');
    if (!c) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== window.innerWidth * dpr) {
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      c.style.width = window.innerWidth + 'px';
      c.style.height = window.innerHeight + 'px';
    }
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c, ctx };
  };

  let fxParticles = [];
  let fxRaf = null;

  function confetti(count = 120, accent = '#22d3ee') {
    if (reduceMotion()) return;
    const target = fxCanvas();
    if (!target) return;
    const colors = [accent, '#f472b6', '#fbbf24', '#a3e635', '#a78bfa', '#ffffff'];
    const w = window.innerWidth;
    const cx = w / 2;
    const cy = Math.max(120, window.innerHeight * 0.28);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 9 + 3;
      fxParticles.push({
        x: cx + (Math.random() - 0.5) * w * 0.35,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        g: 0.16 + Math.random() * 0.1,
        size: Math.random() * 7 + 3,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!fxRaf) loopFx();
  }

  function smallBurst() {
    if (reduceMotion() || fxParticles.length > 60) return;
    const target = fxCanvas();
    if (!target) return;
    const rect = $('#modal').getBoundingClientRect();
    const x = rect.left + rect.width * 0.5;
    const y = Math.min(window.innerHeight - 80, rect.top + rect.height * 0.45);
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      fxParticles.push({
        x, y,
        vx: Math.cos(a) * (Math.random() * 4 + 1),
        vy: Math.sin(a) * (Math.random() * 4 + 1) - 1,
        g: 0.12,
        size: Math.random() * 4 + 2,
        rot: Math.random() * 6,
        vr: 0.2,
        color: ['#22d3ee', '#a3e635', '#fbbf24'][Math.floor(Math.random() * 3)],
        life: 1
      });
    }
    if (!fxRaf) loopFx();
  }

  function loopFx() {
    const target = fxCanvas();
    if (!target) {
      fxRaf = null;
      return;
    }
    const { c, ctx } = target;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxParticles = fxParticles.filter((p) => p.life > 0.02 && p.y < h + 60);
    ctx.clearRect(0, 0, w, h);
    for (const p of fxParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.vx *= 0.99;
      p.rot += p.vr;
      p.life -= 0.008;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.6);
      ctx.restore();
    }
    if (fxParticles.length) {
      fxRaf = requestAnimationFrame(loopFx);
    } else {
      ctx.clearRect(0, 0, w, h);
      fxRaf = null;
    }
    if (c.width !== w * dpr) {
      c.width = w * dpr;
      c.height = h * dpr;
    }
  }

  /* ---------------- 导航动作 ---------------- */

  function continueGame() {
    if (clearedCount() === LEVELS.length) {
      openLegend();
      return;
    }
    const lvl = currentLevel();
    openLevel(lvl.id);
  }

  function scrollToCurrent() {
    const el = document.querySelector('.level--current') ||
      document.querySelector('.level--open') ||
      document.querySelector('.level--locked');
    if (!el) return;
    const world = el.closest('.world');
    (world || el).scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1600);
  }

  function copyCode(key) {
    const [levelId, idx] = key.split(':');
    const lvl = levelById(levelId);
    const lesson = lvl && lvl.lessons[Number(idx)];
    if (!lesson) return;
    const text = lesson.code;
    const done = () => toast('📋', '已复制', '代码已放进剪贴板');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      cb();
    } catch (err) {
      toast('⚠️', '复制失败', '请手动选中代码复制');
    }
  }

  /* ---------------- 事件 ---------------- */

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-act]');
      if (!trigger) return;
      const act = trigger.dataset.act;

      switch (act) {
        case 'open':
          openLevel(trigger.dataset.id);
          break;
        case 'close':
          closeModal();
          break;
        case 'start':
          sfx('click');
          startQuiz();
          break;
        case 'answer':
          if (trigger.disabled) return;
          answerChoice(Number(trigger.dataset.i));
          break;
        case 'pick': {
          if (run.locked || run.picked.includes(Number(trigger.dataset.id))) return;
          run.picked.push(Number(trigger.dataset.id));
          sfx('click');
          renderQuestion();
          break;
        }
        case 'unpick': {
          if (run.locked) return;
          const id = Number(trigger.dataset.id);
          run.picked = run.picked.filter((x) => x !== id);
          sfx('click');
          renderQuestion();
          break;
        }
        case 'confirm-order':
          if (trigger.disabled) return;
          confirmOrder();
          break;
        case 'next':
          nextQuestion();
          break;
        case 'retry':
          if (!run) break;
          sfx('click');
          startQuiz();
          break;
        case 'map':
          closeModal();
          setTimeout(scrollToCurrent, 240);
          break;
        case 'next-level': {
          const id = trigger.dataset.id;
          closeModal();
          setTimeout(() => openLevel(id), 240);
          break;
        }
        case 'continue':
          continueGame();
          break;
        case 'scroll-map':
          $('#worldMap').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
          break;
        case 'ach':
          sfx('click');
          openAchievements();
          break;
        case 'help':
          openHelp();
          break;
        case 'reset':
          openReset();
          break;
        case 'reset-confirm':
          save = freshSave();
          sessionCombo = 0;
          save.lastDay = todayKey();
          persist();
          closeModal();
          renderAll();
          toast('🌱', '进度已重置', '新的冒险，从第一关开始');
          setTimeout(() => scrollToCurrent(), 260);
          break;
        case 'legend':
          openLegend();
          break;
        case 'sound': {
          save.sound = !save.sound;
          persist();
          renderHUD();
          if (save.sound) sfx('correct');
          break;
        }
        case 'copy':
          copyCode(trigger.dataset.code);
          break;
        case 'top':
          window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
          break;
        default:
          break;
      }
    });

    overlay().addEventListener('mousedown', (e) => {
      if (e.target === overlay()) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (overlay().hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (!run) return;
      if (run.stage === 'quiz') {
        if (run.locked && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          nextQuestion();
          return;
        }
        if (!run.locked && /^[1-4]$/.test(e.key)) {
          const idx = Number(e.key) - 1;
          const lvl = levelById(run.levelId);
          const q = lvl.quiz[run.qIndex];
          if (q.type === 'choice' && idx < q.options.length) {
            e.preventDefault();
            answerChoice(run.optionOrder[idx]);
          }
        }
        if (!run.locked && e.key === 'Enter') {
          const lvl = levelById(run.levelId);
          const q = lvl.quiz[run.qIndex];
          if (q.type === 'order' && run.picked.length === q.lines.length) {
            e.preventDefault();
            confirmOrder();
          }
        }
      } else if (run.stage === 'brief' && e.key === 'Enter') {
        e.preventDefault();
        startQuiz();
      }
    });
  }

  /* ---------------- 初始化 ---------------- */

  function init() {
    touchStreak();
    persist();
    renderAll();
    bindEvents();
    initStars();
    syncViewport();
    window.addEventListener('resize', syncViewport);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
