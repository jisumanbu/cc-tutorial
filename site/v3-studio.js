// Studio Modern variation behaviour. Adds compare-slider + decision tree.

(function(){
  const D = window.TUTORIAL_DATA;

  const STR = {
    'nav-1':{zh:'路径',en:'Paths'}, 'nav-2':{zh:'章节',en:'Chapters'},
    'nav-3':{zh:'选工具',en:'Choose tool'}, 'nav-4':{zh:'更新日志',en:'Changelog'},
    'pill':{zh:'教程 · v0.1',en:'Tutorial · v0.1'},
    'eyebrow-rest':{zh:'更新于 2026 · 9 章 · 8 个交互演示',en:'Updated 2026 · 09 chapters · 08 interactives'},
    'hero-h1':{zh:'一份关于 <span class="accent">Claude Code</span> 与 <span class="accent">Codex</span> 的实战教程。',en:'A practical tutorial for <span class="accent">Claude Code</span> & <span class="accent">Codex</span>.'},
    'hero-lede':{zh:'两条独立的学习路线，覆盖从安装到 PR 工作流的 9 个章节。每个知识点都配 <b>可输入的演示</b>、<b>对比滑块</b>、<b>提示词沙盒</b>、<b>决策树</b> —— 把"和 AI 写代码"变成一个可重复的工程过程。',en:'Two parallel tracks covering 9 chapters from install to PR workflow. Every topic comes with a <b>type-in demo</b>, <b>compare slider</b>, <b>prompt sandbox</b>, or <b>decision tree</b> — turning "coding with AI" into a repeatable engineering process.'},
    'cta-1':{zh:'开始 Claude Code 路线 →',en:'Start Claude Code track →'},
    'cta-2':{zh:'开始 Codex 路线 →',en:'Start Codex track →'},
    'cta-3':{zh:'用决策树选一个',en:'Use the decision tree'},
    's1t':{zh:'章节',en:'Chapters'},'s2t':{zh:'交互',en:'Interactives'},
    's3t':{zh:'阅读时长',en:'Read time'},'s4t':{zh:'最近更新',en:'Last updated'},
    'paths-title':{zh:'两条线，先选一条。',en:'Two tracks. Pick one to begin.'},
    'paths-sub':{zh:'当然你也可以两条都读——它们是有意并行的。',en:'Or read both — they are deliberately parallel.'},
    'cmp-1':{zh:'(同一任务 · plan-then-edit)',en:'(plan-then-edit · same task)'},
    'cmp-2':{zh:'(同一任务 · 快速 agent)',en:'(quick agent · same task)'},
    'cmp-task':{zh:'任务 · 把 src/utils.ts 重构为 async/await',en:'TASK · refactor src/utils.ts to use async/await'},
    'cmp-task-2':{zh:'任务 · 把 src/utils.ts 重构为 async/await',en:'TASK · refactor src/utils.ts to use async/await'},
    'toc-title':{zh:'九个章节 · 任意顺序阅读',en:'Nine chapters · read in any order'},
    'toc-sub':{zh:'点一行标记已读 · 本地保存',en:'Click a row to mark it done · saved locally'},
    'dt-title':{zh:'决策树 · 你的场景该用哪个？',en:'Decision tree · which one for your scenario?'},
    'dt-sub':{zh:'两个问题，一个推荐。',en:'Two questions. One recommendation.'},
    'dt-q1':{zh:'第 1 / 2 题',en:'Question 1 of 2'},
    'dt-h1':{zh:'你主要在哪里写代码？',en:'Where do you mostly write code?'},
    'dt-q1-1':{zh:'本地 IDE / 终端',en:'Local IDE / terminal'},
    'dt-q1-2':{zh:'远程服务器 / 云沙盒',en:'Remote servers / cloud sandbox'},
    'dt-q1-3':{zh:'直接在 GitHub PR 里',en:'Right inside GitHub PRs'},
    'dt-q2':{zh:'第 2 / 2 题',en:'Question 2 of 2'},
    'dt-h2':{zh:'你最看重哪一点？',en:'What matters most to you?'},
    'dt-q2-1':{zh:'严谨：每步先 plan 后改',en:'Rigor — plan first, edit later'},
    'dt-q2-2':{zh:'速度：能并行就并行',en:'Speed — parallel where possible'},
    'dt-q2-3':{zh:'在场感：我想看每一步',en:'Presence — I want to see every step'},
    'foot-h-1':{zh:'关于',en:'About'},
    'foot-h-2':{zh:'其他方向',en:'Other directions'},
    'foot-h-3':{zh:'资源',en:'Resources'},
    'foot-p':{zh:'同样的内容，更接近"产品文档"的呈现方式。也可以试试编辑感（atelier）或终端感（terminal）两个非常不同的氛围。',en:'A modern-docs rendering of the same tutorial. Same content, more product-shaped. Try the editorial or terminal versions for very different moods.'},
  };

  let lang = 'zh';
  function applyLang(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (STR[k] && STR[k][lang]) el.innerHTML = STR[k][lang];
    });
    document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.lang===lang));
    renderPaths(); renderToc();
    document.getElementById('qs').placeholder = lang==='en'
      ? 'Search — "CLAUDE.md", "cost", "mcp" …'
      : '搜索 — "CLAUDE.md", "成本", "mcp" …';
  }
  document.querySelectorAll('#lang button').forEach(b => {
    b.addEventListener('click', () => { lang = b.dataset.lang; applyLang(); });
  });

  // ── paths ────────────────────────────────────
  let activePath = 'claude-code';
  function renderPaths(){
    const grid = document.getElementById('paths-grid');
    grid.innerHTML = '';
    D.paths.forEach(p => {
      const el = document.createElement('div');
      el.className = 'path';
      el.dataset.vendor = p.vendor;
      el.dataset.active = String(p.id===activePath);
      const pct = Math.round(p.progress*100);
      el.innerHTML = `
        <div class="head">
          <span class="badge">${p.vendor==='claude'?'C':'X'}</span>
          <span class="vendor">${p.vendor==='claude'?'Anthropic':'OpenAI'}</span>
        </div>
        <h3>${p.name[lang]}</h3>
        <div class="flavor">${p.flavor[lang]}</div>
        <p>${p.desc[lang]}</p>
        <div class="barrow"><span>${lang==='en'?'Progress':'已读进度'}</span><b>${pct}% · ${Math.round(p.lessons*p.progress)}/${p.lessons}</b></div>
        <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
      `;
      el.addEventListener('click', () => { activePath = p.id; renderPaths(); });
      grid.appendChild(el);
    });
  }

  // ── compare slider ───────────────────────────
  const handle = document.getElementById('cb-handle');
  const clip = document.getElementById('cb-clip');
  const body = document.getElementById('cb-body');
  let dragging = false;
  function setX(px){
    const r = body.getBoundingClientRect();
    const x = Math.max(40, Math.min(r.width-40, px - r.left));
    const pct = (x / r.width) * 100;
    handle.style.left = pct + '%';
    clip.style.clipPath = `inset(0 ${100-pct}% 0 0)`;
  }
  // initial
  setTimeout(() => { const r = body.getBoundingClientRect(); setX(r.left + r.width*0.5); }, 50);
  handle.addEventListener('mousedown', e => { dragging = true; e.preventDefault(); });
  window.addEventListener('mousemove', e => { if (dragging) setX(e.clientX); });
  window.addEventListener('mouseup', () => dragging = false);
  body.addEventListener('click', e => { setX(e.clientX); });
  handle.addEventListener('touchstart', e => { dragging = true; }, {passive:true});
  window.addEventListener('touchmove', e => { if (dragging && e.touches[0]) setX(e.touches[0].clientX); }, {passive:true});
  window.addEventListener('touchend', () => dragging = false);

  // ── toc ──────────────────────────────────────
  function readDone(){ try { return JSON.parse(localStorage.getItem('studio-done')||'{}'); } catch(e){ return {}; } }
  function writeDone(m){ localStorage.setItem('studio-done', JSON.stringify(m)); }
  let doneMap = (function(){
    const m = readDone();
    D.chapters.forEach(c => { if (m[c.id]===undefined) m[c.id]=!!c.done; });
    return m;
  })();
  writeDone(doneMap);

  function renderToc(){
    const list = document.getElementById('toc');
    list.innerHTML = '';
    D.chapters.forEach(c => {
      const r = document.createElement('div');
      r.className = 'toc-row';
      r.dataset.done = String(!!doneMap[c.id]);
      r.innerHTML = `
        <span class="n">${c.num}</span>
        <span class="ttl">${c.title[lang]}<small>${c.sub[lang]}</small></span>
        <span class="diff">${c.difficulty[lang]}</span>
        <span class="tm">${c.time}</span>
        <span class="arr">→</span>
      `;
      r.addEventListener('click', () => {
        doneMap[c.id] = !doneMap[c.id]; writeDone(doneMap);
        r.dataset.done = String(doneMap[c.id]);
      });
      list.appendChild(r);
    });
  }

  // ── search ───────────────────────────────────
  const qs = document.getElementById('qs');
  const qsr = document.getElementById('qs-results');
  function search(q){
    if (!q.trim()){ qsr.hidden=true; qsr.innerHTML=''; return; }
    const ql = q.toLowerCase();
    const hits = D.chapters.filter(c => (
      c.title.zh.toLowerCase().includes(ql) || c.title.en.toLowerCase().includes(ql) ||
      c.sub.zh.toLowerCase().includes(ql) || c.sub.en.toLowerCase().includes(ql) ||
      c.tags.some(t => t.toLowerCase().includes(ql))
    ));
    qsr.hidden = false;
    if (!hits.length){
      qsr.innerHTML = `<div class="qs-row"><span class="n">—</span><span class="ttl">${lang==='en'?'No match.':'没有匹配。'}</span><span class="tag"></span></div>`;
      return;
    }
    qsr.innerHTML = hits.map(c => `
      <div class="qs-row" data-id="${c.id}">
        <span class="n">${c.num}</span>
        <span class="ttl">${c.title[lang]}<small>${c.sub[lang]}</small></span>
        <span class="tag">${c.difficulty[lang]}</span>
      </div>
    `).join('');
    qsr.querySelectorAll('.qs-row').forEach(el => {
      el.addEventListener('click', () => { document.getElementById('chapters').scrollIntoView({behavior:'smooth'}); qsr.hidden=true; qs.value=''; });
    });
  }
  qs.addEventListener('input', e => search(e.target.value));
  qs.addEventListener('blur',  () => setTimeout(() => qsr.hidden=true, 180));
  qs.addEventListener('focus', () => { if (qs.value) search(qs.value); });
  document.addEventListener('keydown', e => {
    if ((e.metaKey||e.ctrlKey) && e.key==='k'){ e.preventDefault(); qs.focus(); qs.select(); }
  });

  // ── decision tree ────────────────────────────
  const tree = { env:null, prio:null };
  function recommend(){
    if (!tree.env || !tree.prio){ document.getElementById('tree-result').classList.add('hide'); return; }
    let pick = 'claude'; // default
    if (tree.env==='cloud' || tree.env==='github') pick = 'codex';
    if (tree.prio==='speed') pick = (tree.env==='local' ? 'codex' : 'codex');
    if (tree.prio==='rigor') pick = 'claude';
    if (tree.prio==='hands') pick = 'claude';
    if (tree.env==='github' && tree.prio!=='hands') pick = 'codex';

    const el = document.getElementById('tree-result');
    el.classList.remove('hide');
    const isCx = pick==='codex';
    const why = {
      claude: { zh:'Claude Code 在 plan→edit 模式下，先把方案讲给你听再动手；加上 CLAUDE.md，它会越用越懂你的项目。适合本地开发、追求严谨、想看每一步的人。', en:'In plan→edit mode, Claude Code lays out the plan before touching files; with CLAUDE.md it learns your project. Best for local dev, rigour, and presence.' },
      codex:  { zh:'Codex 擅长云端长任务、直接进 PR、并行多个 agent。如果你大部分时间在 GitHub 或远程开发，并且想要速度，Codex 会更顺手。', en:'Codex shines at long cloud tasks, PR-native flows, and parallel agents. If most of your time is on GitHub or remote, and you want speed, Codex feels more natural.' }
    };
    el.innerHTML = `
      <div class="tree-pick ${isCx?'codex':''}">${lang==='en'?'Recommended':'推荐'} · ${isCx?'Codex':'Claude Code'}</div>
      <div class="tree-text">${why[pick][lang]}<br><br><b>${lang==='en'?'Pro tip':'小贴士'}：</b>${lang==='en'?'You can absolutely use both — many teams keep Claude Code for "deep work" sessions and Codex for "shipping queue".':'两个都用也完全可以——很多团队把 Claude Code 用在"深度任务"，把 Codex 用在"出货队列"。'}</div>
    `;
  }
  document.querySelectorAll('.tree-opts').forEach(group => {
    const q = group.dataset.q;
    group.querySelectorAll('.tree-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        group.querySelectorAll('.tree-opt').forEach(o => o.classList.remove('on'));
        opt.classList.add('on');
        tree[q] = opt.dataset.v;
        recommend();
      });
    });
  });

  // ── hero CTA scroll ───────────────────────────
  document.querySelectorAll('.hero-actions .btn').forEach((b, i) => {
    b.addEventListener('click', () => {
      const target = i === 2 ? 'decision' : 'paths';
      document.getElementById(target).scrollIntoView({behavior:'smooth'});
      if (i === 0) { activePath = 'claude-code'; renderPaths(); }
      if (i === 1) { activePath = 'codex'; renderPaths(); }
    });
  });

  applyLang();
})();
