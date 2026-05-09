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

  function applyTweaks(){
    const h = document.documentElement;
    h.dataset.theme    = TWEAKS.theme;
    h.dataset.accent   = TWEAKS.accent;
    h.dataset.font     = TWEAKS.font;
    h.dataset.hero     = TWEAKS.hero;
    h.dataset.progress = TWEAKS.progress;
    h.dataset.motion   = TWEAKS.motion;
    // labels
    const lbl = (k)=>{ const e=$('#lbl-'+k); if(e) e.textContent = TWEAKS[k]; };
    lbl('theme'); lbl('accent'); lbl('font'); lbl('hero');
    lbl('progress'); lbl('motion');
    // seg button on-states
    $$('.tweakr-seg').forEach(seg=>{
      const k = seg.dataset.key;
      $$('button', seg).forEach(b=>{
        b.classList.toggle('on', b.dataset.v === TWEAKS[k]);
      });
    });
    $$('.tweakr-swatches').forEach(sw=>{
      const k = sw.dataset.key;
      $$('.tweakr-sw', sw).forEach(b=>{
        b.classList.toggle('on', b.dataset.v === TWEAKS[k]);
      });
    });
  }

  function setTweak(k, v){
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

  function initTweaks(){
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
  // 2. CHEAT SHEET
  // ─────────────────────────────────────────────────────────────────
  const CHEATS = {
    session: [
      { c:'claude',         d:'启动 Claude Code 交互式会话',          ex:'$ claude\n  use --model sonnet to pick a model · --resume to continue' },
      { c:'codex',          d:'启动 OpenAI Codex CLI',                ex:'$ codex\n  authenticated via your ChatGPT subscription' },
      { c:'/clear',         d:'清空当前上下文，从头来',                  ex:'> /clear\n  context wiped · CLAUDE.md is re-read on next prompt' },
      { c:'/compact',       d:'摘要式压缩历史消息以省 token',           ex:'> /compact\n  184k → ~40k · keeps decisions, drops scratch' },
      { c:'/resume',        d:'从上次断点恢复会话',                     ex:'$ claude --resume\n  picks the most recent session in this repo' },
      { c:'/exit',          d:'结束并保存会话',                         ex:'> /exit\n  session saved to ~/.claude/sessions/<repo>' },
    ],
    edit: [
      { c:'/plan',          d:'让它先把"打算做什么"写出来再动文件',    ex:'> /plan\n  read-only · prints a numbered plan, asks before editing' },
      { c:'/edit',          d:'切换到 edit 模式（默认）',                ex:'> /edit\n  AI may now create/modify files in working dir' },
      { c:'/diff',          d:'查看本次会话所有修改',                    ex:'> /diff\n  unified diff for everything touched this session' },
      { c:'/undo',          d:'撤销上一次 edit',                        ex:'> /undo\n  reverts the last apply · git is still untouched' },
      { c:'/commit',        d:'让 AI 写 commit message 并提交',         ex:'> /commit\n  drafts message · you confirm · runs git commit' },
    ],
    inspect: [
      { c:'/files',         d:'列出当前 context 里的文件',                ex:'> /files\n  src/auth/Login.tsx  src/api/users.ts  …' },
      { c:'/why',           d:'解释它为什么做了某个改动',                  ex:'> /why\n  prints the reasoning behind the most recent edit' },
      { c:'/show <file>',   d:'让 AI 打印一个文件并给注释',                ex:'> /show src/api/users.ts\n  prints with inline AI annotations' },
      { c:'@<path>',        d:'在 prompt 里精确引用文件 / 函数',           ex:'fix bug in @src/auth/Login.tsx#handleSubmit' },
    ],
    cost: [
      { c:'/cost',          d:'本次会话消耗了多少 token / $',              ex:'> /cost\n  in 18,420 · out 4,210 · ≈ $0.31 · model sonnet' },
      { c:'/model',         d:'切换底层模型',                              ex:'> /model haiku\n  smaller / faster / cheaper · good for grunt work' },
      { c:'--max-tokens',   d:'限制单次回复长度',                          ex:'$ claude --max-tokens 800\n  hard cap on response · saves $ when iterating' },
    ],
    misc: [
      { c:'/init',          d:'生成或更新 CLAUDE.md 初稿',                  ex:'> /init\n  scans repo · proposes a project constitution' },
      { c:'/mcp',           d:'查看已连接的 MCP servers',                  ex:'> /mcp\n  github · linear · postgres · figma  (4 connected)' },
      { c:'/hooks',         d:'查看 / 编辑生命周期 hooks',                  ex:'> /hooks\n  pre-edit · post-edit · pre-commit  (7 active)' },
      { c:'/help',          d:'命令清单',                                   ex:'> /help\n  prints all commands grouped by category' },
    ],
  };

  function initCheat(){
    const grid = $('#cheat-grid');
    const tabs = $('#cheat-tabs');
    if (!grid || !tabs) return;
    let cat = 'session';
    function render(){
      grid.innerHTML = '';
      CHEATS[cat].forEach((row, i)=>{
        const el = document.createElement('div');
        el.className = 'cheat-cmd';
        el.innerHTML = `
          <div><code>${row.c}</code></div>
          <div class="desc">${row.d}</div>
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
    tabs.addEventListener('click', e=>{
      const b = e.target.closest('.cheat-tab');
      if (!b) return;
      cat = b.dataset.cat;
      $$('.cheat-tab', tabs).forEach(x=>x.classList.toggle('on', x===b));
      render();
    });
    render();
  }

  // ─────────────────────────────────────────────────────────────────
  // 3. CLAUDE.md ANNOTATIONS + LINE NUMBERS
  // ─────────────────────────────────────────────────────────────────
  const NOTES = {
    'stack':         { h:'为什么写下技术栈',         p:'AI 不写下来就会猜。猜错了你得在第三轮才发现它假设你用 React 17 + class component。两行字的成本远低于第十一轮才发现。' },
    'backend':       { h:'后端栈很容易跑偏',         p:'写"Hono on Workers"它就不会给你 Express 的中间件写法。这一类细节是返工率最高的来源。' },
    'conv-import':   { h:'import 风格属于宪法',     p:'团队 import 风格不统一是 PR review 时间的最大杀手。在 CLAUDE.md 写明，AI 第一次就写对，省下你每次 reformat 的体力。' },
    'conv-style':    { h:'告诉它"不写什么"',         p:'"不要 styled-components"比"用 Tailwind"更有效——后者它本来就会写，前者才是真正的约束。' },
    'conv-test':     { h:'co-locate vs __tests__',  p:'测试目录结构两派之争。明确写出来，AI 就不会每次都问，也不会随机猜一个。' },
    'dnt-migrations':{ h:'最重要的一段',             p:'"不要碰的地方"几乎永远比"该怎么做"更值得写。生成类文件、第三方 vendor、密钥配置——一旦被 AI 顺手改写，回滚成本极高。' },
    'dnt-vendor':    { h:'legacy 代码自有逻辑',     p:'有些文件丑但稳定。AI 看到丑代码会想"重构"。明文禁止。' },
    'dnt-secrets':   { h:'最严肃的 do-not-touch',    p:'.env / wrangler.toml 里面是真钱。永远不让 AI 自己改这一类文件。' },
    'style-small':   { h:'风格偏好需要写出来',       p:'AI 偏向"展示能力"——会写聪明但难读的代码。明确说"prefer small over clever"，输出风格立刻变。' },
    'style-error':   { h:'错误处理是隐藏文化',       p:'每个团队的 error 哲学不同。一行字告诉它"throw early, log structured"，省下整个 PR 周期的 review 评论。' },
  };

  function initMd(){
    const doc   = $('#md-doc');
    const lines = $('#md-lines');
    const note  = $('#md-note');
    if (!doc || !lines || !note) return;
    // line numbers
    const n = (doc.textContent.match(/\n/g) || []).length + 1;
    lines.innerHTML = Array.from({length:n}, (_,i)=>`<span>${i+1}</span>`).join('');
    // annotations
    $$('.annot', doc).forEach(el=>{
      el.addEventListener('click', ()=>{
        const k = el.dataset.note;
        const data = NOTES[k];
        if (!data) return;
        $$('.annot.on', doc).forEach(x=>x.classList.remove('on'));
        el.classList.add('on');
        note.innerHTML = `<b style="color:var(--ink)">${data.h}</b><br><span style="color:var(--ink-2)">${data.p}</span>`;
      });
    });
    // make .annot visually distinct when active
    const css = document.createElement('style');
    css.textContent = '.mdview .doc .annot.on{background:rgba(143,209,122,0.15);border-bottom-color:var(--grn)}';
    document.head.appendChild(css);
  }

  // ─────────────────────────────────────────────────────────────────
  // 4. WORKFLOW DRAG-REORDER
  // ─────────────────────────────────────────────────────────────────
  const WF_TRACES = {
    'prompt,plan,edit,test,commit':
      '默认顺序——这是 90% 任务该走的路。<b>跑题率: 5%</b>',
    'prompt,edit,plan,test,commit':
      'plan 在 edit 之后？AI 已经动文件了再回头讲计划没意义。<b style="color:var(--amb)">跑题率: 30%+</b>',
    'plan,prompt,edit,test,commit':
      '没有 prompt 哪来的 plan。<b style="color:var(--red)">悖论：plan 需要任务描述</b>',
    'prompt,plan,test,edit,commit':
      '在改之前跑测试？只能跑现有的。可以做<b>基线测试</b>用，但不是主流程。',
    'prompt,plan,edit,commit,test':
      '先 commit 再测？除非你信仰"提交后再说"。<b style="color:var(--amb)">不推荐</b>',
    'prompt,edit,test,plan,commit':
      'plan 排在最后等于不存在。<b style="color:var(--red)">放弃了 plan 的全部好处</b>',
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
      const msg = WF_TRACES[key] || `自定义顺序 · <b style="color:var(--ink-2)">${key.replace(/,/g,' → ')}</b>`;
      trace.innerHTML = '<b>// trace:</b> ' + msg;
    }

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
  }

  // ─────────────────────────────────────────────────────────────────
  // 5. COMPARE SLIDER
  // ─────────────────────────────────────────────────────────────────
  function initCmpr(){
    const body   = $('#cmpr-body');
    const clip   = $('#cmpr-clip');
    const handle = $('#cmpr-handle');
    if (!body || !clip || !handle) return;

    let dragging = false;
    function setX(clientX){
      const r = body.getBoundingClientRect();
      let pct = ((clientX - r.left) / r.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      clip.style.clipPath = `inset(0 ${100-pct}% 0 0)`;
      handle.style.left = pct + '%';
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
    setX(body.getBoundingClientRect().left + body.getBoundingClientRect().width * 0.5);
  }

  // ─────────────────────────────────────────────────────────────────
  // 5e. Prompt 沙盒 4 元素填空 + 评分 (ch.03 · Codex 框架 + Yuki Q3)
  // 4 元素:Goal · Context · Constraints · Done when
  // 评分用规则匹配(非 LLM)——给"够具体没"的即时反馈
  // ─────────────────────────────────────────────────────────────────
  const PB4_RULES = [
    {
      key:'goal', label:'Goal · 做什么',
      placeholder:'例:重构登录流程,改用 OAuth',
      score: t => /重构|修复|添加|实现|删除|拆分|合并|fix|refactor|add|implement|remove|update|migrate|split|merge/i.test(t) && t.trim().length > 6,
      hint:'动词 + 具体目标(避免"修登录")'
    },
    {
      key:'context', label:'Context · 哪些文件',
      placeholder:'例:src/auth/Login.tsx,见 @auth.spec.ts',
      score: t => /@\w|\.\w{2,4}\b|\/\w/.test(t),
      hint:'文件路径(@xxx 或 .ts/.py)或仓库定位'
    },
    {
      key:'constraints', label:'Constraints · 约束',
      placeholder:'例:不重构 / 不引入新依赖 / 保持向后兼容',
      score: t => /不要|不重|不引|不能|避免|don'?t|do not|avoid|^no |no new|never/i.test(t),
      hint:'"不要 X" 比"做 Y" 信息量大'
    },
    {
      key:'done', label:'Done when · 完成判定',
      placeholder:'例:npm test 通过 / Safari 上点击有响应',
      score: t => /test|通过|pass|跑|运行|spec|assert|绿|通过|return|输出/i.test(t),
      hint:'可机械验证的条件(测试通过 / 输出匹配)'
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

    if (!grid.children.length) {
      grid.innerHTML = PB4_RULES.map(r => `
        <div class="pb4-cell" data-key="${r.key}">
          <label>${r.label}</label>
          <textarea placeholder="${r.placeholder}" rows="2"></textarea>
        </div>
      `).join('');
    }

    function update(){
      let total = 0;
      const missing = [];
      PB4_RULES.forEach(r => {
        const cell = grid.querySelector(`.pb4-cell[data-key="${r.key}"]`);
        const ta   = cell.querySelector('textarea');
        const ok   = !!r.score(ta.value || '');
        cell.classList.toggle('ok', ok);
        if (ok) total++; else missing.push(r);
      });
      meter.innerHTML = '';
      for (let i = 0; i < 4; i++){
        const s = document.createElement('span');
        if (i < total) s.classList.add('on');
        meter.appendChild(s);
      }
      scoreNum.textContent = total + ' / 4';
      if (total === 4){
        hintsEl.innerHTML = '<b>满分。</b>这就是给 AI 同事的"工单"——4 元素齐 = 模型不用猜。';
      } else {
        hintsEl.innerHTML = '<b>缺:</b><br>' +
          missing.map(r => '• ' + r.label.split(' · ')[0] + ' — ' + r.hint).join('<br>');
      }
    }

    grid.addEventListener('input', update);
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

    function update(){
      const team = parseInt(teamEl.value, 10) || 1;
      teamRead.textContent = team + (team === 1 ? ' 人' : ' 人');
      const msgPerSeat = COST_INTENSITIES[intensity].msgPerSeat;
      const totalMsg = team * msgPerSeat;

      const cc    = pickBest(COST_PLANS.cc,    team, totalMsg);
      const codex = pickBest(COST_PLANS.codex, team, totalMsg);
      const ccApi    = totalMsg * COST_API.cc;
      const codexApi = totalMsg * COST_API.codex;
      const bestApi  = Math.min(ccApi, codexApi);
      const bestApiSrc = ccApi <= codexApi ? 'Anthropic' : 'OpenAI';

      ccCard.innerHTML = `
        <h5>Claude Code · 订阅路径</h5>
        <p class="calc-plan">${cc.name}</p>
        <p class="calc-cost">${fmt(cc.total)}/月</p>
        <p class="calc-detail">${team} 人 × ${msgPerSeat} msg = ${totalMsg} msg/月<br>
          基础 ${fmt(cc.base)} ${cc.overage > 0 ? '+ 超额 ' + fmt(cc.overage) : ''}</p>`;

      codexCard.innerHTML = `
        <h5>Codex · 订阅路径</h5>
        <p class="calc-plan">${codex.name}</p>
        <p class="calc-cost">${fmt(codex.total)}/月</p>
        <p class="calc-detail">${team} 人 × ${msgPerSeat} msg = ${totalMsg} msg/月<br>
          基础 ${fmt(codex.base)} ${codex.overage > 0 ? '+ 超额 ' + fmt(codex.overage) : ''}</p>`;

      apiCard.innerHTML = `
        <h5>API key 路径(无订阅)</h5>
        <p class="calc-plan">${bestApiSrc} API · 按 token 计费</p>
        <p class="calc-cost">${fmt(bestApi)}/月</p>
        <p class="calc-detail">${totalMsg} msg × $${COST_API[bestApiSrc==='Anthropic'?'cc':'codex']}/msg<br>
          适合不可预测的批量任务 / CI 自动化</p>`;

      // 推荐:在订阅 vs API 中选最便宜
      const candidates = [
        { src:'CC ' + cc.name,       total:cc.total },
        { src:'Codex ' + codex.name, total:codex.total },
        { src:bestApiSrc + ' API',   total:bestApi },
      ].sort((a,b)=>a.total-b.total);
      recEl.innerHTML = `推荐组合:<b>${candidates[0].src}</b> · 估算月费 <b>${fmt(candidates[0].total)}</b>` +
        ` &nbsp;|&nbsp; 第二选择 ${candidates[1].src} (${fmt(candidates[1].total)})`;
    }

    teamEl.addEventListener('input', update);
    intRadio.addEventListener('click', e => {
      const b = e.target.closest('button[data-int]');
      if (!b) return;
      intensity = b.dataset.int;
      $$('button[data-int]', intRadio).forEach(x => x.classList.toggle('on', x === b));
      update();
    });
    update();
  }

  // ─────────────────────────────────────────────────────────────────
  // 5c. 6-SURFACE 选择卡片 (ch.01 install · 小琳 killer)
  // ─────────────────────────────────────────────────────────────────
  const SURFACES = [
    { id:'cli', icon:'▸', label:'Terminal CLI',
      who:'熟终端 / 想 agent 全自动 / Marcus 团队推广',
      time:'5 min',
      install:'curl -fsSL https://claude.ai/install.sh | bash\nclaude' },
    { id:'vscode', icon:'⌘', label:'VS Code 扩展',
      who:'已用 VS Code · 阿泽 Cursor 转来',
      time:'2 min',
      install:'⌘+Shift+X 搜 "Claude Code" 安装\n⌘+Shift+P 选 Open in New Tab' },
    { id:'jetbrains', icon:'◆', label:'JetBrains 插件',
      who:'IntelliJ / PyCharm / WebStorm 用户',
      time:'2 min',
      install:'Settings → Plugins → 搜 "Claude Code"\n重启 IDE' },
    { id:'desktop', icon:'◳', label:'桌面应用',
      who:'不想碰终端 · 多 session 并行 · 视觉看 diff',
      time:'3 min',
      install:'从 claude.ai 下载 dmg(Mac)/ exe(Win)\n登录 → Code 标签开始' },
    { id:'web', icon:'◉', label:'网页版',
      who:'零安装 · 远程长任务 · 没本地 repo 也能干活',
      time:'0 min',
      install:'打开 claude.ai/code\n登录,任意 repo 直接干活' },
    { id:'ios', icon:'⌧', label:'iOS App',
      who:'在路上 / 触发后台任务再看结果',
      time:'1 min',
      install:'App Store 搜 "Claude"\n登录 + Code 标签' },
  ];

  function initSurf(){
    const grid = $('#surf-grid');
    const detail = $('#surf-detail');
    if (!grid || !detail) return;

    grid.innerHTML = SURFACES.map(s => `
      <button class="surf-card" data-id="${s.id}">
        <span class="surf-ic">${s.icon}</span>
        <h4>${s.label}</h4>
        <span class="surf-who">${s.who}</span>
        <span class="surf-time">${s.time} 上手</span>
      </button>
    `).join('');

    function select(id){
      const s = SURFACES.find(x => x.id === id);
      if (!s) return;
      $$('.surf-card', grid).forEach(c => c.classList.toggle('on', c.dataset.id === id));
      detail.innerHTML = `
        <div class="surf-detail-head">
          <span class="surf-ic">${s.icon}</span>
          <h3>${s.label}</h3>
          <small>· ${s.time} 上手</small>
        </div>
        <p class="surf-who">适合:${s.who}</p>
        <pre class="surf-cmd">${s.install.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}</pre>
      `;
      try { localStorage.setItem('cc.surf.last', id); } catch(_){}
    }

    grid.addEventListener('click', e => {
      const card = e.target.closest('.surf-card');
      if (card) select(card.dataset.id);
    });

    let initial = 'cli';
    try { initial = localStorage.getItem('cc.surf.last') || 'cli'; } catch(_){}
    if (!SURFACES.find(s => s.id === initial)) initial = 'cli';
    select(initial);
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

    function apply(){
      // ISSUE #008 修复:之前 pct1=Math.min(pct2-4,pct1) 在 pct2<8 时变负被拉回 4,
      // 然后 pct2=Math.max(pct1+4,...) 立即变 8 → 双手柄"粘"在 4/8 卡死。
      // 修法:谁正在被拖就让对方让步,而非让被拖那个被 clamp。
      pct1 = Math.max(0, Math.min(100, pct1));
      pct2 = Math.max(0, Math.min(100, pct2));
      if (dragging === 'h1') {
        // 拖 h1:h1 优先,h2 自动让到 h1+4
        if (pct1 > pct2 - 4) pct2 = Math.min(100, pct1 + 4);
      } else if (dragging === 'h2') {
        // 拖 h2:h2 优先,h1 自动让到 h2-4
        if (pct2 < pct1 + 4) pct1 = Math.max(0, pct2 - 4);
      } else {
        // 初始或 click-to-jump 后 dragging=null,确保至少 4% 间隙
        if (pct2 - pct1 < 4) pct2 = Math.min(100, pct1 + 4);
      }
      // 最终 clamp(允许 0-100,不再硬限 4-96)
      pct1 = Math.max(0,  Math.min(96, pct1));
      pct2 = Math.max(4,  Math.min(100, pct2));
      front.style.clipPath = `inset(0 ${100-pct1}% 0 0)`;
      mid.style.clipPath   = `inset(0 ${100-pct2}% 0 0)`;
      h1.style.left = pct1 + '%';
      h2.style.left = pct2 + '%';
    }

    let dragging = null; // 'h1' | 'h2'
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

    apply();
  }

  // ─────────────────────────────────────────────────────────────────
  // 6. DECISION TREE 多树注册表 (markup 用 data-tree="<key>" 选树,默认 vendor-pick)
  // 'vendor-pick' (首页 + ch.01 双轨决策)
  // 'mode-pick'   (ch.02 plan/edit/agent 模式选择)
  // 'ext-pick'    (ch.06 features-overview 5 扩展机制选择)
  // ─────────────────────────────────────────────────────────────────
  const DT_TREES = {
    'vendor-pick': {
      decide(s){
        if (!s.size || !s.kind) return null;
        if (s.kind === 'bug' && s.size === '1') return {
          pick:'codex',
          why:'单文件 bug + 你已经知道大概在哪——Codex 在 ChatGPT 里直接贴代码就跑,不需要装本地工具。Claude Code 的 plan 阶段在这个规模反而是开销。' };
        if (s.kind === 'refactor' || s.size === '3') return {
          pick:'claude code',
          why:'跨 10+ 文件 + 重构——必须 plan 模式 + CLAUDE.md 约束。Codex 没有持久会话和文件感知,跨文件改动容易迷路。' };
        if (s.kind === 'new' && s.size !== '1') return {
          pick:'claude code',
          why:'端到端新功能涉及路由、DB、测试、docs 联动。CC 的 agent loop + /commit 流刚好覆盖这个全链路。' };
        if (s.kind === 'explain') return {
          pick:'claude code',
          why:'看懂代码需要 AI 实时读文件、跳转引用。CC 的 @path 引用 + /show 命令为此而生。' };
        if (s.kind === 'new' && s.size === '1') return {
          pick:'either',
          why:'小新功能两个都行。如果你在 ChatGPT 里 Codex 顺手;如果在终端里写 CC 顺手。看肌肉记忆。' };
        return {
          pick:'claude code',
          why:'默认推荐 CC。它对项目结构有持久记忆,跑完一个 prompt 不会忘。Codex 更适合"问完就走"的一次性查询。' };
      }
    },
    'mode-pick': {
      decide(s){
        if (!s.scope || !s.risk) return null;
        if (s.scope === 'multi' || s.risk === 'high') return {
          pick:'plan mode',
          why:'多文件改动 / 高风险 → 先 plan 后做。Plan mode 让你看到 AI 计划再批准,避免半路停下回滚。Shift+Tab 切入。' };
        if (s.risk === 'low' && s.scope === 'single') return {
          pick:'agent mode',
          why:'单文件低风险 → agent 全自动一波过。让 Claude 跑测试 → 修 → 跑测试 → 提交,你只看结果。' };
        return {
          pick:'edit mode',
          why:'edit 模式是默认。AI 提改动,你逐个批准,适合大多数日常任务。' };
      }
    },
    'ext-pick': {
      decide(s){
        if (!s.need) return null;
        const map = {
          'mistake-twice': { pick:'CLAUDE.md',
            why:'同样错误重复出现 → 加到 CLAUDE.md,Claude 每次会话都自动读到。这是 features-overview 第一推荐机制。' },
          'same-prompt':   { pick:'Skill',
            why:'反复打同一个 prompt → 存成 .claude/skills/<name>/SKILL.md,用 /<name> 一键触发。' },
          'external-data': { pick:'MCP',
            why:'数据 Claude 看不到(GitHub issues / Slack / 数据库)→ 接 MCP server。claude mcp add <name> 即可。' },
          'long-research': { pick:'Subagent',
            why:'探索任务输出会撑爆 context → 派给 subagent,它在隔离 context 跑,只回总结到主会话。' },
          'every-time':    { pick:'Hook',
            why:'某操作每次必须发生(如 lint after edit / format on save)→ Hook,确定性触发,不需要 Claude 决定。' },
          'team-share':    { pick:'Plugin',
            why:'另一仓库要相同配置 → 打成 plugin,通过 marketplace 分发或团队共享。' },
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
        reason.textContent = r.why;
      }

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
      a.addEventListener('click', e=>{
        e.preventDefault(); e.stopPropagation();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      });
      li.appendChild(a);
      list.appendChild(li);
      return { a, target, chapterId: t.chapterId };
    }).filter(Boolean);

    const totEl = $('#rail-tot');
    const doneEl = $('#rail-done');
    // 总数 = 有 chapterId 的(start/paths/table/cmds/pick 不计入已读)
    const chapterItems = items.filter(it => it.chapterId);
    if (totEl) totEl.textContent = chapterItems.length;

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
    // poll every 1.2s as a fallback in case toggles don't dispatch the event
    setInterval(syncRead, 1200);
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
  initDt();
  initSxnRules();
  initReveal();
  initHeroDemo();
  initRail();
  // run path-aware last so it sees a populated cheat grid
  setTimeout(initPathAware, 0);
})();
