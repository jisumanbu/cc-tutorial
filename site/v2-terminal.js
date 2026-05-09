// Terminal variation behaviour. Same data, different chrome.

(function(){
  const D = window.TUTORIAL_DATA;
  const T = window.TERM_COMMANDS;

  const STR = {
    'winbar-ttl':   { zh:'cc-tutorial(1) · zsh · 80×40', en:'cc-tutorial(1) · zsh · 80×40' },
    'nav-paths':    { zh:'paths', en:'paths' },
    'nav-chapters': { zh:'chapters', en:'chapters' },
    'hero-name':    { zh:'关于 Claude Code 与 Codex 的双线 CLI 编程教程', en:'a two-track CLI coding tutorial for Claude Code and Codex' },

    'hs-1':         { zh:'a working manual · not a blog post', en:'a working manual · not a blog post' },
    'hs-2':         { zh:'read · play · ship', en:'read · play · ship' },
    'cta-start':    { zh:'→ 60 秒开始', en:'→ start · 60 sec' },
    'cta-jump':     { zh:'↳ 直接看目录', en:'↳ jump to chapters' },
    'rail-ttl':     { zh:'目录 · contents', en:'contents' },
    'he-rev':       { zh:'手册 · v2026.05', en:'manual · v2026.05' },
    'hero-h1':      { zh:'<span class="hl">Claude Code</span> &amp; <span class="hl">Codex</span><br>实操<span class="blk">教程</span>。', en:'<span class="hl">Claude Code</span> &amp; <span class="hl">Codex</span><br>a working <span class="blk">manual</span>.' },
    'hero-desc':    { zh:'从「装上、跑通、不翻车」到「把整套工作流稳定下来」——<b>9 章 · 8 个交互演示</b>，每一章都可以点、可以输入、可以拖动。不是博客，是一本"用"的手册。', en:'From "install · run · don\'t crash" to "make the whole workflow stick" — <b>9 chapters · 8 live demos</b>. Every chapter is something you can click, type into, or drag. Not a blog — a manual you use.' },
    'grep-lbl':     { zh:'搜索手册', en:'search the manual' },
    'grep-ph':      { zh:'试试：CLAUDE.md · cost · mcp · plan-mode …', en:'try: CLAUDE.md · cost · mcp · plan-mode …' },
    'grep-hint':    { zh:'回车跳转', en:'↵ to jump' },
    'demo-cap-l':   { zh:'// 这是手册里"假终端"的预览', en:'// preview of the in-manual sandbox terminal' },
    'demo-cap-r':   { zh:'▸ ch.02 sandbox', en:'▸ ch.02 sandbox' },
    'ob-h':         { zh:'这是一本"用"的手册，不是"读"的', en:'A manual you use, not a manual you read' },
    'ob-lead':      { zh:'三步把它跑起来。每步可以在 60 秒内完成，全部不需要你装任何东西——可以现在就在浏览器里试。', en:'Three steps to get it moving. Each fits in 60 seconds — no install required, all in this browser tab.' },
    'ob-skip':      { zh:'skip · 我已经熟练 →', en:'skip · I know the drill →' },
    'ob1-h':        { zh:'挑你的工具', en:'Pick your tool' },
    'ob1-p':        { zh:'Claude Code（终端 agent，长会话，强项目记忆）vs Codex（嵌在 ChatGPT，零配置，一次性查询）。两题给你推荐。', en:'Claude Code (terminal agent · persistent sessions · strong project memory) vs Codex (in ChatGPT · zero-config · one-shot). Two questions, one recommendation.' },
    'ob2-h':        { zh:'先在"假终端"摸一遍', en:'Touch the sandbox terminal' },
    'ob2-p':        { zh:'不联网、不计费、不安装。输入 <code>/help</code>、<code>/init</code>、或大白话描述任务，看 CLI 长什么样。', en:'No network · no billing · no install. Type <code>/help</code>, <code>/init</code>, or describe a task in plain English — see what the CLI feels like.' },
    'ob3-h':        { zh:'看懂"项目宪法"', en:'Read the project constitution' },
    'ob3-p':        { zh:'CLAUDE.md / AGENTS.md 是 AI 第一天上班看的备忘录。点开下划线字段看每一行为什么有用。', en:'CLAUDE.md / AGENTS.md is the briefing your AI reads on day one. Click any underlined field to see why that line earns its place.' },
    'm1t': { zh:'章节', en:'CHAPTERS' },
    'm2t': { zh:'交互', en:'INTERACTIVES' },
    'm3t': { zh:'阅读', en:'READ TIME' },
    'm4t': { zh:'修订', en:'REVISED' },
    'paths-title':  { zh:'PATHS · 选一条线开始', en:'PATHS · pick a track' },
    'toc-title':    { zh:'TABLE · 九个章节，按你想要的顺序读', en:'TABLE · nine chapters, any order' },
    'ch1-title':    { zh:'CLI · 第一次握手', en:'CLI · first handshake' },
    'ch1-side-1':   { zh:'学习目标', en:'objectives' },
    'ch1-side-1v':  { zh:'/help · /init · /clear · plan/edit/agent', en:'/help · /init · /clear · plan/edit/agent' },
    'ch1-side-2':   { zh:'前置', en:'prereq' },
    'ch1-side-2v':  { zh:'完成 ch.01 安装', en:'finished ch.01 install' },
    'ch1-side-3':   { zh:'演示', en:'demo' },
    'ch1-side-3v':  { zh:'下面的"假终端"可以输入。', en:'the faux terminal accepts input.' },
    'ch1-p1':       { zh:'大多数 GUI 把"我能做什么"摆在你眼前。<span class="kw">CLI 不一样</span>：你必须 <code>问</code> 它你能做什么。听起来令人沮丧——其实是它的解放。一旦你掌握 <code>/help</code>，整个工具的版图就缓缓展开了。', en:'Most GUIs show what you can do. <span class="kw">A CLI does not</span> — you have to <code>ask</code>. Sounds frustrating; it is liberating. Once you learn <code>/help</code>, the whole tool unfurls.' },
    'ch1-p2':       { zh:'下面的终端不连真实模型，但它会按 Claude Code 与 Codex CLI 的真实输出格式回应你。先试试 <code>/help</code>，再用大白话描述一个任务看看。', en:'The terminal below does not call a real model, but responds in the format Claude Code and Codex CLI actually use. Try <code>/help</code>, then describe a task in plain English.' },
    'ch1-h3':       { zh:'指令速查', en:'quick reference' },
    'ch1-p3':       { zh:'把这些当成 IDE 里的快捷键——头三天不用全记住，但第四天它们会让你飞起来。', en:'Treat these like IDE shortcuts. You will not memorise them by day three; on day four they fly with you.' },
    'ch2-title':    { zh:'PROMPT · 写好一句话胜过一千行', en:'PROMPT · one good sentence beats a thousand lines' },
    'ch2-side-1':   { zh:'学习目标', en:'objectives' },
    'ch2-side-1v':  { zh:'prompt 结构 / 上下文 / 约束 / 验收', en:'structure · context · constraints · acceptance' },
    'ch2-side-2':   { zh:'沙盒', en:'sandbox' },
    'ch2-side-2v':  { zh:'右侧两个框可编辑。', en:'both panels are editable.' },
    'ch2-p1':       { zh:'"帮我修一下登录" 是大多数 prompt 的样子。它没有错，只是太单薄。模型只能猜你要什么，给你一个"也许还行"的答案。把信息密度往上推一档，结果立刻不同。', en:'"help me fix the login" is what most prompts look like. Not wrong, just thin. The model has to guess and ships something probably-fine. Crank the density and the result changes immediately.' },
    'ch2-p2':       { zh:'一个好提示词是给 AI 同事的"工单"，不是搜索框查询。它至少要回答四件事：<code>where</code>（文件、范围）、<code>what</code>（症状或目标）、<code>not</code>（约束）、<code>done</code>（验收）。', en:'A good prompt is a ticket for an AI teammate, not a search query. It answers four things: <code>where</code> (files, scope), <code>what</code> (symptom or goal), <code>not</code> (constraints), <code>done</code> (acceptance).' },
    'pb-bad':       { zh:'// 含糊的请求', en:'// vague request' },
    'pb-bad-text':  { zh:'帮我修一下登录页面的 bug', en:'help me fix the login bug' },
    'pb-bad-result':{ zh:'缺少：症状 · 复现 · 文件 · 期望结果。', en:'Missing: symptom · repro · file · expected outcome.' },
    'pb-bad-score': { zh:'score 1 / 5', en:'score 1 / 5' },
    'pb-good':      { zh:'// 具体而克制', en:'// specific & restrained' },
    'pb-good-text': { zh:'登录页（src/auth/Login.tsx）在 Safari 上点"登录"无响应，Chrome 正常。Network 显示请求未发出。先定位原因，给出一个最小修复，不要重构。完成后跑 npm test 确认 auth.spec.ts 通过。', en:'Login page (src/auth/Login.tsx): clicking "Sign in" does nothing in Safari, works in Chrome. Network tab shows the request never fires. Locate the cause first; propose a minimal fix — do not refactor. After applying, run npm test and confirm auth.spec.ts passes.' },
    'pb-good-result':{zh:'命中：文件 · 症状 · 对照 · 约束 · 验收。', en:'Hits: file · symptom · contrast · constraint · acceptance.' },
    'pb-good-score':{ zh:'score 5 / 5', en:'score 5 / 5' },
    'foot-h-1':     { zh:'// about', en:'// about' },
    'foot-h-2':     { zh:'// directions', en:'// directions' },
    'foot-h-3':     { zh:'// resources', en:'// resources' },
    'foot-p':       { zh:'同样的内容，man-page 风格的渲染。中英都可读。任意切回 atelier 或 studio。', en:'A man-page-flavoured rendering of the same tutorial. Same content, different temperament. Switch to atelier or studio anytime.' },
    // ISSUE #009 Iter 37 · 补最显眼的 5 个章节 h2 标题(英文用户切到 EN 时章节头不再卡住)
    // 完整 i18n(35 缺 key 的剩余 30 个 tag/lead/p)留 Phase 7 polish 单独 1-2 轮处理
    'ch4-h':        { zh:'让 AI 一开会就懂规矩', en:'Make AI follow the rules from line one' },
    'ch5-h':        { zh:'完整一轮任务的五个阶段', en:'The five stages of one complete task' },
    'ch6-h':        { zh:'每个命令都做了一件你已经在做的事', en:'Every command automates a thing you already do' },
    'ch7-h':        { zh:'同一个任务在两个工具里的样子', en:'The same task as seen in both tools' },
    'ch8-h':        { zh:'六种翻车，按发生频率排序', en:'Six common wrecks, sorted by frequency' },
  };

  // ── lang: localStorage > navigator > 'zh' (Phase 5.4)
  let lang = 'zh';
  try {
    const saved = localStorage.getItem('cc.lang');
    if (saved === 'zh' || saved === 'en') lang = saved;
    else if (typeof navigator !== 'undefined' && navigator.language &&
             !navigator.language.toLowerCase().startsWith('zh')) lang = 'en';
  } catch(_){}
  function applyLang(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (STR[k] && STR[k][lang]) el.innerHTML = STR[k][lang];
    });
    document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.lang===lang));
    renderPaths(); renderToc();
    const qs = document.getElementById('qs');
    if (qs) qs.placeholder = lang==='en'
      ? 'try: CLAUDE.md · cost · mcp · plan-mode …'
      : '试试：CLAUDE.md · cost · mcp · plan-mode …';
  }
  document.querySelectorAll('#lang button').forEach(b => {
    b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem('cc.lang', lang); } catch(_){}
      applyLang();
      // ISSUE #010 修复:切语言不重置 term history(用户敲过的命令保留)
      // 旧 history 行的语言不变(原文保留),新命令会用新 lang
      // 只 paint 重渲染输入框 + 建议按钮(它们用 lang 决定占位/按钮文案)
      if (typeof paint === 'function') paint();
    });
  });

  // ── 难度层 (Phase 5.4 · SYLLABUS 全局决策 #4)
  // 小白线性主路径(default) / 中级 / 进阶 — 用 [data-level-only="..."] 显隐章节段落
  (function initLevel(){
    let level = 'beginner';
    try { level = localStorage.getItem('cc.level') || 'beginner'; } catch(_){}
    if (!['beginner','intermediate','advanced'].includes(level)) level = 'beginner';
    document.documentElement.dataset.level = level;
    document.querySelectorAll('#lvl button').forEach(b =>
      b.classList.toggle('on', b.dataset.lvl === level));
    document.querySelectorAll('#lvl button').forEach(b => {
      b.addEventListener('click', () => {
        level = b.dataset.lvl;
        document.documentElement.dataset.level = level;
        document.querySelectorAll('#lvl button').forEach(x =>
          x.classList.toggle('on', x.dataset.lvl === level));
        try { localStorage.setItem('cc.level', level); } catch(_){}
      });
    });
  })();

  // ── paths ───────────────────────────────────────
  let activePath = 'claude-code';
  // initial vendor on html element so CSS/JS swaps render correctly on first paint
  document.documentElement.dataset.vendor = 'claude';
  function renderPaths(){
    const grid = document.getElementById('paths-grid');
    grid.innerHTML = '';
    D.paths.forEach(p => {
      const el = document.createElement('div');
      el.className = 'path';
      el.dataset.vendor = p.vendor;
      el.dataset.active = String(p.id===activePath);
      const pct = Math.round(p.progress*100);
      const cells = 20;
      const filled = Math.round(pct/100*cells);
      let bars = '';
      for (let i=0;i<cells;i++) bars += `<i class="${i<filled?'on':''}"></i>`;
      el.innerHTML = `
        <div class="path-head">
          <span><span class="glyph">▸</span> ${p.vendor==='claude'?'anthropic':'openai'}/${p.id}</span>
          <span>${lang==='en'?'track':'路线'}</span>
        </div>
        <div class="path-body">
          <h3>${p.name[lang]}</h3>
          <div class="flavor">// ${p.flavor[lang]}</div>
          <p>${p.desc[lang]}</p>
          <div class="path-bar">${bars}</div>
          <div class="path-meta">
            <span>${pct}% · ${Math.round(p.lessons*p.progress)}/${p.lessons}</span>
            <span>${lang==='en'?'progress':'已读'}</span>
          </div>
        </div>
      `;
      el.addEventListener('click', () => {
        activePath = p.id;
        document.documentElement.dataset.vendor = p.vendor; // 'claude' | 'codex'
        renderPaths();
        window.dispatchEvent(new CustomEvent('path:change', { detail: { vendor: p.vendor, id: p.id } }));
      });
      grid.appendChild(el);
    });
  }

  // ── toc + progress (Phase 5.6 · 统一 localStorage 双 key 模型)
  // term-done: 兼容原型 JSON 总账(向后兼容)
  // cc.read.<id>: rail 用,Phase 5.4 立的 namespace
  // 写时双写,读时优先 cc.read.<id>,fallback 到 term-done
  // ISSUE #006 修复:cc.read.<id> 单点权威 + term-done 仅作 first-run migration 兜底
  // 之前实现是 term-done 先取再被 cc.read.<id>='0' 强制覆盖,违反"双写双读"承诺
  function readDoneAll(){
    const out = {};
    try {
      // 优先权威源:cc.read.<id> 单点
      D.chapters.forEach(c => {
        const single = localStorage.getItem('cc.read.'+c.id);
        if (single === '1') out[c.id] = true;
        else if (single === '0') out[c.id] = false;
        // single===null:进入下面的 legacy migration
      });
      // 兜底:老 term-done JSON 只对 cc.read.<id> 缺失的 cell 生效
      const legacy = JSON.parse(localStorage.getItem('term-done')||'{}');
      D.chapters.forEach(c => {
        if (out[c.id] === undefined && legacy[c.id] !== undefined) out[c.id] = !!legacy[c.id];
      });
    } catch(_){}
    return out;
  }
  function setDone(id, val){
    doneMap[id] = !!val;
    try {
      localStorage.setItem('term-done', JSON.stringify(doneMap));
      localStorage.setItem('cc.read.'+id, val ? '1' : '0');
    } catch(_){}
    document.dispatchEvent(new CustomEvent('cc:read-changed', { detail:{ id, read: val } }));
  }
  let doneMap = (function(){
    const m = readDoneAll();
    D.chapters.forEach(c => { if (m[c.id]===undefined) m[c.id]=!!c.done; });
    return m;
  })();
  // 启动时把 doneMap 同步到两个 key(确保 cc.read.<id> 也有,rail 启动能读到)
  D.chapters.forEach(c => {
    try {
      localStorage.setItem('cc.read.'+c.id, doneMap[c.id] ? '1' : '0');
    } catch(_){}
  });
  try { localStorage.setItem('term-done', JSON.stringify(doneMap)); } catch(_){}

  function renderToc(){
    const list = document.getElementById('toc');
    list.innerHTML = '';
    D.chapters.forEach(c => {
      const row = document.createElement('div');
      row.className = 'toc-row';
      row.dataset.done = String(!!doneMap[c.id]);
      row.innerHTML = `
        <span class="n">${c.num}</span>
        <span class="ttl">${c.title[lang]}<small>${c.sub[lang]}</small></span>
        <span class="diff">${c.difficulty[lang]}</span>
        <span class="tm">${c.time}</span>
        <span class="arr">▸</span>
      `;
      row.addEventListener('click', () => {
        setDone(c.id, !doneMap[c.id]);
        row.dataset.done = String(doneMap[c.id]);
      });
      list.appendChild(row);
    });
  }

  // 章末"标记已读"按钮(Phase 5.6 · 小白章节内自包含)
  // 监听 [data-mark-read="<id>"] 元素 click,toggle done 状态 + 同步 TOC
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-mark-read]');
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.markRead;
    const next = !doneMap[id];
    setDone(id, next);
    btn.classList.toggle('done', next);
    btn.textContent = next ? '✓ 已读 · click again to undo' : '○ 标记已读';
    // 让 TOC row 也同步
    document.querySelectorAll(`.toc-row`).forEach(row => {
      // 这里没法直接对应 id,但可以重渲染 toc
    });
    renderToc();
  });

  // ── search ──────────────────────────────────────
  const qs = document.getElementById('qs');
  const qsr = document.getElementById('qs-results');
  function search(q){
    if (!q.trim()){ qsr.hidden=true; qsr.innerHTML=''; return; }
    const ql = q.toLowerCase();
    const hits = D.chapters.filter(c => (
      c.title.zh.toLowerCase().includes(ql) ||
      c.title.en.toLowerCase().includes(ql) ||
      c.sub.zh.toLowerCase().includes(ql) ||
      c.sub.en.toLowerCase().includes(ql) ||
      c.tags.some(t => t.toLowerCase().includes(ql))
    ));
    qsr.hidden = false;
    if (!hits.length){
      qsr.innerHTML = `<div class="gres"><span class="n">—</span><span class="arr"></span><span class="ttl">${lang==='en'?'no match.':'没有匹配。'}</span><span class="tag"></span></div>`;
      return;
    }
    qsr.innerHTML = hits.map(c => `
      <div class="gres" data-id="${c.id}">
        <span class="n">${c.num}</span>
        <span class="arr">▸</span>
        <span class="ttl">${c.title[lang]}<small>${c.sub[lang]}</small></span>
        <span class="tag">${c.difficulty[lang]}</span>
      </div>
    `).join('');
    qsr.querySelectorAll('.gres').forEach(el => {
      el.addEventListener('click', () => {
        // ISSUE #011 修复:根据 chapter id 跳到对应 anchor,不再硬编码 #ch1
        const id = el.dataset.id;
        const anchor = CHAPTER_ANCHORS[id] || ('#ch-' + id);
        const target = document.querySelector(anchor);
        if (target) target.scrollIntoView({ behavior:'smooth' });
        qsr.hidden = true; qs.value = '';
      });
    });
  }
  // chapter id → DOM anchor 映射(原型 9 章 ≠ SYLLABUS 9 章导致 anchor 不统一,5.7 polish 时考虑统一)
  const CHAPTER_ANCHORS = {
    'install':  '#ch01-install',
    'cli':      '#ch1',
    'prompt':   '#ch03-prompt',
    'context':  '#ch-context',
    'debug':    '#ch-flow',
    'mcp':      '#ch06-mcp',
    'git':      '#ch-cmpr',
    'cost':     '#ch08-cost',
    'pitfalls': '#ch-pit',
  };
  qs.addEventListener('input', e => search(e.target.value));
  qs.addEventListener('blur',  () => setTimeout(() => qsr.hidden=true, 180));
  qs.addEventListener('focus', () => { if (qs.value) search(qs.value); });
  document.addEventListener('keydown', e => {
    if ((e.metaKey||e.ctrlKey) && e.key==='k'){ e.preventDefault(); qs.focus(); qs.select(); }
  });

  // ── faux terminal ───────────────────────────────
  const term = document.getElementById('term-body');
  let history = [];
  function intro(){
    return [
      { kind:'out', text: lang==='en'
        ? '✻ welcome to claude-code v2.4.0  (faux session — read-only sandbox)'
        : '✻ 欢迎来到 claude-code v2.4.0  （假会话 · 只读沙盒）' },
      { kind:'out', text: lang==='en'
        ? '   try /help, or describe a task in plain language.'
        : '   试试 /help，或者用大白话描述一个任务。' },
    ];
  }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function paint(){
    let html = history.map(h => {
      if (h.kind==='cmd') return `<div class="term-line"><span class="prompt">❯</span> <span class="cwd">~/web-app</span> <span class="cmd">${esc(h.text)}</span></div>`;
      const cls = h.kind==='ok'?'ok':(h.kind==='warn'?'warn':'out');
      return `<div class="term-line"><span class="${cls}">${esc(h.text)}</span></div>`;
    }).join('');
    html += `
      <div class="term-line term-input-row">
        <span class="prompt">❯</span><span class="cwd">~/web-app</span>
        <input class="term-input" id="term-input" autocomplete="off" spellcheck="false" />
        <span class="cursor" id="term-cursor"></span>
      </div>
      <div class="term-suggest">
        ${(lang==='en'?['/help','/init','/cost','/diff','/demo fail-and-fix','refactor utils.ts to async/await']:['/help','/init','/cost','/diff','/demo fail-and-fix','重构 utils.ts，改用 async/await']).map(s => `<button data-cmd="${s.replace(/"/g,'&quot;')}">${s}</button>`).join('')}
      </div>`;
    term.innerHTML = html;
    const inp = document.getElementById('term-input');
    inp.focus();
    inp.addEventListener('keydown', e => {
      if (e.key==='Enter'){ const v = inp.value.trim(); if (v) run(v); }
    });
    inp.addEventListener('input', () => {
      document.getElementById('term-cursor').style.display = inp.value ? 'none' : 'inline-block';
    });
    term.querySelectorAll('.term-suggest button').forEach(b => b.addEventListener('click', () => run(b.dataset.cmd)));
    term.scrollTop = term.scrollHeight;
  }
  function run(text){
    history.push({ kind:'cmd', text });
    let out;
    if (text.startsWith('/')){
      const [c, ...rest] = text.split(' ');
      const fn = T[c]; out = fn ? fn(rest.join(' '), lang) : T['__unknown'](text, lang);
    } else { out = T['__natural'](text, lang); }
    history = history.concat(out); paint();
  }
  function termInit(){ history = intro(); paint(); }

  applyLang();
  termInit();
})();
