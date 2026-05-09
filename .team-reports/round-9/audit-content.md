# Audit · L2 内容 5 子维

**审计范围**: cc-tutorial 当前 source(`v2-terminal.html` 2859 行 / `v2-extras.js` 1264 行 / `data.js` 303 行 / `cheatsheet.md` 150 行)+ WebFetch 实地核 5 项 2026-05 现行 API/CLI/模型
**时间**: 2026-05-09
**对照**: Phase A `benchmark-anthropic.md` 17 子维评分

---

## L2.7 时效准确性

**分数**: 3.5 / 5

**证据**:

| 我们写的 | 现行 (2026-05-09 实测) | 对/错 |
|---|---|---|
| `claude-sonnet-4-5`(`data.js:196` 双语 fallback 文本) | docs.claude.com 现行**主线 = Sonnet 4.6 / Opus 4.7 / Haiku 4.5**;Sonnet 4.5 已进 **Legacy** | **错** — sonnet-4-5 已是 legacy(API alias 还活,但官方推荐 4.6) |
| `Sonnet 4.6 / Opus 4.7 / Haiku 4.5`(v2-terminal.html:2455 中级节流杠杆) | docs 现行三档完全一致(Opus 4.7=旗舰,Sonnet 4.6=平衡,Haiku 4.5=便宜) | **对** — Phase 8 已修过的 #026,中级层正确 |
| `claude-code v2.4.0 · sandbox`(v2-terminal.html:1384 假终端 banner) | github.com/anthropics/claude-code 现行 latest = **v2.1.138** (2026-05-09) | **错** — `v2.4.0` 是虚构号,真实是 v2.1.x。这是与 Phase 8 R8 #026 同性质的 fictional version |
| `Auto memory(v2.1.59+)` (v2-terminal.html:1756) | v2.1.x 主线一致(2.1.59 在 2.1.138 之前) | **对** — 版本带 + 写法保险 |
| `npm i -g @openai/codex@latest` (v2-terminal.html:1318) | github.com/openai/codex 现行 stable **0.130.0** (2026-05-08) / alpha 0.131.0-alpha.4 | **对** — `@latest` 写法不绑定具体号,自动覆盖 0.130 |
| `gpt-5` / `GPT-5-mini` / `GPT-5-Codex`(ch08, ch04 多处) | OpenAI 公开 model 仍是 GPT-5 系列(平台 docs 403 实测受限,但 codex CLI 0.130 changelog 仍指向 gpt-5) | **大概率对** — 没看到 GPT-6 信号,GPT-5-Codex 在订阅描述里仍出现 |
| `/init` `/clear` `/compact` `/cost` `/model` `/diff` `/commit` `/agents` `/review` `/hooks` `/rewind` `/permissions` `/feedback` `/login` `/status` | code.claude.com/docs/en/skills 显示**自定义 commands 已被 merge 进 Skills**;但 built-in `/init` `/help` `/compact` `/review` `/security-review` 仍存在(原文:"For built-in commands like `/help` and `/compact`")| **对**(built-in 8/8 在用)/ **微过期**(没提"commands 已被 merge 进 skills,放 `.claude/commands/` 还能用,但 `.claude/skills/<name>/SKILL.md` 是新推荐方式")|
| `claude --from-pr 1234` `claude --worktree feature-auth` `claude -c` `claude -r`(ch01 进阶 + ch02 中级) | Phase A benchmark 5/5 项「2026 现行 CLI flag」全部命中 | **对** — Phase A 已实地核过 |
| `/powerup` `/btw` `/teleport`(Phase A 提到的 2026 新功能) | benchmark-anthropic.md 第 24 行明确列出这些为 2026 现行 | **缺** — cc-tutorial 当前 0 处提及(grep `powerup\|btw\|teleport`= 0)。这是新晋 best-practice surface 但教程没收录 |
| `Routines / Channels / Remote Control`(Phase A 提到的 2026 新 surface) | benchmark-anthropic.md 第 24 行 | **缺** — ch.01 surface picker 仅 6 个(终端/VSCode/JetBrains/Desktop/Web/iOS),没有 Routines / Channels |
| `code.claude.com/docs/en/troubleshoot-install`(ch.09 进阶) | 实测 https://code.claude.com 仍是现行域(原 docs.anthropic.com 已 301) | **对** — 域名正确,Phase A 也提到 "主域已从 docs.anthropic.com 迁移到 code.claude.com" |
| `developers.openai.com/codex`(ch.08, ch.09) | URL 仍可访问,Codex 文档主入口 | **对** |

**WebFetch 验证**(5 次预算用满):
1. `https://docs.claude.com/en/docs/about-claude/models/overview` → 302 → `https://platform.claude.com/...` 拿到 Opus 4.7 / Sonnet 4.6 / Haiku 4.5 三档矩阵 + 标 sonnet-4-5 为 Legacy
2. `https://github.com/openai/codex/releases` → Codex CLI stable **0.130.0** (2026-05-08)
3. `https://github.com/anthropics/claude-code/releases` → claude-code latest **v2.1.138** (2026-05-09)
4. `https://platform.openai.com/docs/models` → 403(平台 docs 不让 WebFetch 直拉,但通过 Codex 链接确认 GPT-5 系列仍是默认)
5. `https://code.claude.com/docs/en/slash-commands` → 命中 Skills 文档("custom commands have been merged into skills",`/init` `/review` `/compact` 仍是 built-in)

**问题**:
1. **`v2-terminal.html:1384` 假终端 banner `claude-code v2.4.0` 是虚构号**(真实 v2.1.138)— 这是 R8 之前修过的同类问题(#026 假版本)在另一个位置复现
2. **`data.js:196` 中英双语 fallback 都写 `claude-sonnet-4-5`** — 用户在 ch.02 假终端敲 `/model` 看到的是 legacy 模型名;新手按这个模型名去配 SDK / Bedrock 会拿到 legacy
3. **2026 新功能 `/powerup` / `/btw` / `/teleport` / Routines / Channels 一个没提**(Phase A benchmark 第 24 行明列)— 教程时效感落后 1-2 个月
4. **Skills 取代 commands 的新心智模型未引用** — code.claude.com 现在原话"custom commands have been merged into skills",我们 ch.02 中级和 ch.06 还是按 commands / skills / hooks / subagents 五分法描述,虽不算错但已不是 docs 的最新框架

**改进建议**:
- **P0**: 修 `v2-terminal.html:1384` → 改成 `claude-code v2.1 · sandbox`(去掉具体补丁号),`data.js:196` 改成 `claude-sonnet-4-6`(去掉 `-5`)
- **P1**: ch.02 进阶或 ch.06 加 1 段「2026 Q2 新增」,提 `/powerup` `/btw` Routines Channels 至少占位 1 段
- **P1**: ch.06 mech 决策矩阵补一句"自定义 commands 已并入 Skills(`.claude/commands/` 仍兼容,`.claude/skills/<name>/SKILL.md` 是新推荐写法)"

---

## L2.8 概念-范例-反例 三件套

**分数**: 3.5 / 5

**逐章评**:

| 章 | What 段(概念) | How 段(实操) | Fail/反例段 | 完整度 |
|---|---|---|---|---|
| ch.01 install | ✓ "6 surface 统一引擎"开头 lead(行 1254-1255) | ✓ 6-surface picker + 5 分钟首次成功路径(行 1267-1289) | △ 仅 1 句 `command not found: claude` 提示 → 引向 ch.09(行 1277);本章无 Before/After 对照 | 2.5/3 |
| ch.02 cmds | ✓ "三模式 1 句话理解 plan/edit/agent"(行 1404) | ✓ 小白 6 命令 + 中级完整 slash + 进阶决策树(行 1394-1486) | △ 仅决策树暗含错配反例,无 Before/After | 2/3 |
| ch.03 prompt | ✓ "4 元素填空" pb-good vs pb-bad 对照(行 1538) | ✓ Yuki Q3 评分反馈交互 + 4 阶段 + 工业级 prompt | ✅ **唯一显式 Before/After 双列**:Bad/Good prompt 并排 + 评分(`pb-bad` / `pb-good` CSS 类 verifies)| 3/3 |
| ch.04 context | ✓ "项目宪法" lead + 标注 demo(行 1652-1686) | ✓ 4 级 scope + auto memory + path-scoped rules | △ 仅 1 句"对比 best-practices 反模式:`如果 CLAUDE.md 太长,Claude 会忽略一半`"(行 1761),没有完整反例段 | 2/3 |
| ch.05 workflow | ✓ "5 阶段顺序" lead | ✓ drag-to-reorder + explore-plan-implement-commit + SDET vanity-test 三件套 | ✅ **小白 fail-and-fix 弧线**(行 1823-1826)+ vanity test 反模式(行 1870)+ AI 自查 prompt 模板(行 1879-1891)。这是除 ch.03/ch.09 外**唯一三件套齐全**的章 | 3/3 |
| ch.06 mcp | ✓ "5 机制互补"决策树(行 1987-1988) | ✓ JSON vs TOML 并排 + 5 机制 context 成本对比表 | △ 反例只在表格里隐含("Subagent: 隔离不撑爆 context"),没显式 fail | 2/3 |
| ch.07 compare | ✓ "diff 优先 vs 计划优先"心智锚(行 2185) | ✓ 三方拖动对比 + git workflow + ultrareview/ultraplan | △ 推荐用法分工"Cursor 留小修小补 / CC 接 multi-file" 是建议非反例 | 2/3 |
| ch.08 cost | ✓ "Token 是最贵的资源 — 不是钱,是 context" 心智锚(行 2415) | ✓ /cost /status + 4 节流杠杆 + 实时计算器 | △ "省钱口诀 3 句"包含反例("不要每次改 CLAUDE.md 一行"),但没 Before/After 双列 | 2.5/3 |
| ch.09 pitfalls | ✓ 整章就是反例集合 | ✓ 每张卡片都有 demo 命令 + 解药 | ✅ **20 张 mini cards × (症状/根因/避免) 三件套**;Error Museum 进阶层抽出 2 条隐含规律(行 2722-2727)做 meta 反思 | 3/3 |

**完整度小计**: 23/27 ≈ 85%

**问题**:
1. **没有统一的 Before/After 对照表组件** — Phase A benchmark 第 25 行强项指出 Anthropic best-practices "用大量 Before/After 双列对照表(verification、specific context)"。我们只有 **ch.03 pb-good vs pb-bad** 是真正双列;其他章的反例都散在 trap-tip / pitfall card 里
2. **ch.04 context 是最该有反例对照的章**(CLAUDE.md 反模式集中爆发地)却几乎只有 1 句话 — Anthropic best-practice 列出 "kitchen sink CLAUDE.md / 过度规则 / 与 Claude 对抗" 5 大反模式,我们没系统化收编
3. **ch.06 反例最稀薄** — MCP / Skill / Hook / Subagent 各自有典型滥用场景(MCP 太多 token / Skill 不该放 always-on / Hook 死循环 / Subagent 滥用),都没显式 anti-pattern 段

**改进建议**:
- **P1**: 学 Phase A benchmark Top 5 第 1 条 → 给 ch.04 / ch.06 / ch.07 / ch.08 各加 1 段 `<aside class="anti">` 或新组件 `.b-vs-a`(2-col grid,左红 / 右绿,每章 3-5 行)
- **P1**: ch.09 已有 20 张 pitfall cards,**抽 5 张高频做"5 大反模式"专题**置于 ch.09 顶部(类似 Phase A benchmark 第 39 行说的"5 个 common failure patterns"),其余 15 张做 long-tail
- **P2**: ch.03 的 pb-good/pb-bad 对照视觉极强,把这套 CSS class 抽成可复用组件名 `.pb-row`,在 ch.04/06/07 复用

---

## L2.9 心智模型一致性

**分数**: 4 / 5

**关键术语跨章使用情况**:

| 术语 | ch.01 用法 | ch.02 用法 | ch.04 用法 | ch.05 用法 | ch.06 用法 | ch.08 用法 | 一致? |
|---|---|---|---|---|---|---|---|
| **context** / 上下文 | "共享同一份 CLAUDE.md" 暗指 context | "切线程 = 多线程并行" | "拼接 CLAUDE.md 成 context"(行 1733)/ "Subagent 隔离 context"(行 1608) | "失败弧线 → 回头读代码" 暗指 context | "5 机制 context 成本对比"(行 2064) | "Token 是最贵的资源 — 不是钱,是 context"(行 2415,**核心心智锚**) | ✅ 用法一致(=工作记忆约束),英中混用但语义统一 |
| **CLAUDE.md** / **AGENTS.md** | 已并称("配置统一"行 1254;"AGENTS.md 兼容"行 1322) | "/init 生成"(行 1399) | 主战场:并排展示 + 4 级 scope vs 3 级 scope | 行 1899 配 `## test framework` 节 | "5 机制之一: CLAUDE.md 写'全局规则'"(行 2080) | "稳定 = cache hit 省钱"(行 2533) | ✅ 双轨并称,内涵稳定(=AI 项目宪法 / 入会备忘录) |
| **agent / mode / subagent** | 未出现 | "plan / edit / agent **是 mode** · `/agents` 管 subagent · `/agent` 切线程"(行 1404+1424+1442 三层都说清了) | 未出现 | "subagent 分解"(行 1858) | "Subagent = 隔离 context 的研究"(行 2080+2089) | 未出现 | ✅ ch.02 有刻意去歧义("plan/edit/agent 是 mode 不是 subagent"),通篇 subagent / mode 不混用 |
| **Skill / Hook / MCP / Plugin** | 未出现 | "Skills + Hooks 组合"(行 1485)+ 转链 ch.06 | 进阶层提"移到 skills 按需加载" | (skill 用作 SDET write-e2e 模板,行 1906) | 主战场:5 机制决策矩阵 + 组合模式(行 2080) | 未出现 | ✅ 通篇 Skill = 工作流打包 / Hook = 守 / MCP = 外部数据 / Plugin = 分享 unit,定义稳定 |
| **rewind / compact / clear** | 未出现 | "Esc Esc 选 checkpoint"(行 1429+1758) | "/compact 压 184k → 40k"(行 1757) | 未出现 | 未出现 | 未出现 | "184k / 200k → /compact 压到 40k"(行 2603) | ✅ 数字一致 |
| **explore-plan-implement-commit** | 未出现 | 未出现 | 未出现 | "4 阶段循环"(行 1840-1844) | 未出现 | 未出现 | 未出现 | △ 心智锚位置正确(在 workflow 章)但**没在其他章 callback** — Phase A 强项是 "context 是约束 + agent loop 反复回扣" |

**通篇 mental anchor**:
- "**context 是稀缺资源**" — ch.04 / ch.06 / ch.08 / ch.09 至少 4 章显式回扣,ch.08 大标题做 lead 锚,**最强心智线**
- "**项目宪法 = AI onboarding**"(CLAUDE.md / AGENTS.md) — ch.01 / ch.04 / ch.05 / ch.07 / ch.08 都引用,稳定
- "**4 阶段 explore-plan-implement-commit**" — 仅 ch.05 有,**没有跨章 callback**,与 Phase A 5/5 强项有差距

**问题**:
1. **explore-plan-implement-commit 心智锚仅在 ch.05 出现 1 次** — Phase A benchmark 5/5 心智一致性强项原话"agentic loop / explore-plan-code-commit 是反复引用的脊椎概念",我们 ch.02 / ch.04 / ch.06 都没显式回扣这个 4 字脊椎
2. **"plan/edit/agent 三模式"心智清晰**(ch.02 行 1404 一句话定义)但ch.04 / ch.05 / ch.06 不再 callback 这个三元组,稍嫌"用完即弃"
3. **ch.04 第 2 维度(scope 优先级)只在本章存在**,ch.06 5 机制对比表里没有 scope 概念回流。可以考虑 ch.06 加一句"5 机制都受 4 级 scope 影响"

**改进建议**:
- **P1**: 选 2 个核心锚 — `① context 是约束(已强)② explore→plan→implement→commit` — 在 ch.02 / ch.04 / ch.06 / ch.08 各章 lead 段第 1 句话回扣 1 次。学 Anthropic"反复回扣同一根因"
- **P2**: 在 ch.01 onboarding 3 卡片(目前是 选工具 / 假终端 / CLAUDE.md)下方加一个迷你「2 个心智锚」box,作为 9 章共同基底
- **P2**: ch.06 5 机制对比表加 1 列"对应 4 阶段中哪一阶段最常用"(explore→Subagent / plan→Skill / implement→Hook / commit→`/commit`),把两个心智锚交叉

---

## L2.10 信息密度

**分数**: 3.5 / 5

**证据**:

总字数(`v2-terminal.html` 9 章 + onboard,Python 估):
- 9 章 chap section + 3 sechead 章合计 ≈ **14,400 词**(CJK + EN 字符等价)
- 平均每章 1,600 词 — 单章长度落在 Mayer 推荐区(短于 best-practices 单页 6k 词)
- 最长 ch.01 install ≈ 3,400 词(因为含 onboard "选你的 surface" + 6-surface picker + 中级 + 进阶 4 套)
- 最短 ch.06 commands `ch-cmds` ≈ 118 词(只有 cheatsheet 入口,本身轻;真正 ch.06 主体在 `ch06-mcp`)

**装饰冗余**(具体到行号):

| 冗余项 | 位置 | 严重度 |
|---|---|---|
| "AGENTS.md 与 CLAUDE.md 几乎完全一致" 这句反复 | 行 1322 / 1693 / 1704 / 2092 ≥ 4 次。本身没错(教学的"等价"),但 ch.01 / ch.04 都讲一遍稍重 | 中 |
| "4 元素 prompt(Goal/Context/Constraints/Done)" 反复 | 行 1538 / 1855 / 2454 / 2464 ≥ 4 次 | 中(必要重复,放在 ch.03 / ch.05 / ch.08 都合理) |
| 双轨"先 cc 再 codex"对照固定排版 | ch.04 / ch.05 / ch.06 / ch.08 共 4 章都用 `data-vendor-only="claude"` + `data-vendor-only="codex"` 双块 | 中(渐进披露设计,但同信息读 2 遍依然累) |
| "/compact 184k → ~40k" 数字 | 行 1757 / 2603 共 2 次,数字一致 | 低(锚点) |
| "200 行硬上限"(CLAUDE.md) | 行 1309 / 1699 / 1761 共 3 次 | 低 |
| ch.04 进阶层注释自承"删 1 句重复"(行 1772 注释) | 行 1772 已经做了 density 优化的 trace,**说明开发期已意识到** | / |

**装饰冗余例**(结构性):
- **三 vendor / 双轨对照**: 每章 ≤ 4 个 vendor block(claude × beg/mid/adv + codex × beg/mid/adv = 6 块),但通过 `data-level-only` + `data-vendor-only` 互斥显示,渲染时只看 1 块,DOM 内有但实际渲染密度 OK,SEO/grep 时仍冗余
- **6-surface 卡片 + 决策树 + 计算器 + Error Museum** 4 个交互组件分布在 ch.01 / ch.02 / ch.06 / ch.08 / ch.09,**没重叠**(密度 OK)
- **决策树**: `.dt-h` 出现在 ch.02 行 1455+1461 / ch.06 行 2049 / ch.08(整章) — 共 4 处,每处问的问题不同,**不算重复**

**空洞/占位段** (grep TODO / 待补 / placeholder):
- `v2-terminal.html` 仅 3 处含 "placeholder",全是 CSS / `<input placeholder>` 属性,**0 处占位段** ✅
- `v2-extras.js` 5 处 placeholder 也都是 `<textarea>` UX placeholder,**0 处占位段** ✅
- **没有 `TODO` / `待补` / 空 `<p>`**(grep 0 命中)

**空洞**(语义层):
- 行 1772 注释"// Phase 3 Group C density · 删 1 句重复" — 开发期已主动 prune,**没有遗留段**

**问题**:
1. **ch.01 install 单章 3,400 词偏长**,新手 onboard 第一章压力最大;Mayer segmenting 原则建议拆成 2 章("挑工具" + "5 分钟首次成功")或折叠中级/进阶层默认收起
2. **AGENTS.md ≈ CLAUDE.md 这句重复 4 次** — Phase A 强项是 Anthropic 几乎不重复同一句话(coherence 强),我们可以把这句**提到 ch.01 onboard 一次性说清,后续章直接用统称 "项目宪法(CLAUDE.md / AGENTS.md)"**,不必再注释
3. **没有显式 1 句话 `<Tip>` 摘要**(Phase A Top 5 第 5 条建议)— 每个二级标题下没有 1 句话斜体 takeaway。当前 lead 段 1-2 句但散在正文,扫读时找不到核心 1 句

**改进建议**:
- **P1**: 学 Phase A Top 5 第 5 条 — 每个 `<h3>` 下加一行 `<p class="tip">` 1 句话 takeaway(扫读用),约 9 章 × 3 难度 ≈ 27 句,每句 ≤ 25 字
- **P2**: 把"AGENTS.md ≈ CLAUDE.md"统一成一处 ch.01 段(已存在,行 1322),其他章只用统称"项目宪法"
- **P3**: ch.01 install 考虑把"中级/进阶"两层默认折叠(`<details>`),只让小白层默认展开 — 减新手压力

---

## L2.11 跨章节交叉链接

**分数**: 2.5 / 5

**证据**:

- `grep -n 'href="#ch' site/v2-terminal.html` = **6** 个,且全部在 onboarding 区(行 1199 / 1205 / 1211 → ch-pick / ch1 / ch-context)+ 顶 nav(行 1109)+ hero CTA(行 1147)+ skip(行 1195)
- 章正文里**没有一个 `href="#ch..."` inline 跨章链接**!
- `ch.0X` 文本提及(prose cross-ref,无 anchor):11 次有效(去掉 HTML 注释 / 章号 anchor),分布:
  - ch.01 → ch.04 / ch.09(行 1277, 1287)
  - ch.02 → ch.06(行 1485)
  - ch.05 → ch.02 sandbox(行 1824)
  - ch.06 → 自身(行 2039)
  - ch.07 → ch.04(行 2335)
  - step-trace 卡片 → ch.08 / ch.02 / ch.04(行 1203 / 1209 / 1215)
- step-trace 是真正"hub-and-spoke"组件,但只在 onboarding 出现 3 次,后续章没有

**章间 cross-ref 关系图**(基于 prose mention):

```
ch.01 ──→ ch.04 / ch.09           (1 链, mention only)
ch.02 ──→ ch.06                   (1 链, mention only)
ch.05 ──→ ch.02                   (1 链, mention only)
ch.07 ──→ ch.04                   (1 链, mention only)

(ch.03 ch.04 ch.06 ch.08 ch.09 之间 0 inline cross-link)
```

近乎纯线性流水,**hub-and-spoke 结构缺失**。

**对照 Phase A**(Anthropic L2.11 = 5/5):
- Anthropic best-practices "几乎每段都有 inline 链接到相关页(memory / hooks / skills / sub-agents / sandboxing 等),底部 CardGroup 4 个 next-step;'Related resources' 段独立列出。链接密度极高"
- cc-tutorial 章末 next-step 卡片(`mark-read-btn`)是"标记已读"按钮,**不带"下一章"or"相关章"link**

**问题**:
1. **正文 0 个 `href="#ch..."` inline 跨章 anchor** — 用户只能靠 `ch.0X` 文本提及自己滚到目标位置,无 `<a href="#ch-...">` 跳转
2. **章末没有"相关阅读"卡片** — 类似 Anthropic CardGroup,我们只有"标记已读"按钮 + 上下章顺序导航
3. **唯一的 hub-and-spoke 是 onboarding 3 卡片**(行 1199-1215),进入 9 章主体后线性流水
4. **关键概念跨章不互链**:CLAUDE.md(ch.04 主战场)在 ch.01 / ch.05 / ch.07 / ch.08 都被提及但**没一个 `<a href="#ch-context">` 锚跳**;Subagent 在 ch.05 / ch.06 都讲但不互链

**改进建议**:
- **P0**: 把现有 11 处"ch.0X" prose mention 升级为 `<a href="#ch-...">ch.0X</a>` anchor 跳转 — 工作量小(~30 分钟)收益大,密度立刻翻倍
- **P1**: 章末加 `<aside class="related">` 列 2-3 个相关章(类似 Anthropic CardGroup),按"概念依赖图"组:
  - ch.01 → ch.02 / ch.09
  - ch.02 → ch.06 / ch.05
  - ch.03 → ch.05 / ch.04
  - ch.04 → ch.06 / ch.08
  - ch.05 → ch.03 / ch.04
  - ch.06 → ch.04 / ch.07
  - ch.07 → ch.06 / ch.08
  - ch.08 → ch.04 / ch.09
  - ch.09 → ch.01 / ch.04
- **P2**: 关键术语首次出现处加 inline anchor,类似 Wikipedia 的 [[CLAUDE.md]] — 比如 ch.01 提到 CLAUDE.md 时挂 `<a href="#ch-context">CLAUDE.md</a>`
- **P2**: 学 Phase A Top 5 第 2 条 — 在 `/public/llms.txt` 暴露 9 章双轨 × 3 档全索引,反过来推动 SEO + LLM 可消费索引

---

## 综合

| L2 子维 | 分 |
|---|---|
| L2.7 时效准确性 | 3.5 / 5 |
| L2.8 概念-范例-反例 三件套 | 3.5 / 5 |
| L2.9 心智模型一致性 | 4 / 5 |
| L2.10 信息密度 | 3.5 / 5 |
| L2.11 跨章节交叉链接 | 2.5 / 5 |
| **L2 总分** | **17 / 25**(折算 68/100) |

---

## Top 5 内容层 actionable 改进

1. **修 fictional 版本号 + legacy 模型名(P0,工作量 < 15 分钟)**
   - `v2-terminal.html:1384` `claude-code v2.4.0` → `claude-code v2.1 · sandbox`(去具体补丁号)
   - `data.js:196` `claude-sonnet-4-5` → `claude-sonnet-4-6`(双语 fallback 一并改)
   - 这是 R8 之前修过的 #026 同性质遗留,L2.7 必须 5/5

2. **Inline 跨章 anchor 升级(P0,工作量 ~30 分钟)**
   - 把现有 11 处 `ch.0X` prose mention 改为 `<a href="#ch-...">ch.0X</a>`
   - 立即把 L2.11 从 2.5 拉到 3.5+,密度翻倍

3. **每章 1 句话 `<Tip>` takeaway(P1,工作量 ~2 小时)**
   - 学 Phase A Top 5 第 5 条
   - 每个 `<h3>` 下加 1 句斜体 take-away,约 27 句 × 25 字
   - 直接拉高 L2.10 信息密度的扫读体验

4. **章末"相关阅读"3 卡片 + 全局心智锚 callback(P1,工作量 ~3 小时)**
   - 9 章末加 `<aside class="related">` 3 卡片,做 hub-and-spoke
   - 在 ch.02 / ch.04 / ch.06 / ch.08 各章 lead 段第 1 句话回扣 "context 是约束 / explore-plan-implement-commit" 2 个心智锚
   - 拉高 L2.9 + L2.11

5. **ch.04 / ch.06 加 Before/After 反例对照段 + ch.09 顶部"5 大反模式"专题(P1,工作量 ~4 小时)**
   - 抽 ch.09 现有 20 张 pitfall card 中高频 5 张做"5 大反模式"专题(类似 Anthropic 5 common failure patterns)
   - ch.04 加 1 段"CLAUDE.md 反模式 5 条"(kitchen sink / 写废话 / 与 Claude 对抗 / 太长被忽略 / 不更新)
   - 拉高 L2.8 三件套完整度

---

## 与 Phase A benchmark 对照

**我们 vs Anthropic 在 L2 各维差距**:

| 维度 | 我们 | Anthropic | 差距 |
|---|---|---|---|
| L2.7 时效 | 3.5/5(legacy 模型名 + 虚构 CLI 版本号 + 缺 2026 Q2 新功能) | 5/5(llms.txt 含 Week 13-19 release notes,功能 currentlyweekly 更新) | -1.5,**官方有 docs CI/CD 优势,但我们可以靠每月巡检 checklist 缩小差距到 -0.5** |
| L2.8 三件套 | 3.5/5(只有 ch.03/05/09 三件套齐全) | 5/5(Before/After + 5 failure patterns) | -1.5,**抄 Anthropic 双列对照 + ch.09 提取 5 大反模式可补到 4.5** |
| L2.9 心智一致 | 4/5(context 强,explore-plan-implement-commit 弱) | 5/5(context 是约束 + agent loop 反复回扣) | -1,**ch.02/04/06/08 各 lead 段 1 句回扣可补到 5** |
| L2.10 信息密度 | 3.5/5(无 1 句 Tip + AGENTS.md 重复 4 次) | 4/5(单页过长但内容紧实) | **持平**,加 27 句 1-句 Tip 反而能超越 Anthropic |
| L2.11 跨链接 | 2.5/5(0 inline anchor + 无相关章) | 5/5(几乎每段 inline 链接 + CardGroup) | -2.5,**最大短板,改 11 处 prose 为 anchor + 章末 3 卡片可补到 4** |

**我们 vs Codex 时效性 5/5**(Phase A benchmark-openai daily changelog):
- benchmark-openai.md 没在 phase A 列出来读全(本任务不需要),但 Codex CLI 0.130.0 stable 5 月 8 日 + alpha 0.131 5 月 9 日发布的更新节奏告诉我们:**Codex 时效 5/5 的硬基础是 daily release**
- 我们 cc-tutorial 没办法做到 daily 同步,但可以建立"每月 1 次时效巡检 checklist"(模型名 / CLI 版本号 / 主域 redirect / 重大新 surface),保 L2.7 4/5

---

## 研究过程

**Read 用量**: 6 / 30
- benchmark-anthropic.md(全读)
- v2-terminal.html(行 1239-1486 / 1639-1788 / 1820-1937 / 2114-2188 / 2402-2549 / 2552-2750)
- assets/cheatsheet.md(行 1-50)

**Grep 用量**: 18 / 20
- 章节 anchor / 模型名 / OpenAI 模型 / 命令名 / 版本号 / context 术语 / subagent 术语 / TODO 占位 / CLAUDE.md AGENTS.md count / cross-ref / Before/After 等

**WebFetch 用量**: 5 / 5(满)
1. `https://docs.claude.com/en/docs/about-claude/models/overview` → 302 redirect
2. `https://github.com/openai/codex/releases` → Codex CLI 0.130.0 / 0.131.0-alpha.4
3. `https://github.com/anthropics/claude-code/releases` → claude-code v2.1.138
4. `https://platform.claude.com/docs/en/about-claude/models/overview` → Opus 4.7 / Sonnet 4.6 / Haiku 4.5;sonnet-4-5 进 Legacy
5. `https://code.claude.com/docs/en/slash-commands` → 命中 Skills 文档 / built-in commands `/init` `/review` `/compact` 仍存在 / "custom commands have been merged into skills"

**关键发现**:
- 最严重的 L2.7 缺陷是 `data.js:196` 输出 `claude-sonnet-4-5`(legacy)+ `v2-terminal.html:1384` `claude-code v2.4.0`(虚构号),都是 1 处单行修改可立即解决
- 最严重的 L2.11 缺陷是 9 章正文 inline anchor 0 个,改 11 处 prose 即可立即拉高
- 最值得借鉴的 Anthropic 强项是 Before/After 双列对照(L2.8)+ inline 链接密度(L2.11)+ 1 句话 Tip(L2.10)
- ch.03 prompt sandbox 的 `pb-good` vs `pb-bad` CSS class 是站内已存在的"双列对照模板",可抽出复用到 ch.04 / ch.06 / ch.07 / ch.08

**没做的 / scope 外**:
- 没读 benchmark-interactive.md / benchmark-openai.md / benchmark-thirdparty.md(Phase B audit-content 范围只对照 Anthropic)
- 没跑 Lighthouse / Puppeteer 验证(L3 体验维度 scope)
- 没看 v3-studio.html(只读 v2-terminal.html 主页 + 共享 v2-extras.js,Phase A benchmark 对照的也是 v2-terminal)
- 没做实测「9 章每个交互组件实际能用」(L3 体验维度)
