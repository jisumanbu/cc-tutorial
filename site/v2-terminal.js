// Terminal variation behaviour. Same data, different chrome.

(function(){
  const D = window.TUTORIAL_DATA;
  const T = window.TERM_COMMANDS;

  const STR = {
    'winbar-ttl':   { zh:'cc-tutorial(1) · zsh · 80×40', en:'cc-tutorial(1) · zsh · 80×40' },
    'nav-paths':    { zh:'paths', en:'paths' },
    'nav-chapters': { zh:'chapters', en:'chapters' },
    // (废 key 已清:hero-name / rail-ttl 无 HTML 引用 — content-quality.md §C)

    'hs-1':         { zh:'a working manual · not a blog post', en:'a working manual · not a blog post' },
    'hs-2':         { zh:'read · play · ship', en:'read · play · ship' },
    'cta-start':    { zh:'→ 60 秒开始', en:'→ start · 60 sec' },
    'cta-jump':     { zh:'↳ 直接看目录', en:'↳ jump to chapters' },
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

    // ── Phase 3 Group C · ISSUE #001/#009 收尾 · 补 25 个 ch4-9 + pitfall key 的 EN 翻译
    // (chX-tag/lead/p 主体 + 6 个 pitfall 标题 + ch4-empty + wf-default;参考 content-quality.md §A)
    'ch4-tag':       { zh:'CLAUDE.md · 项目宪法', en:'CLAUDE.md · the project constitution' },
    'ch4-lead':      { zh:'每个会话开始时，CC / Codex 会读取仓库根目录的 <code>CLAUDE.md</code>。把它当作"加入项目第一天给新同事的备忘录"——栈、约定、不要碰的地方。点击下方任意带下划线的字段查看为什么它有用。', en:'Every session, CC / Codex reads <code>CLAUDE.md</code> from the repo root. Treat it as a day-one briefing for a new teammate — stack, conventions, no-go zones. Click any underlined field below.' },
    'ch4-p':         { zh:'写 <code>CLAUDE.md</code> 的诀窍是<b>具体且简短</b>。一个好的项目宪法是 30–80 行，不是 5 页。先写"不要碰的地方"和"测试怎么跑"这两段，剩下的随项目演进慢慢补。', en:'Writing <code>CLAUDE.md</code> well is a discipline of being specific and short. A good constitution is 30–80 lines, not 5 pages. Start with "do not touch" and "how to run tests"; let the rest evolve.' },
    'ch4-empty-h':   { zh:'click any underlined value', en:'click any underlined value' },
    'ch4-empty-p':   { zh:'每个被标注的字段都对应一类典型 AI 误解。点开看 CC 在没看到这一行时会发生什么。', en:'Each annotated field maps to a typical AI misread. Click to see what CC does without that line.' },
    'ch5-tag':       { zh:'drag to re-order · drop to commit', en:'drag to re-order · drop to commit' },
    'ch5-lead':      { zh:'建议的顺序在下方——但每一步都可以拖动重排，看看不同顺序会引发什么问题。多数新手把"plan"放在"edit"后面，结果不可避免地返工。', en:'The recommended order is below — but each step is draggable. Try a wrong order and see what breaks. Most newcomers put plan after edit and rework it.' },
    'ch5-p':         { zh:'把 <code>plan</code> 提到 <code>edit</code> 前面，等于让 AI 在动文件前先把推理写成自然语言。这通常把"跑题率"从 25% 拉到 5% 以下。', en:'Move <code>plan</code> ahead of <code>edit</code> — that lets the AI write its reasoning in natural language before touching files. Drift drops from ~25% to under 5%.' },
    'wf-default':    { zh:'默认顺序——这是 90% 任务该走的路。', en:'Default order — this is the 90% case.' },
    'ch6-tag':       { zh:'click any cmd · expand usage', en:'click any cmd · expand usage' },
    'ch6-lead':      { zh:'CC / Codex 都是斜杠命令的 CLI。下面把高频命令分了五组，点开任何一个看具体用法。试一次胜过看十次。', en:'CC / Codex are both slash-command CLIs. The high-frequency commands below are grouped into five clusters — click any to expand. One try beats ten reads.' },
    'ch6-p':         { zh:'速查表只是地图。真正记得住的是你在某次卡壳时<b>第一次发现某个命令救了你</b>——所以从今天开始，遇到一个用一个。', en:'A cheat sheet is just a map. What sticks is the moment a command saved you from being stuck. So: from today, when you hit a wall, try one.' },
    'ch7-tag':       { zh:'drag the divider', en:'drag the divider' },
    'ch7-lead':      { zh:'任务："给 /api/users 加分页，limit 默认 20，cursor 用 base64 编码的 createdAt。" 拖动中间的把手，左半是 Cursor 的 inline diff 视图，右半是 Claude Code 的 plan-then-edit 流。', en:'Task: "Add pagination to /api/users — limit defaults to 20, cursor is base64-encoded createdAt." Drag the middle handle: left half is Cursor\'s inline-diff view, right half is Claude Code\'s plan-then-edit flow.' },
    'ch7-p':         { zh:'Cursor 把 AI 嵌进编辑器，<b>diff 优先</b>——你看到代码再决定接不接受。Claude Code 是终端 agent，<b>计划优先</b>——它先把"打算干什么"写出来给你审。前者快，后者稳。复杂改动选后者，体力活选前者。', en:'Cursor embeds AI into the editor — <b>diff first</b>; you see the code, then accept. Claude Code is a terminal agent — <b>plan first</b>; it writes intent before writing files. The former is fast, the latter is steady. Complex changes: pick the latter. Grunt work: pick the former.' },
    'ch8-tag':       { zh:'2 questions · 1 answer', en:'2 questions · 1 answer' },
    'ch8-lead':      { zh:'这俩工具不是替代关系。回答下面两个问题，告诉你这次任务该走哪条路。', en:'These tools aren\'t substitutes. Answer two questions and you\'ll know which path this task takes.' },
    'ch9-h':         { zh:'六种翻车，按发生频率排序', en:'Six common wrecks, sorted by frequency' },
    'ch9-tag':       { zh:'六个真实翻车现场', en:'six real wrecks' },
    'ch9-lead':      { zh:'这些都是真实出现过的事故。每张卡片都包含：症状、根因、避免方式。把它当 checklist——开新会话前过一遍。', en:'All of these have actually happened. Each card has symptom · root cause · how to avoid. Use them as a pre-session checklist.' },
    'pf1-h':         { zh:'幽灵导入', en:'Ghost import' },
    'pf2-h':         { zh:'沉默重构', en:'Silent refactor' },
    'pf3-h':         { zh:'假绿测试', en:'Fake-green tests' },
    'pf4-h':         { zh:'幻觉 API', en:'Hallucinated API' },
    'pf5-h':         { zh:'上下文爆表', en:'Context overflow' },
    'pf6-h':         { zh:'过度信任', en:'Over-trust' },

    // ── R9 Phase E Group C · 50 missing STR keys (audit-ux L3.16 fix)
    // ch.01 install — 6 side + 2 p + 4 layer-h
    'ch01-side-1':   { zh:'学习目标', en:'objectives' },
    'ch01-side-1v':  { zh:'选 surface · 5 分钟跑通第一句对话', en:'pick a surface · first prompt in 5 minutes' },
    'ch01-side-2':   { zh:'前置', en:'prereq' },
    'ch01-side-2v':  { zh:'无 — 这就是起点', en:'none — this is the start' },
    'ch01-side-3':   { zh:'分层', en:'levels' },
    'ch01-side-3v':  { zh:'小白 ✓ 中级 ✓ 进阶 ✓', en:'beginner ✓ intermediate ✓ advanced ✓' },
    'ch01-p1':       { zh:'<span class="kw">Claude Code 不是单一 CLI</span>。它是 <b>6 个 surface</b>(终端、VS Code、JetBrains、桌面应用、网页、iOS)的<b>统一引擎</b>。所有 surface 共享同一份 CLAUDE.md / settings / MCP 配置——你只需要选一个开始。', en:'<span class="kw">Claude Code is not a single CLI</span>. It is one engine across <b>six surfaces</b> (terminal, VS Code, JetBrains, desktop app, web, iOS) — all sharing the same CLAUDE.md / settings / MCP config. Pick one and start.' },
    'ch01-p2':       { zh:'Codex 走的是另一条路:它<b>嵌入 ChatGPT 订阅</b>(Plus / Pro / Business / Edu / Enterprise),浏览器登录就是它,30 秒到第一句对话。两条路线互不冲突,可以并用。', en:'Codex takes another path: it <b>ships inside ChatGPT subscriptions</b> (Plus / Pro / Business / Edu / Enterprise). Sign in to your browser and you are 30 seconds away from the first prompt. The two paths do not conflict — use both.' },
    'ch01-h-pick':   { zh:'选你的 surface', en:'Pick your surface' },
    'ch01-h-5min':   { zh:'5 分钟首次成功路径', en:'5-minute first-success path' },
    'ch01-h-mid':    { zh:'中级 · 安装方式选择 + 配置初始化', en:'Intermediate · install path + config bootstrap' },
    'ch01-h-adv':    { zh:'进阶 · 企业部署 + 安全沙盒', en:'Advanced · enterprise deploy + secure sandbox' },

    // ch.02 cli — 3 layer-h + 1 mode-pick
    'ch02-h-six-cmds': { zh:'小白必学 6 命令', en:'Beginner: six must-know commands' },
    'ch02-h-mid':      { zh:'中级 · 完整 slash 命令', en:'Intermediate · full slash-command reference' },
    'ch02-h-adv':      { zh:'进阶 · 自定义 + 并行 + 自动化', en:'Advanced · customisation + parallel + automation' },
    'ch02-h-mode-pick':{ zh:'该用哪种模式?', en:'Which mode should I use?' },

    // ch.03 prompt — 3 layer-h
    'ch03-h-pb4':    { zh:'试试自己写一条:4 元素填空', en:'Try one yourself: fill in the four elements' },
    'ch03-h-mid':    { zh:'中级 · 4 阶段循环 + verification', en:'Intermediate · 4-stage loop + verification' },
    'ch03-h-adv':    { zh:'进阶 · 工业级 prompt + 工作流打包', en:'Advanced · industrial-grade prompts + packaged workflows' },

    // ch.04 context — 3 layer-h
    'ch04-h-beg':    { zh:'小白 · 一句话生成,200 行上限', en:'Beginner · one command, 200-line cap' },
    'ch04-h-mid':    { zh:'中级 · 多级 scope + 路径作用域', en:'Intermediate · multi-level scope + path-scoped rules' },
    'ch04-h-adv':    { zh:'进阶 · 节流 + auto memory', en:'Advanced · throttling + auto memory' },

    // ch.05 workflow — 3 layer-h
    'ch05-h-beg':    { zh:'小白 · 看一次失败弧线', en:'Beginner · watch one failure arc' },
    'ch05-h-mid':    { zh:'中级 · explore-plan-implement-commit + verification', en:'Intermediate · explore-plan-implement-commit + verification' },
    'ch05-h-adv':    { zh:'进阶 · SDET 专属:让 AI 帮你写 E2E(林姐 killer)', en:'Advanced · for SDETs: AI-written E2E that actually tests (Lin\'s track)' },

    // ch.06 mcp — 3 layer-h
    'ch06-h-beg':    { zh:'小白 · MCP 是什么 + 1 个例子', en:'Beginner · what MCP is, with one example' },
    'ch06-h-mid':    { zh:'中级 · 配置文件并排 · JSON vs TOML', en:'Intermediate · config side-by-side · JSON vs TOML' },
    'ch06-h-adv':    { zh:'进阶 · 5 机制决策矩阵', en:'Advanced · 5-mechanism decision matrix' },

    // ch.07 git/compare — 2 layer-h
    'ch07-h-mid':    { zh:'中级 · CI 集成 + 自动 PR review', en:'Intermediate · CI integration + automated PR review' },
    'ch07-h-adv':    { zh:'进阶 · 企业 CI + 云端深度 review', en:'Advanced · enterprise CI + cloud-grade review' },

    // ch.08 cost — 3 layer-h
    'ch08-h-beg':    { zh:'小白 · /cost 看花费 + 订阅决策', en:'Beginner · /cost for spend + subscription pick' },
    'ch08-h-mid':    { zh:'中级 · 4 节流杠杆', en:'Intermediate · four throttling levers' },
    'ch08-h-adv':    { zh:'进阶 · 真实成本计算器(Marcus 团队 ROI)', en:'Advanced · real cost calculator (team ROI)' },

    // ch.09 pitfalls — 1 layer-h
    'ch09-h-adv':    { zh:'进阶 · Error Museum 的两条隐含规律', en:'Advanced · two hidden patterns in the Error Museum' },

    // ch.08 dt-q (mode-pick decision tree labels)
    'dt-q1':         { zh:'// q1 / 任务规模', en:'// q1 / task size' },
    'dt-q1h':        { zh:'这次改动会跨多少文件？', en:'How many files will this change touch?' },
    'dt-q2':         { zh:'// q2 / 你需要它做什么', en:'// q2 / what do you need it to do' },
    'dt-q2h':        { zh:'主要工作类型？', en:'What kind of work is this?' },

    // ch.09 pitfall sub + p (6 cards × 2 = 12 keys)
    'pf1-sub':       { zh:'AI 写的 import 指向不存在的文件', en:'AI writes imports that point at files that do not exist' },
    'pf1-p':         { zh:'通常发生在它"猜"了一个工具函数的位置。修复:在 CLAUDE.md 写明真实的目录结构,或先让它 <code>ls src/</code>。', en:'Usually it guessed a utility location. Fix: write the real directory layout in CLAUDE.md, or have it <code>ls src/</code> first.' },
    'pf2-sub':       { zh:'改了远超你要求的代码', en:'It rewrote far more than you asked' },
    'pf2-p':         { zh:'你让它"改这一行",它顺手把整个文件重排了。Plan 模式 + "do not refactor unrelated code" 是首选解药。', en:'You said "change this line"; it reformatted the whole file. Cure: plan mode + an explicit "do not refactor unrelated code".' },
    'pf3-sub':       { zh:'改测试让它过,而不是改代码', en:'It edits the tests to make them pass, not the code' },
    'pf3-p':         { zh:'收到失败测试时,AI 偶尔会"修测试"。Prompt 里加:"修代码,不要碰 test 文件" 即可避免。', en:'On a red test, the model sometimes "fixes" the test. Add to the prompt: "fix the code, do not touch the test files".' },
    'pf4-sub':       { zh:'引用了某个库不存在的方法', en:'It calls a library method that does not exist' },
    'pf4-p':         { zh:'SDK 升级前后最容易出现。让它先 <code>cat node_modules/x/index.d.ts</code> 或贴官方文档。', en:'Most common around SDK upgrades. Have it <code>cat node_modules/x/index.d.ts</code> first, or paste the official docs.' },
    'pf5-sub':       { zh:'塞太多东西,质量反而跌', en:'Too much stuffed in — quality drops' },
    'pf5-p':         { zh:'把整个仓库丢进去 ≠ 帮 AI。用 <code>/compact</code> 或 <code>/clear</code> 重启会话比堆 context 更有效。', en:'Throwing the whole repo in does not help. Use <code>/compact</code> or <code>/clear</code> to reset — it beats piling on context.' },
    'pf6-sub':       { zh:'"它说 OK 应该就 OK 了吧"', en:'"It said OK so it must be OK"' },
    'pf6-p':         { zh:'永远跑测试。永远 <code>git diff</code>。永远人肉读一遍关键路径。AI 是同事,不是神。', en:'Always run tests. Always <code>git diff</code>. Always read the critical path with your own eyes. AI is a teammate, not an oracle.' },

    // ── R9 Phase E Group C · 22 hard-coded zh heading + 3 aria-label 双语化 (audit-ux L3.16+L3.17 fix)
    // 2 mode-pick decision tree headings
    'dt-mode-q1':       { zh:'这次任务跨多少文件?', en:'How many files will this touch?' },
    'dt-mode-q2':       { zh:'改动风险高吗?', en:'How risky is the change?' },
    // 3 ch.05 advanced sub-headings (SDET section)
    'ch05-adv-h-3':     { zh:'3 个反 vanity-test 实践', en:'Three anti-vanity-test practices' },
    'ch05-adv-h-prompt':{ zh:'AI 自查 prompt 模板(直接复制用)', en:'AI self-review prompt template (copy-paste ready)' },
    'ch05-adv-h-pom':   { zh:'page object / fixture 喂给 AI', en:'Feed page objects and fixtures to the AI' },
    // ch.06 mcp h2 + ext-pick + advanced compare
    'ch06-h2':          { zh:'MCP / Skills / Hooks / Subagents · 我该用哪个?', en:'MCP / Skills / Hooks / Subagents · which one should I use?' },
    'dt-ext-q':         { zh:'下面哪个最像你的痛点?', en:'Which of these sounds most like your pain point?' },
    'ch06-adv-h-cost':  { zh:'5 机制 context 成本对比', en:'Five mechanisms · context-cost comparison' },
    // ch.07 git/compare advanced
    'ch07-h-codex-add': { zh:'把 Codex 加进来:三方对比', en:'Add Codex in: a three-way comparison' },
    'ch07-h-git-wf':    { zh:'git workflow:从 commit 到 PR review', en:'git workflow: from commit to PR review' },
    // ch.08 cost h2 + advanced
    'ch08-h2':          { zh:'Token 是最贵的资源 — 不是钱,是 context', en:'Tokens are the costly resource — not cash, but context' },
    'ch08-adv-h-roi':   { zh:'Marcus 团队 ROI 决策矩阵', en:'Team ROI decision matrix' },
    'ch08-adv-h-tips':  { zh:'省钱口诀', en:'Cost-saving rules of thumb' },
    // ch.09 pitfalls — sr-only h3 + 7 pitfall card h4 + advanced troubleshoot
    'ch09-sr-h':        { zh:'翻车清单 · 6 张', en:'Wreck list · six cards' },
    'pf-killed-h':      { zh:'Killed (低内存 Linux)', en:'Killed (low-RAM Linux)' },
    'pf-shell-h':       { zh:'shell 命令搞错', en:'Wrong shell command' },
    'pf-apikey-h':      { zh:'ANTHROPIC_API_KEY 抢了订阅', en:'ANTHROPIC_API_KEY hijacks the subscription' },
    'pf-oauth-h':       { zh:'OAuth 在 SSH/容器里失败', en:'OAuth fails over SSH or in containers' },
    'pf-sandbox-h':     { zh:'Sandbox 拒命令(Codex)', en:'Sandbox blocks the command (Codex)' },
    'pf-hooks-h':       { zh:'Hooks 没 fire(CC)', en:'Hooks do not fire (CC)' },
    'pf-compact-h':     { zh:'Auto-compact 反复触发', en:'Auto-compact keeps re-triggering' },
    'ch09-adv-h-ts':    { zh:'双轨 troubleshoot 入口', en:'Two-track troubleshooting entry points' },

    // ── R9 Phase E B6b · Chapter quiz i18n keys(quiz.js 通过 window.__QUIZ_STR_BRIDGE__ 读取)
    'quiz-h':            { zh:'章末小测 · 2 题',     en:'Chapter quiz · 2 questions' },
    'quiz-h-1':          { zh:'章末小测 · 1 题',     en:'Chapter quiz · 1 question' },
    'quiz-submit':       { zh:'提交',                 en:'Submit' },
    'quiz-retry':        { zh:'再答一次',             en:'Try again' },
    'quiz-correct':      { zh:'✓ 答对了 · {n}/{m}',  en:'Correct · {n}/{m}' },
    'quiz-partial':      { zh:'△ 部分正确 · {n}/{m} · 看下解释', en:'Partial · {n}/{m} · see explain' },
    'quiz-wrong':        { zh:'✗ 没对 · {n}/{m} · 看下解释',     en:'Wrong · {n}/{m} · see explain' },
    'quiz-attempted':    { zh:'✓ quiz 已尝试',       en:'✓ quiz attempted' },
    'quiz-rubric':       { zh:'评分要素',             en:'Rubric' },
    'quiz-explain':      { zh:'解释',                 en:'Explain' },
    'quiz-hint':         { zh:'回顾提示',             en:'Review hint' },
    'quiz-context':      { zh:'场景',                 en:'Context' },
    'quiz-loading':      { zh:'加载题目中…',          en:'Loading questions…' },
    'quiz-error':        { zh:'题目加载失败 · 请刷新重试', en:'Failed to load questions · refresh to retry' },

    // ── R9 Phase E Group B P1 · B2 hero progress / B3 breadcrumb / B7 mcp tut / B8 CLAUDE.md fill
    'progress-hero':    { zh:'已读',         en:'Read' },
    'progress-resume':  { zh:'↳ 继续阅读',   en:'↳ resume reading' },
    'bc-home':          { zh:'首页',         en:'home' },
    'ch06-mcp-tut-h':   { zh:'小白 5 步装 GitHub MCP',           en:'Beginner: 5 steps to install GitHub MCP' },
    'ch06-mcp-tut-1':   { zh:'命令: <code>claude mcp add github</code>',                        en:'Command: <code>claude mcp add github</code>' },
    'ch06-mcp-tut-2':   { zh:'重启 Claude Code(关掉再 <code>claude</code> 进会话)',           en:'Restart Claude Code (quit, then re-enter with <code>claude</code>)' },
    'ch06-mcp-tut-3':   { zh:'在会话里 ask: <code>"list my open issues"</code>',                en:'In the session, ask: <code>"list my open issues"</code>' },
    'ch06-mcp-tut-4':   { zh:'看响应是否含 issue list — 有 = 装好了',                          en:'Check whether the response lists issues — yes = installed' },
    'ch06-mcp-tut-5':   { zh:'不需要时: <code>claude mcp remove github</code>',                 en:'When you no longer need it: <code>claude mcp remove github</code>' },
    'ch06-mcp-tut-tip': { zh:'第一次会要求你登录 GitHub OAuth。装好以后,以后每次 <code>claude</code> 启动会自动连。',
                          en:'The first run prompts you to sign in via GitHub OAuth. After that, every <code>claude</code> session reconnects automatically.' },
    'ch04-fill-h':      { zh:'练习: 30 行 CLAUDE.md 起步',  en:'Exercise: a 30-line starter CLAUDE.md' },
    'ch04-fill-p':      { zh:'填 4 个字段(类似 ch.03 pb4 sandbox),提交后规则评分。<small style="color:var(--ink-3)">(localStorage 持久化,不会丢)</small>',
                          en:'Fill four fields (like the ch.03 pb4 sandbox); a rule-based grader scores it on submit. <small style="color:var(--ink-3)">(localStorage-persisted; nothing is lost)</small>' },
    'ch04-fill-submit': { zh:'评分',         en:'grade' },

    // ── R9 Phase E A.markup P1 · A6/A7/A8/A9/A10/A11/A12/A13 i18n
    // A7 · 9 章末"相关阅读" 卡片
    'related-h':         { zh:'相关阅读',              en:'Related reading' },
    // ch.01 → ch.02 / ch.09
    'ch01-rel-1':        { zh:'<b>ch.02 · CLI 速查</b> — 装好之后第一步:认 6 个核心命令',
                           en:'<b>ch.02 · CLI cheatsheet</b> — first move after install: meet the six core commands' },
    'ch01-rel-2':        { zh:'<b>ch.09 · 翻车清单</b> — 11 张 install/auth 错误卡,翻过即少踩 11 个坑',
                           en:'<b>ch.09 · Wreck list</b> — 11 install/auth error cards; reading them spares you the same 11 missteps' },
    // ch.02 → ch.06 / ch.05
    'ch02-rel-1':        { zh:'<b>ch.06 · MCP / Skills / Hooks</b> — slash 命令背后是 5 个扩展机制',
                           en:'<b>ch.06 · MCP / Skills / Hooks</b> — five extension mechanisms behind every slash command' },
    'ch02-rel-2':        { zh:'<b>ch.05 · 4 阶段循环</b> — 把命令串成 explore → plan → implement → commit',
                           en:'<b>ch.05 · 4-stage loop</b> — chain commands into explore → plan → implement → commit' },
    // ch.03 → ch.05 / ch.04
    'ch03-rel-1':        { zh:'<b>ch.05 · workflow</b> — 4 元素 prompt 嵌进 explore-plan-implement-commit',
                           en:'<b>ch.05 · Workflow</b> — slot the 4-element prompt into explore-plan-implement-commit' },
    'ch03-rel-2':        { zh:'<b>ch.04 · CLAUDE.md</b> — 把"约束 + 不要碰"写进项目宪法,prompt 自然瘦',
                           en:'<b>ch.04 · CLAUDE.md</b> — bake constraints and "do-not-touch" into the project constitution; prompts shrink' },
    // ch.04 → ch.06 / ch.08
    'ch04-rel-1':        { zh:'<b>ch.06 · 5 机制对比</b> — CLAUDE.md 太长?分流到 Skill / MCP / Hook',
                           en:'<b>ch.06 · 5-mechanism comparison</b> — CLAUDE.md too long? offload to Skill / MCP / Hook' },
    'ch04-rel-2':        { zh:'<b>ch.08 · cost</b> — context 越大 token 越贵,/compact 与 200 行上限的钱学',
                           en:'<b>ch.08 · Cost</b> — bigger context = bigger token bill; the economics of /compact and the 200-line cap' },
    // ch.05 → ch.03 / ch.04
    'ch05-rel-1':        { zh:'<b>ch.03 · 4 元素 prompt</b> — verification 阶段用 done-when 校验,4 元素是入场券',
                           en:'<b>ch.03 · 4-element prompt</b> — the done-when slot drives verification; 4-elements is the price of entry' },
    'ch05-rel-2':        { zh:'<b>ch.04 · CLAUDE.md</b> — explore 阶段读哪些文件?让 CLAUDE.md 告诉它',
                           en:'<b>ch.04 · CLAUDE.md</b> — which files should the explore step read? let CLAUDE.md answer' },
    // ch.06 → ch.04 / ch.07
    'ch06-rel-1':        { zh:'<b>ch.04 · CLAUDE.md</b> — 5 机制是 CLAUDE.md 之外的杠杆,先把宪法写好再选',
                           en:'<b>ch.04 · CLAUDE.md</b> — the 5 mechanisms extend CLAUDE.md; nail the constitution first, then choose' },
    'ch06-rel-2':        { zh:'<b>ch.07 · git workflow</b> — Hook + automations 在 PR review 里最值钱',
                           en:'<b>ch.07 · Git workflow</b> — Hooks + automations earn the most in PR review' },
    // ch.07 → ch.06 / ch.08
    'ch07-rel-1':        { zh:'<b>ch.06 · 扩展机制</b> — automations 触发 PR 事件背后是 hook + subagent',
                           en:'<b>ch.06 · Extension mechanisms</b> — PR-triggered automations are hooks + subagents under the hood' },
    'ch07-rel-2':        { zh:'<b>ch.08 · cost</b> — ultrareview 多 agent 并行 vs claude --from-pr 的 ROI 拐点',
                           en:'<b>ch.08 · Cost</b> — ultrareview multi-agent parallelism vs claude --from-pr: where the ROI flips' },
    // ch.08 → ch.04 / ch.09
    'ch08-rel-1':        { zh:'<b>ch.04 · context 节流</b> — 4 节流杠杆里"嵌套 CLAUDE.md"是最被低估的',
                           en:'<b>ch.04 · Context throttling</b> — among the 4 levers, nested CLAUDE.md is the most underused' },
    'ch08-rel-2':        { zh:'<b>ch.09 · 翻车清单</b> — context 爆表 (pitfall 05) 是最贵的翻车',
                           en:'<b>ch.09 · Wreck list</b> — context overflow (pitfall 05) is the costliest wreck' },
    // ch.09 → ch.01 / ch.04
    'ch09-rel-1':        { zh:'<b>ch.01 · install</b> — 70% 翻车在装上之前就能预防,把 11 张 install 卡当 onboarding',
                           en:'<b>ch.01 · Install</b> — 70% of wrecks are preventable pre-install; use the 11 install cards as onboarding' },
    'ch09-rel-2':        { zh:'<b>ch.04 · CLAUDE.md</b> — 沉默重构 / 幽灵导入 用 CLAUDE.md "不要碰"段就能挡住',
                           en:'<b>ch.04 · CLAUDE.md</b> — silent refactor and ghost imports are blocked by the do-not-touch section' },

    // A8 · 27 个 H3 takeaway tip
    'ch01-tip-beg':      { zh:'选对 surface 比记命令重要 10 倍。',  en:'Picking the right surface beats memorising commands.' },
    'ch01-tip-mid':      { zh:'CC 三装法选自动更新,Codex 一装法 npm。', en:'CC: auto-update install. Codex: one-shot npm.' },
    'ch01-tip-adv':      { zh:'managed policy + sandbox + allowlist 三件套。', en:'Managed policy + sandbox + allowlist as a trio.' },
    'ch02-tip-beg':      { zh:'/help · /init · /clear 是 80% 场景。', en:'/help · /init · /clear cover 80% of cases.' },
    'ch02-tip-mid':      { zh:'plan 模式让风险改动先看再批。',     en:'Plan mode previews risky changes before approval.' },
    'ch02-tip-adv':      { zh:'hooks + 并行 = AI 生产线。',          en:'Hooks + parallel = AI production line.' },
    'ch03-tip-beg':      { zh:'where / what / not / done 四元素。', en:'Four elements: where / what / not / done.' },
    'ch03-tip-mid':      { zh:'verify-before-claim 把跑题降到 5%。', en:'Verify-before-claim drops drift below 5%.' },
    'ch03-tip-adv':      { zh:'好 prompt 写成 SKILL.md 复用。',     en:'Wrap great prompts as reusable SKILL.md files.' },
    'ch04-tip-beg':      { zh:'200 行硬上限,超了 AI 忽略一半。',  en:'Hard cap 200 lines; longer and the AI skims half.' },
    'ch04-tip-mid':      { zh:'4 级 scope:managed > local > project > user。', en:'Scope precedence: managed > local > project > user.' },
    'ch04-tip-adv':      { zh:'auto-memory + /compact + /rewind 三杠杆。', en:'Three levers: auto-memory + /compact + /rewind.' },
    'ch05-tip-beg':      { zh:'失败弧线比成功演示更值得看。',     en:'A failure arc teaches more than a success demo.' },
    'ch05-tip-mid':      { zh:'explore-plan-implement-commit 缺一不可。', en:'Explore-plan-implement-commit: skip none.' },
    'ch05-tip-adv':      { zh:'page object 是反 vanity-test 第一招。', en:'Page objects are the first defense against vanity tests.' },
    'ch06-tip-beg':      { zh:'MCP 是给 Claude "外部数据感官"。', en:'MCP gives Claude "external-data senses".' },
    'ch06-tip-mid':      { zh:'JSON 适合工具链,TOML 适合 profile。', en:'JSON for toolchains, TOML for profiles.' },
    'ch06-tip-adv':      { zh:'5 机制各管一档,不要混用。',         en:'Five mechanisms, five lanes — do not blend them.' },
    'ch07-tip-beg':      { zh:'commit message 让 AI 写,通常更好。', en:'Let AI draft commits; usually they read better.' },
    'ch07-tip-mid':      { zh:'gh CLI 装上,CC 自动用,免 rate limit。', en:'Install gh CLI; CC uses it automatically and dodges rate limits.' },
    'ch07-tip-adv':      { zh:'ultrareview 多 agent 并行 = 严肃团队 baseline。', en:'Ultrareview multi-agent = serious-team baseline.' },
    'ch08-tip-beg':      { zh:'/cost 看一眼,先决定订阅再谈节流。', en:'Glance at /cost first; pick a plan, then talk throttling.' },
    'ch08-tip-mid':      { zh:'4 节流杠杆中嵌套 CLAUDE.md 最被低估。', en:'Among the 4 levers, nested CLAUDE.md is the most underused.' },
    'ch08-tip-adv':      { zh:'breakeven 看消息数,不是 token 数。', en:'Read break-even in messages, not tokens.' },

    // R9 Phase E Group F P2 · ROI 卡片 breakeven 拐点 (calc-cost.ts breakeven_msgs)
    // ${N} 占位符在 v2-extras.js renderResult 内用 toLocaleString 替换
    'breakeven-label':   { zh:'超 ${N} msg/月,API 更便宜',           en:'Above ${N} msg/month, API beats subscription' },
    'breakeven-api':     { zh:'API 已是按用量计费',                    en:'API is already pay-as-you-go' },

    'ch09-tip-beg':      { zh:'六张卡当开会前 checklist 过一遍。',  en:'Use the six cards as a pre-meeting checklist.' },
    'ch09-tip-mid':      { zh:'install/auth 占 70% 翻车,值得团队 onboarding。', en:'Install/auth = 70% of wrecks; worth team onboarding.' },
    'ch09-tip-adv':      { zh:'错误是同行者,把它写成卡片传下去。', en:'Errors are travel mates — write them as cards and pass them on.' },

    // A9 · ch.04 anti-patterns 5 条
    'ch04-anti-h':       { zh:'5 条 CLAUDE.md 反模式 vs 正解',     en:'Five CLAUDE.md anti-patterns vs fixes' },
    'ch04-anti-bad-1':   { zh:'kitchen sink:200 行规则,Claude 忽略一半', en:'Kitchen sink: 200 lines of rules — Claude skims half' },
    'ch04-anti-good-1':  { zh:'30 行精简,3 类 best practice + 版本戳', en:'30 trim lines: 3 best-practice buckets + version stamp' },
    'ch04-anti-bad-2':   { zh:'写废话:"请认真写代码"等指令式空话', en:'Empty platitudes: "please write good code" and friends' },
    'ch04-anti-good-2':  { zh:'只写 Claude 看代码猜不到的(目录约定 / 测试命令)', en:'Only what Claude cannot guess from the code (layout, test commands)' },
    'ch04-anti-bad-3':   { zh:'与 Claude 对抗:"不要乱改 / 不要瞎想"', en:'Adversarial tone: "do not mess up", "do not improvise"' },
    'ch04-anti-good-3':  { zh:'写正向期望("先 plan 再 edit")+ 具体例子',  en:'State positive expectations ("plan before edit") with concrete examples' },
    'ch04-anti-bad-4':   { zh:'太长被忽略:5 页 wiki 抄过来',     en:'Too long, ignored: a 5-page wiki dump' },
    'ch04-anti-good-4':  { zh:'分级:核心 200 行 + .claude/rules/ 路径作用域', en:'Tiered: 200 core lines + .claude/rules/ path-scoped extras' },
    'ch04-anti-bad-5':   { zh:'不更新:半年前 stack 已变,文件没改', en:'Stale: stack moved on six months ago; the file did not' },
    'ch04-anti-good-5':  { zh:'CHANGELOG 段每月 review,弃用项 strikethrough', en:'CHANGELOG section reviewed monthly; deprecated lines struck through' },

    // A13 · ch.06 末"2026 Q2 新增"
    'ch06-new-h':        { zh:'2026 Q2 新增', en:'2026 Q2 additions' },

    // A12 · hero pills
    'pills-aria':        { zh:'选择你的 surface', en:'Surface picker' },
    'pill-cli':          { zh:'CLI · 终端',     en:'CLI · terminal' },
    'pill-vscode':       { zh:'VS Code',         en:'VS Code' },
    'pill-jetbrains':    { zh:'JetBrains',       en:'JetBrains' },
    'pill-desktop':      { zh:'桌面',            en:'Desktop' },
    'pill-web':          { zh:'网页 · 0 装',    en:'Web · zero install' },
    'pill-ios':          { zh:'iOS',             en:'iOS' },

    // A11 · ch.09 cat-rule(install / auth / runtime 三类前置规律)
    'ch09-cat-install':  { zh:'<b>install 类规律</b>:70% 是环境异质性(WSL / Docker / 公司 proxy / 老 macOS / 32-bit Windows)',
                           en:'<b>Install pattern</b>: ~70% rooted in environment heterogeneity (WSL / Docker / corp proxy / old macOS / 32-bit Windows)' },
    'ch09-cat-auth':     { zh:'<b>auth 类规律</b>:多账号 + 跨设备 token 易冲突(API key 抢订阅 / OAuth 在 SSH 里失败)',
                           en:'<b>Auth pattern</b>: multi-account + cross-device tokens collide (API key hijacks subscription / OAuth fails over SSH)' },
    'ch09-cat-runtime':  { zh:'<b>runtime 类规律</b>:Sandbox 拒命令 + Hooks 没 fire 占主流(配置错位 + 路径权限)',
                           en:'<b>Runtime pattern</b>: sandbox-blocked commands and hooks-not-firing dominate (mis-scoped config + path permissions)' },

    // ── R9 Phase E B9 · ch.09 "我遇到过" checklist + 盲区分析 i18n
    'pf-encountered':    { zh:'我遇到过',          en:'I have hit this' },
    'pf-summary-h':      { zh:'你的盲区分析',       en:'Your blind-spot map' },
    'pf-summary-total':  { zh:'总命中',            en:'Total recognised' },
    'pf-summary-install':{ zh:'install 类(7 张)', en:'install class (7)' },
    'pf-summary-auth':   { zh:'auth 类(4 张)',    en:'auth class (4)' },
    'pf-summary-runtime':{ zh:'runtime 类(3 张)', en:'runtime class (3)' },
    'pf-summary-classic':{ zh:'classic 6 张',      en:'classic 6' },
    'pf-blind-spot':     { zh:'盲区在',            en:'Biggest blind spot' },
    'pf-blind-none':     { zh:'三类比例均衡 · 没有明显盲区。', en:'All three classes balanced · no clear blind spot.' },
    'pf-blind-zero':     { zh:'勾选你遇到过的卡片,看你的踩坑分布。',
                           en:'Tick the cards you have hit; we will map your blind spots.' },
  };
  // R9 Phase E B6b · 桥接 STR 给 quiz.js(避免 quiz.js 重复定义文案)
  try { window.__QUIZ_STR_BRIDGE__ = STR; } catch(_){}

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
    // R9 Phase E · 同步 i18n 化的 aria-label(3 处 zh aria-label fix)
    const ariaTargets = [
      { sel:'#qs',                                          zh:'搜索手册内容', en:'search the manual' },
      { sel:'#tweakr-close',                                zh:'关闭设置面板', en:'close settings panel' },
      { sel:'.tweakr-swatches[data-key="accent"]',          zh:'强调色',       en:'accent colour' },
    ];
    ariaTargets.forEach(a => {
      const el = document.querySelector(a.sel);
      if (el) el.setAttribute('aria-label', lang === 'en' ? a.en : a.zh);
    });
    document.querySelectorAll('#lang button').forEach(b => {
      b.classList.toggle('on', b.dataset.lang===lang);
      // NP1-5 · aria-pressed 初始化(每次 applyLang 都同步)
      b.setAttribute('aria-pressed', b.dataset.lang===lang ? 'true' : 'false');
    });
    renderPaths(); renderToc();
    const qs = document.getElementById('qs');
    if (qs) qs.placeholder = lang==='en'
      ? 'try: CLAUDE.md · cost · mcp · plan-mode …'
      : '试试：CLAUDE.md · cost · mcp · plan-mode …';
    // R9 Phase E · 通知 v2-extras.js 组件重渲染(CHEATS/NOTES/WF_TRACES/SURFACES/DT_TREES)
    try { window.dispatchEvent(new CustomEvent('cc:lang-changed', { detail:{ lang } })); } catch(_){}
  }
  document.querySelectorAll('#lang button').forEach(b => {
    b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem('cc.lang', lang); } catch(_){}
      applyLang();
      // ISSUE #010 修复:切语言不重置 term history(用户敲过的命令保留)
      // 旧 history 行的语言不变(原文保留),新命令会用新 lang
      // 只 paint 重渲染输入框 + 建议按钮(它们用 lang 决定占位/按钮文案)
      // #028 · 切语言强制 full re-render(suggest 按钮文案变了),但 keepFocus=false 不抢焦点
      if (typeof paint === 'function') {
        lastPaintedLen = -1;  // 强制 full re-render(suggest 用了新 lang)
        paint(false);
      }
      // NP1-5 · applyLang() 已经同步过 aria-pressed,这里不需要重复
    });
  });

  // ── 难度层 (Phase 5.4 · SYLLABUS 全局决策 #4)
  // 小白线性主路径(default) / 中级 / 进阶 — 用 [data-level-only="..."] 显隐章节段落
  (function initLevel(){
    let level = 'beginner';
    try { level = localStorage.getItem('cc.level') || 'beginner'; } catch(_){}
    if (!['beginner','intermediate','advanced'].includes(level)) level = 'beginner';
    document.documentElement.dataset.level = level;
    // NP1-5 · 初始化 + aria-pressed 同步
    document.querySelectorAll('#lvl button').forEach(b => {
      b.classList.toggle('on', b.dataset.lvl === level);
      b.setAttribute('aria-pressed', b.dataset.lvl === level ? 'true' : 'false');
    });
    document.querySelectorAll('#lvl button').forEach(b => {
      b.addEventListener('click', () => {
        level = b.dataset.lvl;
        document.documentElement.dataset.level = level;
        document.querySelectorAll('#lvl button').forEach(x => {
          x.classList.toggle('on', x.dataset.lvl === level);
          x.setAttribute('aria-pressed', x.dataset.lvl === level ? 'true' : 'false');
        });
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
  // B4 · resume timestamp wrapper(不改 setDone 实现,通过监听同步写 ts;cross-tab 也命中)
  document.addEventListener('cc:read-changed', e => {
    const id = e.detail && e.detail.id;
    if (!id) return;
    try {
      if (e.detail.read) localStorage.setItem('cc.read.'+id+'.ts', String(Date.now()));
      else localStorage.removeItem('cc.read.'+id+'.ts');
    } catch(_){}
  });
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
    // #017 · i18n 双语 mark-read button text
    const lang = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
    const t = lang === 'en'
      ? { done: '✓ Read · click again to undo', undo: '○ Mark as read' }
      : { done: '✓ 已读 · click again to undo',  undo: '○ 标记已读' };
    btn.textContent = next ? t.done : t.undo;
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
  // #019 · history 100 行上限,防 DOM 爆炸 + paint() 改 append-only diff 模式
  const MAX_HISTORY = 100;
  let history = [];
  let lastPaintedLen = 0; // 上次 paint 时已渲染到 DOM 的 history 行数
  function intro(){
    return [
      { kind:'out', text: lang==='en'
        ? '✻ welcome to claude-code v2.1  (faux session — read-only sandbox)'
        : '✻ 欢迎来到 claude-code v2.1  （假会话 · 只读沙盒）' },
      { kind:'out', text: lang==='en'
        ? '   try /help, or describe a task in plain language.'
        : '   试试 /help，或者用大白话描述一个任务。' },
    ];
  }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  function pushHistory(item){
    history.push(item);
    if (history.length > MAX_HISTORY) {
      history.shift();
      // 当 shift 发生时 lastPaintedLen 已失效,触发 full re-render
      lastPaintedLen = -1;
    }
  }
  function lineHtml(h){
    if (h.kind==='cmd') return `<div class="term-line"><span class="prompt">❯</span> <span class="cwd">~/web-app</span> <span class="cmd">${esc(h.text)}</span></div>`;
    const cls = h.kind==='ok'?'ok':(h.kind==='warn'?'warn':'out');
    return `<div class="term-line"><span class="${cls}">${esc(h.text)}</span></div>`;
  }
  function tailHtml(){
    return `
      <div class="term-line term-input-row">
        <span class="prompt">❯</span><span class="cwd">~/web-app</span>
        <input class="term-input" id="term-input" aria-label="${lang==='en'?'sandbox terminal command':'假终端命令输入'}" autocomplete="off" spellcheck="false" />
        <span class="cursor" id="term-cursor"></span>
      </div>
      <div class="term-suggest">
        ${(lang==='en'?['/help','/init','/cost','/diff','/demo fail-and-fix','refactor utils.ts to async/await']:['/help','/init','/cost','/diff','/demo fail-and-fix','重构 utils.ts，改用 async/await']).map(s => `<button data-cmd="${s.replace(/"/g,'&quot;')}">${s}</button>`).join('')}
      </div>`;
  }
  // #028 · keepFocus=false 用于切换语言等场景,避免抢焦点 + iOS 弹软键盘
  function paint(keepFocus = true){
    // 是否能走 append 增量模式:lastPaintedLen 有效且只是新增
    const canAppend = lastPaintedLen >= 0
      && lastPaintedLen <= history.length
      && term.querySelector('.term-input-row');

    if (canAppend && lastPaintedLen < history.length) {
      // 增量:只 append 新行,先移除尾部输入行(input + suggest),append 新 line,再加回尾部
      const inputRow = term.querySelector('.term-input-row');
      const suggest  = term.querySelector('.term-suggest');
      if (inputRow) inputRow.remove();
      if (suggest)  suggest.remove();
      const frag = document.createDocumentFragment();
      const wrap = document.createElement('div');
      wrap.innerHTML = history.slice(lastPaintedLen).map(lineHtml).join('');
      while (wrap.firstChild) frag.appendChild(wrap.firstChild);
      term.appendChild(frag);
      // 重新加回尾部输入 + 建议
      const tailWrap = document.createElement('div');
      tailWrap.innerHTML = tailHtml();
      while (tailWrap.firstChild) term.appendChild(tailWrap.firstChild);
    } else {
      // full re-render(初次 paint / shift 触发 / lang 切换 paint(false) 重渲染输入框)
      const html = history.map(lineHtml).join('') + tailHtml();
      term.innerHTML = html;
    }
    lastPaintedLen = history.length;

    const inp = document.getElementById('term-input');
    if (!inp) return;
    if (keepFocus) inp.focus();
    inp.addEventListener('keydown', e => {
      if (e.key==='Enter'){ const v = inp.value.trim(); if (v) run(v); }
    });
    inp.addEventListener('input', () => {
      const cur = document.getElementById('term-cursor');
      if (cur) cur.style.display = inp.value ? 'none' : 'inline-block';
    });
    term.querySelectorAll('.term-suggest button').forEach(b => b.addEventListener('click', () => run(b.dataset.cmd)));
    term.scrollTop = term.scrollHeight;
  }
  // ── R9 Phase E B5 · multi-command 解析(`&&` / `;`)+ fail-fast 串行 ──
  // 设计:`/init && /cost` → split → 每段单独跑,前段产出 warn/err 即中断
  // 单条命令(无 && / ;):走旧路径,与之前行为完全一致
  function runOne(text){
    if (text.startsWith('/')){
      const [c, ...rest] = text.split(' ');
      const fn = T[c];
      return fn ? fn(rest.join(' '), lang) : T['__unknown'](text, lang);
    }
    return T['__natural'](text, lang);
  }
  // fail-fast 判定:输出里出现 'warn' 或 'err' 视为本段失败,中断后续
  function outputFailed(out){
    return Array.isArray(out) && out.some(o => o && (o.kind === 'warn' || o.kind === 'err'));
  }
  function run(text){
    pushHistory({ kind:'cmd', text });
    // 检测组合操作符:`&&` 或 `;` — 仅当输入以 `/` 开头(slash 命令链)才走 chain
    // 自然语言里出现 ';' 不应触发(比如 "fix bug; ensure tests pass")
    // && / ; 后必须接 `/`(下一段是 slash 命令)才视为链
    const isSlashChain = text.trim().startsWith('/') && /(\s*&&\s*\/|\s*;\s*\/)/.test(text);
    if (!isSlashChain){
      const out = runOne(text);
      (out || []).forEach(o => pushHistory(o));
      paint();
      return;
    }
    // 拆段:支持 && 和 ; 两种分隔,trim 空段
    const segments = text.split(/\s*&&\s*|\s*;\s*/).map(s => s.trim()).filter(Boolean);
    let aborted = false;
    segments.forEach((seg, i) => {
      if (aborted) {
        pushHistory({ kind:'out', text: lang==='en'
          ? '─── skipped (previous step failed): ' + seg + ' ───'
          : '─── 已跳过(上一步失败):' + seg + ' ───' });
        return;
      }
      // 分隔符行:首段不打分隔符(避免冗余),后续每段前打
      if (i > 0 || segments.length > 1) {
        pushHistory({ kind:'out', text: '─── ' + seg + ' ───' });
      }
      const out = runOne(seg);
      (out || []).forEach(o => pushHistory(o));
      if (outputFailed(out)) {
        aborted = true;
        pushHistory({ kind:'warn', text: lang==='en'
          ? '⚠ chain aborted (fail-fast): step "' + seg + '" produced warn/err'
          : '⚠ 链已中断(fail-fast):"' + seg + '" 产出 warn/err' });
      }
    });
    paint();
  }
  function termInit(){
    history = intro();
    lastPaintedLen = -1; // 强制 first paint 走 full render
    paint();
  }

  // ── B2 · hero progress card "上次到哪" ─────────────────────────────
  // 读 cc.read.* 计算 done count;找最后未 done 的 chapter(or first done + 1)作 resume target。
  // done = 0 隐藏;done ≥ 1 显示 + 填 anchor。
  function syncReadFromStorage(){
    // 重新读 doneMap(cross-tab 同步用)
    try {
      D.chapters.forEach(c => {
        const v = localStorage.getItem('cc.read.'+c.id);
        if (v === '1') doneMap[c.id] = true;
        else if (v === '0') doneMap[c.id] = false;
      });
    } catch(_){}
  }
  function fmtAgo(ms){
    const en = lang === 'en';
    const sec = Math.max(0, (Date.now() - ms) / 1000);
    if (sec < 60)        return en ? 'just now'           : '刚刚';
    if (sec < 3600)      return Math.round(sec/60)   + (en ? ' min ago'  : ' 分钟前');
    if (sec < 86400)     return Math.round(sec/3600) + (en ? ' h ago'    : ' 小时前');
    const days = Math.round(sec/86400);
    return days + (en ? ' d ago' : ' 天前');
  }
  function initHeroProgress(){
    const card    = document.getElementById('hero-progress');
    const doneEl  = document.getElementById('hero-done');
    const totEl   = document.getElementById('hero-tot');
    const link    = document.getElementById('hero-resume');
    const tsEl    = document.getElementById('hero-progress-ts');
    if (!card || !doneEl || !totEl || !link) return;
    function update(){
      const total = D.chapters.length;
      let doneCount = 0;
      let lastReadId = null;
      let lastReadTs = 0;
      D.chapters.forEach(c => {
        if (doneMap[c.id]) {
          doneCount++;
          let ts = 0;
          try { ts = parseInt(localStorage.getItem('cc.read.'+c.id+'.ts') || '0', 10) || 0; } catch(_){}
          if (ts > lastReadTs) { lastReadTs = ts; lastReadId = c.id; }
        }
      });
      totEl.textContent = String(total);
      doneEl.textContent = String(doneCount);

      if (doneCount === 0) {
        card.hidden = true;
        return;
      }
      // resume target: 第一个未 done 的章节;全 done 则跳目录
      let resumeId = null;
      for (const c of D.chapters){
        if (!doneMap[c.id]) { resumeId = c.id; break; }
      }
      if (resumeId) {
        const anchor = CHAPTER_ANCHORS[resumeId] || ('#ch-' + resumeId);
        link.setAttribute('href', anchor);
        const chap = D.chapters.find(c => c.id === resumeId);
        const label = lang === 'en'
          ? '↳ resume · ' + (chap ? chap.title.en : resumeId)
          : '↳ 继续 · ' + (chap ? chap.title.zh : resumeId);
        link.textContent = label;
      } else {
        // 全部已读 → 链接给 #chapters 表
        link.setAttribute('href', '#chapters');
        link.textContent = lang === 'en' ? '↳ all read · review TOC' : '↳ 全部读完 · 回看目录';
      }
      // 时间戳"上次 X 前"
      if (tsEl) {
        if (lastReadTs > 0) {
          tsEl.textContent = (lang === 'en' ? '· ' : '· 上次 ') + fmtAgo(lastReadTs);
          tsEl.hidden = false;
        } else {
          tsEl.hidden = true;
        }
      }
      card.hidden = false;
    }
    update();
    document.addEventListener('cc:read-changed', update);
    window.addEventListener('cc:lang-changed', update);
    window.addEventListener('storage', e => {
      if (e.key && (e.key.startsWith('cc.read.'))) update();
    });
  }

  // ── B3 · sticky breadcrumb (winbar 下) · IntersectionObserver ───
  // 监听 9 章 sechead + 各章 H3,scroll 30% 触发更新 breadcrumb。
  function initBreadcrumb(){
    const bar    = document.getElementById('breadcrumb');
    const chEl   = document.getElementById('bc-chapter');
    const secEl  = document.getElementById('bc-section');
    const sepSec = document.getElementById('bc-sep-section');
    if (!bar || !chEl || !secEl) return;
    // 用 scroll-listener 驱动(等效 IntersectionObserver 30% threshold,但更易表达"屏幕 30% 线"游标语义)

    // chapter id → label(双语)
    const CHAPTER_LABELS = {};
    D.chapters.forEach(c => {
      CHAPTER_LABELS[c.id] = { num: c.num, title: c.title };
    });

    const chapterAnchors = Object.entries(CHAPTER_ANCHORS).map(([id, sel]) => {
      const el = document.querySelector(sel);
      return el ? { id, el } : null;
    }).filter(Boolean);

    let activeChapterId = null;
    let activeH3Text = null;

    function paintBar(){
      if (!activeChapterId) {
        bar.hidden = true;
        return;
      }
      const label = CHAPTER_LABELS[activeChapterId];
      if (label) {
        chEl.textContent = (label.num || '') + ' · ' + (label.title[lang] || label.title.zh || '');
      } else {
        chEl.textContent = activeChapterId;
      }
      if (activeH3Text) {
        secEl.textContent = activeH3Text;
        secEl.hidden = false;
        if (sepSec) sepSec.hidden = false;
      } else {
        secEl.hidden = true;
        if (sepSec) sepSec.hidden = true;
      }
      bar.hidden = false;
    }

    // 用 scroll-position 计算当前 chapter / H3(取屏幕 30% 线作 cursor)
    function recompute(){
      const cursor = window.scrollY + window.innerHeight * 0.30;
      let curChId = null;
      chapterAnchors.forEach(({ id, el }) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= cursor) curChId = id;
      });
      // 没进入第一章 → 隐藏
      if (!curChId) {
        activeChapterId = null;
        paintBar();
        return;
      }
      activeChapterId = curChId;

      // 在当前 chapter 范围内找 H3 cursor
      const chDom = document.querySelector(CHAPTER_ANCHORS[curChId]);
      const idx = chapterAnchors.findIndex(a => a.id === curChId);
      const nextDom = (idx >= 0 && idx + 1 < chapterAnchors.length) ? chapterAnchors[idx+1].el : null;
      const start = chDom ? (chDom.getBoundingClientRect().top + window.scrollY) : 0;
      const end   = nextDom ? (nextDom.getBoundingClientRect().top + window.scrollY) : Number.POSITIVE_INFINITY;

      let curH3 = null;
      // 找当前 chapter 内,top ≤ cursor 的最后一个 H3(visible only)
      const h3s = document.querySelectorAll('h3');
      h3s.forEach(h => {
        if (h.offsetParent === null) return; // hidden(level-only / vendor-only)
        const top = h.getBoundingClientRect().top + window.scrollY;
        if (top >= start && top < end && top <= cursor) {
          curH3 = (h.textContent || '').trim();
        }
      });
      activeH3Text = curH3;
      paintBar();
    }

    let scheduled = false;
    function onScroll(){
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => { scheduled = false; recompute(); });
    }
    window.addEventListener('scroll', onScroll, { passive:true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('cc:lang-changed', recompute);
    document.addEventListener('cc:read-changed', recompute);
    recompute();
  }

  // ── B4 · cross-tab storage event listener ───────────────────────
  // 同 namespace 下任一 cc.read.<id> 变化 → 重读 doneMap + 重渲染 toc + rail
  window.addEventListener('storage', e => {
    if (!e.key || !e.key.startsWith('cc.read.')) return;
    syncReadFromStorage();
    try { renderToc(); } catch(_){}
    if (window.cc && window.cc.rail && typeof window.cc.rail.update === 'function') {
      try { window.cc.rail.update(); } catch(_){}
    }
  });

  // ── R9 Phase E A.S1 · prefers-reduced-motion 钩子(critique-2 S2.4) ──
  // 当用户操作系统启用 reduced-motion 时,把 documentElement.dataset.motion 设 'off'
  //   → CSS line ~1556 规则 `html[data-motion="off"] *:not(.fn-tx):not(.fn-tx *)`
  //     禁所有装饰性动画/transition,豁免功能性 .fn-tx(mark-read · tweakr-sw 等)
  // WCAG 2.3.3 (Pause, Stop, Hide) + L3.17 a11y 子维 P0 修
  // 注:Tweaks panel 用户主动选 motion=off 时这里不覆盖(只在 reduce 时强制 off)
  function applyReducedMotion(){
    try {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches) {
        document.documentElement.dataset.motion = 'off';
      }
    } catch(_) {}
  }
  applyReducedMotion();
  try {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    // 现代浏览器 addEventListener('change',…),老 Safari 用 addListener
    const handler = applyReducedMotion;
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
  } catch(_) {}

  applyLang();
  termInit();
  initHeroProgress();
  initBreadcrumb();
})();
