// Shared content data for all three visual variations.
// Bilingual where it matters; single-language otherwise.

window.TUTORIAL_DATA = {
  paths: [
    {
      id: 'claude-code',
      vendor: 'claude',
      name: { zh: 'Claude Code', en: 'Claude Code' },
      flavor: { zh: '深思熟虑 · 上下文为王', en: 'Deliberate · context-first' },
      desc: {
        zh: 'Anthropic 的 CLI 编程伙伴。擅长大规模重构、严谨的代码理解、多文件改动；通过 CLAUDE.md 把"项目记忆"显式化。',
        en: "Anthropic's CLI coding companion. Strong at large-scale refactors, rigorous code understanding, multi-file edits; externalises project memory through CLAUDE.md."
      },
      progress: 0.42,
      lessons: 9,
      vibe: 'sage',
    },
    {
      id: 'codex',
      vendor: 'codex',
      name: { zh: 'Codex', en: 'Codex' },
      flavor: { zh: '机敏 · 任务编排型', en: 'Quick · task-oriented' },
      desc: {
        zh: 'OpenAI 的命令行 / 云端编程代理。擅长快速生成、并行任务、与现有 GitHub 流程深度集成；可在云沙盒里跑长任务。',
        en: "OpenAI's CLI / cloud coding agent. Strong at quick generation, parallel tasks, deep integration with existing GitHub workflows; can run long tasks in a cloud sandbox."
      },
      progress: 0.18,
      lessons: 9,
      vibe: 'warm',
    }
  ],

  chapters: [
    {
      id: 'install',
      num: '01',
      title: { zh: '安装与首次握手', en: 'Install & first handshake' },
      sub:   { zh: '从 npm 到第一次回应', en: 'From npm to your first reply' },
      difficulty: { zh: '入门', en: 'Beginner' },
      time: '8 min',
      tags: ['install', '安装', 'setup', 'login', '登录', 'npm', 'auth'],
      done: true,
    },
    {
      id: 'cli',
      num: '02',
      title: { zh: '命令行基础与三种模式', en: 'CLI basics & the three modes' },
      sub:   { zh: '/commands · plan · edit · agent', en: '/commands · plan · edit · agent' },
      difficulty: { zh: '入门', en: 'Beginner' },
      time: '12 min',
      tags: ['command', '命令', '/help', '/init', '/clear', 'plan mode', 'edit mode', 'agent mode', '模式'],
      done: true,
    },
    {
      id: 'prompt',
      num: '03',
      title: { zh: '写好提示词与任务描述', en: 'Writing good prompts & task briefs' },
      sub:   { zh: '具体性 · 约束 · 验收标准', en: 'Specificity · constraints · acceptance' },
      difficulty: { zh: '基础', en: 'Foundational' },
      time: '14 min',
      tags: ['prompt', '提示词', 'task', '任务', 'spec', 'requirements', '验收'],
      done: false,
    },
    {
      id: 'context',
      num: '04',
      title: { zh: '上下文管理：CLAUDE.md 与项目记忆', en: 'Context: CLAUDE.md & project memory' },
      sub:   { zh: '让模型"记得"你的项目', en: 'Teach the model to remember your project' },
      difficulty: { zh: '基础', en: 'Foundational' },
      time: '11 min',
      tags: ['context', '上下文', 'CLAUDE.md', 'memory', '记忆', 'AGENTS.md', '@file', '文件引用'],
      done: false,
    },
    {
      id: 'debug',
      num: '05',
      title: { zh: '调试与自动测试 Workflow', en: 'Debugging & auto-test workflow' },
      sub:   { zh: '让 AI 反复跑测试直到绿', en: 'Loop on tests until green' },
      difficulty: { zh: '进阶', en: 'Intermediate' },
      time: '13 min',
      tags: ['debug', '调试', 'test', '测试', 'tdd', 'jest', 'pytest', 'workflow'],
      done: false,
    },
    {
      id: 'mcp',
      num: '06',
      title: { zh: 'MCP · 插件 · 工具扩展', en: 'MCP · plugins · tool extensions' },
      sub:   { zh: '把外部世界接进来', en: 'Plug the outside world in' },
      difficulty: { zh: '进阶', en: 'Intermediate' },
      time: '15 min',
      tags: ['mcp', 'plugin', '插件', 'tool', '工具', '扩展', 'extension', 'server'],
      done: false,
    },
    {
      id: 'git',
      num: '07',
      title: { zh: 'Git 集成与 PR 工作流', en: 'Git integration & PR workflows' },
      sub:   { zh: '从 commit 到 review', en: 'From commit to review' },
      difficulty: { zh: '进阶', en: 'Intermediate' },
      time: '10 min',
      tags: ['git', 'pr', 'pull request', 'commit', 'branch', '分支', 'review', '工作流'],
      done: false,
    },
    {
      id: 'cost',
      num: '08',
      title: { zh: '成本控制与最佳实践', en: 'Cost control & best practices' },
      sub:   { zh: 'token 看得见，钱包压力小', en: 'Tokens visible, wallet calm' },
      difficulty: { zh: '专家', en: 'Expert' },
      time: '9 min',
      tags: ['cost', '成本', 'token', 'pricing', '价格', '预算', 'budget', '便宜'],
      done: false,
    },
    {
      id: 'pitfalls',
      num: '09',
      title: { zh: '常见踩坑 & FAQ', en: 'Common pitfalls & FAQ' },
      sub:   { zh: '前人替你流过的血', en: 'The bruises you can skip' },
      difficulty: { zh: '全员', en: 'Everyone' },
      time: '7 min',
      tags: ['faq', '问题', '踩坑', 'pitfall', 'mistake', '错误', 'gotcha'],
      done: false,
    },
  ],
};

// Faux-terminal command set. Each command takes optional args + lang and
// returns an array of lines. Lines are { kind, text } — kinds: 'out', 'ok',
// 'warn', 'err', 'art' (preformatted ASCII).
window.TERM_COMMANDS = (function(){
  const C = {};

  C['/help'] = (_, lang) => lang === 'en' ? [
    { kind:'out', text:'Available slash commands:' },
    { kind:'out', text:'  /help       — list commands' },
    { kind:'out', text:'  /init       — generate a CLAUDE.md for this repo' },
    { kind:'out', text:'  /clear      — drop the running context' },
    { kind:'out', text:'  /model      — switch model (sonnet · haiku · opus)' },
    { kind:'out', text:'  /cost       — show token spend for this session' },
    { kind:'out', text:'  /agents     — list and switch agent modes' },
    { kind:'out', text:'  /diff       — show pending edits' },
    { kind:'out', text:'  /commit     — commit pending edits with a message' },
    { kind:'out', text:'  /exit       — leave the session' },
    { kind:'out', text:'· 2026 Q2 additions:' },
    { kind:'out', text:'  /teleport   — jump to a specific session state' },
    { kind:'out', text:'  /from-pr    — load PR context (claude --from-pr 1234)' },
    { kind:'out', text:'  /worktree   — parallel session in a git worktree' },
    { kind:'out', text:'  /review     — same-session code review' },
    { kind:'out', text:'  /powerup    — interactive lessons demo' },
    { kind:'out', text:'Tip: chain commands with && or ; (e.g. /init && /cost)' },
  ] : [
    { kind:'out', text:'可用的斜杠命令：' },
    { kind:'out', text:'  /help       — 列出命令' },
    { kind:'out', text:'  /init       — 在当前仓库生成 CLAUDE.md' },
    { kind:'out', text:'  /clear      — 清空当前上下文' },
    { kind:'out', text:'  /model      — 切换模型 (sonnet · haiku · opus)' },
    { kind:'out', text:'  /cost       — 查看本轮的 token 花销' },
    { kind:'out', text:'  /agents     — 列出 / 切换 agent 模式' },
    { kind:'out', text:'  /diff       — 查看待应用的修改' },
    { kind:'out', text:'  /commit     — 提交修改并写 commit message' },
    { kind:'out', text:'  /exit       — 退出当前会话' },
    { kind:'out', text:'· 2026 Q2 新增:' },
    { kind:'out', text:'  /teleport   — 跳到某个会话状态' },
    { kind:'out', text:'  /from-pr    — 载入 PR 上下文 (claude --from-pr 1234)' },
    { kind:'out', text:'  /worktree   — 在 git worktree 里并行会话' },
    { kind:'out', text:'  /review     — 同会话内做代码 review' },
    { kind:'out', text:'  /powerup    — interactive lessons 演示' },
    { kind:'out', text:'提示：用 && 或 ; 串命令(如 /init && /cost)' },
  ];

  C['/init'] = (_, lang) => lang === 'en' ? [
    { kind:'out', text:'Scanning repository …' },
    { kind:'out', text:'  · 1 421 files, 18 packages, 2 lockfiles' },
    { kind:'out', text:'  · primary stack: TypeScript / Vite / React' },
    { kind:'out', text:'  · test runner: vitest' },
    { kind:'ok',  text:'✓ Wrote CLAUDE.md (38 lines, 2.1 KB)' },
    { kind:'out', text:'Edit it like a README — the model will read it before every session.' },
  ] : [
    { kind:'out', text:'正在扫描仓库 …' },
    { kind:'out', text:'  · 1 421 个文件，18 个包，2 个 lockfile' },
    { kind:'out', text:'  · 主栈：TypeScript / Vite / React' },
    { kind:'out', text:'  · 测试框架：vitest' },
    { kind:'ok',  text:'✓ 已生成 CLAUDE.md（38 行，2.1 KB）' },
    { kind:'out', text:'像写 README 一样维护它——模型会在每次对话前读它。' },
  ];

  C['/cost'] = (_, lang) => lang === 'en' ? [
    { kind:'out', text:'Session · started 14:02 (37 min ago)' },
    { kind:'out', text:'  input  tokens   18 422   $0.055' },
    { kind:'out', text:'  output tokens    9 108   $0.137' },
    { kind:'out', text:'  cache  reads    24 311   $0.007' },
    { kind:'ok',  text:'  total                    $0.199' },
  ] : [
    { kind:'out', text:'当前会话 · 开始于 14:02（37 分钟前）' },
    { kind:'out', text:'  输入 tokens   18 422   $0.055' },
    { kind:'out', text:'  输出 tokens    9 108   $0.137' },
    { kind:'out', text:'  缓存读取      24 311   $0.007' },
    { kind:'ok',  text:'  合计                   $0.199' },
  ];

  C['/clear'] = (_, lang) => [
    { kind:'warn', text: lang==='en' ? '⚠  Cleared 28 messages from context. CLAUDE.md is preserved.' : '⚠  已清空 28 条上下文消息。CLAUDE.md 保留。' }
  ];

  C['/model'] = (a, lang) => {
    const arg = (a||'').trim();
    if (!arg) return [{kind:'out', text: lang==='en' ? 'Current: claude-sonnet-4-6. Try /model haiku · /model opus.' : '当前模型：claude-sonnet-4-6。可用 /model haiku · /model opus 切换。'}];
    return [{kind:'ok', text: (lang==='en'?'✓ Switched to ':'✓ 已切换到 ') + arg}];
  };

  C['/agents'] = (_, lang) => lang==='en' ? [
    { kind:'out', text:'Modes:' },
    { kind:'out', text:'  plan    — propose a plan, do not edit files' },
    { kind:'out', text:'  edit    — apply changes to files (default)' },
    { kind:'out', text:'  agent   — run autonomously: read, edit, run tests, retry' },
    { kind:'out', text:'Switch: /agents <name>' },
  ] : [
    { kind:'out', text:'三种模式：' },
    { kind:'out', text:'  plan    — 提出计划，不改文件' },
    { kind:'out', text:'  edit    — 直接修改文件（默认）' },
    { kind:'out', text:'  agent   — 全自动：读、改、跑测试、重试' },
    { kind:'out', text:'切换：/agents <name>' },
  ];

  C['/diff'] = (_, lang) => lang==='en' ? [
    { kind:'out', text:'pending edits · 2 files' },
    { kind:'out', text:'  M  src/auth/Login.tsx       +12 -4' },
    { kind:'out', text:'  M  src/auth/auth.spec.ts    +8  -0' },
    { kind:'out', text:'Use /diff <file> to inspect, /commit to apply.' },
  ] : [
    { kind:'out', text:'待应用的修改 · 2 个文件' },
    { kind:'out', text:'  M  src/auth/Login.tsx       +12 -4' },
    { kind:'out', text:'  M  src/auth/auth.spec.ts    +8  -0' },
    { kind:'out', text:'用 /diff <file> 查看具体改动，/commit 提交。' },
  ];

  // ── /demo · 教学演示场景(REQUIREMENTS C5 失败→诊断→修复 真实弧线)──
  // ch.05 调试 + ch.09 踩坑 章节都会引用此命令
  const DEMOS = {
    'fail-and-fix': {
      zh: [
        { kind:'out',  text:'· 启动失败演示场景:登录测试 flaky failure' },
        { kind:'out',  text:'· 思考中 …' },
        { kind:'out',  text:'  读取 8 个文件 (src/auth/**, tests/auth/**)' },
        { kind:'out',  text:'  第一次假设:src/auth/Login.tsx:42 缺 await' },
        { kind:'out',  text:'  改动应用 …' },
        { kind:'warn', text:'⚠ tests/auth/login.spec.ts → FAIL: timeout 5000ms' },
        { kind:'out',  text:'· 第一次修复无效。回头检查 …' },
        { kind:'out',  text:'  定位:race condition · sessionStore 读写未原子' },
        { kind:'out',  text:'  改动:用 mutex 锁 sessionStore.update' },
        { kind:'out',  text:'  再跑测试 …' },
        { kind:'ok',   text:'✓ tests/auth/login.spec.ts → PASS (4 / 4)' },
        { kind:'out',  text:'· 演示结束 · 关键学习:"测试失败 → 不要再试,先回头读代码"' },
      ],
      en: [
        { kind:'out',  text:'· launching failure demo: flaky login test' },
        { kind:'out',  text:'· thinking …' },
        { kind:'out',  text:'  read 8 files (src/auth/**, tests/auth/**)' },
        { kind:'out',  text:'  first hypothesis: src/auth/Login.tsx:42 missing await' },
        { kind:'out',  text:'  applying patch …' },
        { kind:'warn', text:'⚠ tests/auth/login.spec.ts → FAIL: timeout 5000ms' },
        { kind:'out',  text:"· first fix didn't work. stepping back to re-read …" },
        { kind:'out',  text:'  located: race condition · sessionStore read/write not atomic' },
        { kind:'out',  text:'  patch: mutex around sessionStore.update' },
        { kind:'out',  text:'  re-running tests …' },
        { kind:'ok',   text:'✓ tests/auth/login.spec.ts → PASS (4 / 4)' },
        { kind:'out',  text:'· demo done · key takeaway: "test fails → don’t retry blindly, re-read code first"' },
      ],
    },
    // 'flaky-test' / 'refactor' / 'context-overflow' 等场景在 5.5 内容填充阶段按章节扩展
  };

  C['/demo'] = (a, lang) => {
    const id = (a||'').trim();
    if (!id) return lang==='en' ? [
      { kind:'out', text:'available demos:' },
      { kind:'out', text:'  /demo fail-and-fix    — failure → diagnose → fix sequence' },
      { kind:'out', text:'  /demo flaky-test      — (todo) flaky test investigation' },
      { kind:'out', text:'  /demo refactor        — (todo) multi-file refactor' },
    ] : [
      { kind:'out', text:'可用的演示场景:' },
      { kind:'out', text:'  /demo fail-and-fix    — 失败 → 诊断 → 修复 序列' },
      { kind:'out', text:'  /demo flaky-test      — (待补) flaky 测试调查' },
      { kind:'out', text:'  /demo refactor        — (待补) 多文件重构' },
    ];
    const d = DEMOS[id];
    if (!d) return [{ kind:'warn', text: lang==='en'
      ? `Unknown demo: ${id}. Try /demo to list.`
      : `未知演示场景:${id}。试试 /demo 列出。`
    }];
    return (d[lang] || d.zh).slice();
  };

  // ── R9 Phase E B5 · 2026 Q2 5 个新命令(zh + en)
  // 各命令输出参照真实 CLI 体感:阶段化 out + ok 收尾,失败用 warn

  C['/teleport'] = (a, lang) => {
    const arg = (a||'').trim();
    if (!arg) return lang==='en' ? [
      { kind:'out',  text:'Usage: /teleport <session-id> · or /teleport list' },
      { kind:'out',  text:'  recent: 4f2a-prompt · b919-plan · c2d1-edit · 7e3b-test' },
      { kind:'out',  text:'Tip: /teleport b919-plan jumps back before the file edit.' },
    ] : [
      { kind:'out',  text:'用法:/teleport <session-id> 或 /teleport list' },
      { kind:'out',  text:'  最近:4f2a-prompt · b919-plan · c2d1-edit · 7e3b-test' },
      { kind:'out',  text:'提示:/teleport b919-plan 把状态回退到改文件之前。' },
    ];
    if (arg === 'list') return lang==='en' ? [
      { kind:'out', text:'session checkpoints (most recent first):' },
      { kind:'out', text:'  · 7e3b-test     14:39  ran auth.spec.ts (PASS)' },
      { kind:'out', text:'  · c2d1-edit     14:36  applied Login.tsx patch' },
      { kind:'out', text:'  · b919-plan     14:32  produced 4-step plan' },
      { kind:'out', text:'  · 4f2a-prompt   14:30  initial task brief' },
    ] : [
      { kind:'out', text:'会话检查点(最近的在最上):' },
      { kind:'out', text:'  · 7e3b-test     14:39  跑 auth.spec.ts(PASS)' },
      { kind:'out', text:'  · c2d1-edit     14:36  应用 Login.tsx 补丁' },
      { kind:'out', text:'  · b919-plan     14:32  产出 4 步计划' },
      { kind:'out', text:'  · 4f2a-prompt   14:30  初始任务描述' },
    ];
    return lang==='en' ? [
      { kind:'out', text:'· seeking checkpoint ' + arg + ' …' },
      { kind:'out', text:'  rolling back 3 file edits (in-memory only · git untouched)' },
      { kind:'out', text:'  context shrunk: 18 422 → 9 110 tokens' },
      { kind:'ok',  text:'✓ teleported to ' + arg + ' · type /diff to see what came back' },
    ] : [
      { kind:'out', text:'· 寻找检查点 ' + arg + ' …' },
      { kind:'out', text:'  回退 3 处文件改动(只在内存,git 不动)' },
      { kind:'out', text:'  上下文缩小:18 422 → 9 110 tokens' },
      { kind:'ok',  text:'✓ 已传送到 ' + arg + ' · 输入 /diff 看回退后的状态' },
    ];
  };

  C['/from-pr'] = (a, lang) => {
    const arg = (a||'').trim();
    if (!arg) return lang==='en' ? [
      { kind:'out',  text:'Usage: /from-pr <number> · or run claude --from-pr <n> at startup' },
      { kind:'out',  text:'Loads PR diff + description + review comments into context.' },
    ] : [
      { kind:'out',  text:'用法:/from-pr <编号> · 或启动时 claude --from-pr <编号>' },
      { kind:'out',  text:'把 PR 的 diff + 描述 + review 评论一并载入上下文。' },
    ];
    return lang==='en' ? [
      { kind:'out', text:'· fetching PR #' + arg + ' from origin …' },
      { kind:'out', text:'  pulled diff: 7 files · +124 -38' },
      { kind:'out', text:'  read 4 review comments (2 unresolved)' },
      { kind:'out', text:'  loaded PR description (1 042 tokens)' },
      { kind:'ok',  text:'✓ PR context loaded · ask "what does this PR change?" to start' },
    ] : [
      { kind:'out', text:'· 拉取 PR #' + arg + ' …' },
      { kind:'out', text:'  diff:7 个文件 · +124 -38' },
      { kind:'out', text:'  4 条 review 评论(2 条未解决)' },
      { kind:'out', text:'  PR 描述已载入(1 042 tokens)' },
      { kind:'ok',  text:'✓ PR 上下文已载入 · 试问"这个 PR 改了什么?"' },
    ];
  };

  C['/worktree'] = (a, lang) => {
    const arg = (a||'').trim();
    if (!arg) return lang==='en' ? [
      { kind:'out', text:'Usage: /worktree <branch> · or /worktree list' },
      { kind:'out', text:'Spins up a parallel Claude session in a git worktree (zero cross-talk).' },
    ] : [
      { kind:'out', text:'用法:/worktree <分支> · 或 /worktree list' },
      { kind:'out', text:'在 git worktree 里开一个并行 Claude 会话(零干扰)。' },
    ];
    if (arg === 'list') return lang==='en' ? [
      { kind:'out', text:'active worktrees:' },
      { kind:'out', text:'  · ../web-app-feat-pagination   (PR draft)' },
      { kind:'out', text:'  · ../web-app-hotfix-403         (urgent fix)' },
      { kind:'out', text:'  · ../web-app                    (current · main)' },
    ] : [
      { kind:'out', text:'当前 worktree:' },
      { kind:'out', text:'  · ../web-app-feat-pagination   (PR 草稿)' },
      { kind:'out', text:'  · ../web-app-hotfix-403         (紧急修复)' },
      { kind:'out', text:'  · ../web-app                    (当前 · main)' },
    ];
    return lang==='en' ? [
      { kind:'out', text:'· creating worktree ../web-app-' + arg + ' …' },
      { kind:'out', text:'  branched from main · checked out ' + arg },
      { kind:'out', text:'  spawning parallel claude session (pid 4221)' },
      { kind:'ok',  text:'✓ worktree ready · cd ../web-app-' + arg + ' · this session keeps main' },
    ] : [
      { kind:'out', text:'· 创建 worktree ../web-app-' + arg + ' …' },
      { kind:'out', text:'  从 main 分出 · 已切换到 ' + arg },
      { kind:'out', text:'  启动并行 claude 会话(pid 4221)' },
      { kind:'ok',  text:'✓ worktree 已就绪 · cd ../web-app-' + arg + ' · 当前会话留在 main' },
    ];
  };

  C['/review'] = (a, lang) => {
    const arg = (a||'').trim();
    if (!arg) return lang==='en' ? [
      { kind:'out',  text:'· running self-review on session edits …' },
      { kind:'out',  text:'  scope: 2 files (Login.tsx, auth.spec.ts)' },
      { kind:'out',  text:'  rubric: anti-vanity-test · null-safety · naming' },
      { kind:'warn', text:'⚠ auth.spec.ts:14 — assertion may pass without code change' },
      { kind:'ok',   text:'✓ Login.tsx — null guard + type narrow look correct' },
      { kind:'out',  text:'· 1 nit · 1 ok · type /diff to see annotated patch' },
    ] : [
      { kind:'out',  text:'· 在本会话内做自检 review …' },
      { kind:'out',  text:'  范围:2 个文件(Login.tsx, auth.spec.ts)' },
      { kind:'out',  text:'  评分维度:反 vanity 测试 · null 安全 · 命名' },
      { kind:'warn', text:'⚠ auth.spec.ts:14 — 这条断言可能改不改代码都过' },
      { kind:'ok',   text:'✓ Login.tsx — null 守卫 + 类型收窄看起来对' },
      { kind:'out',  text:'· 1 nit · 1 ok · /diff 看带注释的补丁' },
    ];
    return lang==='en' ? [
      { kind:'out', text:'· targeted review on ' + arg + ' …' },
      { kind:'out', text:'  reading file (1 of 1) …' },
      { kind:'ok',  text:'✓ ' + arg + ' looks clean · 0 nit · 0 risk' },
    ] : [
      { kind:'out', text:'· 针对 ' + arg + ' 的定向 review …' },
      { kind:'out', text:'  读文件 (1 / 1) …' },
      { kind:'ok',  text:'✓ ' + arg + ' 看起来干净 · 0 nit · 0 风险' },
    ];
  };

  C['/powerup'] = (a, lang) => {
    const arg = (a||'').trim();
    if (!arg) return lang==='en' ? [
      { kind:'out', text:'powerup · interactive lesson modes:' },
      { kind:'out', text:'  /powerup plan-mode    — 90s drill on plan-first habit' },
      { kind:'out', text:'  /powerup claude-md    — guided fill of a 30-line CLAUDE.md' },
      { kind:'out', text:'  /powerup claim-check  — anti-vanity-test exercise' },
      { kind:'out', text:'Tip: powerups run in this terminal · no network · no billing.' },
    ] : [
      { kind:'out', text:'powerup · interactive lessons 模式:' },
      { kind:'out', text:'  /powerup plan-mode    — 90 秒练 plan-first 习惯' },
      { kind:'out', text:'  /powerup claude-md    — 引导填一份 30 行 CLAUDE.md' },
      { kind:'out', text:'  /powerup claim-check  — 反 vanity 测试小练习' },
      { kind:'out', text:'提示:powerup 全在本终端跑 · 不联网 · 不计费。' },
    ];
    return lang==='en' ? [
      { kind:'out', text:'· launching powerup: ' + arg + ' …' },
      { kind:'out', text:'  step 1 / 3 · prompt: "describe one current task in 1 sentence"' },
      { kind:'out', text:'  (this is a faux drill · type any answer to advance)' },
      { kind:'ok',  text:'✓ powerup ready · waiting for your input' },
    ] : [
      { kind:'out', text:'· 启动 powerup:' + arg + ' …' },
      { kind:'out', text:'  step 1 / 3 · 请用 1 句话描述眼下任务' },
      { kind:'out', text:'  (这是假演练 · 输入任意回答继续)' },
      { kind:'ok',  text:'✓ powerup 就绪 · 等你输入' },
    ];
  };

  // Fallback for free-form natural language input
  C['__natural'] = (text, lang) => lang==='en' ? [
    { kind:'out', text:'· thinking …' },
    { kind:'out', text:'  reading 14 files (src/**, tests/**)' },
    { kind:'out', text:'  located 1 likely culprit: src/auth/Login.tsx:42' },
    { kind:'out', text:'  drafted 2 changes (Login.tsx, auth.spec.ts)' },
    { kind:'ok',  text:'✓ ready to apply — type /diff to inspect, /commit to apply' },
  ] : [
    { kind:'out', text:'· 思考中 …' },
    { kind:'out', text:'  读取了 14 个文件（src/**, tests/**）' },
    { kind:'out', text:'  锁定一个可能的元凶：src/auth/Login.tsx:42' },
    { kind:'out', text:'  起草了 2 处改动（Login.tsx, auth.spec.ts）' },
    { kind:'ok',  text:'✓ 可以应用 — 输入 /diff 查看，/commit 应用' },
  ];

  C['__unknown'] = (text, lang) => [
    { kind:'warn', text: lang==='en' ? `Unknown command: ${text}. Try /help.` : `未知命令：${text}。试试 /help。` }
  ];

  return C;
})();
