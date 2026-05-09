// Behaviour for the Atelier variation. Vanilla JS to keep the file lean.

(function(){
  const D = window.TUTORIAL_DATA;
  const T = window.TERM_COMMANDS;

  // ── i18n ────────────────────────────────────────
  const STR = {
    'masthead-date': { zh:'2026 春 · 第一辑', en:'Spring 2026 · vol. one' },
    'nav-paths':     { zh:'学习路径', en:'Paths' },
    'nav-chapters':  { zh:'章节目录', en:'Chapters' },
    'nav-faq':       { zh:'FAQ', en:'FAQ' },
    'hero-eyebrow':  { zh:'一份给所有人的实战手册', en:'A field manual for everyone' },
    'hero-h1':       { zh:'在终端里，<em>与一位<br>会写代码的</em>同事，<br>共事。', en:'In the terminal, <em>working alongside</em><br>a colleague who<br>writes code.' },
    'hero-deck':     { zh:'这是一份关于 <b>Claude Code</b> 与 <b>Codex</b> 的双线教程——从安装、基础命令、提示词写作，到上下文管理、调试 workflow、MCP 扩展、Git 工作流、成本控制与避坑。<b>由面及点，由浅入深</b>，可读、可点、可输入。', en:'A two-track tutorial for <b>Claude Code</b> and <b>Codex</b>: from install and basic commands, through prompt-writing, context management, test-driven debugging, MCP extensions, Git workflows, cost control, and the bruises in between. <b>Read it. Click it. Type into it.</b>' },
    'meta-1-t': { zh:'章节', en:'Chapters' },
    'meta-2-t': { zh:'交互演示', en:'Interactives' },
    'meta-3-t': { zh:'阅读时长', en:'Read time' },
    'meta-4-t': { zh:'最近修订', en:'Last revised' },
    'paths-title': { zh:'选一条线，开始你的旅程。', en:'Pick a track. Begin.' },
    'pull': { zh:'两条路线并行展开。<br>同样的任务，不同的脾气。', en:'Two tracks, side by side.<br>Same task, different temperament.' },
    'toc-title': { zh:'九个章节，按你想要的顺序读。', en:'Nine chapters. Read them in any order.' },
    'ch1-title': { zh:'命令行：第一次握手。', en:'The command line: a first handshake.' },
    'ch1-side-1': { zh:'本章学习', en:'You will learn' },
    'ch1-side-1v':{ zh:'/help · /init · /clear · plan / edit / agent 模式', en:'/help · /init · /clear · plan / edit / agent modes' },
    'ch1-side-2': { zh:'前置条件', en:'Prerequisites' },
    'ch1-side-2v':{ zh:'已经完成第 01 章安装。', en:'You finished chapter 01 (install).' },
    'ch1-side-3': { zh:'演示', en:'Demo' },
    'ch1-side-3v':{ zh:'下面是一个可输入的"假终端"——试着敲一些命令。', en:'A type-in faux terminal — try a few commands below.' },
    'ch1-p1':     { zh:'大多数图形界面都把"我能做什么"摆在你眼前。命令行不一样：你必须 <em>问它</em> 你能做什么。这听起来令人沮丧，其实是它的解放——一旦你学会 <code>/help</code>，整个工具的版图就会缓缓展开在你面前。', en:'Most GUIs show you what you can do. A CLI does not — you have to <em>ask</em>. This sounds frustrating; it is liberating. Once you learn <code>/help</code>, the whole tool unfurls in front of you.' },
    'ch1-p2':     { zh:'下面这个交互式终端不连接真实模型，但它会按 Claude Code 与 Codex CLI 的真实输出格式回应你的命令。先试试 <code>/help</code>。', en:'The interactive terminal below does not call a real model, but it responds in the format Claude Code and Codex CLI actually use. Try <code>/help</code>.' },
    'ch1-h3':     { zh:'关键指令速查', en:'A quick reference' },
    'ch1-p3':     { zh:'把这些当成 IDE 里的快捷键——头三天不用全记住，但第四天它们会让你飞起来。', en:'Treat these like IDE shortcuts. You will not remember them on day three; on day four they will fly with you.' },
    'ch2-title':  { zh:'写好一句话，胜过写一千行。', en:'Write one good sentence. Skip a thousand lines.' },
    'ch2-side-1': { zh:'本章学习', en:'You will learn' },
    'ch2-side-1v':{ zh:'提示词的结构、上下文、约束、验收标准', en:'Prompt structure, context, constraints, acceptance' },
    'ch2-side-2': { zh:'沙盒', en:'Sandbox' },
    'ch2-side-2v':{ zh:'右侧两个框可编辑——改改看分数怎么变。', en:'Both panels are editable — watch the score change.' },
    'ch2-p1':     { zh:'"帮我修一下登录"——这是大多数 prompt 的样子。它没有错，只是太单薄。模型会去猜你想要什么，然后给你一个"也许还行"的答案。把信息密度往上推一档，结果会立刻不同。', en:'"Help me fix the login." — most prompts look like this. It is not wrong, just thin. The model guesses what you want and ships something that is "probably fine". Crank the density one notch and the result changes immediately.' },
    'ch2-p2':     { zh:'一个好提示词是给 AI 同事的"工单"，不是搜索框查询。它至少要回答四件事：<em>在哪里</em>（文件、范围）、<em>是什么</em>（症状或目标）、<em>不要做什么</em>（约束）、<em>怎么算完成</em>（验收）。', en:'A good prompt is a ticket for an AI teammate, not a search query. It answers four things: <em>where</em> (files, scope), <em>what</em> (symptom or goal), <em>what not to do</em> (constraints), <em>what done looks like</em> (acceptance).' },
    'pb-bad':     { zh:'含糊的请求', en:'Vague request' },
    'pb-bad-text':{ zh:'帮我修一下登录页面的 bug', en:'help me fix the login bug' },
    'pb-bad-result': { zh:'缺少：症状、复现步骤、相关文件、期望结果。模型会做出过多假设。', en:'Missing: symptoms, repro, files, expected outcome. Model has to guess too much.' },
    'pb-bad-score':{ zh:'命中度 1/5', en:'Score 1 / 5' },
    'pb-good':    { zh:'具体而克制', en:'Specific and restrained' },
    'pb-good-text':{ zh:'登录页（src/auth/Login.tsx）在 Safari 上点"登录"无响应，Chrome 正常。Network 显示请求未发出。先定位原因，给出一个最小修复，不要重构。完成后跑 npm test 确认 auth.spec.ts 通过。', en:'Login page (src/auth/Login.tsx): clicking "Sign in" does nothing in Safari, works in Chrome. Network tab shows the request never fires. First locate the cause, then propose a minimal fix — do not refactor. After applying, run npm test and confirm auth.spec.ts passes.' },
    'pb-good-result': { zh:'命中：文件路径、症状、对照、约束（不重构）、验收标准（测试通过）。', en:'Hits: file path, symptom, contrast, constraint (no refactor), acceptance (tests green).' },
    'pb-good-score':{ zh:'命中度 5/5', en:'Score 5 / 5' },
    'foot-h-1':   { zh:'关于这本手册', en:'About this manual' },
    'foot-h-2':   { zh:'其他方向', en:'Other directions' },
    'foot-h-3':   { zh:'资源', en:'Resources' },
    'foot-p':     { zh:'教程是一份手稿，永远在修订。这是 Atelier 视觉方向的预览版——还有 Terminal、Studio Modern 两个方向供你比较。', en:'A tutorial is a manuscript, always being revised. This is the Atelier visual direction — Terminal and Studio Modern are also available for comparison.' },
  };

  let lang = 'zh';
  function applyLang(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (STR[k] && STR[k][lang]) el.innerHTML = STR[k][lang];
    });
    // language buttons
    document.querySelectorAll('#lang button').forEach(b => {
      b.classList.toggle('on', b.dataset.lang === lang);
    });
    renderPaths();
    renderToc();
    document.getElementById('qs').placeholder = lang==='en'
      ? 'Search a topic — "CLAUDE.md", "cost", "MCP" …'
      : '搜索一个知识点："CLAUDE.md"、"成本"、"MCP"…';
  }
  document.querySelectorAll('#lang button').forEach(b => {
    b.addEventListener('click', () => { lang = b.dataset.lang; applyLang(); });
  });

  // ── path picker ─────────────────────────────────
  let activePath = 'claude-code';
  function renderPaths(){
    const grid = document.getElementById('paths-grid');
    grid.innerHTML = '';
    D.paths.forEach(p => {
      const card = document.createElement('div');
      card.className = 'path-card';
      card.dataset.vendor = p.vendor;
      card.dataset.active = String(p.id === activePath);
      const pct = Math.round(p.progress * 100);
      card.innerHTML = `
        <div class="path-eyebrow"><span class="path-mark"></span>${p.vendor === 'claude' ? 'Anthropic' : 'OpenAI'} · ${lang==='en'?'track':'路线'}</div>
        <h3 class="path-name"><em>${p.name[lang]}</em></h3>
        <div class="path-meta">${p.flavor[lang]}</div>
        <p class="path-desc">${p.desc[lang]}</p>
        <div class="path-bar"><div class="path-bar-fill" style="width:${pct}%"></div></div>
        <div class="path-progress">
          <span>${lang==='en'?'progress':'已读进度'}</span>
          <span>${pct}% · ${Math.round(p.lessons*p.progress)}/${p.lessons}</span>
        </div>
      `;
      card.addEventListener('click', () => { activePath = p.id; renderPaths(); });
      grid.appendChild(card);
    });
  }

  // ── chapter list ─────────────────────────────────
  function readDone(){
    try { return JSON.parse(localStorage.getItem('atelier-done') || '{}'); }
    catch(e) { return {}; }
  }
  function writeDone(map){ localStorage.setItem('atelier-done', JSON.stringify(map)); }
  let doneMap = (function(){
    const m = readDone();
    D.chapters.forEach(c => { if (m[c.id] === undefined) m[c.id] = !!c.done; });
    return m;
  })();
  writeDone(doneMap);

  function renderToc(){
    const list = document.getElementById('toc');
    list.innerHTML = '';
    D.chapters.forEach(c => {
      const li = document.createElement('li');
      li.className = 'toc-row';
      li.dataset.done = String(!!doneMap[c.id]);
      li.innerHTML = `
        <span class="toc-num">${c.num}</span>
        <h3 class="toc-title">${c.title[lang]}<small>${c.sub[lang]}</small></h3>
        <span class="toc-difficulty">${c.difficulty[lang]}</span>
        <span class="toc-time">${c.time}</span>
        <span class="toc-arrow">→</span>
      `;
      li.addEventListener('click', () => {
        doneMap[c.id] = !doneMap[c.id];
        writeDone(doneMap);
        li.dataset.done = String(doneMap[c.id]);
      });
      list.appendChild(li);
    });
  }

  // ── search ──────────────────────────────────────
  const qs = document.getElementById('qs');
  const qsResults = document.getElementById('qs-results');
  function search(q){
    if (!q.trim()){ qsResults.hidden = true; qsResults.innerHTML = ''; return; }
    const ql = q.toLowerCase();
    const hits = D.chapters.filter(c => {
      return c.title.zh.toLowerCase().includes(ql) ||
             c.title.en.toLowerCase().includes(ql) ||
             c.sub.zh.toLowerCase().includes(ql) ||
             c.sub.en.toLowerCase().includes(ql) ||
             c.tags.some(t => t.toLowerCase().includes(ql));
    });
    qsResults.hidden = false;
    if (hits.length === 0){
      qsResults.innerHTML = `<div class="qs-result"><span class="qs-result-num">—</span><span class="qs-result-title">${lang==='en'?'No match. Try another keyword.':'没有匹配。换个关键词试试。'}</span></div>`;
      return;
    }
    qsResults.innerHTML = hits.map(c => `
      <div class="qs-result" data-id="${c.id}">
        <span class="qs-result-num">${c.num}</span>
        <span class="qs-result-title">${c.title[lang]} <span style="color:var(--ink-3);font-size:12px"> — ${c.sub[lang]}</span></span>
        <span class="qs-result-tag">${c.difficulty[lang]}</span>
      </div>
    `).join('');
    qsResults.querySelectorAll('.qs-result').forEach(el => {
      el.addEventListener('click', () => {
        // jump to chapters TOC then highlight (we only have ch-1 / ch-2 below)
        const target = document.getElementById('chapter-1');
        if (target) target.scrollIntoView({behavior:'smooth', block:'start'});
        qsResults.hidden = true;
        qs.value = '';
      });
    });
  }
  qs.addEventListener('input', e => search(e.target.value));
  qs.addEventListener('blur',  () => setTimeout(() => qsResults.hidden = true, 180));
  qs.addEventListener('focus', () => { if (qs.value) search(qs.value); });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k'){ e.preventDefault(); qs.focus(); qs.select(); }
  });

  // ── faux terminal ───────────────────────────────
  const term = document.getElementById('term-body');
  const SUGGEST_ZH = ['/help', '/init', '/cost', '/diff', '重构 utils.ts，改用 async/await'];
  const SUGGEST_EN = ['/help', '/init', '/cost', '/diff', 'refactor utils.ts to async/await'];
  let history = [];

  function termIntro(){
    return [
      { kind:'out', text: lang==='en'
        ? '✻ Welcome to Claude Code v2.4.0  (faux session — read-only sandbox)'
        : '✻ 欢迎来到 Claude Code v2.4.0  （假会话 · 只读沙盒）' },
      { kind:'out', text: lang==='en'
        ? '   Try /help or describe a task in plain language.'
        : '   试试 /help，或者用大白话描述一个任务。' },
    ];
  }

  function lineHTML(L){
    const cls = L.kind === 'ok' ? 'ok' : (L.kind === 'warn' ? 'warn' : 'out');
    const safe = String(L.text).replace(/&/g,'&amp;').replace(/</g,'&lt;');
    return `<div class="term-line"><span class="${cls}">${safe}</span></div>`;
  }
  function promptHTML(cmd){
    const safe = (cmd||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
    return `<div class="term-line"><span class="prompt">❯</span> <span class="cwd">~/web-app</span> <span class="cmd">${safe}</span></div>`;
  }

  function paint(){
    let html = history.map(h => h.kind === 'cmd' ? promptHTML(h.text) : lineHTML(h)).join('');
    // active input
    html += `
      <div class="term-line term-input-row">
        <span class="prompt">❯</span>
        <span class="cwd">~/web-app</span>
        <input class="term-input" id="term-input" autocomplete="off" spellcheck="false" />
        <span class="cursor" id="term-cursor"></span>
      </div>
      <div class="term-suggest" id="term-suggest">
        ${(lang==='en'?SUGGEST_EN:SUGGEST_ZH).map(s => `<button data-cmd="${s.replace(/"/g,'&quot;')}">${s}</button>`).join('')}
      </div>
    `;
    term.innerHTML = html;
    const inp = document.getElementById('term-input');
    inp.focus();
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter'){
        const v = inp.value.trim();
        if (!v) return;
        run(v);
      }
    });
    term.querySelectorAll('#term-suggest button').forEach(b => {
      b.addEventListener('click', () => { run(b.dataset.cmd); });
    });
    // hide cursor while typing
    inp.addEventListener('input', () => {
      document.getElementById('term-cursor').style.display = inp.value ? 'none' : 'inline-block';
    });
    term.scrollTop = term.scrollHeight;
  }

  function run(text){
    history.push({ kind:'cmd', text });
    let out;
    if (text.startsWith('/')){
      const [c, ...rest] = text.split(' ');
      const fn = T[c];
      if (fn) out = fn(rest.join(' '), lang);
      else out = T['__unknown'](text, lang);
    } else {
      out = T['__natural'](text, lang);
    }
    history = history.concat(out);
    paint();
  }

  function termInit(){
    history = termIntro();
    paint();
  }
  termInit();

  // ── language re-init terminal on switch ─────────
  document.querySelectorAll('#lang button').forEach(b => {
    b.addEventListener('click', () => { termInit(); });
  });

  applyLang();
})();
