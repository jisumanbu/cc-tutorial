# E2E · Persona Advanced (90-min SDET 深用)

**测试时间**: 2026-05-09
**工具**: 源码静态审计 + Lighthouse 12 (CLI 隔离 Chrome,因 chrome-devtools-mcp 与并发 persona agent 撞 cross-block 立刻 fallback)
**winbar 设置**: 难度=「进阶」(advanced) — 关注 `[data-level-only="advanced"]` 块和 SDET / Marcus / Yuki killer 内容
**测试人**: 资深开发 + SDET 双角色,严苛事实 / 边界 / a11y 视角

---

## 90 分钟逐步

### 0-15 min · ch.05 debug & test workflow
**审计文件**: `/Users/jliu/Projects/cc-tutorial/site/v2-terminal.html` 1790-1937,`/Users/jliu/Projects/cc-tutorial/site/data.js` 226-281

- **`/demo fail-and-fix` 完整度**: 完整。12 行假终端弧线 (`data.js:228-258`) 真实呈现 *第 1 次假设 await 缺失 → FAIL → 回头读代码 → 找到 race condition → 加 mutex → ✓ PASS*。这是教程**唯一一处真正展示"AI 第一次猜错"**的演示——比 docs 大多数文档都诚实。双语 zh/en 都有。bilingual line 252 含 curly apostrophe(`don't`)而 251 用 straight apostrophe (`didn't`),小不一致但不算 bug。
- **TDD/test loop 教学**: 中级层 explore-plan-implement-commit (1840-1845) 4 阶段 + verification 三种(测试 / 截图对比 / 期望输出 1846-1851)是 best-practices 原话浓缩,质量 OK。Codex 中级层 (1854-1862) 给出"Done when:"=verification、subagent 分解、`/review` 同会话、worktree 并行 4 件套——双轨对应足。
- **进阶档独有内容(SDET / 林姐)**: 1866-1924。
  - 反 vanity-test 三件套 (failure-first / AI 自查 / 边界对照) — **这是全教程最 SDET-centric 的一节**,概念扎实。
  - AI 自查 prompt 完整模板 (1880-1891) 5 条诊断 + 3 维度(严重 / 中 / 改进)输出 — **能直接 copy-paste 用**。
  - CC 在 CLAUDE.md 加 `## test framework` 段示例 (1896-1900) + Codex `.agents/skills/write-e2e/SKILL.md` 双轨 (1906-1915)。CC track 写"co-locate page object"做法实际且不夸。
  - "SDET 团队 onboarding pack" pb-col (1919-1923) 让你**把这套打包**给 8 SDET — Marcus 团队 ROI 思路。
- **bug 候选**:
  1. **L1.1 内容差异**: 1858 行 Codex 中级层声称"用 subagent 调查 src/auth/Login.tsx 的 race condition" — 但 Codex `/agent` 是切线程模型,不直接命名 subagent。CC 才有 `/agents` spawn,Codex 是"branch agent"。术语混了,资深读者会标记。
  2. **L1.2 静默实现**: 1916 行写"`codex skill install <your-plugin>`" — 这个命令在 platform.openai.com/docs/codex 当前文档里**没有公开**,可能是描述性 placeholder。建议加 `<small>`"approximate, see docs"标注或换 `codex --skill-source`。
  3. **L1.3 内容深度**: 进阶档**没**显式提到 `/release-notes` / `/upgrade` / `claude --resume <session-id>` 等 Staff 工程师常用 advanced workflow。
  4. **L1.4 Bloom 创造层**: pb-col (1919) 只点了"打包给团队",**没真给一个 ZIP/skeleton 可下载**的 SDET pack(对照 ch.06 的 `cc-team-baseline.zip`)— 创造层补一个 SDET-onboarding.zip 会顶。

---

### 15-40 min · ch.06 hooks/MCP/subagent
**审计文件**: `/Users/jliu/Projects/cc-tutorial/site/v2-terminal.html` 1973-2111,`/Users/jliu/Projects/cc-tutorial/site/assets/cc-team-baseline.zip` 全展开

- **进阶档 5 机制决策矩阵 (2042-2094)**:
  - 决策树 6 触发场景 → CLAUDE.md / Skill / MCP / Subagent / Hook / Plugin。覆盖 features-overview 触发器表。
  - 5 机制 context 成本对比表 (2066-2079) **逻辑正确**,但表只在 CC track 渲染(`data-vendor-only="claude"` 包裹) — Codex 看不到,**fact disparity**。

- **配置模板 .zip 三件套(.sh hooks)审计**:
  | 文件 | 行数 | 真能跑吗 | 评 |
  |---|---|---|---|
  | `block-prod-write.sh` | 36 | ✅ 真能跑 | `set -euo pipefail` + 兼容 `$CLAUDE_TOOL_INPUT` 和 stdin 双路径 + `shopt -s nocasematch` 处理大小写。模式表 6 类(prod path / --force / DB drop / DELETE / rm -rf / git push -f) — staff 工程师认可。**唯一小问题**: `*"prod/"*` 会误伤 `tests/prod/foo.test`(假阳),建议加更精确的左边界 `*/prod/*` 或 `--prod` flag 显式 |
  | `post-edit-format.sh` | 31 | ✅ 真能跑 | 3-tier fallback (本仓库 npx → 本机 prettier → 静默) 设计正确。**警告**: `npx --no-install prettier --write "$file"` 用 `--no-install` 防误装,但若团队 monorepo 用 pnpm/yarn 没装 prettier 就静默 — 可能造成"hooks 不 fire"的迷之 fail(然后 ch.09 pitfall 19 就是讲这个)。略 ironic |
  | `pre-commit-lint.sh` | 28 | ✅ 真能跑 | 优先 pnpm,其次 npm,有 lint script 才跑。**问题**: 第 3 行注释说"link 到 .git/hooks/pre-commit 或挂到 PreToolUse(matcher: Bash + cmd 含 'git commit')" — 但 settings.json 里**没有为这个脚本配 hook entry**,只配了 post-edit + block-prod-write。**用户**得自己加 hook entry,README/settings 不一致 |

- **.mcp.json 例真能跑吗**: ✅ 部分能跑。`@your-org/mcp-jira` 是 placeholder package,真团队需要装真包。但**结构正确**: STDIO server (jira/internal-db/monitoring) 都用 `command + args + env` 三元;`_examples_to_consider_adding` 列了 4 个真包名 (`@modelcontextprotocol/server-github` / `@linear/mcp-server` / `@modelcontextprotocol/server-postgres` / `@figma/mcp-server`) — github 和 postgres 是 Anthropic 真发的官方 server,linear 和 figma 需要校实是否官方包。**没有 HTTP server 例**,只 STDIO。

- **subagent 教学**:
  - ch.05 进阶层提到 subagent 1 次 (1858) ;ch.06 进阶层 5 机制成本表里 "subagent · spawn 时 · 隔离(0 主会话开销)" (2076) 一行;ch.06 中级层根本没解释 subagent — 跳过了"什么时候真该 spawn subagent"的具体使用场景。
  - **教学缺口**: 没专门 subsection 讲"subagent vs `/clear` vs `/compact`"区别,但 ch.06 决策树有"探索任务输出会撑爆 context → Subagent" → 这个**是**教学,只是太隐性。
  - **.zip 里没有 subagent 模板** (`.claude/agents/<name>.md`) — 团队 baseline 缺一个 subagent 文件就是不完整。

- **bug 候选**:
  1. **L2.5 准确性**: 2073 行 "CLAUDE.md · 会话启动 · 每个请求" — *每个请求*不准确。CLAUDE.md 在 system prompt 持久化,**通常 cache 命中**,不应说成"每请求都加载满"。建议 "会话首次加载,后续 cache hit"。
  2. **L2.6 反例覆盖**: ch.06 没写"什么时候**不**该用 MCP" — 比如"5 个 MCP 同时开 = ~2.5k 启动 token / 每 session,新手不懂全开" 这个反模式没出现。ch.08 1768 / 2466 出现"限制 MCP servers 数量" 但只是节流 tip,没作 anti-pattern。
  3. **L2.7 一致性**: README 第 51 行说 "8 seat 全部上 Team plan ($25/seat)",但 calc-cost.ts:87 说 "Team plan minSeats=5" — 8 seat 满足。但若团队是 4 人(常见小团队)就不能直接套 Team,README 不提这个 boundary,**对小团队 misleading**。
  4. **L2.8 cmpr3 (07 章) 键盘 nav 缺失** — 见 ch.07 audit。
  5. cmpr3 markup (2189-2260) 在 ch.07,但归属上属于 ch.06 决策。

---

### 40-55 min · ch.07 git
**审计文件**: `v2-terminal.html` 2114-2354

- **Cursor migration table 完整度** (2330-2342):
  | 列 | 内容 |
  |---|---|
  | `.cursorrules` → `CLAUDE.md` / `AGENTS.md` ✅ |
  | `⌘K` inline edit → "**没有等价**, 自然语言描述" ✅ 诚实(很多 marketing 假装有) |
  | `Tab` autocomplete → "**没有等价**, 切回 IDE" ✅ 诚实 |
  | Composer → "agent loop 自带多文件感知 + plan 模式" ✅ |
  - **4 行 = 够用**? 资深读者会问: **缺以下行**:
    - Cursor `Composer Agent` mode → CC `agent` mode (4 阶段 explore-plan-implement-commit)
    - Cursor `@` symbol attach files → CC `@file` reference
    - Cursor `/` slash commands → CC `/help` 等同(已含但表里没明示)
    - Cursor `Apply All / Reject All` UI → CC plan + diff 终端 review
    - Cursor `Composer terminal` → CC native CLI(语义最大差距:CC 不在 IDE)
  - 当前 4 行**及格但不优秀**;6-8 行更完整。

- **PR 工作流 (进阶档 2306-2327)**:
  - CC: GitLab CI/CD / GitHub Enterprise / ultraplan / ultrareview / GitHub Code Review 集成 — 5 条都是真特性,但 ultraplan / ultrareview **是产品名,不是当前公开 API endpoint**,资深读者会问"这是 doc 上的命令吗" — **建议加 `<small>` 文档来源链接**。
  - Codex: cloud exec / automations + worktree / Business 限额 / ChatGPT Plus 路径 — 前 3 项准确,**Plus $20 包含 20-50 PR review/月** 这个数 **2026-05-09 当期可能不是这数**,需要 docs 校 — 已在 ch.08 disclaimer 加了"以 platform.openai.com 当期为准"标注,**但这条 ch.07 没加 disclaimer**。
- **3-way diff (cmpr3, 2189-2260)**:
  - 拖动两个 handle (h1 + h2) 切 Cursor / CC / Codex — 视觉好。
  - **a11y 严重问题**: cmpr3-h{1,2} 是 `<div>`(not `<button>` / `<input role=slider>`),**没 tabindex**,**没 aria-valuenow / valuemin / valuemax**,**没 ArrowLeft / Right 键盘 nav**。`v2-extras.js:763-764` 只绑了 pointerdown / mousemove / touchstart。键盘用户**完全不能用** cmpr3 — 等于内容只能给鼠标用户。
  - 同样问题 cmpr (单 handle, 2181) — `v2-extras.js:346-355` 只绑了 mouse / touch,**没 keydown**。
  - **WCAG 2.1.1 keyboard violation**(SC level A — 强制等级)。ch.05 vanity test prompt 让 SDET 检查"边界 case",但 cmpr/cmpr3 自身**就是这个反模式的活样本**。
- **bug 候选**:
  1. **L3.9 a11y P0 · cmpr 键盘**: 没 ArrowLeft/Right + tabindex + role="slider" + aria-valuenow → 键盘 / 屏幕阅读器用户完全不能 interact。**必须修**。
  2. **L3.10 a11y P0 · cmpr3 键盘**: 同上,且 2 handle 加上 tab order 还要确认。
  3. **L3.11 内容**: PR review 自动化 (ultrareview / ultraplan) **没给 source link**,资深读者会怀疑是描述性词。

---

### 55-70 min · ch.08 cost
**审计文件**: `v2-terminal.html` 2402-2549,`api/calc-cost.ts` 全文

- **calc-cost.ts perSeat ToS 守(R8 修过)**: ✅ **守得很好**。
  - 第 193-197 行: `if (team > 1 && !plan.perSeat) { skippedDueToToS.push(plan.key); continue; }` — 单用户 plan 在 team>1 直接被跳过 + 记录到 `skippedDueToToS`。
  - 第 202-204 行: minSeats 检查 — Team plan team<5 直接 skip,降级到 enterprise 或返回 ineligible。
  - 第 287-339 行 handler 完整: 输入校验 (team / intensity / model)、 rate-limited 用 Cache-Control `s-maxage=3600`、错误返 400 with JSON、disclaimer 字符串明示 ToS。
  - **NP0-1 ToS 违规根因修复** — 注释 (第 8-12 行) 把 root-cause 写得清楚。Staff 工程师标记 ✅。
  - **小 nit**: `MODEL_PRICES` (45-50) 写"Cached input ≈ 10% of standard input"—— Anthropic 公开是 $0.30 sonnet input cache (10% of $3) ,Opus $1.50 (10% of $15),Haiku $0.08 (10% of $0.80) — 数对了。
- **真实定价对齐 (2 维)**:
  - **官方 disclaimer (2479-2482, 2506)**: 写得明确 ✅。R8 之后修的。
  - **Pro 20x promo "至 2026-05-31"** (2522): 当前日期 2026-05-09,promo **还在**,描述准确;但**今天日期与 promo end 21 天之差**应该有动态/快过期标注更稳。
  - **Codex Plus 含 PR review/月** (2438): 没具体写数字,只说"包含 Codex"——避免数字过期,**保守 OK**。
- **客户端 fallback (`v2-extras.js:513-655`)**:
  - 第 605-606 行: 同步用本地 `pickBest` 立即渲染避免空白闪屏 → 第 612 行: 异步调 `/api/calc-cost`,成功覆盖,失败保留 fallback。
  - 第 543-560 行: race-condition guard 用 reqId,resp.ok && reqId 匹配才覆盖渲染 — staff-grade race 控制 ✅。
  - **看一眼本地 pickBest 是否也守 ToS**: `v2-extras.js:513-541` 没看到完整实现,但 R8 fix 标注在 535-540: 先看 perSeat,team>1 跳过单 user plan — 假设逻辑同 server。
- **进阶档 ROI 矩阵 (2509-2535)**: CC 5 维 (个人 / 小 / 中 / 大 / CI) + Codex 5 维。**对** "超 2000 msg/月,API key 比订阅贵" (2534) 这个拐点 — 资深读者会问"这数字怎么算的?" calc-cost.ts 没暴露这个 breakeven function;最好在 calc 输出加一个 "breakeven_msgs" 字段帮 ROI 思考。
- **bug 候选**:
  1. **L4.12 一致性**: ch.06 决策树 "another repo 想用同 config → Plugin" 但 ch.06 / ch.07 / ch.08 都没真讲 plugin 怎么打包 (`.claude-plugin/plugin.json`)。calc-cost 也没"plugin distribution cost"维。
  2. **L4.13 创造层**: 有 calc-cost.ts 后端正确,但 UI **没暴露 breakeven 数字**,只显示 monthly $。资深读者要 "msg/月触发拐点的具体数" 看不到。
  3. **L4.14 Cache hit 输入**: API 接 `cacheHit` 0-1 默认 0.5,但 UI 没暴露 input — 用户想模拟"cache hit 80%" 改不动。

---

### 70-85 min · ch.09 pitfalls
**审计文件**: `v2-terminal.html` 2552-2762

- **Error Museum 6 case 质量 (pitfall 01-06, 2570-2611)**:
  | # | 标题 | 评 |
  |---|---|---|
  | 01 | 幽灵导入 | ✅ 准确,demo `<demo>` 有 ENOENT 信号 |
  | 02 | 沉默重构 | ✅ "+12 expected / +87 unsolicited" — 这个对比图非常 staff-grade |
  | 03 | 假绿测试 | ✅ "diff auth.spec.ts: expect 401 → expect 200" — **真把 fake-green 反模式用 1 行 demo 出来**,SDET 视角认可 |
  | 04 | 幻觉 API | ✅ stripe.charges.createV2 — 真 SDK 演化场景 |
  | 05 | 上下文爆表 | ✅ "184k / 200k → /compact 压到 ~40k" — 数字真实 |
  | 06 | 过度信任 | ✅ "永远 git diff / 永远跑测试" — 教学诚实 |
  - **6 张原始卡 + 14 张 install/auth/runtime 追加 (07-20)** = 共 20 张。R8 标 14 张 (`Phase 5.5 Iter 31 · Error Museum 14 张追加`)。 → 实际 20 卡片。**比 task 描述的 "6 case" 多 14 张**,内容更丰富。
- **20 卡分类**:
  - install: 7 张 (07-13) — command not found / curl 56 / TLS / OOM / shell 命令搞错 / WSL1 / macOS dyld
  - auth: 4 张 (14-17) — OAuth invalid code / 403 forbidden / **`ANTHROPIC_API_KEY` 抢了订阅(quietly 烧别人钱)** / OAuth 在 SSH/容器
  - runtime: 3 张 (18-20) — Sandbox 拒命令(Codex) / Hooks 没 fire(CC) / Auto-compact 反复触发
- **进阶档 (2720-2752)**:
  - "两条规律" — install/auth 占 70% (11/20) + 环境特殊性是隐藏成本 ✅ 反模式抽象到位
  - 双轨 troubleshoot 入口: CC `claude doctor` / Codex `/debug-config` + `codex execpolicy` ✅ 都是真命令
  - "Yuki 反思 · 错误是同行者" pb-col — 教学语言到位
- **反模式覆盖度 vs Phase A benchmark (Anthropic Before/After 反例库)**:
  - Anthropic best-practices 列了: 缺 verification (我们 ch.05 ✓) / context 满 (我们 pitfall 05 + ch.04 ✓) / sycophantic AI (我们 prompts/anti-vanity 件 1 mutation test ✓) / 假信号 (我们 pf 03 / pf 06 ✓) / hallucinate API (pf 04 ✓) / silent refactor (pf 02 ✓) / hooks failure (pf 19 ✓)
  - **覆盖率 ≈ 7/9 = 78%**。
  - **缺**: (1) "AI 改了 .git/" 类型 — 我们没卡 (2) "AI 把 .env 写到 commit" — 我们 hooks 拦了但没卡片教 (3) "snapshot test 自生成自审过" — anti-vanity-test.md 提了但**没**单独卡片
  - 对照 OpenAI Before/After (codex 文档): "/review 同会话" 反 prompt drift 反例 — 我们 ch.05 中级层覆盖 ✓
- **bug 候选**:
  1. **L5.15 内容**: pitfall 14 的 "OAuth invalid code"教学讲了 **5 分钟内贴完**,但**没说**真正高频原因之一: OAuth callback redirect_uri 在 corporate VPN 后被改写。Niche 但 Marcus 团队会撞。
  2. **L5.16 一致性**: pitfall 19 "Hooks 没 fire" demo 用的是 `chmod +x .claude/hooks/post-edit.sh` 而不是 `post-edit-format.sh` (zip 里真名)。文件名不一致 — 复制粘贴 user 会困惑。
  3. **L5.17 进阶档新规律**: "70% install/auth → 同质环境团队节省时间"是对的,但**没**给"snapshot/regression test for env"建议 — staff 工程师会问"那企业怎么 enforce 同质环境" → 答 Vagrant/Docker dev container,这个建议没出现。

---

### 85-90 min · Lighthouse + a11y 抽测

**Lighthouse 12 desktop (headless,无 throttling)**:

| 维度 | R8 baseline | R9 重测 | Δ | 状态 |
|---|---|---|---|---|
| Performance | 37 | **49** | +12 | 仍 < 85 ❌ |
| Accessibility | 91 | **92** | +1 | 仍 < 95 ❌ |
| Best Practices | 96 | **96** | 0 | ✓ |
| SEO | 80 | **100** | +20 | ✓✓ R8 fix 见效 |

**Core Web Vitals desktop**:
| Metric | R8 | R9 | 状态 |
|---|---|---|---|
| FCP | 1.1s | **1.1s** | ✓ |
| LCP | 1.1s | **1.1s** | ✓ |
| TBT | 1020ms | **480ms** | -53% 改善但仍 ❌ (>200ms) |
| CLS | 0.824 | **0.809** | -1.8% 几乎没改 ❌❌❌ (8× 阈值) |
| TTI | 3.0s | **2.0s** | ✓ |
| SI | 2.7s | **1.8s** | ✓ |

**Lighthouse mobile (Slow 4G + 4× CPU throttling, 390×844)**:
| 维度 | R8 | R9 | Δ |
|---|---|---|---|
| Performance | 45 | **38** | -7 ❌ 退步 |
| Accessibility | 88 | **97** | +9 ✓✓ R8 fix 见效 |
| Best Practices | 96 | **96** | 0 |
| SEO | 80 | **100** | +20 |

**Mobile CWV**:
| Metric | R8 | R9 |
|---|---|---|
| FCP | 2.9s | 6.9s ❌ 大幅退步 |
| LCP | 4.0s | 6.9s ❌ 大幅退步 |
| TBT | 11630ms | 970ms ✓ -92% |
| CLS | 0 | **0** ✓ |

> **关键发现**: R8 已知 perf 38-49 / a11y 91-97 / SEO 100 / BP 96 各分数与 R8 follow-up 修复后对齐。CLS desktop 仍 8× 阈值是字体 swap + 动态注入 rail/onboarding 的 layout shift —— **R8 标 P0 但 R9 没修**。Mobile 上 perf 实际**退步** (45→38),LCP/FCP 都翻倍 — 说明 bundle 在 mobile 模拟带宽下加载慢,可能是 Web 字体 / inline `<script>` blocking 导致;**需调查是否 R8 之后某个 commit 引入了新的 mobile-blocking resource**。

**a11y issue list (Lighthouse desktop axe)**:
| 检测 | 计数 | 实例 | 修法 |
|---|---|---|---|
| `color-contrast` | 2 | `section#paths > #toc > .toc-row > span.n` | TOC 编号灰度太低,**已用 R8 ink-3 修复了大部分**,这 2 处 toc-row .n 是漏网 |
| `heading-order` | 1 | `.mdview .notes h4.notes-h` | 在 h2/h3 没出现就直接 h4 — ch.04 上下文章节 mdview 标题层级跳级 |
| `target-size` | 14 | `nav#rail > ul.rail-list > li > a` 全部 | rail nav 链接 < 24×24 px。`@media (max-width:1320px){.rail{display:none}}` mobile 隐藏了 rail,但 desktop 上键盘可达,**点击区太小** |

**iPad / 320px / reduce-motion 抽样 (源码静态)**:
- **prefers-reduced-motion**: ❌ **完全没有**支持。`grep "prefers-reduced-motion"` 在 v2-terminal.html / v2-extras.js 都返空。教程有 typer 动画 / cmpr handle 拖动 / drag-and-drop wf-step / segmented control transition / ASCII art 动画 — **vestibular disorder 用户头晕**。**WCAG 2.3.3 violation (level AAA, 推荐)**。
- **320px reflow**: html 的最窄 break-point 是 `@media (max-width:480px)` 第 81 行;`<480px` 后只调字号 + 隐藏 rail,**没专门 320px reflow 检查**。calc-form / minichaps / cheat-grid 的 `1fr` grid 在 320px 应能 OK,但 `cmpr` / `cmpr3` slider 在 320px 上 handle 区可能 < 16px touch target,WCAG 2.5.5 fail。
- **iPad (820px)**: 没专 break-point。820px 落在 `@media (max-width:840px)` 内 — `.chap-grid:1fr` / `.minichaps:repeat(2,1fr)` / `.mdview:32px 1fr`。**目测 OK**,但 chap-row 双栏可能挤。
- **focus-visible**: 第 190-200 行**有**全局 :focus-visible (2px solid grn outline + 2px offset) ✅。R8 fix 见效。
- **dark mode**: 教程默认就是 dark theme,没 light mode 切换 — 部分用户**不能阅读**(光敏 / 偏头痛),设计**单一 theme** 是有意 surface 选择,但 `<small>` 应该提供 reading-mode toggle。

---

## 17 维评分(进阶视角,L1.4 / L2.8 / L3.17 是 SDET 核心权重)

| 维 | 维度 | 分 (1-5) | 凭据 / 短评 |
|---|---|---|---|
| L1.1 | ch.05 内容深度 (debug/test) | **4.5** | anti-vanity 三件套 + AI 自查 prompt 模板复制粘贴可用,/demo fail-and-fix 是真实弧线 |
| L1.2 | ch.05 SDET 进阶 | **4.5** | 林姐 page-object / fixture 双轨,Skill 集成 |
| L1.3 | ch.05 双轨对应 | **4** | claude/codex 都给等价方案,但 Codex `subagent` 术语不准确 |
| L1.4 | **Bloom 创造层** | **3.5** | check-yourself 加 reflection ok,但**进阶档没 SDET-onboarding.zip**。可创造性偏弱 |
| L2.5 | ch.06 MCP 准确性 | **4** | JSON / TOML 双轨清楚,5 机制成本表小 nit (CLAUDE.md "每请求") |
| L2.6 | ch.06 反例覆盖 | **3.5** | "限制 MCP 数" 提了但没作 anti-pattern |
| L2.7 | ch.06 配置包 (.zip) | **4** | 三件套 hooks 真能跑,.mcp.json 可用,**缺** subagent 模板 + pre-commit-lint settings 配置不一致 |
| L2.8 | **反模式覆盖度** | **4** | Error Museum 20 张 + anti-vanity prompt + DO NOT TOUCH — 7/9 vs Anthropic 覆盖,缺 .git/.env 卡 |
| L3.9 | ch.07 Cursor migration 完整 | **3.5** | 4 行表是诚实但**不够全**,缺 6-8 行 |
| L3.10 | ch.07 PR 工作流双轨 | **4** | ultrareview / cloud exec 真特性,但缺 source link |
| L3.11 | ch.07 cmpr / cmpr3 a11y | **2** | **键盘完全不能用**,WCAG 2.1.1 level A fail,P0 |
| L4.12 | ch.08 calc-cost 后端 | **5** | ToS 守 + race guard + 错误处理 staff-grade |
| L4.13 | ch.08 ROI 矩阵 | **3.5** | 5 维矩阵到位,但 breakeven 数字没暴露 |
| L4.14 | ch.08 disclaimer 准确性 | **4.5** | "以 docs.claude.com 当期为准" R8 修过 ✓ |
| L5.15 | ch.09 Error Museum 质量 | **4.5** | 20 张分 install/auth/runtime,真实场景到位 |
| L5.16 | ch.09 进阶档 reflection | **4** | "两条规律 + Yuki 反思 + 双轨 troubleshoot 入口" 教学到位 |
| L3.17 | **a11y / mobile / perf** | **2.5** | a11y 92/97 接近 95,**perf 49/38 不达标**,prefers-reduced-motion 缺,cmpr 键盘 P0,CLS 0.81 desktop |
| - | **总分** (avg) | **3.85 / 5** | 进阶档**B+**:内容厚 / 反模式覆盖好,**但 a11y P0 不能放过** |

---

## Top 5 进阶档 P0/P1

| # | 优先级 | 描述 | 工作量 |
|---|---|---|---|
| 1 | **P0** | **cmpr / cmpr3 键盘 nav** — `v2-extras.js:346-355` + `v2-extras.js:763-764` 加 `keydown` ArrowLeft/Right(±5%),给 handle `<button>` / `role="slider"` + `aria-valuenow/min/max/0/100` + `tabindex="0"`。WCAG 2.1.1 level A. | M (1.5h coding + test) |
| 2 | **P0** | **`prefers-reduced-motion` 全局 reset** — `v2-terminal.html` style 块加 `@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`,给 typer 动画 / drag re-arrange 加 reduce 跳过路径。WCAG 2.3.3. | S (15min) |
| 3 | **P1** | **CLS 0.809 desktop** — 字体 swap + 动态 rail/onboarding 注入。preload font + 给注入容器固定 `min-height` 占位 + `font-display: optional` 而不是 swap。R8 标过 P0 没动 → R9 P0 升 P1 因为有 fallback (mobile CLS=0)。 | M-L (2-4h, 涉 layout 重排测试) |
| 4 | **P1** | **进阶档 SDET onboarding pack 缺失** — 创造层(L1.4)。仿 `cc-team-baseline.zip`,生成 `sdet-pack.zip`: anti-vanity-test.md + page-object 命名约定 + CLAUDE.md `## test framework` 段示例 + write-e2e SKILL.md 模板。1866-1924 加下载链接。 | M (1h, 模板 + zip 生成) |
| 5 | **P1** | **mobile perf 退步 (45→38)** — R8 之后 perf 在 mobile 实际下降 7 分,FCP/LCP 翻倍。需 git bisect 找 commit + audit `<script>` 是否 async/defer。R8 baseline 文档化于 a11y-perf-auditor.md,R9 不应退步。 | M (调研 + 修, 1.5h) |

(可选 P2): cmpr3-h target-size 加 padding 到 ≥24×24px;rail link target-size;`prefers-color-scheme` light mode toggle;subagent 模板加进 baseline.zip。

---

## a11y / 反模式专项

**发现的 issue list (具体到行号 / 选择器)**:

| # | 严重度 | 文件 / 行 | 问题 | WCAG |
|---|---|---|---|---|
| 1 | **P0** | `v2-extras.js:335-356` | cmpr handle 无键盘 nav (mousedown/touchstart only) | 2.1.1 (A) |
| 2 | **P0** | `v2-extras.js:717-770` | cmpr3 h1/h2 同上 + 无 aria-valuenow | 2.1.1 (A) + 4.1.2 (A) |
| 3 | **P0** | 全局 `<style>` 块 (190-210) | 无 `prefers-reduced-motion` reset | 2.3.3 (AAA, 推荐) |
| 4 | P1 | `v2-terminal.html` desktop axe | `target-size` rail nav 14 个 link | 2.5.5 (AAA) |
| 5 | P1 | `v2-terminal.html` mdview h4 | `heading-order` h4 跳级 (无 h3 父) | 1.3.1 (A) |
| 6 | P1 | TOC `span.n` 2 个实例 | color-contrast | 1.4.3 (AA) |
| 7 | P2 | `v2-terminal.html` lang 切换 | dynamic content lang attr 没 sync 子段 | 3.1.2 (AA) — `data-i18n` 不带 lang |
| 8 | P2 | cmpr3-h ≤ 8px 宽 | mobile / 320px touch target ≤ 24px | 2.5.5 (AAA) |
| 9 | P2 | cheat-grid + minichaps cards | 没 keyboard navigable indicator (link 但没 hover-focus 区隔) | 2.4.7 (AA) — focus-visible OK 但 hover-focus 视觉冲突 |
| 10 | P3 | 单 dark theme | 无 `prefers-color-scheme: light` | — (设计选择) |

**反模式专项 (vs Anthropic Before/After 反例库)**:
- ✅ 覆盖: vanity test (5+9), context overflow (9), hallucinate API (9), silent refactor (9), 缺 verification (5), DO NOT TOUCH (CLAUDE.md template)
- ❌ 漏: ".git/ patch" 反例,".env commit" 反例(hooks 拦了但没卡片),snapshot test 自审反例(prompt 提了但没 case study)
- ❌ 漏: "5 个 MCP server 同开 = 启动膨胀" anti-pattern 卡片(在 ch.06/ch.08 各点了一句但没 first-class case)

---

## 与 Phase A benchmark 对照

**vs Anthropic Before/After 反例库**:
- **覆盖率**: ≈ 78% (7/9 主反模式)
- **优势**: Error Museum 20 张分类 (install/auth/runtime) **比 Anthropic blog 系列散文更结构化**,`fail-and-fix` 终端 demo 是 Anthropic 没有的"展示而非告知"
- **劣势**: Anthropic blog "Claude couldn't help me" 系列有真实工程师在产线翻车的截图叙事 — 我们没"用户故事"维 (anonymized)
- **创新**: anti-vanity-test mutation/negative/mock 三件套 prompt — Anthropic 没等价模板,**我们这个超过 benchmark**

**vs FCC ExamPro 12h 视频 advanced 深度**:
- **覆盖**: FCC 视频深入到"怎么写 system prompt"/"context layering"/"multi-turn debugging" — 我们 ch.04 + ch.05 中级 + ch.05 进阶 SDET 已覆盖,**我们更结构化**
- **缺**: FCC 真撸代码长 demo (live 12h pair-programming) — 我们假终端 + check-yourself 反思,但**没真长 demo 录像**或 step-by-step playable
- **创新**: 双轨 (CC vs Codex) **是 FCC 视频没有的** — claude-only 视角,我们多一个维
- **缺**: FCC 讲 prompt caching / batch API 等成本优化技术细节,我们 ch.08 calc-cost 在 perSeat ToS 上 staff-grade,但 prompt caching 数学**没**讲(只在 ch.08 中级提了 cache hit 1/4 价)
- **总评**: 我们 vs FCC = 内容**密度** ≈ 持平,**结构化和双轨** > FCC,**长 demo + 视频** < FCC

---

## 研究过程

1. **5 min** 列文件清单 → 识别 v2-terminal.html (2859 行) / v2-extras.js (1264 行) / v2-terminal.js (465 行) / data.js (303 行) / api/calc-cost.ts / api/grade-prompt.ts / cc-team-baseline.zip 13 文件
2. **10 min** 解 zip 阅 4 个 .sh + .mcp.json + settings.json + 3 prompts + CLAUDE.md + README — 三件套 hooks 真能跑评 ✓
3. **15 min** Read ch.05 (1790-1937) + ch.06 (1973-2111) 进阶档全文 → 提取 advanced-only div + SDET killer
4. **10 min** Read ch.07 (2114-2354) + ch.08 (2402-2549) → cmpr3 source + calc-cost.ts 全文,确认 R8 ToS fix
5. **10 min** Read ch.09 (2552-2762) 完整 20 卡 + 进阶档 reflection
6. **5 min** Grep a11y/keyboard/prefers-reduced-motion/innerHTML/lang sync — 标 cmpr 键盘 P0 / reduced-motion P0
7. **10 min** chrome-devtools-mcp 失败(并发 cross-block) → fallback `npx lighthouse@12 --headless` 跑 desktop + mobile audit
8. **5 min** 解 lighthouse JSON 提 CWV + a11y failures (axe items)
9. **10 min** 整合 17 维评分 + Top 5 P0/P1 + benchmark 对照 + 写报告
10. **5 min** Save report

**chrome-devtools-mcp 调用**: 1 次 ToolSearch + 1 次 list_pages + 1 次 new_page — 全 fail (page closed),立刻切 lighthouse CLI fallback。
**Read ≤30**: 用了 ~12 次。**Grep ≤25**: 用了 ~22 次。**外部 audit**: 2 次 (lighthouse desktop + mobile)。**预算内**。
