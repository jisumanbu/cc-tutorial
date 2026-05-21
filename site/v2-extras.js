/* v2-extras.js — Terminal direction add-ons:
 *   tweaks panel, cheat sheet, CLAUDE.md viewer,
 *   workflow drag, compare slider, decision tree.
 */
(function(){
  'use strict';

  const $ = (s, r) => (r||document).querySelector(s);
  const $$ = (s, r) => Array.from((r||document).querySelectorAll(s));

  // ─────────────────────────────────────────────────────────────────
  // 1. TWEAKS PANEL · localStorage 持久化(Phase 5.4)
  // ─────────────────────────────────────────────────────────────────
  // 加载顺序:hard defaults → localStorage → window.TWEAKS_DEFAULTS(host 注入,优先级最高)
  const _savedTweaks = (() => {
    try { return JSON.parse(localStorage.getItem('cc.tweaks')) || {}; }
    catch(_) { return {}; }
  })();
  const TWEAKS = Object.assign({
    theme: 'dark', accent: 'green', font: 'jetbrains',
    hero: 'banner', progress: 'show', motion: 'full',
  }, _savedTweaks, window.TWEAKS_DEFAULTS || {});

  // R9 Phase E V3b-3 · progress 三态 (show / minimal / off) · 向后兼容
  // 旧值映射: 'on' -> 'show' (R8 默认), 'hide' -> 'off' (语义对齐)
  // ritual-coordination.md §5 定义全部 ritual 显隐契约
  function normalizeProgress(v){
    if (v === 'on')   return 'show';
    if (v === 'hide') return 'off';
    if (v === 'show' || v === 'minimal' || v === 'off') return v;
    return 'show'; // fallback
  }
  TWEAKS.progress = normalizeProgress(TWEAKS.progress);

  function applyTweaks(){
    const h = document.documentElement;
    h.dataset.theme    = TWEAKS.theme;
    h.dataset.accent   = TWEAKS.accent;
    h.dataset.font     = TWEAKS.font;
    h.dataset.hero     = TWEAKS.hero;
    h.dataset.progress = normalizeProgress(TWEAKS.progress);
    // R9 Phase E A.S1 · prefers-reduced-motion 优先级:OS reduce > user 'full' override
    // (用户在 Tweaks 选 motion=full,但 OS 启用 reduce 时仍强制 off,WCAG 2.3.3)
    let motion = TWEAKS.motion;
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        motion = 'off';
      }
    } catch(_) {}
    h.dataset.motion   = motion;
    // labels
    const lbl = (k)=>{ const e=$('#lbl-'+k); if(e) e.textContent = TWEAKS[k]; };
    lbl('theme'); lbl('accent'); lbl('font'); lbl('hero');
    lbl('progress'); lbl('motion');
    // seg button on-states + NP1-5 · aria-pressed 同步
    $$('.tweakr-seg').forEach(seg=>{
      const k = seg.dataset.key;
      $$('button', seg).forEach(b=>{
        const on = b.dataset.v === TWEAKS[k];
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
    $$('.tweakr-swatches').forEach(sw=>{
      const k = sw.dataset.key;
      $$('.tweakr-sw', sw).forEach(b=>{
        const on = b.dataset.v === TWEAKS[k];
        b.classList.toggle('on', on);
        // role="radio" elements use aria-checked, not aria-pressed (WCAG 4.1.2)
        b.setAttribute('aria-checked', on ? 'true' : 'false');
        b.removeAttribute('aria-pressed');
      });
    });
  }

  function setTweak(k, v){
    // R9 Phase E V3b-3 · progress 三态归一化(legacy 'on' / 'hide' 不破坏)
    if (k === 'progress') v = normalizeProgress(v);
    if (TWEAKS[k] === v) return;
    TWEAKS[k] = v;
    applyTweaks();
    // 持久化 6 项 Tweaks(Phase 5.4)
    try { localStorage.setItem('cc.tweaks', JSON.stringify(TWEAKS)); } catch(_) {}
    // 保留 host edit-mode 协议(Claude Design IDE 编辑预览用,生产无害)
    try {
      window.parent.postMessage({type:'__edit_mode_set_keys', edits:{[k]:v}}, '*');
    } catch(e) {}
  }

  // R9 V3b-1 · 自动给 ritual aside 加 data-tier(forward-compat:无论 fixer-A-p1 / fixer-B6b
  //          是否还在路上,只要 markup 落地,initTweaks 会一次性补 data-tier)
  // spec: docs/superpowers/specs/ritual-coordination.md §3
  function tagRitualTiers(){
    $$('.chap-quiz').forEach(el => { if (!el.dataset.tier) el.dataset.tier = 'quiz'; });
    $$('.related'  ).forEach(el => { if (!el.dataset.tier) el.dataset.tier = 'related'; });
    $$('.ch-capstone').forEach(el => { if (!el.dataset.tier) el.dataset.tier = 'capstone'; });
  }

  function initTweaks(){
    tagRitualTiers();
    applyTweaks();
    // segment buttons
    $$('.tweakr-seg').forEach(seg=>{
      const k = seg.dataset.key;
      seg.addEventListener('click', e=>{
        const b = e.target.closest('button');
        if (!b) return;
        setTweak(k, b.dataset.v);
      });
    });
    // swatches
    $$('.tweakr-swatches').forEach(sw=>{
      const k = sw.dataset.key;
      sw.addEventListener('click', e=>{
        const b = e.target.closest('.tweakr-sw');
        if (!b) return;
        setTweak(k, b.dataset.v);
      });
    });

    // panel show/hide
    const panel  = $('#tweakr');
    const handle = $('#tweakr-handle');
    const close  = $('#tweakr-close');
    function show(){
      panel.classList.remove('hide');
      handle.classList.add('hide');
    }
    function hide(){
      panel.classList.add('hide');
      handle.classList.remove('hide');
      try { window.parent.postMessage({type:'__edit_mode_dismissed'}, '*'); } catch(e) {}
    }
    handle.addEventListener('click', show);
    close.addEventListener('click', hide);

    // host edit-mode protocol
    window.addEventListener('message', e=>{
      const d = e.data || {};
      if (d.type === '__activate_edit_mode')   show();
      if (d.type === '__deactivate_edit_mode') hide();
    });
    try { window.parent.postMessage({type:'__edit_mode_available'}, '*'); } catch(e) {}
  }

  // ─────────────────────────────────────────────────────────────────
  // 2. CHEAT SHEET · R9 Phase E i18n {zh,en} refactor
  // ─────────────────────────────────────────────────────────────────
  const CHEATS = {
    session: [
      { c:'claude',         d:{ zh:'启动 Claude Code 交互式会话',         en:'start an interactive Claude Code session' },        ex:'$ claude\n  use --model sonnet to pick a model · --resume to continue' },
      { c:'codex',          d:{ zh:'启动 OpenAI Codex CLI',               en:'start the OpenAI Codex CLI' },                      ex:'$ codex\n  authenticated via your ChatGPT subscription' },
      { c:'/clear',         d:{ zh:'清空当前上下文,从头来',               en:'wipe the current context and start fresh' },        ex:'> /clear\n  context wiped · CLAUDE.md is re-read on next prompt' },
      { c:'/compact',       d:{ zh:'摘要式压缩历史消息以省 token',         en:'summarise history to save tokens' },                ex:'> /compact\n  184k → ~40k · keeps decisions, drops scratch' },
      { c:'/resume',        d:{ zh:'从上次断点恢复会话',                   en:'resume the most recent session' },                  ex:'$ claude --resume\n  picks the most recent session in this repo' },
      { c:'/exit',          d:{ zh:'结束并保存会话',                       en:'end and save the session' },                        ex:'> /exit\n  session saved to ~/.claude/sessions/<repo>' },
    ],
    edit: [
      { c:'/plan',          d:{ zh:'让它先把"打算做什么"写出来再动文件',   en:'let it write the plan before touching files' },     ex:'> /plan\n  read-only · prints a numbered plan, asks before editing' },
      { c:'/edit',          d:{ zh:'切换到 edit 模式(默认)',             en:'switch to edit mode (default)' },                   ex:'> /edit\n  AI may now create/modify files in working dir' },
      { c:'/diff',          d:{ zh:'查看本次会话所有修改',                 en:'show every change made this session' },             ex:'> /diff\n  unified diff for everything touched this session' },
      { c:'/undo',          d:{ zh:'撤销上一次 edit',                     en:'undo the last edit' },                              ex:'> /undo\n  reverts the last apply · git is still untouched' },
      { c:'/commit',        d:{ zh:'让 AI 写 commit message 并提交',       en:'let AI draft the commit message and commit' },      ex:'> /commit\n  drafts message · you confirm · runs git commit' },
    ],
    inspect: [
      { c:'/files',         d:{ zh:'列出当前 context 里的文件',            en:'list files currently in context' },                 ex:'> /files\n  src/auth/Login.tsx  src/api/users.ts  …' },
      { c:'/why',           d:{ zh:'解释它为什么做了某个改动',             en:'explain why it made that change' },                 ex:'> /why\n  prints the reasoning behind the most recent edit' },
      { c:'/show <file>',   d:{ zh:'让 AI 打印一个文件并给注释',           en:'print a file with AI annotations' },                ex:'> /show src/api/users.ts\n  prints with inline AI annotations' },
      { c:'@<path>',        d:{ zh:'在 prompt 里精确引用文件 / 函数',      en:'reference a file or function from the prompt' },    ex:'fix bug in @src/auth/Login.tsx#handleSubmit' },
    ],
    cost: [
      { c:'/cost',          d:{ zh:'本次会话消耗了多少 token / $',         en:'tokens and dollars spent this session' },           ex:'> /cost\n  in 18,420 · out 4,210 · ≈ $0.31 · model sonnet' },
      { c:'/model',         d:{ zh:'切换底层模型',                         en:'switch the underlying model' },                     ex:'> /model haiku\n  smaller / faster / cheaper · good for grunt work' },
      { c:'--max-tokens',   d:{ zh:'限制单次回复长度',                     en:'cap a single response length' },                    ex:'$ claude --max-tokens 800\n  hard cap on response · saves $ when iterating' },
    ],
    misc: [
      { c:'/init',          d:{ zh:'生成或更新 CLAUDE.md 初稿',            en:'draft or refresh CLAUDE.md' },                      ex:'> /init\n  scans repo · proposes a project constitution' },
      { c:'/mcp',           d:{ zh:'查看已连接的 MCP servers',             en:'list connected MCP servers' },                      ex:'> /mcp\n  github · linear · postgres · figma  (4 connected)' },
      { c:'/hooks',         d:{ zh:'查看 / 编辑生命周期 hooks',            en:'view or edit lifecycle hooks' },                    ex:'> /hooks\n  pre-edit · post-edit · pre-commit  (7 active)' },
      { c:'/help',          d:{ zh:'命令清单',                             en:'show every command' },                              ex:'> /help\n  prints all commands grouped by category' },
    ],
  };

  // R9 Phase E · 读 lang(由 v2-terminal.js applyLang 写到 <html>)
  function getLang(){
    return document.documentElement.lang === 'en' ? 'en' : 'zh';
  }

  function pickI18n(value, lang = getLang()){
    if (!value || typeof value !== 'object') return value || '';
    return value[lang] || value.zh || value.en || '';
  }

  function initCheat(){
    const grid = $('#cheat-grid');
    const tabs = $('#cheat-tabs');
    if (!grid || !tabs) return;
    let cat = 'session';
    function render(){
      const lang = getLang();
      grid.innerHTML = '';
      CHEATS[cat].forEach((row, i)=>{
        const el = document.createElement('div');
        el.className = 'cheat-cmd';
        const desc = (row.d && typeof row.d === 'object') ? (row.d[lang] || row.d.zh) : row.d;
        el.innerHTML = `
          <div><code>${row.c}</code></div>
          <div class="desc">${desc}</div>
          <pre class="ex">${row.ex}</pre>
        `;
        el.addEventListener('click', ()=>{
          const open = el.getAttribute('data-open') === 'true';
          $$('.cheat-cmd', grid).forEach(x=>x.removeAttribute('data-open'));
          if (!open) el.setAttribute('data-open','true');
        });
        grid.appendChild(el);
      });
    }
    // R9 Phase E · 切语言时重新渲染
    window.addEventListener('cc:lang-changed', render);
    tabs.addEventListener('click', e=>{
      const b = e.target.closest('.cheat-tab');
      if (!b) return;
      cat = b.dataset.cat;
      // NP1-5 · aria-pressed
      $$('.cheat-tab', tabs).forEach(x => {
        const on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      render();
    });
    // NP1-5 · 初始化
    $$('.cheat-tab', tabs).forEach(x =>
      x.setAttribute('aria-pressed', x.classList.contains('on') ? 'true' : 'false'));
    render();
  }

  // ─────────────────────────────────────────────────────────────────
  // 3. CLAUDE.md ANNOTATIONS + LINE NUMBERS
  // ─────────────────────────────────────────────────────────────────
  const NOTES = {
    'stack':         { h:{ zh:'为什么写下技术栈',         en:'Why write the stack down' },          p:{ zh:'AI 不写下来就会猜。猜错了你得在第三轮才发现它假设你用 React 17 + class component。两行字的成本远低于第十一轮才发现。',                                                       en:'Without it, the model guesses. Two lines now beat finding out on round eleven that it assumed React 17 with class components.' } },
    'backend':       { h:{ zh:'后端栈很容易跑偏',         en:'Backends drift easily' },             p:{ zh:'写"Hono on Workers"它就不会给你 Express 的中间件写法。这一类细节是返工率最高的来源。',                                                                en:'Say "Hono on Workers" and it stops handing you Express middleware. This kind of detail drives most rework.' } },
    'conv-import':   { h:{ zh:'import 风格属于宪法',      en:'Import style belongs in the constitution' }, p:{ zh:'团队 import 风格不统一是 PR review 时间的最大杀手。在 CLAUDE.md 写明,AI 第一次就写对,省下你每次 reformat 的体力。',                                          en:'Inconsistent import style is the biggest sink of review time. Pin it in CLAUDE.md and AI gets it right on the first try.' } },
    'conv-style':    { h:{ zh:'告诉它"不写什么"',         en:'Tell it what NOT to write' },         p:{ zh:'"不要 styled-components"比"用 Tailwind"更有效——后者它本来就会写,前者才是真正的约束。',                                                                  en:'"No styled-components" beats "use Tailwind" — it would write Tailwind anyway; the negative form is the real constraint.' } },
    'conv-test':     { h:{ zh:'co-locate vs __tests__',   en:'co-locate vs __tests__' },            p:{ zh:'测试目录结构两派之争。明确写出来,AI 就不会每次都问,也不会随机猜一个。',                                                                                 en:'Two schools of test layout. State your pick, and the model stops asking — or worse, randomly picking.' } },
    'dnt-migrations':{ h:{ zh:'最重要的一段',             en:'The most important section' },        p:{ zh:'"不要碰的地方"几乎永远比"该怎么做"更值得写。生成类文件、第三方 vendor、密钥配置——一旦被 AI 顺手改写,回滚成本极高。',                                            en:'"Do not touch" almost always matters more than "how to do it". Generated files, vendored code, secrets — rolling those back is expensive.' } },
    'dnt-vendor':    { h:{ zh:'legacy 代码自有逻辑',      en:'Legacy code has its own reasons' },   p:{ zh:'有些文件丑但稳定。AI 看到丑代码会想"重构"。明文禁止。',                                                                                                  en:'Some files are ugly and stable. AI sees ugly code and wants to refactor. Forbid it explicitly.' } },
    'dnt-secrets':   { h:{ zh:'最严肃的 do-not-touch',    en:'The strictest do-not-touch' },        p:{ zh:'.env / wrangler.toml 里面是真钱。永远不让 AI 自己改这一类文件。',                                                                                          en:'.env / wrangler.toml hold real money. Never let AI edit those files on its own.' } },
    'style-small':   { h:{ zh:'风格偏好需要写出来',       en:'Style preferences must be stated' },  p:{ zh:'AI 偏向"展示能力"——会写聪明但难读的代码。明确说"prefer small over clever",输出风格立刻变。',                                                                en:'AI tends to "show off" — clever but unreadable code. Say "prefer small over clever" and the output flips immediately.' } },
    'style-error':   { h:{ zh:'错误处理是隐藏文化',       en:'Error handling is hidden culture' },  p:{ zh:'每个团队的 error 哲学不同。一行字告诉它"throw early, log structured",省下整个 PR 周期的 review 评论。',                                                  en:'Every team has its own error philosophy. One line — "throw early, log structured" — saves a whole PR cycle of review comments.' } },
  };

  function initMd(){
    const doc   = $('#md-doc');
    const lines = $('#md-lines');
    const note  = $('#md-note');
    if (!doc || !lines || !note) return;
    // line numbers
    const n = (doc.textContent.match(/\n/g) || []).length + 1;
    lines.innerHTML = Array.from({length:n}, (_,i)=>`<span>${i+1}</span>`).join('');
    // annotations · R9 Phase E i18n
    let activeKey = null;
    function paintNote(){
      if (!activeKey) return;
      const data = NOTES[activeKey];
      if (!data) return;
      const lang = getLang();
      const h = (typeof data.h === 'object') ? (data.h[lang] || data.h.zh) : data.h;
      const p = (typeof data.p === 'object') ? (data.p[lang] || data.p.zh) : data.p;
      note.innerHTML = `<b style="color:var(--ink)">${h}</b><br><span style="color:var(--ink-2)">${p}</span>`;
    }
    $$('.annot', doc).forEach(el=>{
      el.addEventListener('click', ()=>{
        activeKey = el.dataset.note;
        if (!NOTES[activeKey]) return;
        $$('.annot.on', doc).forEach(x=>x.classList.remove('on'));
        el.classList.add('on');
        paintNote();
      });
    });
    // R9 Phase E · 切语言重渲染当前激活的 note
    window.addEventListener('cc:lang-changed', paintNote);
    // make .annot visually distinct when active
    const css = document.createElement('style');
    css.textContent = '.mdview .doc .annot.on{background:rgba(143,209,122,0.15);border-bottom-color:var(--grn)}';
    document.head.appendChild(css);
  }

  // ─────────────────────────────────────────────────────────────────
  // 4. WORKFLOW DRAG-REORDER
  // ─────────────────────────────────────────────────────────────────
  const WF_TRACES = {
    'prompt,plan,edit,test,commit': {
      zh:'默认顺序——这是 90% 任务该走的路。<b>跑题率: 5%</b>',
      en:'Default order — the right path for 90% of tasks. <b>Drift: 5%</b>',
    },
    'prompt,edit,plan,test,commit': {
      zh:'plan 在 edit 之后?AI 已经动文件了再回头讲计划没意义。<b style="color:var(--amb)">跑题率: 30%+</b>',
      en:'plan after edit? Pointless to plan once files are already changed. <b style="color:var(--amb)">Drift: 30%+</b>',
    },
    'plan,prompt,edit,test,commit': {
      zh:'没有 prompt 哪来的 plan。<b style="color:var(--red)">悖论:plan 需要任务描述</b>',
      en:'No prompt, no plan. <b style="color:var(--red)">Paradox: planning needs a task statement</b>',
    },
    'prompt,plan,test,edit,commit': {
      zh:'在改之前跑测试?只能跑现有的。可以做<b>基线测试</b>用,但不是主流程。',
      en:'Tests before edits? You can only run what exists. Useful as a <b>baseline check</b>, not the main flow.',
    },
    'prompt,plan,edit,commit,test': {
      zh:'先 commit 再测?除非你信仰"提交后再说"。<b style="color:var(--amb)">不推荐</b>',
      en:'Commit before testing? Only if you believe in "ship now, verify later". <b style="color:var(--amb)">Not recommended</b>',
    },
    'prompt,edit,test,plan,commit': {
      zh:'plan 排在最后等于不存在。<b style="color:var(--red)">放弃了 plan 的全部好处</b>',
      en:'Plan at the end is plan never. <b style="color:var(--red)">Throws away every benefit of planning</b>',
    },
  };

  function initWf(){
    const list  = $('#wf-list');
    const trace = $('#wf-trace');
    if (!list || !trace) return;

    function refresh(){
      const steps = $$('.wf-step', list);
      steps.forEach((s,i)=>{
        $('.num', s).textContent = String(i+1).padStart(2,'0');
      });
      const key = steps.map(s=>$('.name', s).dataset.step).join(',');
      const lang = getLang();
      const entry = WF_TRACES[key];
      let msg;
      if (entry && typeof entry === 'object') {
        msg = entry[lang] || entry.zh;
      } else {
        msg = lang === 'en'
          ? `Custom order · <b style="color:var(--ink-2)">${key.replace(/,/g,' → ')}</b>`
          : `自定义顺序 · <b style="color:var(--ink-2)">${key.replace(/,/g,' → ')}</b>`;
      }
      trace.innerHTML = '<b>// trace:</b> ' + msg;
    }
    // R9 Phase E · 切语言重渲染当前 trace
    window.addEventListener('cc:lang-changed', refresh);

    let dragEl = null;
    list.addEventListener('dragstart', e=>{
      const s = e.target.closest('.wf-step');
      if (!s) return;
      dragEl = s;
      s.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      // for firefox
      e.dataTransfer.setData('text/plain', '');
    });
    list.addEventListener('dragend', ()=>{
      if (dragEl) dragEl.classList.remove('dragging');
      dragEl = null;
      refresh();
    });
    list.addEventListener('dragover', e=>{
      e.preventDefault();
      if (!dragEl) return;
      const over = e.target.closest('.wf-step');
      if (!over || over === dragEl) return;
      const r = over.getBoundingClientRect();
      const after = (e.clientY - r.top) > r.height / 2;
      list.insertBefore(dragEl, after ? over.nextSibling : over);
    });

    // #014 · iOS Safari/touch 设备不触发 HTML5 dnd 事件,改用 PointerEvents 双轨实现
    // (PointerEvents 统一 mouse + touch + pen,desktop HTML5 dnd 仍保留为 fallback)
    let pDrag = null;
    let pStartY = 0;
    list.addEventListener('pointerdown', e=>{
      // 仅 touch / pen 走 pointer 路径(mouse 让 HTML5 dnd 处理避免双触发)
      if (e.pointerType === 'mouse') return;
      const s = e.target.closest('.wf-step');
      if (!s) return;
      pDrag = s;
      pStartY = e.clientY;
      s.classList.add('dragging');
      try { s.setPointerCapture(e.pointerId); } catch(_){}
    });
    list.addEventListener('pointermove', e=>{
      if (!pDrag || e.pointerType === 'mouse') return;
      e.preventDefault();
      // hit-test:elementFromPoint(pointer 捕获后 e.target 一直是 pDrag,需手动找)
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const over = el && el.closest ? el.closest('.wf-step') : null;
      if (!over || over === pDrag || over.parentNode !== list) return;
      const r = over.getBoundingClientRect();
      const after = (e.clientY - r.top) > r.height / 2;
      list.insertBefore(pDrag, after ? over.nextSibling : over);
    });
    function pEnd(e){
      if (!pDrag) return;
      pDrag.classList.remove('dragging');
      try { if (e && e.pointerId != null) pDrag.releasePointerCapture(e.pointerId); } catch(_){}
      pDrag = null;
      refresh();
    }
    list.addEventListener('pointerup', pEnd);
    list.addEventListener('pointercancel', pEnd);
  }

  // ─────────────────────────────────────────────────────────────────
  // 5. COMPARE SLIDER
  // ─────────────────────────────────────────────────────────────────
  function initCmpr(){
    const body   = $('#cmpr-body');
    const clip   = $('#cmpr-clip');
    const handle = $('#cmpr-handle');
    if (!body || !clip || !handle) return;

    // a11y: WCAG 2.1.1 keyboard nav + 4.1.2 ARIA slider role
    handle.setAttribute('role', 'slider');
    handle.setAttribute('tabindex', '0');
    handle.setAttribute('aria-valuemin', '0');
    handle.setAttribute('aria-valuemax', '100');
    handle.setAttribute('aria-valuenow', '50');
    handle.setAttribute('aria-label', 'comparison split position');

    let pctCurrent = 50;
    let dragging = false;
    function paint(pct){
      pctCurrent = pct;
      clip.style.clipPath = `inset(0 ${100-pct}% 0 0)`;
      handle.style.left = pct + '%';
      handle.setAttribute('aria-valuenow', String(Math.round(pct)));
    }
    function setX(clientX){
      const r = body.getBoundingClientRect();
      let pct = ((clientX - r.left) / r.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      paint(pct);
    }
    function setPct(pct){
      pct = Math.max(4, Math.min(96, pct));
      paint(pct);
    }
    handle.addEventListener('mousedown', e=>{ dragging = true; e.preventDefault(); });
    handle.addEventListener('touchstart', e=>{ dragging = true; }, {passive:true});
    window.addEventListener('mouseup',   ()=>{ dragging = false; });
    window.addEventListener('touchend',  ()=>{ dragging = false; });
    window.addEventListener('mousemove', e=>{ if (dragging) setX(e.clientX); });
    window.addEventListener('touchmove', e=>{ if (dragging && e.touches[0]) setX(e.touches[0].clientX); }, {passive:true});
    body.addEventListener('click', e=>{
      if (e.target === handle) return;
      setX(e.clientX);
    });
    // a11y: keyboard nav (Arrows / Home / End / PageUp / PageDown)
    handle.addEventListener('keydown', e=>{
      let next = pctCurrent;
      switch(e.key){
        case 'ArrowLeft':  case 'ArrowDown': next -= 5;  break;
        case 'ArrowRight': case 'ArrowUp':   next += 5;  break;
        case 'Home':                         next = 0;   break;
        case 'End':                          next = 100; break;
        case 'PageUp':                       next += 10; break;
        case 'PageDown':                     next -= 10; break;
        default: return;
      }
      e.preventDefault();
      setPct(next);
    });
    setX(body.getBoundingClientRect().left + body.getBoundingClientRect().width * 0.5);
  }

  // ─────────────────────────────────────────────────────────────────
  // 5e. Prompt 沙盒 4 元素填空 + 评分 (ch.03 · Codex 框架 + Yuki Q3)
  // 4 元素:Goal · Context · Constraints · Done when
  // 评分用规则匹配(非 LLM)——给"够具体没"的即时反馈
  // ─────────────────────────────────────────────────────────────────
  // R9 Phase E i18n · label/placeholder/hint 都改成 {zh,en}
  const PB4_RULES = [
    {
      key:'goal',
      label:{ zh:'Goal · 做什么',                     en:'Goal · what to do' },
      placeholder:{ zh:'例:重构登录流程,改用 OAuth',
                    en:'e.g. refactor the login flow to use OAuth' },
      // NP2-9 · 白名单扩展(同义词:加/扩/写/构建/搭/搭建 etc.)避免误判
      score: t => /(重构|修复|添加|加上|加|增加|扩展|扩充|实现|写|构建|搭建|搭|建|创建|删除|去掉|拆分|拆|合并|合|fix|refactor|add|implement|build|create|extend|remove|update|migrate|split|merge)/i.test(t) && t.trim().length > 6,
      hint:{ zh:'动词 + 具体目标(避免"修登录")',
             en:'verb + concrete target (avoid "fix the login")' }
    },
    {
      key:'context',
      label:{ zh:'Context · 哪些文件',                en:'Context · which files' },
      placeholder:{ zh:'例:src/auth/Login.tsx,见 @auth.spec.ts',
                    en:'e.g. src/auth/Login.tsx, see @auth.spec.ts' },
      score: t => /@\w|\.\w{2,4}\b|\/\w/.test(t),
      hint:{ zh:'文件路径(@xxx 或 .ts/.py)或仓库定位',
             en:'file paths (@xxx or .ts/.py) or repo coordinates' }
    },
    {
      key:'constraints',
      label:{ zh:'Constraints · 约束',                en:'Constraints' },
      placeholder:{ zh:'例:不重构 / 不引入新依赖 / 保持向后兼容',
                    en:'e.g. no refactor / no new deps / keep backwards compatible' },
      score: t => /不要|不重|不引|不能|避免|don'?t|do not|avoid|^no |no new|never/i.test(t),
      hint:{ zh:'"不要 X" 比"做 Y" 信息量大',
             en:'"do not X" carries more signal than "do Y"' }
    },
    {
      key:'done',
      label:{ zh:'Done when · 完成判定',              en:'Done when' },
      placeholder:{ zh:'例:npm test 通过 / Safari 上点击有响应',
                    en:'e.g. npm test passes / clicking responds in Safari' },
      score: t => /test|通过|pass|跑|运行|spec|assert|绿|通过|return|输出/i.test(t),
      hint:{ zh:'可机械验证的条件(测试通过 / 输出匹配)',
             en:'mechanically verifiable condition (tests pass / output matches)' }
    },
  ];

  function initPb4(){
    const root = $('#pb4');
    if (!root) return;
    const grid     = $('#pb4-grid', root);
    const meter    = $('#pb4-meter', root);
    const scoreNum = $('#pb4-score-num', root);
    const hintsEl  = $('#pb4-hints', root);
    if (!grid || !meter || !scoreNum || !hintsEl) return;

    // R9 Phase E · 渲染 grid 用 lang
    function renderGridContent(){
      const lang = getLang();
      // 保留已有 textarea 内容(切语言不丢用户输入)
      const existingValues = {};
      $$('.pb4-cell', grid).forEach(c => {
        const k = c.dataset.key;
        const ta = c.querySelector('textarea');
        if (ta) existingValues[k] = ta.value;
      });
      grid.innerHTML = PB4_RULES.map(r => `
        <div class="pb4-cell" data-key="${r.key}">
          <label>${pickI18n(r.label, lang)}</label>
          <textarea placeholder="${pickI18n(r.placeholder, lang)}" rows="2">${existingValues[r.key] || ''}</textarea>
        </div>
      `).join('');
    }
    if (!grid.children.length) renderGridContent();

    // 启发式同步评分(legacy / fallback 路径)
    function heuristic(){
      let total = 0;
      const missing = [];
      const values = {};
      PB4_RULES.forEach(r => {
        const cell = grid.querySelector(`.pb4-cell[data-key="${r.key}"]`);
        const ta   = cell.querySelector('textarea');
        values[r.key] = ta.value || '';
        const ok   = !!r.score(values[r.key]);
        cell.classList.toggle('ok', ok);
        if (ok) total++; else missing.push(r);
      });
      return { total, missing, values };
    }

    function paintScore(total, missing){
      const lang = getLang();
      meter.innerHTML = '';
      for (let i = 0; i < 4; i++){
        const s = document.createElement('span');
        if (i < total) s.classList.add('on');
        meter.appendChild(s);
      }
      scoreNum.textContent = total + ' / 4';
      if (total === 4){
        hintsEl.innerHTML = lang === 'en'
          ? '<b>Full marks.</b> That is the ticket you hand to an AI teammate — all four elements there means the model has nothing left to guess.'
          : '<b>满分。</b>这就是给 AI 同事的"工单"——4 元素齐 = 模型不用猜。';
      } else {
        const missLabel = lang === 'en' ? '<b>Missing:</b><br>' : '<b>缺:</b><br>';
        hintsEl.innerHTML = missLabel +
          missing.map(r => {
            const lbl = pickI18n(r.label, lang);
            const head = lbl.split(' · ')[0];
            return '• ' + head + ' — ' + pickI18n(r.hint, lang);
          }).join('<br>');
      }
    }

    // Group F backend integration · /api/grade-prompt · 失败/fallback flag → 启发式
    let pbReqId = 0;
    async function fetchGrade(values){
      const ctrl = new AbortController();
      const to = setTimeout(()=>ctrl.abort(), 1500);
      try {
        const r = await fetch('/api/grade-prompt', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify(values),
          signal: ctrl.signal,
        });
        clearTimeout(to);
        if (!r.ok) return null;
        const j = await r.json();
        if (j && j.fallbackToHeuristic === true) return null;
        return j;
      } catch(_) { clearTimeout(to); return null; }
    }

    function update(){
      // 立即用启发式评分(无延迟反馈)
      const { total, missing, values } = heuristic();
      paintScore(total, missing);

      // 异步:尝试 backend grader,成功则覆盖
      const myId = ++pbReqId;
      fetchGrade(values).then(j => {
        if (myId !== pbReqId || !j) return;
        if (typeof j.total === 'number') {
          // 后端可能返回 missingKeys[],映射回 PB4_RULES
          const miss = Array.isArray(j.missingKeys)
            ? j.missingKeys.map(k => PB4_RULES.find(r => r.key === k)).filter(Boolean)
            : missing;
          paintScore(j.total, miss);
        }
      });
    }

    grid.addEventListener('input', update);
    // R9 Phase E · 切语言重渲染 label/placeholder + hints
    window.addEventListener('cc:lang-changed', () => {
      renderGridContent();
      update();
    });
    update();
  }

  // ─────────────────────────────────────────────────────────────────
  // 5d. 成本计算器 (ch.08 cost · Marcus killer)
  // 数字基于 CONTENT_INVENTORY Codex pricing + Claude 订阅推算 · MVP 粗粒度
  // 5.5 内容填充时按官方最新数据精修(Anthropic / OpenAI 都在涨价或调整 quota)
  // ─────────────────────────────────────────────────────────────────
  const COST_INTENSITIES = {
    light:  { label:'轻 · 1-2 次/周',  msgPerSeat:12  },
    medium: { label:'中 · 每天用',     msgPerSeat:45  },
    heavy:  { label:'重 · 重度依赖',   msgPerSeat:200 },
  };

  // monthly: 月费(USD)· msgQuota: 月度 message 配额(本人或本 seat)· apiOverage: 超额每 msg 费用
  // perSeat: true 表示按 seat 计价(团队 plan)
  const COST_PLANS = {
    cc: {
      pro:  { name:'Claude Pro',  monthly:20,  msgQuota:200,  apiOverage:0.08 },
      max:  { name:'Claude Max',  monthly:100, msgQuota:1000, apiOverage:0.06 },
      team: { name:'Claude Team', monthly:25,  msgQuota:300,  apiOverage:0.06, perSeat:true },
    },
    codex: {
      plus:  { name:'ChatGPT Plus',     monthly:20,  msgQuota:150,  apiOverage:0.10 },
      pro5:  { name:'ChatGPT Pro 5x',   monthly:100, msgQuota:750,  apiOverage:0.08 },
      pro20: { name:'ChatGPT Pro 20x',  monthly:200, msgQuota:3000, apiOverage:0.06 },
      biz:   { name:'ChatGPT Business', monthly:25,  msgQuota:200,  apiOverage:0.08, perSeat:true },
    },
  };
  const COST_API = { cc:0.12, codex:0.10 };  // $/message API key 路径粗估

  function pickBest(plans, team, totalMsg){
    let best = null;
    for (const [key, p] of Object.entries(plans)){
      // NP0-1 · ToS guardrail · 团队场景(team>1)必须用 perSeat plan
      // 防止前端 fallback(本地 / 后端不可达时)推荐单人 plan 给多人共用
      if (team > 1 && !p.perSeat) continue;
      const seats = p.perSeat ? team : 1;
      const base = p.monthly * seats;
      const overage = Math.max(0, totalMsg - p.msgQuota * seats) * p.apiOverage;
      const total = base + overage;
      if (!best || total < best.total) best = { ...p, key, total, base, overage };
    }
    return best;
  }

  function initCalc(){
    const root = $('#calc');
    if (!root) return;
    const teamEl   = $('#calc-team', root);
    const teamRead = $('#calc-team-read', root);
    const intRadio = $('#calc-intensity', root);
    const ccCard    = $('#calc-cc',    root);
    const codexCard = $('#calc-codex', root);
    const apiCard   = $('#calc-api',   root);
    const recEl     = $('#calc-rec',   root);
    if (!teamEl || !intRadio || !ccCard || !codexCard) return;

    let intensity = 'medium';

    function fmt(n){ return '$' + Math.round(n).toLocaleString(); }

    // Group F backend integration · /api/calc-cost · 失败/超时即静默 fallback 到 legacy pickBest
    // 本地静态 server(python -m http.server)上 fetch /api/* 会 404,fallback 路径必须工作
    let lastReqId = 0;
    async function fetchCost(team, totalMsg){
      const ctrl = new AbortController();
      const to = setTimeout(()=>ctrl.abort(), 1500);
      try {
        const r = await fetch('/api/calc-cost', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ team, intensity, model:'sonnet', cacheHit:0.5 }),
          signal: ctrl.signal,
        });
        clearTimeout(to);
        if (!r.ok) return null;
        const j = await r.json();
        if (j && j.fallbackToHeuristic) return null;
        return j;
      } catch(_) { clearTimeout(to); return null; }
    }

    // R9 Phase E Group F P2 · ROI break-even helper.
    // Given a subscription plan's total $/month and the API-direct $/month
    // for the same workload, return the smallest msg/month volume above
    // which the API path beats the subscription. null if not computable
    // (zero monthly, zero baseline, etc.) — UI then shows the API copy.
    function calcBreakeven(planMonthly, apiMonthly, baselineMsgs){
      if (!isFinite(planMonthly) || planMonthly <= 0) return null;
      if (!isFinite(apiMonthly)  || apiMonthly  <= 0) return null;
      if (!isFinite(baselineMsgs)|| baselineMsgs<= 0) return null;
      const perMsg = apiMonthly / baselineMsgs;
      if (perMsg <= 0) return null;
      return Math.ceil(planMonthly / perMsg);
    }

    // R9 Phase E Group F P2 · STR pickup with fallback. v2-terminal.js
    // exposes window.__QUIZ_STR_BRIDGE__ which is the same STR table used
    // for [data-i18n]. We read the breakeven-* keys from there with a
    // hardcoded fallback if the bridge has not loaded yet.
    function pickStr(key, lang, fallback){
      const bridge = (typeof window !== 'undefined') && window.__QUIZ_STR_BRIDGE__;
      const entry = bridge && bridge[key];
      if (entry && entry[lang]) return entry[lang];
      return fallback;
    }

    function renderResult(team, msgPerSeat, totalMsg, cc, codex, ccApi, codexApi){
      const lang = getLang();
      const bestApi    = Math.min(ccApi, codexApi);
      const bestApiSrc = ccApi <= codexApi ? 'Anthropic' : 'OpenAI';
      // R9 Phase E i18n strings
      const T = lang === 'en' ? {
        ccTitle:'Claude Code · subscription path',
        codexTitle:'Codex · subscription path',
        apiTitle:'API key path (no subscription)',
        perMonth:'/mo', people:'seats', single:'seat',
        baseLabel:'base', overageLabel:'+ overage',
        apiByToken:'API · billed by token',
        apiFit:'fits unpredictable batch / CI automation',
        recPick:'Recommended:', monthlyEst:'· est. monthly',
        secondPick:'Second pick',
      } : {
        ccTitle:'Claude Code · 订阅路径',
        codexTitle:'Codex · 订阅路径',
        apiTitle:'API key 路径(无订阅)',
        perMonth:'/月', people:'人', single:'人',
        baseLabel:'基础', overageLabel:'+ 超额',
        apiByToken:'API · 按 token 计费',
        apiFit:'适合不可预测的批量任务 / CI 自动化',
        recPick:'推荐组合:', monthlyEst:'· 估算月费',
        secondPick:'第二选择',
      };

      // R9 Phase E Group F P2 · breakeven labels.
      // Backend (calc-cost.ts) may pre-compute cc.breakeven_msgs / codex.breakeven_msgs.
      // For the local fallback path (no /api/calc-cost) we recompute from cc.total + ccApi.
      const ccBE    = (typeof cc.breakeven_msgs    === 'number') ? cc.breakeven_msgs
                                                                 : calcBreakeven(cc.total,    ccApi,    totalMsg);
      const codexBE = (typeof codex.breakeven_msgs === 'number') ? codex.breakeven_msgs
                                                                 : calcBreakeven(codex.total, codexApi, totalMsg);
      const beTpl   = pickStr('breakeven-label', lang,
        lang === 'en' ? 'Above ${N} msg/month, API beats subscription'
                      : '超 ${N} msg/月,API 更便宜');
      const beApi   = pickStr('breakeven-api', lang,
        lang === 'en' ? 'API is already pay-as-you-go'
                      : 'API 已是按用量计费');
      function beLine(n){
        if (n == null) return '';
        const txt = beTpl.replace(/\$\{N\}/g, n.toLocaleString());
        return `<p class="breakeven" data-breakeven="${n}">${txt}</p>`;
      }

      ccCard.innerHTML = `
        <h5>${T.ccTitle}</h5>
        <p class="calc-plan">${cc.name}</p>
        <p class="calc-cost">${fmt(cc.total)}${T.perMonth}</p>
        <p class="calc-detail">${team} ${T.people} × ${msgPerSeat} msg = ${totalMsg} msg${T.perMonth}<br>
          ${T.baseLabel} ${fmt(cc.base)} ${cc.overage > 0 ? T.overageLabel + ' ' + fmt(cc.overage) : ''}</p>
        ${beLine(ccBE)}`;

      codexCard.innerHTML = `
        <h5>${T.codexTitle}</h5>
        <p class="calc-plan">${codex.name}</p>
        <p class="calc-cost">${fmt(codex.total)}${T.perMonth}</p>
        <p class="calc-detail">${team} ${T.people} × ${msgPerSeat} msg = ${totalMsg} msg${T.perMonth}<br>
          ${T.baseLabel} ${fmt(codex.base)} ${codex.overage > 0 ? T.overageLabel + ' ' + fmt(codex.overage) : ''}</p>
        ${beLine(codexBE)}`;

      apiCard.innerHTML = `
        <h5>${T.apiTitle}</h5>
        <p class="calc-plan">${bestApiSrc} ${T.apiByToken}</p>
        <p class="calc-cost">${fmt(bestApi)}${T.perMonth}</p>
        <p class="calc-detail">${totalMsg} msg × $${COST_API[bestApiSrc==='Anthropic'?'cc':'codex']}/msg<br>
          ${T.apiFit}</p>
        <p class="breakeven" data-breakeven="api">${beApi}</p>`;

      const candidates = [
        { src:'CC ' + cc.name,       total:cc.total },
        { src:'Codex ' + codex.name, total:codex.total },
        { src:bestApiSrc + ' API',   total:bestApi },
      ].sort((a,b)=>a.total-b.total);
      recEl.innerHTML = `${T.recPick}<b>${candidates[0].src}</b> ${T.monthlyEst} <b>${fmt(candidates[0].total)}</b>` +
        ` &nbsp;|&nbsp; ${T.secondPick} ${candidates[1].src} (${fmt(candidates[1].total)})`;
    }

    function update(){
      const team = parseInt(teamEl.value, 10) || 1;
      const lang = getLang();
      teamRead.textContent = team + (lang === 'en' ? (team === 1 ? ' seat' : ' seats') : ' 人');
      const msgPerSeat = COST_INTENSITIES[intensity].msgPerSeat;
      const totalMsg = team * msgPerSeat;

      // 同步:先用本地 pickBest 立即渲染(避免空白闪屏)
      const cc    = pickBest(COST_PLANS.cc,    team, totalMsg);
      const codex = pickBest(COST_PLANS.codex, team, totalMsg);
      const ccApi    = totalMsg * COST_API.cc;
      const codexApi = totalMsg * COST_API.codex;
      renderResult(team, msgPerSeat, totalMsg, cc, codex, ccApi, codexApi);

      // 异步:尝试调用 /api/calc-cost,成功则覆盖渲染。race-condition guard 用 reqId
      const myId = ++lastReqId;
      fetchCost(team, totalMsg).then(j => {
        if (myId !== lastReqId || !j) return; // 过期或 fallback 命中
        // 后端返回 shape:{ cc:{name,total,base,overage}, codex:{...}, ccApi:N, codexApi:N }
        if (j.cc && j.codex && typeof j.ccApi === 'number' && typeof j.codexApi === 'number') {
          renderResult(team, msgPerSeat, totalMsg, j.cc, j.codex, j.ccApi, j.codexApi);
        }
      });
    }

    teamEl.addEventListener('input', update);
    intRadio.addEventListener('click', e => {
      const b = e.target.closest('button[data-int]');
      if (!b) return;
      intensity = b.dataset.int;
      // NP1-5 · aria-pressed
      $$('button[data-int]', intRadio).forEach(x => {
        const on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      update();
    });
    // NP1-5 · 初始化 aria-pressed
    $$('button[data-int]', intRadio).forEach(x =>
      x.setAttribute('aria-pressed', x.classList.contains('on') ? 'true' : 'false'));
    // R9 Phase E · 切语言重渲染
    window.addEventListener('cc:lang-changed', update);
    update();
  }

  // ─────────────────────────────────────────────────────────────────
  // 5c. 6-SURFACE 选择卡片 (ch.01 install · 小琳 killer)
  // ─────────────────────────────────────────────────────────────────
  const SURFACES = [
    { id:'cli', icon:'▸',
      label:{ zh:'Terminal CLI', en:'Terminal CLI' },
      who:{ zh:'熟终端 / 想 agent 全自动 / Marcus 团队推广',
            en:'comfortable in a terminal / want full agent automation / rolling out to a team' },
      time:{ zh:'5 min', en:'5 min' },
      install:{ zh:'curl -fsSL https://claude.ai/install.sh | bash\nclaude',
                en:'curl -fsSL https://claude.ai/install.sh | bash\nclaude' } },
    { id:'vscode', icon:'⌘',
      label:{ zh:'VS Code 扩展', en:'VS Code extension' },
      who:{ zh:'已用 VS Code · 阿泽 Cursor 转来',
            en:'already on VS Code · or coming over from Cursor' },
      time:{ zh:'2 min', en:'2 min' },
      install:{ zh:'⌘+Shift+X 搜 "Claude Code" 安装\n⌘+Shift+P 选 Open in New Tab',
                en:'⌘+Shift+X · search "Claude Code" · install\n⌘+Shift+P · pick "Open in New Tab"' } },
    { id:'jetbrains', icon:'◆',
      label:{ zh:'JetBrains 插件', en:'JetBrains plugin' },
      who:{ zh:'IntelliJ / PyCharm / WebStorm 用户',
            en:'IntelliJ / PyCharm / WebStorm users' },
      time:{ zh:'2 min', en:'2 min' },
      install:{ zh:'Settings → Plugins → 搜 "Claude Code"\n重启 IDE',
                en:'Settings → Plugins → search "Claude Code"\nrestart the IDE' } },
    { id:'desktop', icon:'◳',
      label:{ zh:'桌面应用', en:'Desktop app' },
      who:{ zh:'不想碰终端 · 多 session 并行 · 视觉看 diff',
            en:'avoid the terminal · multiple sessions in parallel · visual diffs' },
      time:{ zh:'3 min', en:'3 min' },
      install:{ zh:'从 claude.ai 下载 dmg(Mac)/ exe(Win)\n登录 → Code 标签开始',
                en:'download dmg (Mac) / exe (Win) from claude.ai\nsign in → open the Code tab' } },
    { id:'web', icon:'◉',
      label:{ zh:'网页版', en:'Web' },
      who:{ zh:'零安装 · 远程长任务 · 没本地 repo 也能干活',
            en:'zero install · long remote tasks · no local repo needed' },
      time:{ zh:'0 min', en:'0 min' },
      install:{ zh:'打开 claude.ai/code\n登录,任意 repo 直接干活',
                en:'open claude.ai/code\nsign in — any repo, ready to go' } },
    { id:'ios', icon:'⌧',
      label:{ zh:'iOS App', en:'iOS app' },
      who:{ zh:'在路上 / 触发后台任务再看结果',
            en:'on the move / kick off background tasks, check results later' },
      time:{ zh:'1 min', en:'1 min' },
      install:{ zh:'App Store 搜 "Claude"\n登录 + Code 标签',
                en:'App Store · search "Claude"\nsign in · open the Code tab' } },
  ];

  function initSurf(){
    const grid = $('#surf-grid');
    const detail = $('#surf-detail');
    if (!grid || !detail) return;

    // R9 Phase E i18n · 全部字段按 lang 选 + cc:lang-changed 触发重渲染
    let currentId = 'cli';
    function renderGrid(){
      const lang = getLang();
      const timeSuffix = lang === 'en' ? ' to start' : ' 上手';
      grid.innerHTML = SURFACES.map(s => `
        <button class="surf-card" data-id="${s.id}">
          <span class="surf-ic">${s.icon}</span>
          <h4>${pickI18n(s.label, lang)}</h4>
          <span class="surf-who">${pickI18n(s.who, lang)}</span>
          <span class="surf-time">${pickI18n(s.time, lang)}${timeSuffix}</span>
        </button>
      `).join('');
      // 维持选中状态
      $$('.surf-card', grid).forEach(c => c.classList.toggle('on', c.dataset.id === currentId));
    }

    function select(id){
      const s = SURFACES.find(x => x.id === id);
      if (!s) return;
      currentId = id;
      const lang = getLang();
      $$('.surf-card', grid).forEach(c => c.classList.toggle('on', c.dataset.id === id));
      const timeSuffix = lang === 'en' ? ' to start' : ' 上手';
      const fitLabel = lang === 'en' ? 'Best for: ' : '适合:';
      const installStr = pickI18n(s.install, lang);
      detail.innerHTML = `
        <div class="surf-detail-head">
          <span class="surf-ic">${s.icon}</span>
          <h3>${pickI18n(s.label, lang)}</h3>
          <small>· ${pickI18n(s.time, lang)}${timeSuffix}</small>
        </div>
        <p class="surf-who">${fitLabel}${pickI18n(s.who, lang)}</p>
        <pre class="surf-cmd">${installStr.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}</pre>
      `;
      try { localStorage.setItem('cc.surf.last', id); } catch(_){}
    }

    renderGrid();

    grid.addEventListener('click', e => {
      const card = e.target.closest('.surf-card');
      if (card) select(card.dataset.id);
    });

    let initial = 'cli';
    try { initial = localStorage.getItem('cc.surf.last') || 'cli'; } catch(_){}
    if (!SURFACES.find(s => s.id === initial)) initial = 'cli';
    select(initial);

    // R9 Phase E · 切语言重渲染
    window.addEventListener('cc:lang-changed', () => {
      renderGrid();
      select(currentId);
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 5b. THREE-WAY COMPARE SLIDER (ch.07: Cursor / CC / Codex)
  // ─────────────────────────────────────────────────────────────────
  function initCmpr3(){
    const body  = $('#cmpr3');
    const front = $('#cmpr3-front');
    const mid   = $('#cmpr3-mid');
    const h1    = $('#cmpr3-h1');
    const h2    = $('#cmpr3-h2');
    if (!body || !front || !mid || !h1 || !h2) return;

    let pct1 = parseFloat(h1.dataset.pct) || 33;
    let pct2 = parseFloat(h2.dataset.pct) || 66;

    // a11y: WCAG 2.1.1 keyboard nav + 4.1.2 ARIA slider role
    h1.setAttribute('role', 'slider');
    h1.setAttribute('tabindex', '0');
    h1.setAttribute('aria-valuemin', '0');
    h1.setAttribute('aria-valuemax', '100');
    h1.setAttribute('aria-valuenow', String(Math.round(pct1)));
    h1.setAttribute('aria-label', 'left split (Cursor / Claude Code)');
    h2.setAttribute('role', 'slider');
    h2.setAttribute('tabindex', '0');
    h2.setAttribute('aria-valuemin', '0');
    h2.setAttribute('aria-valuemax', '100');
    h2.setAttribute('aria-valuenow', String(Math.round(pct2)));
    h2.setAttribute('aria-label', 'right split (Claude Code / Codex)');

    function apply(){
      // ISSUE #008 修复:之前 pct1=Math.min(pct2-4,pct1) 在 pct2<8 时变负被拉回 4,
      // 然后 pct2=Math.max(pct1+4,...) 立即变 8 → 双手柄"粘"在 4/8 卡死。
      // 修法:谁正在被拖就让对方让步,而非让被拖那个被 clamp。
      pct1 = Math.max(0, Math.min(100, pct1));
      pct2 = Math.max(0, Math.min(100, pct2));
      if (dragging === 'h1' || kbdActive === 'h1') {
        // 拖 h1:h1 优先,h2 自动让到 h1+4
        if (pct1 > pct2 - 4) pct2 = Math.min(100, pct1 + 4);
      } else if (dragging === 'h2' || kbdActive === 'h2') {
        // 拖 h2:h2 优先,h1 自动让到 h2-4
        if (pct2 < pct1 + 4) pct1 = Math.max(0, pct2 - 4);
      } else {
        // 初始或 click-to-jump 后 dragging=null,确保至少 4% 间隙
        if (pct2 - pct1 < 4) pct2 = Math.min(100, pct1 + 4);
      }
      // 最终 clamp(真正允许 0-100;mirror 残留 #027 修)
      pct1 = Math.max(0, Math.min(100, pct1));
      pct2 = Math.max(0, Math.min(100, pct2));
      front.style.clipPath = `inset(0 ${100-pct1}% 0 0)`;
      mid.style.clipPath   = `inset(0 ${100-pct2}% 0 0)`;
      h1.style.left = pct1 + '%';
      h2.style.left = pct2 + '%';
      h1.setAttribute('aria-valuenow', String(Math.round(pct1)));
      h2.setAttribute('aria-valuenow', String(Math.round(pct2)));
    }

    let dragging = null; // 'h1' | 'h2'
    let kbdActive = null; // marker so apply() knows who is being keyboard-driven
    function setX(clientX){
      if (!dragging) return;
      const r = body.getBoundingClientRect();
      const pct = ((clientX - r.left) / r.width) * 100;
      if (dragging === 'h1') pct1 = pct; else pct2 = pct;
      apply();
    }

    h1.addEventListener('mousedown',  e => { dragging = 'h1'; e.preventDefault(); });
    h2.addEventListener('mousedown',  e => { dragging = 'h2'; e.preventDefault(); });
    h1.addEventListener('touchstart', () => { dragging = 'h1'; }, { passive:true });
    h2.addEventListener('touchstart', () => { dragging = 'h2'; }, { passive:true });
    window.addEventListener('mouseup',  () => { dragging = null; });
    window.addEventListener('touchend', () => { dragging = null; });
    window.addEventListener('mousemove', e => { if (dragging) setX(e.clientX); });
    window.addEventListener('touchmove', e => {
      if (dragging && e.touches[0]) setX(e.touches[0].clientX);
    }, { passive:true });
    body.addEventListener('click', e => {
      if (e.target === h1 || e.target === h2) return;
      // click-to-jump:点哪段就把更近的边界 handle 拖过去
      const r = body.getBoundingClientRect();
      const pct = ((e.clientX - r.left) / r.width) * 100;
      if (Math.abs(pct - pct1) < Math.abs(pct - pct2)) pct1 = pct; else pct2 = pct;
      apply();
    });

    // a11y: keyboard nav for both handles
    function makeKbd(which){
      return function(e){
        const cur = (which === 'h1') ? pct1 : pct2;
        let next = cur;
        switch(e.key){
          case 'ArrowLeft':  case 'ArrowDown': next -= 5;  break;
          case 'ArrowRight': case 'ArrowUp':   next += 5;  break;
          case 'Home':                         next = 0;   break;
          case 'End':                          next = 100; break;
          case 'PageUp':                       next += 10; break;
          case 'PageDown':                     next -= 10; break;
          default: return;
        }
        e.preventDefault();
        kbdActive = which;
        if (which === 'h1') pct1 = next; else pct2 = next;
        apply();
        kbdActive = null;
      };
    }
    h1.addEventListener('keydown', makeKbd('h1'));
    h2.addEventListener('keydown', makeKbd('h2'));

    apply();
  }

  // ─────────────────────────────────────────────────────────────────
  // 6. DECISION TREE 多树注册表 (markup 用 data-tree="<key>" 选树,默认 vendor-pick)
  // 'vendor-pick' (首页 + ch.01 双轨决策)
  // 'mode-pick'   (ch.02 plan/edit/agent 模式选择)
  // 'ext-pick'    (ch.06 features-overview 5 扩展机制选择)
  // ─────────────────────────────────────────────────────────────────
  // R9 Phase E i18n · 所有 why 字段重构成 { zh, en },render 时按 lang 选
  const DT_TREES = {
    'vendor-pick': {
      decide(s){
        if (!s.size || !s.kind) return null;
        if (s.kind === 'bug' && s.size === '1') return {
          pick:'codex',
          why:{ zh:'单文件 bug + 你已经知道大概在哪——Codex 在 ChatGPT 里直接贴代码就跑,不需要装本地工具。Claude Code 的 plan 阶段在这个规模反而是开销。',
                en:'Single-file bug and you already know roughly where — paste it into ChatGPT and Codex runs without local install. Claude Code\'s plan stage is overhead at this scale.' } };
        if (s.kind === 'refactor' || s.size === '3') return {
          pick:'claude code',
          why:{ zh:'跨 10+ 文件 + 重构——必须 plan 模式 + CLAUDE.md 约束。Codex 没有持久会话和文件感知,跨文件改动容易迷路。',
                en:'10+ files plus a refactor — needs plan mode and CLAUDE.md constraints. Codex lacks persistent sessions and cross-file awareness, so it gets lost.' } };
        if (s.kind === 'new' && s.size !== '1') return {
          pick:'claude code',
          why:{ zh:'端到端新功能涉及路由、DB、测试、docs 联动。CC 的 agent loop + /commit 流刚好覆盖这个全链路。',
                en:'End-to-end features touch routing, DB, tests, and docs in concert. CC\'s agent loop and /commit flow cover that full chain.' } };
        if (s.kind === 'explain') return {
          pick:'claude code',
          why:{ zh:'看懂代码需要 AI 实时读文件、跳转引用。CC 的 @path 引用 + /show 命令为此而生。',
                en:'Reading code needs live file access and jump-to-definition. CC\'s @path references and /show were built for this.' } };
        if (s.kind === 'new' && s.size === '1') return {
          pick:'either',
          why:{ zh:'小新功能两个都行。如果你在 ChatGPT 里 Codex 顺手;如果在终端里写 CC 顺手。看肌肉记忆。',
                en:'A small new feature: either works. Already in ChatGPT? Codex. In a terminal? CC. Pick whichever your fingers know.' } };
        return {
          pick:'claude code',
          why:{ zh:'默认推荐 CC。它对项目结构有持久记忆,跑完一个 prompt 不会忘。Codex 更适合"问完就走"的一次性查询。',
                en:'Default to CC. It carries persistent memory of the project across prompts. Codex fits one-shot questions where you ask and leave.' } };
      }
    },
    'mode-pick': {
      decide(s){
        if (!s.scope || !s.risk) return null;
        if (s.scope === 'multi' || s.risk === 'high') return {
          pick:'plan mode',
          why:{ zh:'多文件改动 / 高风险 → 先 plan 后做。Plan mode 让你看到 AI 计划再批准,避免半路停下回滚。Shift+Tab 切入。',
                en:'Multi-file or high-risk → plan first. Plan mode shows the model\'s plan for your approval, so you do not roll back midway. Shift+Tab to enter.' } };
        if (s.risk === 'low' && s.scope === 'single') return {
          pick:'agent mode',
          why:{ zh:'单文件低风险 → agent 全自动一波过。让 Claude 跑测试 → 修 → 跑测试 → 提交,你只看结果。',
                en:'Single-file, low-risk → let the agent run end to end. Claude runs tests → fixes → re-runs → commits; you just review the result.' } };
        return {
          pick:'edit mode',
          why:{ zh:'edit 模式是默认。AI 提改动,你逐个批准,适合大多数日常任务。',
                en:'Edit mode is the default. AI proposes each change, you approve one by one — fits most everyday tasks.' } };
      }
    },
    'ext-pick': {
      decide(s){
        if (!s.need) return null;
        const map = {
          'mistake-twice': { pick:'CLAUDE.md',
            why:{ zh:'同样错误重复出现 → 加到 CLAUDE.md,Claude 每次会话都自动读到。这是 features-overview 第一推荐机制。',
                  en:'Same mistake twice → add it to CLAUDE.md. Claude reads it at the start of every session — the first mechanism the features overview recommends.' } },
          'same-prompt':   { pick:'Skill',
            why:{ zh:'反复打同一个 prompt → 存成 .claude/skills/<name>/SKILL.md,用 /<name> 一键触发。',
                  en:'Typing the same prompt over and over → save it as .claude/skills/<name>/SKILL.md and invoke with /<name>.' } },
          'external-data': { pick:'MCP',
            why:{ zh:'数据 Claude 看不到(GitHub issues / Slack / 数据库)→ 接 MCP server。claude mcp add <name> 即可。',
                  en:'Data Claude cannot see (GitHub issues / Slack / databases) → connect an MCP server. Run claude mcp add <name>.' } },
          'long-research': { pick:'Subagent',
            why:{ zh:'探索任务输出会撑爆 context → 派给 subagent,它在隔离 context 跑,只回总结到主会话。',
                  en:'Exploratory tasks blow out context → hand them to a subagent. It runs in an isolated context and reports a summary back.' } },
          'every-time':    { pick:'Hook',
            why:{ zh:'某操作每次必须发生(如 lint after edit / format on save)→ Hook,确定性触发,不需要 Claude 决定。',
                  en:'Something must happen every time (lint after edit, format on save) → use a Hook. Deterministic firing, no model decision needed.' } },
          'team-share':    { pick:'Plugin',
            why:{ zh:'另一仓库要相同配置 → 打成 plugin,通过 marketplace 分发或团队共享。',
                  en:'Another repo needs the same setup → bundle it as a plugin. Distribute via the marketplace or share inside the team.' } },
        };
        return map[s.need] || null;
      }
    },
  };

  function initDt(){
    $$('.dt').forEach(root => {
      const treeKey = root.dataset.tree || 'vendor-pick';
      const tree = DT_TREES[treeKey];
      if (!tree) return;
      const result = root.querySelector('.dt-result');
      if (!result) return;
      const pickEl = result.querySelector('.pick');
      const reason = result.querySelector('.reason') || result.querySelector('p');
      if (!pickEl || !reason) return;
      const state = {};

      function render(){
        $$('.dt-opts', root).forEach(g => {
          const q = g.dataset.q;
          $$('.dt-opt', g).forEach(b =>
            b.classList.toggle('on', state[q] === b.dataset.v));
        });
        const r = tree.decide(state);
        if (!r) { result.classList.remove('show'); return; }
        result.classList.add('show');
        pickEl.textContent = r.pick;
        pickEl.classList.toggle('codex', r.pick === 'codex');
        // R9 Phase E · 按 lang 选 why
        reason.textContent = pickI18n(r.why, getLang());
      }
      // R9 Phase E · 切语言重渲染当前结果
      window.addEventListener('cc:lang-changed', render);

      $$('.dt-opts', root).forEach(g => {
        const q = g.dataset.q;
        g.addEventListener('click', e => {
          const b = e.target.closest('.dt-opt');
          if (!b) return;
          state[q] = b.dataset.v;
          render();
        });
      });
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 7. SECTION DIVIDERS (ASCII rules) — injected before each chapter
  // ─────────────────────────────────────────────────────────────────
  const SXN_LABELS = {
    'ch-context': { lhs:'// ch.04 · context',  rhs:'project constitution' },
    'ch-flow':    { lhs:'// ch.05 · workflow', rhs:'one full pass · 5 stages' },
    'ch-cmds':    { lhs:'// ch.06 · commands', rhs:'reference · click to expand' },
    'ch-cmpr':    { lhs:'// ch.07 · compare',  rhs:'cursor vs claude code' },
    'ch-pick':    { lhs:'// ch.08 · pick',     rhs:'2 questions · 1 answer' },
    'ch-pit':     { lhs:'// ch.09 · pitfalls', rhs:'six real-world wrecks' },
  };
  function initSxnRules(){
    Object.keys(SXN_LABELS).forEach(id=>{
      const sec = document.getElementById(id);
      if (!sec) return;
      const { lhs, rhs } = SXN_LABELS[id];
      const div = document.createElement('div');
      div.className = 'sxn-rule';
      div.innerHTML = `<span class="lhs">${lhs}</span><span class="line"></span><span class="rhs">${rhs}</span>`;
      sec.parentNode.insertBefore(div, sec);
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 8. SCROLL-REVEAL chapters
  // ─────────────────────────────────────────────────────────────────
  function initReveal(){
    const chaps = $$('.chap');
    if (!('IntersectionObserver' in window)) {
      chaps.forEach(c=>c.classList.add('in')); return;
    }
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    chaps.forEach(c => io.observe(c));
  }

  // ─────────────────────────────────────────────────────────────────
  // 9. PATH-AWARE CONTENT (Claude Code ↔ Codex)
  // ─────────────────────────────────────────────────────────────────
  // Each entry: {sel, cc, codex} — we replace innerHTML on the matched element
  // when the user clicks a path card. Also pulse it briefly to signal change.
  const VENDOR_SWAPS = [
    { sel:'#ch-context .chap-tag',
      cc:'CLAUDE.md · 项目宪法',
      codex:'AGENTS.md · 项目宪法' },
    { sel:'#ch-context h2',
      cc:'让 AI 一开会就懂规矩',
      codex:'让 Codex 一开会就懂规矩' },
    { sel:'#ch-context .chap-lead',
      cc:'每个会话开始时，CC / Codex 会读取仓库根目录的 <code>CLAUDE.md</code>。把它当作"加入项目第一天给新同事的备忘录"——栈、约定、不要碰的地方。点击下方任意带下划线的字段查看为什么它有用。',
      codex:'每个会话开始时，Codex CLI 会读取仓库根目录的 <code>AGENTS.md</code>。把它当作"加入项目第一天给新同事的备忘录"——栈、约定、不要碰的地方。点击下方任意带下划线的字段查看为什么它有用。' },
    { sel:'#md-doc .h:first-child',
      cc:'# CLAUDE.md',
      codex:'# AGENTS.md' },
    { sel:'#ch-cmpr .chap-tag',
      cc:'drag the divider',
      codex:'drag the divider · codex view' },
    { sel:'#ch-pick h2',
      cc:'CC 还是 Codex？两题搞定',
      codex:'CC 还是 Codex？两题搞定' },
    { sel:'.cmpr-head .right b',
      cc:'claude code',
      codex:'claude code' },
  ];

  // path-aware cheat-sheet badges: tag commands by availability.
  // value: 'cc-only' | 'codex-only' | 'both'
  const CMD_AVAIL = {
    'claude': 'cc-only',
    'codex':  'codex-only',
    '/clear': 'both', '/compact':'cc-only', '/resume':'cc-only', '/exit':'both',
    '/plan':  'both', '/edit':  'both',     '/diff':  'cc-only', '/undo':'cc-only', '/commit':'cc-only',
    '/files': 'cc-only', '/why':'cc-only', '/show <file>':'cc-only', '@<path>':'both',
    '/cost':  'both', '/model':'both', '--max-tokens':'both',
    '/init':  'both', '/mcp':  'cc-only', '/hooks':'cc-only', '/help':'both',
  };

  function initPathAware(){
    // cache originals so we can restore for cc
    VENDOR_SWAPS.forEach(s=>{
      const el = $(s.sel);
      if (el && s.cc == null) s.cc = el.innerHTML;
    });

    function applyVendor(vendor){
      VENDOR_SWAPS.forEach(s=>{
        const el = $(s.sel);
        if (!el) return;
        const next = vendor === 'codex' ? s.codex : s.cc;
        if (el.innerHTML !== next) {
          el.innerHTML = next;
          // pulse to signal swap
          el.classList.remove('vd-pulse');
          // force reflow
          void el.offsetWidth;
          el.classList.add('vd-pulse');
        }
      });
      // refresh cheat sheet markers (badges)
      tagCheatBadges(vendor);
      // refresh CLAUDE.md / AGENTS.md line numbers (text length unchanged → skip)
    }

    function tagCheatBadges(vendor){
      $$('.cheat-cmd').forEach(el=>{
        const cmd = $('code', el)?.textContent?.trim();
        if (!cmd) return;
        const avail = CMD_AVAIL[cmd] || 'both';
        let badge = $('.cheat-avail', el);
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'cheat-avail';
          el.appendChild(badge);
        }
        // visibility: gray out commands not available in current vendor
        const dim = (vendor === 'codex' && avail === 'cc-only') ||
                    (vendor === 'claude' && avail === 'codex-only');
        el.style.opacity = dim ? '0.42' : '';
        el.style.filter  = dim ? 'grayscale(0.4)' : '';
        badge.textContent =
          avail === 'both'       ? 'cc · codex'  :
          avail === 'cc-only'    ? 'cc only'     :
          avail === 'codex-only' ? 'codex only'  : '';
        badge.style.cssText = `
          float:right;font-size:10px;letter-spacing:.06em;text-transform:uppercase;
          padding:1px 6px;margin-left:8px;border:1px solid var(--rule);
          color:${avail==='both'?'var(--ink-3)':(avail==='cc-only'?'var(--grn)':'var(--amb)')};
        `;
      });
    }

    // initial render (defaults to claude)
    const v0 = document.documentElement.dataset.vendor || 'claude';
    applyVendor(v0);

    window.addEventListener('path:change', e=>{
      const v = (e.detail && e.detail.vendor) || 'claude';
      applyVendor(v);
    });

    // also react when cheat sheet re-renders (tab switch)
    const grid = $('#cheat-grid');
    if (grid) {
      const mo = new MutationObserver(()=> tagCheatBadges(document.documentElement.dataset.vendor || 'claude'));
      mo.observe(grid, { childList:true });
    }
  }

  // ─────────────────────────────────────────────────────────────────
  // 10. HERO LIVE-TYPING DEMO
  // ─────────────────────────────────────────────────────────────────
  const HERO_LINES = [
    { t:'$ claude',                                                cls:'',     d:380 },
    { t:'> add cursor pagination to /api/users',                   cls:'',     d:520 },
    { t:'  …reading routes/users.ts, db/queries.ts',               cls:'dim',  d:520 },
    { t:'',                                                        cls:'',     d:200 },
    { t:'▸ plan  (read-only · no writes yet)',                     cls:'ok',   d:380 },
    { t:'  1. extend listUsers(limit, cursor)',                    cls:'',     d:200 },
    { t:'  2. decode cursor: base64 → ISO date',                   cls:'',     d:200 },
    { t:'  3. add 2 tests · update OpenAPI spec',                  cls:'',     d:240 },
    { t:'',                                                        cls:'',     d:160 },
    { t:'approve plan?  [y/N/edit]  y',                            cls:'warn', d:520 },
    { t:'  ✓ db/queries.ts          +18 -3',                       cls:'ok',   d:280 },
    { t:'  ✓ routes/users.ts        +12 -1',                       cls:'ok',   d:240 },
    { t:'  ✓ tests/users.test.ts    +34',                          cls:'ok',   d:240 },
    { t:'',                                                        cls:'',     d:160 },
    { t:'$ /commit',                                               cls:'',     d:360 },
    { t:'  feat(users): cursor pagination',                        cls:'ok',   d:420 },
    { t:'  → drafted message · confirm? [y/N]  y',                 cls:'dim',  d:480 },
    { t:'',                                                        cls:'',     d:160 },
    { t:'$ /cost',                                                 cls:'',     d:320 },
    { t:'  in 18,420 · out 4,210 · ≈ $0.31',                       cls:'blu',  d:600 },
  ];

  function initHeroDemo(){
    const body = $('#demo-body');
    if (!body) return;
    const motion = document.documentElement.dataset.motion || 'full';
    const MAX_LINES = 14;
    const buf = [];

    function render(){
      body.innerHTML = buf.map(l =>
        `<span class="ln${l.typing?' t':''}${l.cls?' '+l.cls:''}">${l.t || '\u00A0'}</span>`
      ).join('');
    }

    async function typeOne(line){
      // type-by-character for richer feel; fall back to instant on motion off
      const speed = motion === 'off' ? 0 : (motion === 'light' ? 6 : 14);
      const obj = { t:'', cls:line.cls, typing:true };
      buf.push(obj);
      if (buf.length > MAX_LINES) buf.shift();
      render();
      if (speed === 0) {
        obj.t = line.t; obj.typing = false; render();
      } else {
        for (let i = 0; i < line.t.length; i++) {
          obj.t += line.t[i];
          render();
          await wait(speed);
        }
        obj.typing = false; render();
      }
      await wait(line.d || 280);
    }
    function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

    let stopped = false;
    async function loop(){
      while (!stopped) {
        for (const line of HERO_LINES) {
          if (stopped) return;
          await typeOne(line);
        }
        await wait(1400);
        // gentle reset
        buf.length = 0;
        render();
        await wait(400);
      }
    }
    // start the loop directly — IntersectionObserver was unreliable here
    loop();
  }

  // ─────────────────────────────────────────────────────────────────
  // 11. PROGRESS RAIL (right-edge dots, scroll-aware)
  // ─────────────────────────────────────────────────────────────────
  // ISSUE #025 修复 · chapterId 字段(对应 data.js chapter.id),用于读 cc.read.<chapter-id>
  // null 表示该 rail 项不是 chapter 卡(start/paths/table/commands/pick),不参与已读计数
  // 原型 anchor naming(#ch1/#ch-context...)与 SYLLABUS 9 章 id(cli/context...)不一致 — 这里 map
  const RAIL_TARGETS = [
    { sel:'#start',          label:'00 · quick start', chapterId: null },
    { sel:'#paths',          label:'01 · paths',       chapterId: null },
    { sel:'#chapters',       label:'02 · table',       chapterId: null },
    { sel:'#ch01-install',   label:'01 · install',     chapterId: 'install' },
    { sel:'#ch1',            label:'02 · cli',         chapterId: 'cli' },
    { sel:'#ch03-prompt',    label:'03 · prompt',      chapterId: 'prompt' },
    { sel:'#ch-context',     label:'04 · context',     chapterId: 'context' },
    { sel:'#ch-flow',        label:'05 · workflow',    chapterId: 'debug' },
    { sel:'#ch06-mcp',       label:'06 · mcp',         chapterId: 'mcp' },
    { sel:'#ch-cmds',        label:'cmds · cheat',     chapterId: null },
    { sel:'#ch-cmpr',        label:'07 · git/compare', chapterId: 'git' },
    { sel:'#ch08-cost',      label:'08 · cost',        chapterId: 'cost' },
    { sel:'#ch-pick',        label:'pick · decision',  chapterId: null },
    { sel:'#ch-pit',         label:'09 · pitfalls',    chapterId: 'pitfalls' },
  ];

  function initRail(){
    const rail = $('#rail');
    if (!rail) return;

    // Header (progress count) + collapse toggle + list container
    const header = document.createElement('div');
    header.className = 'rail-hdr';
    header.innerHTML = `
      <span class="rail-hdr-l" data-i18n="rail-ttl">contents</span>
      <span class="rail-hdr-r"><b id="rail-done">0</b>/<span id="rail-tot">0</span></span>
    `;
    rail.appendChild(header);

    const toggle = document.createElement('button');
    toggle.className = 'rail-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label','collapse contents');
    toggle.textContent = '–';
    toggle.addEventListener('click', e => {
      e.stopPropagation();
      const wasCollapsed = rail.classList.toggle('collapsed');
      toggle.textContent = wasCollapsed ? '+' : '–';
      try { localStorage.setItem('cc.rail.collapsed', wasCollapsed ? '1' : '0'); } catch(_){}
    });
    rail.appendChild(toggle);
    rail.addEventListener('click', e => {
      // expand on click anywhere when collapsed
      if (rail.classList.contains('collapsed') && e.target.closest('.rail-toggle') == null) {
        rail.classList.remove('collapsed');
        toggle.textContent = '–';
        try { localStorage.setItem('cc.rail.collapsed','0'); } catch(_){}
      }
    });
    try {
      if (localStorage.getItem('cc.rail.collapsed') === '1') {
        rail.classList.add('collapsed'); toggle.textContent = '+';
      }
    } catch(_) {}

    const list = document.createElement('ul');
    list.className = 'rail-list';
    rail.appendChild(list);

    const items = RAIL_TARGETS.map(t => {
      const target = document.querySelector(t.sel);
      if (!target) return null;
      const li = document.createElement('li');
      const a = document.createElement('a');
      const m = t.label.match(/^(\S+)\s+·\s+(.+)$/);
      const num = m ? m[1] : '';
      const lbl = m ? m[2] : t.label;
      a.innerHTML = `<span class="num">${num}</span><span class="lbl">${lbl}</span>`;
      a.dataset.label = t.label;
      a.dataset.sel = t.sel;
      a.href = t.sel;  // NP1-1 · 键盘可达 + SEO crawlable + 14 anchors not 'crawlable' fix
      a.addEventListener('click', e=>{
        e.preventDefault(); e.stopPropagation();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
        if (history.pushState) history.pushState(null, '', t.sel);
      });
      li.appendChild(a);
      list.appendChild(li);
      return { a, target, chapterId: t.chapterId };
    }).filter(Boolean);

    const totEl = $('#rail-tot');
    const doneEl = $('#rail-done');
    // 总数 = 有 chapterId 的(start/paths/table/cmds/pick 不计入已读)
    // #033 · SSOT — 章节总数直接来自 RAIL_TARGETS 配置,而非 DOM 派生的 items
    // (避免某 chapter target 找不到时 total 静默偏低)
    const totalChapters = RAIL_TARGETS.filter(t => t.chapterId).length;
    if (totEl) totEl.textContent = totalChapters;

    function syncRead(){
      // ISSUE #025 修复:用 it.chapterId(data.js id)读 cc.read.<chapter-id>,不再用 DOM target.id
      // 命名空间统一:setDone 写的 key === rail 读的 key
      let done = 0;
      items.forEach(it => {
        if (!it.chapterId) return; // 非章节项(quick start / paths / table / pick)不参与计数
        let read = false;
        try { read = localStorage.getItem('cc.read.'+it.chapterId) === '1'; } catch(_){}
        it.a.classList.toggle('read', read);
        if (read) done++;
      });
      if (doneEl) doneEl.textContent = done;
    }

    function update(){
      const y = window.scrollY + window.innerHeight * 0.30;
      let activeIdx = 0;
      items.forEach((it, i) => {
        const top = it.target.getBoundingClientRect().top + window.scrollY;
        if (top <= y) activeIdx = i;
      });
      items.forEach((it, i) => it.a.classList.toggle('on', i === activeIdx));
    }
    window.addEventListener('scroll', update, { passive:true });
    window.addEventListener('resize', update);
    window.addEventListener('storage', syncRead);
    document.addEventListener('cc:read-changed', syncRead);
    update();
    syncRead();
    // #029 · setInterval polling 移除 — storage event + cc:read-changed event 已覆盖
    // 暴露 update 给 v2-terminal.js B4 cross-tab sync(syncReadFromStorage 后调 cc.rail.update)
    try {
      window.cc = window.cc || {};
      window.cc.rail = { update: update, syncRead: syncRead };
    } catch(_){}
  }

  // ─────────────────────────────────────────────────────────────────
  // B8 · ch.04 CLAUDE.md 30 行起步填空 + 规则评分 + localStorage 持久化
  // 4 字段 · 每字段非空 + ≥ 5 字符 + 关键词匹配 → 0-4 分
  // ─────────────────────────────────────────────────────────────────
  const CLAUDE_FILL_RULES = [
    {
      key:'project-name',
      label:{ zh:'项目简称', en:'Project name' },
      // 通过:非空 + ≥ 3 字符(项目名很简短)+ 含字母 / 中文 / 数字
      score: t => /[A-Za-z一-龥\d]/.test(t) && t.trim().length >= 3,
      hint:{ zh:'写 1-3 词的项目名(可加 "/ 栈" 备注)',
             en:'1-3 word project name (you may append "/ stack" notes)' },
    },
    {
      key:'commands',
      label:{ zh:'常用命令', en:'Commands' },
      // 通过:含 dev/test/build/lint/start/run/deploy 等命令关键词,且 ≥ 8 字符
      score: t => /(dev|test|build|lint|start|run|deploy|serve|tsc|vitest|jest|eslint|prettier|playwright|wrangler|pnpm|npm|yarn|bun)/i.test(t) && t.trim().length >= 8,
      hint:{ zh:'至少含 1 个命令(dev / test / build / deploy 等)',
             en:'include at least one command (dev / test / build / deploy …)' },
    },
    {
      key:'conventions',
      label:{ zh:'编码约定', en:'Conventions' },
      // 通过:≥ 5 字符 + 含约定关键词
      score: t => t.trim().length >= 5 && /(import|alias|测试|test|风格|style|tab|space|约定|convention|naming|命名|不要|no |never|don'?t|use |不引|不用)/i.test(t),
      hint:{ zh:'写 2-3 条具体约定(import alias / 测试位置 / 命名等)',
             en:'2-3 concrete conventions (import alias / test layout / naming …)' },
    },
    {
      key:'dont-touch',
      label:{ zh:'禁动文件', en:'Do not touch' },
      // 通过:≥ 5 字符 + 像路径(含 / · 或 .ext)
      score: t => t.trim().length >= 5 && (/[\/]|\*|\.\w{2,5}|env|secret|migration|vendor|legacy|generated/i.test(t)),
      hint:{ zh:'列出真实路径(/migrations / vendor / .env 等)',
             en:'list actual paths (/migrations / vendor / .env …)' },
    },
  ];

  function initClaudeFill(){
    const root = $('#claude-md-fill');
    if (!root) return;
    const submit = $('.cmd-fill-submit', root);
    const fb     = $('.cmd-fill-feedback', root);
    if (!submit || !fb) return;

    function getLangNow(){
      const saved = (function(){ try { return localStorage.getItem('cc.lang'); } catch(_){ return null; } })();
      if (saved === 'zh' || saved === 'en') return saved;
      return document.documentElement.lang === 'en' ? 'en' : 'zh';
    }

    // localStorage 恢复
    $$('.cmd-fill', root).forEach(ta => {
      const k = ta.dataset.key;
      try {
        const saved = localStorage.getItem('cc.claudeFill.' + k);
        if (saved !== null) ta.value = saved;
      } catch(_){}
      ta.addEventListener('input', () => {
        try { localStorage.setItem('cc.claudeFill.' + k, ta.value); } catch(_){}
        // 输入即清掉视觉反馈,重新提交才再评分
        ta.classList.remove('ok','bad');
      });
    });

    function grade(){
      const lang = getLangNow();
      let total = 0;
      const lines = [];
      const missLines = [];
      CLAUDE_FILL_RULES.forEach(r => {
        const ta = root.querySelector('.cmd-fill[data-key="'+r.key+'"]');
        if (!ta) return;
        const v = ta.value || '';
        const ok = !!r.score(v);
        ta.classList.toggle('ok', ok);
        ta.classList.toggle('bad', !ok);
        const lbl = (r.label[lang] || r.label.zh);
        if (ok) {
          total++;
          lines.push('✓ ' + lbl);
        } else {
          const hint = r.hint[lang] || r.hint.zh;
          missLines.push('<span class="cmd-fill-miss">✗ ' + lbl + '</span> — ' + hint);
        }
      });
      let intro;
      if (total === 4)      intro = lang === 'en' ? '<b>Full marks · 4 / 4.</b> Save it as <code>CLAUDE.md</code> and commit — your AI teammate now has a project briefing.' : '<b>满分 · 4 / 4。</b>把它存成 <code>CLAUDE.md</code> 提交,AI 同事第一天上班就有 briefing。';
      else if (total >= 2)  intro = (lang === 'en' ? '<b>Score ' : '<b>得分 ') + total + ' / 4.</b>';
      else                  intro = (lang === 'en' ? '<b>Score ' : '<b>得分 ') + total + ' / 4 · ' + (lang === 'en' ? 'still thin — keep filling.' : '还很单薄 — 继续填。') + '</b>';
      fb.innerHTML = intro + (missLines.length ? '<br><br>' + (lang === 'en' ? '<b>Missing:</b><br>' : '<b>缺:</b><br>') + missLines.join('<br>') : '');
      fb.hidden = false;
    }
    submit.addEventListener('click', grade);
  }

  // ─────────────────────────────────────────────────────────────────
  // 21. CAPSTONE · self-assess form + rubric scoring + reflection (R9 E1 路线 A)
  // ─────────────────────────────────────────────────────────────────
  // Renders capstone-rubric (5 dims × 1-3 select) + capstone-reflect (5 textareas)
  // from /assets/capstone/rubric.json. Submit computes score, persists to
  // localStorage `cc.capstone.<userId>` (random salt for anonymous users), shows
  // breakdown. Bilingual (zh/en) via getLang() · matches existing i18n pattern.
  // ─────────────────────────────────────────────────────────────────
  let _capstoneRubric = null;

  function _capstoneUserId(){
    try {
      let id = localStorage.getItem('cc.capstone.uid');
      if (!id) {
        id = 'u' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('cc.capstone.uid', id);
      }
      return id;
    } catch (_) { return 'anon'; }
  }

  function _capstoneRender(form, rubric, lang){
    const rubricBox = $('.capstone-rubric', form);
    const reflectBox = $('.capstone-reflect', form);
    if (!rubricBox || !reflectBox) return;

    rubricBox.innerHTML = '';
    rubric.dimensions.forEach(dim => {
      const row = document.createElement('div');
      row.className = 'rubric-row';
      const label = document.createElement('label');
      label.setAttribute('for', 'cap-' + dim.id);
      const name = (dim.name && dim.name[lang]) || dim.name.zh || dim.id;
      label.innerHTML = name;
      const sel = document.createElement('select');
      sel.id = 'cap-' + dim.id;
      sel.name = dim.id;
      sel.setAttribute('data-dim', dim.id);
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = lang === 'en' ? '— pick 1-3 —' : '— 选 1-3 —';
      sel.appendChild(placeholder);
      dim.rubric.forEach(rb => {
        const opt = document.createElement('option');
        opt.value = String(rb.score);
        const desc = (rb.desc && rb.desc[lang]) || rb.desc.zh || '';
        opt.textContent = rb.score + ' · ' + desc;
        sel.appendChild(opt);
      });
      row.appendChild(label);
      row.appendChild(sel);
      rubricBox.appendChild(row);
    });

    reflectBox.innerHTML = '';
    rubric.reflections.forEach(rf => {
      const row = document.createElement('div');
      row.className = 'reflect-row';
      const label = document.createElement('label');
      label.setAttribute('for', 'cap-' + rf.id);
      const prompt = (rf.prompt && rf.prompt[lang]) || rf.prompt.zh || '';
      label.textContent = prompt;
      const ta = document.createElement('textarea');
      ta.id = 'cap-' + rf.id;
      ta.name = rf.id;
      ta.rows = 2;
      ta.placeholder = lang === 'en' ? 'Your answer…' : '你的答案…';
      row.appendChild(label);
      row.appendChild(ta);
      reflectBox.appendChild(row);
    });
  }

  function _capstoneSubmit(form, rubric, feedback, lang){
    const dimScores = {};
    let total = 0, answered = 0;
    rubric.dimensions.forEach(dim => {
      const sel = $('#cap-' + dim.id, form);
      const v = sel && sel.value ? parseInt(sel.value, 10) : 0;
      dimScores[dim.id] = v;
      if (v > 0) { total += v; answered++; }
    });
    const reflections = {};
    rubric.reflections.forEach(rf => {
      const ta = $('#cap-' + rf.id, form);
      reflections[rf.id] = (ta && ta.value || '').trim();
    });

    const max = rubric.max_score || 15;
    const pass = rubric.pass_threshold || 12;
    const passed = total >= pass && answered === rubric.dimensions.length;

    // persist
    const uid = _capstoneUserId();
    const stamp = new Date().toISOString();
    const record = {
      score: total,
      max,
      pass,
      passed,
      dims: dimScores,
      reflections,
      stamp,
      lang,
    };
    try {
      localStorage.setItem('cc.capstone.' + uid + '.score', String(total));
      localStorage.setItem('cc.capstone.' + uid + '.record', JSON.stringify(record));
    } catch (_) {}

    feedback.hidden = false;
    const scoreEl = $('.score', feedback);
    const breakdownEl = $('.breakdown', feedback);
    const stampEl = $('.stamp', feedback);

    if (scoreEl) {
      const verdict = passed
        ? (lang === 'en' ? 'PASS · Bloom Create landed' : '通过 · Bloom Create 落地')
        : (answered === 0
            ? (lang === 'en' ? 'No answers yet' : '还没填')
            : (lang === 'en' ? 'Below threshold · re-read weak chapters' : '未通过 · 复读得分低的章'));
      scoreEl.innerHTML = '<b>' + total + '</b> / ' + max
        + ' <small>' + verdict + '</small>';
    }
    if (breakdownEl) {
      breakdownEl.innerHTML = '';
      rubric.dimensions.forEach(dim => {
        const li = document.createElement('li');
        const name = (dim.name && dim.name[lang]) || dim.name.zh || dim.id;
        const v = dimScores[dim.id];
        const dot = v >= 3 ? '✓' : v >= 2 ? '·' : v >= 1 ? '·' : '?';
        li.textContent = dot + ' ' + name + ': ' + (v ? v + '/3' : (lang === 'en' ? 'skipped' : '未填'));
        breakdownEl.appendChild(li);
      });
      const filledRefl = Object.values(reflections).filter(Boolean).length;
      if (filledRefl > 0) {
        const li = document.createElement('li');
        li.textContent = (lang === 'en' ? 'Reflections filled: ' : '反思填了 ')
          + filledRefl + '/' + rubric.reflections.length
          + (lang === 'en' ? ' (saved to localStorage)' : '(已存 localStorage)');
        breakdownEl.appendChild(li);
      }
    }
    if (stampEl) {
      stampEl.textContent = (lang === 'en' ? 'saved · uid=' : '已保存 · uid=')
        + uid + ' · ' + stamp.slice(0, 19).replace('T', ' ');
    }
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function _capstoneLoad(){
    if (_capstoneRubric) return _capstoneRubric;
    try {
      const res = await fetch('assets/capstone/rubric.json', { cache: 'force-cache' });
      if (!res.ok) throw new Error('http ' + res.status);
      _capstoneRubric = await res.json();
      return _capstoneRubric;
    } catch (e) {
      // graceful fallback: minimal inline rubric so the form still renders
      _capstoneRubric = {
        version: 'fallback',
        max_score: 15,
        pass_threshold: 12,
        dimensions: [
          { id:'prompt-quality', name:{zh:'Prompt 质量(ch.03)',en:'Prompt quality (ch.03)'},
            rubric:[
              {score:1,desc:{zh:'vague',en:'vague'}},
              {score:2,desc:{zh:'OK',en:'OK'}},
              {score:3,desc:{zh:'扎实',en:'solid'}},
            ]},
          { id:'claude-md', name:{zh:'CLAUDE.md(ch.04)',en:'CLAUDE.md (ch.04)'},
            rubric:[
              {score:1,desc:{zh:'0-1 空',en:'0-1 fills'}},
              {score:2,desc:{zh:'2-3 空',en:'2-3 fills'}},
              {score:3,desc:{zh:'4 空 + AI 读了',en:'4 fills + AI read'}},
            ]},
          { id:'four-stage', name:{zh:'4 阶段(ch.05)',en:'4-stage (ch.05)'},
            rubric:[
              {score:1,desc:{zh:'跳 plan',en:'skipped plan'}},
              {score:2,desc:{zh:'4 阶段都跑',en:'all 4 ran'}},
              {score:3,desc:{zh:'每阶段 AI 自述',en:'AI narrated each'}},
            ]},
          { id:'cost-aware', name:{zh:'Cost(ch.08)',en:'Cost (ch.08)'},
            rubric:[
              {score:1,desc:{zh:'未看 token',en:'never checked'}},
              {score:2,desc:{zh:'< $0.50',en:'< $0.50'}},
              {score:3,desc:{zh:'< $0.30 + cache',en:'< $0.30 + cache'}},
            ]},
          { id:'pitfall-avoid', name:{zh:'反例(ch.09)',en:'Pitfalls (ch.09)'},
            rubric:[
              {score:1,desc:{zh:'撞 ≥ 1',en:'hit ≥ 1'}},
              {score:2,desc:{zh:'0 撞,未主动检查',en:'0 hits, no check'}},
              {score:3,desc:{zh:'0 撞 + 主动 grep',en:'0 hits + active grep'}},
            ]},
        ],
        reflections: [
          { id:'reflect-1', prompt:{zh:'哪一阶段最 surprise?',en:'Which stage surprised you?'}},
          { id:'reflect-2', prompt:{zh:'5 章里你用最多的是哪章?',en:'Which chapter did you lean on most?'}},
          { id:'reflect-3', prompt:{zh:'撞了 / 避了 哪个反例?',en:'Which anti-pattern hit/dodged?'}},
          { id:'reflect-4', prompt:{zh:'再做一次,你会改什么 prompt?',en:'Re-run: what prompt would you change?'}},
          { id:'reflect-5', prompt:{zh:'token 实际是否符合预期?',en:'Token spent matched budget?'}},
        ],
      };
      return _capstoneRubric;
    }
  }

  function initCapstone(){
    const form = $('#capstone-form');
    const submit = $('#capstone-submit');
    const feedback = $('#capstone-feedback');
    if (!form || !submit || !feedback) return;
    if (form.dataset.capstoneInit === '1') return;
    form.dataset.capstoneInit = '1';

    const lang = getLang();
    _capstoneLoad().then(rubric => {
      _capstoneRender(form, rubric, lang);
      submit.addEventListener('click', () => {
        _capstoneSubmit(form, rubric, feedback, getLang());
      });
      // hydrate previous record (read-only resume hint)
      try {
        const uid = _capstoneUserId();
        const prev = localStorage.getItem('cc.capstone.' + uid + '.score');
        if (prev != null) {
          const stampEl = $('.stamp', feedback);
          feedback.hidden = false;
          const scoreEl = $('.score', feedback);
          if (scoreEl) {
            const max = rubric.max_score || 15;
            scoreEl.innerHTML = '<b>' + prev + '</b> / ' + max
              + ' <small>' + (lang === 'en' ? '(previous · resubmit overwrites)' : '(上次 · 重交会覆盖)') + '</small>';
          }
          if (stampEl) stampEl.textContent = (lang === 'en' ? 'last saved · uid=' : '上次保存 · uid=') + uid;
        }
      } catch (_) {}
    });

    // re-render on lang switch (lvl/lang segment buttons)
    document.addEventListener('cc:lang-changed', () => {
      const cur = _capstoneRubric;
      if (cur) _capstoneRender(form, cur, getLang());
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // R9 Phase E B9 · ch.09 "我遇到过" checklist + 盲区分析
  // ─────────────────────────────────────────────────────────────────
  // 20 张 mini-card 分布:classic 6(01-06)+ install 7(07-13)+ auth 4(14-17)+ runtime 3(18-20)
  // localStorage key: cc.pitfall.encountered = ["01","07",...]
  // 盲区:命中率 = 该类命中 / 该类总数;最低命中率(且 < 0.7)的类视为盲区
  const PF_CATS = {
    classic: ['01','02','03','04','05','06'],   // 6
    install: ['07','08','09','10','11','12','13'], // 7
    auth:    ['14','15','16','17'],              // 4
    runtime: ['18','19','20'],                   // 3
  };
  const PF_KEY = 'cc.pitfall.encountered';

  function _pfReadSet(){
    try {
      const arr = JSON.parse(localStorage.getItem(PF_KEY) || '[]');
      if (Array.isArray(arr)) return new Set(arr.filter(x => typeof x === 'string'));
    } catch(_){}
    return new Set();
  }
  function _pfWriteSet(set){
    try { localStorage.setItem(PF_KEY, JSON.stringify(Array.from(set).sort())); } catch(_){}
  }

  // 盲区 STR(直接读 v2-terminal.js 的 STR 桥接,fallback 中文)
  function _pfStr(key, lang){
    const bridge = window.__QUIZ_STR_BRIDGE__;
    if (bridge && bridge[key] && bridge[key][lang]) return bridge[key][lang];
    if (bridge && bridge[key] && bridge[key].zh) return bridge[key].zh;
    return key;
  }

  function initPitfallChecklist(){
    const summary = $('#pf-summary');
    const inputs = $$('input.pf-encountered');
    if (!summary || inputs.length === 0) return;
    if (summary.dataset.pfInit === '1') return;
    summary.dataset.pfInit = '1';

    const set = _pfReadSet();

    // 初始化:hydrate from localStorage
    inputs.forEach(inp => {
      const id = inp.dataset.pfId;
      if (!id) return;
      if (set.has(id)) {
        inp.checked = true;
        const card = inp.closest('.mini');
        if (card) card.setAttribute('data-pf-checked', '1');
      }
    });

    function recompute(){
      const lang = getLang();
      let total = 0;
      const byCat = { classic:0, install:0, auth:0, runtime:0 };
      const sizes = { classic:6, install:7, auth:4, runtime:3 };
      Object.keys(PF_CATS).forEach(cat => {
        PF_CATS[cat].forEach(id => {
          if (set.has(id)) { byCat[cat]++; total++; }
        });
      });
      const tot = $('#pf-sum-total'); if (tot) tot.textContent = String(total);
      ['classic','install','auth','runtime'].forEach(cat => {
        const el = $('#pf-sum-' + cat);
        if (el) el.textContent = String(byCat[cat]);
      });
      // 盲区:0 命中 → "勾选你遇到过的卡片"提示;否则取命中率最低的非 classic 类(install/auth/runtime)
      const blindEl = $('#pf-blind-cat');
      if (!blindEl) return;
      if (total === 0) {
        blindEl.textContent = _pfStr('pf-blind-zero', lang);
        blindEl.setAttribute('data-i18n', 'pf-blind-zero');
        return;
      }
      // 计算 install/auth/runtime 三类命中率(classic 是基线,不算盲区候选)
      const ratios = ['install','auth','runtime'].map(cat => ({
        cat,
        ratio: byCat[cat] / sizes[cat],
        size: sizes[cat],
        hit: byCat[cat],
      }));
      // 找命中率最低的;若全部 ≥ 0.7 视为均衡
      ratios.sort((a,b) => a.ratio - b.ratio);
      const worst = ratios[0];
      blindEl.removeAttribute('data-i18n');
      if (worst.ratio >= 0.7) {
        blindEl.textContent = _pfStr('pf-blind-none', lang);
      } else {
        const catLabel = _pfStr('pf-summary-' + worst.cat, lang);
        const verb = lang === 'en'
          ? '(only ' + worst.hit + ' / ' + worst.size + ' recognised)'
          : '(只识 ' + worst.hit + ' / ' + worst.size + ')';
        blindEl.textContent = catLabel + ' ' + verb;
      }
    }

    inputs.forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.dataset.pfId;
        if (!id) return;
        if (inp.checked) set.add(id); else set.delete(id);
        const card = inp.closest('.mini');
        if (card) {
          if (inp.checked) card.setAttribute('data-pf-checked','1');
          else card.removeAttribute('data-pf-checked');
        }
        _pfWriteSet(set);
        recompute();
      });
    });

    // lang 切换时重算盲区文案
    window.addEventListener('cc:lang-changed', recompute);
    recompute();
  }

  // ─────────────────────────────────────────────────────────────────
  // R9 Phase E B10 · ch.06 commands "在假终端试试" 按钮
  // ─────────────────────────────────────────────────────────────────
  // cheat-grid 的命令是 v2-extras.js initCheat 渲染的;这里在渲染完成后(setTimeout 0)
  // 给每个 .cheat-cmd 注入一个 .try-cmd 按钮,click → 滚到 #ch1 假终端 + 预填 + focus
  function _tryCmdLabel(){
    return getLang() === 'en' ? 'try in sandbox →' : '在假终端试试 →';
  }
  function _injectTryButtons(){
    const cards = $$('#cheat-grid .cheat-cmd');
    if (cards.length === 0) return;
    cards.forEach(el => {
      // 解析命令字面值(取 <code> 内文本,可能含 @<path> 等;直接传给 input 让用户编辑)
      const code = el.querySelector('code');
      if (!code) return;
      const cmd = (code.textContent || '').trim();
      if (!cmd) return;
      // 已注入则不重复
      if (el.querySelector('.try-cmd')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'try-cmd';
      btn.dataset.cmd = cmd;
      btn.textContent = _tryCmdLabel();
      btn.addEventListener('click', e => {
        e.stopPropagation(); // 阻止冒泡到 .cheat-cmd 的 toggle-open
        const target = document.getElementById('ch1');
        if (target) target.scrollIntoView({ behavior:'smooth', block:'start' });
        // 预填 input + focus(input 由 v2-terminal.js paint() 渲染,可能在 ch1 后)
        // 用 rAF 等 scroll 完成后再 focus,避免 iOS 软键盘抢占之前的滚动
        setTimeout(() => {
          const inp = document.getElementById('term-input');
          if (inp) {
            inp.value = cmd;
            try {
              inp.focus({ preventScroll: true });
              // 把光标放到末尾
              const len = inp.value.length;
              inp.setSelectionRange(len, len);
            } catch(_) { inp.focus(); }
            // 让 cursor pseudo 隐藏(同 input 事件 handler 行为)
            const cur = document.getElementById('term-cursor');
            if (cur) cur.style.display = 'none';
          }
        }, 350);
      });
      el.appendChild(btn);
    });
  }
  function initTryCmd(){
    // 等 cheat-grid 渲染完(initCheat 同步渲染,但保险起见 rAF 后注入)
    requestAnimationFrame(() => _injectTryButtons());
    // tab 切换 / lang 切换会重渲染 cheat-grid,需要重新注入
    const grid = $('#cheat-grid');
    if (grid) {
      const mo = new MutationObserver(() => {
        // re-inject(_injectTryButtons 内部已 dedup)
        _injectTryButtons();
        // 同步按钮文案(lang 切换)
        $$('#cheat-grid .try-cmd').forEach(b => { b.textContent = _tryCmdLabel(); });
      });
      mo.observe(grid, { childList:true, subtree:false });
    }
    window.addEventListener('cc:lang-changed', () => {
      $$('#cheat-grid .try-cmd').forEach(b => { b.textContent = _tryCmdLabel(); });
    });
  }

  // ─────────────────────────────────────────────────────────────────
  initTweaks();
  initCheat();
  initMd();
  initWf();
  initCmpr();
  initCmpr3();
  initSurf();
  initCalc();
  initPb4();
  initClaudeFill();
  initDt();
  initSxnRules();
  initReveal();
  initHeroDemo();
  initRail();
  initCapstone();
  initPitfallChecklist();
  initTryCmd();
  // run path-aware last so it sees a populated cheat grid
  setTimeout(initPathAware, 0);
})();
