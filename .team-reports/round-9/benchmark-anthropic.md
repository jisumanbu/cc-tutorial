# Benchmark: Anthropic 官方 Claude Code 教学资源

**来源**:
- https://code.claude.com/docs/en/overview
- https://code.claude.com/docs/en/quickstart
- https://code.claude.com/docs/en/common-workflows
- https://code.claude.com/docs/en/best-practices
- https://code.claude.com/docs/llms.txt (130+ 页 IA 索引)
- https://github.com/anthropics/claude-code (122k stars / 20k forks)
- https://github.com/anthropics/claude-cookbooks (42.5k stars,API recipes 为主,Claude Code coverage 较弱)

**时间**: 2026-05-09

## 17 子维评分

| 维度 | 分 | 证据 |
|---|---|---|
| L1.1 Diataxis | 4/5 | llms.txt 共 130+ 页,52% How-to / 19% Reference / 15% Explanation / 4% Tutorial。四象限齐全,但 Tutorial 仅 5 页(quickstart + 各 surface 的 quickstart),tutorial 比例偏低 → 不是 5。 |
| L1.2 认知负荷 | 3/5 | overview 单页就引入 6 surface × 9 use cases × 3 install method,新概念 ≥10。quickstart 较克制(8 步),但 best-practices 单页就塞了 plan/CLAUDE.md/permissions/skills/subagents/hooks/MCP/plugins/parallel sessions。 |
| L1.3 渐进披露 ZPD | 3/5 | overview→quickstart→common-workflows→best-practices 线性纵深可识别,但**没有显式的初/中/高分档**,新手 best-practices 上来就会被 fan-out / writer-reviewer pattern 淹没。 |
| L1.4 Bloom 6 阶 | 3/5 | quickstart 覆盖记忆/理解/应用(step 4-8 让用户实操);best-practices 命中分析(failure patterns)和评估(develop your intuition);**创造层缺失**(没有"自己设计 hook/skill"的 capstone)。 |
| L1.5 范例-练习比 | 2/5 | 几乎全是范例,没有让用户做的练习题。quickstart "try one of these commands" 是引导而非检验。 |
| L1.6 检索+反思 | 2/5 | 文末 Next steps 卡片引导继续阅读但没有 self-check / "what did you learn" 反思 prompt。"Develop your intuition" 段是反思倡议但无结构化练习。 |
| L2.7 时效准确 | 5/5 | 实地核 install 命令 `curl -fsSL https://claude.ai/install.sh \| bash` 与 Homebrew `claude-code@latest` 双 channel 是 2026 写法;npm 标 deprecated 一致;CLI flag `claude --teleport` / `claude --from-pr <number>` / `claude --worktree` 都是 2026 现行。`/powerup` /  `/btw` / `/rewind` / Routines / Channels 全部 2026 新功能,llms.txt 含 Week 13-19 (2026) release notes。 |
| L2.8 概念-范例-反例 | 5/5 | best-practices 用大量 "Before / After" 双列对照表(verification、specific context),并显式列 5 个 "common failure patterns"(kitchen sink / over-correcting / over-specified CLAUDE.md / trust-then-verify gap / infinite exploration)。这是最强项。 |
| L2.9 心智模型一致 | 5/5 | "context window 是核心约束"贯穿所有 best-practice,从 /clear 到 subagents 到 worktrees 都回到同一根因。"agentic loop / explore-plan-code-commit"是反复引用的脊椎概念。 |
| L2.10 信息密度 | 4/5 | best-practices 几乎无 redundancy,每段都有可操作信号;但单页过长(~6k 词)对手机阅读 Mayer coherence 偏负向。 |
| L2.11 跨章节链接 | 5/5 | 几乎每段都有 inline 链接到相关页(memory / hooks / skills / sub-agents / sandboxing 等),底部 CardGroup 4 个 next-step;"Related resources" 段独立列出。链接密度极高。 |
| L3.12 入口分流 | 4/5 | overview 顶部 6-tab Tabs 组件让用户按 surface(Terminal/VS Code/Desktop/Web/JetBrains/Mobile)分流,3-30s 可达起点。但**没有按 user level 分流**(新手 vs 有经验)。 |
| L3.13 导航+搜索+路径 | 4/5 | llms.txt 显式提供 LLM-friendly 索引(罕见且优秀);左侧导航有 9 大 silo;面包屑 + breadcrumb 路径感清晰。但搜索没有按 difficulty filter。 |
| L3.14 互动深度 | 3/5 | 文档站本身只读;但有 `/powerup` "interactive lessons with animated demos" 命令可在终端跑动画课程,以及 [Claude in Chrome] 实地 UI 验证。文档外有交互,文档内 NA。 |
| L3.15 进度可视化 | NA | 文档站不追踪进度。 |
| L3.16 多语言一致 | NA | 主要 EN,只有 `/en/` 路径,没看到 zh/ja 等。对英文母语用户 5,对其他用户偏弱。 |
| L3.17 a11y/mobile/perf | 4/5 | Mintlify 框架,语义化 HTML、MD/AccordionGroup/Steps/Tabs 组件均带 ARIA;文档高亮代码块支持复制;Mobile 响应式 OK。未实测 Lighthouse,没法确认 a11y 满分。 |
| **总分** | **56/75**(15 维有效,排除 NA 2 项) | 折算到 85 分制约 **63/85** |

## Top 5 Best Practices(我们应该借鉴)

1. **Before/After 对照表 + Failure Pattern 反例库** — best-practices 页面用 4 列对照表把 vague vs specific prompt 横向并排,并集中列 5 个 "common failure patterns"。**cc-tutorial 借鉴**:在每章"踩坑 box"统一用 Before/After 对照,并在第 9 章新增"5 大反模式"专章(目前反例零散在各章 trap-tip)。
2. **llms.txt 显式 LLM-friendly 索引** — 顶部 banner 主动指向 https://code.claude.com/docs/llms.txt,所有 130+ 页 LLM 可一次拉到索引。**cc-tutorial 借鉴**:在 `/public/llms.txt` 和 `/public/llms-full.txt` 暴露站点全索引(章节 × 双轨 × 难度),让 AI agent 可消费教程内容,SEO + agent-discoverability 双赢。
3. **Surface-based 入口分流(6-tab)** — overview 用 Tabs 组件让用户按"我在哪用"(Terminal/VS Code/Desktop/Web/JetBrains/Mobile)分流,3 秒内拿到对应安装命令。**cc-tutorial 借鉴**:首页除了双轨(CC/Codex)分流,可加一组"我的目标 → 章节"卡片(快速上手 / 想做插件 / 想做团队 / 想做评估),减少新手在 9 章中迷路。
4. **统一心智模型 = "context window 是约束"** — 全部 best-practice(plan mode / /clear / subagents / worktrees / CLAUDE.md 精简)都被反复绑回同一根因。**cc-tutorial 借鉴**:为 cc-tutorial 选 1-2 个统一心智锚(如"agent loop = 探索→计划→执行→验证"+"context 是稀缺资源"),在每章引言用 1 句话回扣,避免概念散乱。
5. **Tip / Note / Warning / Callout 分级语义** — 每段 best-practice 都有 1 句话斜体 `<Tip>` 摘要总结("Include tests so Claude can check itself. This is the single highest-leverage thing you can do."),让用户扫读即可获得 takeaway。**cc-tutorial 借鉴**:统一 Callout 组件 4 级(Tip/Note/Warning/Pitfall),要求每个二级标题下必有 1 个 1 句话 Tip 摘要,扫读友好度大幅提升。

## Anti-patterns(我们应该规避)

1. **Tutorial 比例严重不足(4%)** — 130+ 页只有 5 个 Tutorial,大部分是 reference + how-to。新手很难找到"从 0 完成一个完整 task"的端到端体验,只有零散的 step list。cc-tutorial 不要犯同样问题:即使做 reference 章,也要保留每章一个完整 capstone 任务。
2. **best-practices 单页过长(~6k 词,~30 分钟阅读)** — Mayer coherence/segmenting 原则会被破坏,初学者读到一半就放弃。cc-tutorial 应保持单页 ≤ 1500 词,长内容拆 sub-page。
3. **没有显式难度分档** — 整站没有 Beginner/Intermediate/Advanced 标签,fan-out / writer-reviewer / agent teams 跟新手 quickstart 同等暴露。cc-tutorial 已有 3 档难度,要继续坚持并强化视觉标记。
4. **没有 in-doc 互动 / sandbox** — 文档完全只读,所有 demo 都要切到终端复现。cc-tutorial 有 demo 组件可以做得更好。
5. **没有 self-check / 反思 prompts** — 检索+反思闭环缺失,知识不固化。

## Gap to cc-tutorial

对比 cc-tutorial(9 章双轨 × 3 档,Phase 8 已 a11y 97 / CLS 0 / SEO 100):

### 他们做得更好(我们应学过来)
1. **2026 时效精确度极高**:llms.txt 含 Week 13-19 (2026) release notes,CLI flag (`--teleport` / `--from-pr` / `--worktree`)、新 surface (Routines / Channels / Remote Control / `/powerup` / `/btw`)、新功能均当周更新。我们 cc-tutorial 应该建立"每月时效巡检"checklist。
2. **跨页链接密度极高**:几乎每段提到的概念都有 inline 链接,允许非线性钻取。cc-tutorial 章节内交叉链接较少,主要靠章末 next-step 卡片。
3. **统一心智模型反复回扣**:"context window 是核心约束"贯穿全栈。cc-tutorial 9 章双轨容易让用户感觉是 9 个独立小节,缺一个贯穿性 mental anchor。
4. **failure patterns 集中收纳**:反例独立成段,认知突出。cc-tutorial 反例散落各章 trap-tip。
5. **Surface-tab 分流**:用户按"我在哪用"3 秒到达起点。

### 我们做得更好
1. **显式难度分档(3 档)+ 双轨对照(CC vs Codex)**:Anthropic 官方完全没有 "我应该选哪个 / 它和 X 的区别"。
2. **完整 capstone 任务节奏**:9 章每章有完整 task,而不是零散的 prompt recipe。
3. **a11y/CLS/SEO 量化数据**(Phase 8: 97/0/100):官方 Mintlify 站没有显式 a11y commitment,我们的体验层已经量化跑分。
4. **Mobile 优先 UX 优化**:cc-tutorial Phase 8 专门做了 mobile;Anthropic 文档移动端可读性 OK 但未专门优化。

### 我们应该学过来(actionable)
1. **/public/llms.txt + /public/llms-full.txt** — 1 个文件,把 9 章双轨 × 3 档全索引平铺。Phase 9 落地。
2. **每章 1-句话 `<Tip>` takeaway** — 每个二级标题下一句斜体 Tip 摘要,扫读体验大幅提升。
3. **第 9 章新增 "5 大反模式" 专节** — 收纳目前散落的 trap-tip,并按 Before/After 对照排版。
4. **首页加"我的目标"分流卡片** — 在双轨 + 难度之上加一层"目标(快速上手 / 做插件 / 团队接入 / 评估)",对应跳到具体章节,3 秒分流。
5. **每章引言 1 句话回扣 mental anchor** — 选 "agent loop = 探索→计划→执行→验证" + "context 是稀缺资源"两条做主轴,每章引言重申一次。

## 研究过程

**Search query**:
- "Anthropic Claude Code official documentation 2026 site structure tutorial"
- "github anthropic-cookbook claude code examples 2026"

**WebFetch URL** (5 个):
1. https://code.claude.com/docs/en/overview (实际从 docs.claude.com 301 → code.claude.com)
2. https://code.claude.com/docs/en/quickstart
3. https://code.claude.com/docs/en/common-workflows
4. https://code.claude.com/docs/en/best-practices
5. https://code.claude.com/docs/llms.txt (130+ 页索引)
6. https://github.com/anthropics/claude-code (README)

**关键发现**:Anthropic 主域已从 docs.anthropic.com 迁移到 code.claude.com(2026 期间),所有旧 URL 301 重定向。

**没找到的 / 跳过的**:
- 没有深入 Agent SDK 27 页(scope 外,不属于教学资源核心)
- claude-cookbooks 主要是 Claude API recipe(Python notebooks),Claude Code 专题 coverage 弱,故未深入
- 没跑 Lighthouse 实测(WebFetch 无法跑),a11y/perf 分数为框架推断
- 没有验证多语言(主要 EN-only)

**预算用量**: WebSearch 2/10, WebFetch 5/8(含 1 次 redirect 重试)。
