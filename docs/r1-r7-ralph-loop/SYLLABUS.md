# Syllabus · 教学大纲

**Phase 4 产出**:9 主题 × 双轨 × 3 难度层 = **54 cell 矩阵** · 2026-05-09

> 本大纲是 Phase 5 实现的蓝图。每个 cell 含"学什么 + 用什么交互形式"。
> 所有决定基于 ./REQUIREMENTS.md 15 条衍生设计决策 + ./DESIGN_ANALYSIS.md 3 视觉变体 + ./CONTENT_INVENTORY.md 双轨对比关键发现。

---

## 全局设计决策

### 1. 学习路径形态

- **小白层**:**线性主路径(可跳过)**——首页有"60 秒开始"引导,9 章按 ch.01→09 推荐顺序,每章末有"下一章"按钮。但 TOC 永远可访问任意跳。来源:小琳 killer feature(5 分钟首次成功)+ Yuki scaffolding 梯度。
- **中级 + 进阶层**:**完全网状**——TOC 是入口,左侧栏目录卡(v2-terminal 已有的 184px rail)随时定位,无强制顺序。来源:REQUIREMENTS C1(阿泽/Marcus/Yuki 共识)、衍生#1。

### 2. 章节粒度

- 每章 **8-15 分钟**(对应 data.js 已有 `time` 字段:install 8min / cli 12 / prompt 14 / context 11 / debug 13 / mcp 15 / git 10 / cost 9 / pitfalls 7)
- 每难度层(小白/中级/进阶)各 **3-5 分钟**——加起来命中 REQUIREMENTS C2(单次 ≤25 分钟)
- 每章 self-contained,localStorage 标记进度

### 3. 双轨呈现方式

- **同一页**(不分两套站):用顶部 path picker 切 `<html data-vendor="claude|codex">`,内容区按 `data-vendor` 显隐
- 双轨大部分 cell **共享文案 + 不同代码示例**(因为概念几乎相同,见 CONTENT_INVENTORY 双轨对比表)
- 5 个主题有专门的"对比节点"(独立小卡片或对比滑块,见下方 §对比节点清单)

### 4. 难度层切换

- 顶部加 1 个 segmented control(如 v2-terminal 已有 lang toggle 旁边):`小白 · 中级 · 进阶`
- 切换时同一章节内容刷新到对应深度(用 `<html data-level="...">` + CSS 显隐)
- localStorage 记忆用户偏好,下次进站默认切回

### 5. 交互形式分配总表

| 主题 | 主交互 | 次要交互 | 可下载资产 |
|---|---|---|---|
| ch.01 install | 6-surface 选择卡片 + 假终端 | 截图序列 + check 练习 | — |
| ch.02 CLI | **假终端**(沙盒) + **速查表**(分类树) | 决策树(选模式)| 命令速查表 PDF |
| ch.03 prompt | **Prompt 沙盒**(4 元素填空,bad/good 对比) | 对比滑块(同任务双写法)| Prompt 模板包 |
| ch.04 context | **CLAUDE.md/AGENTS.md 查看器**(点击注释) | 对比滑块(双轨配置文件)| CLAUDE.md / AGENTS.md 范例 |
| ch.05 debug | **可拖动 workflow**(跑题率分析)+ 假终端失败弧线 | check 练习 | test-prompt 模板包(SDET) |
| ch.06 MCP | **决策树**(5-feature 选哪个)+ 配置文件并排 | 假终端(MCP 工具调用)| 配置模板包(settings/hooks/MCP) |
| ch.07 git | **三方对比滑块**(Cursor / CC / Codex 同一 PR 任务) | 假终端(/diff /commit) | — |
| ch.08 cost | **真实成本计算器**(团队人数 → 月费用) | 速查表(节流策略) | 团队 ROI spreadsheet |
| ch.09 FAQ | **搜索栏**(错误信息搜解决) + **Pitfalls 画廊**(Error Museum) | check 练习(诊断题)| — |

### 6. 对比节点清单(对比滑块/对比组件出现的章节)

| 章节 | 对比内容 | 实现 |
|---|---|---|
| ch.03 | 同任务"重构认证"双轨 prompt 写法 | 对比滑块,左 CC 4-element / 右 Codex 4-element |
| ch.04 | 同项目 CLAUDE.md vs AGENTS.md | 对比滑块,行级 diff 高亮 |
| ch.06 | 同一 MCP server 在 CC(JSON)vs Codex(TOML)的配置 | 对比滑块,语法高亮 |
| ch.07 | 同一 PR 任务 Cursor vs CC vs Codex 三方执行 | **三方滑块**(扩展 v2-extras.js 现有的 2-way slider) |
| ch.08 | 同一团队规模(10 人/月强度高)CC vs Codex 估算成本 | 计算器并列输出 |

### 7. 决策树清单(REQUIREMENTS C4)

| 决策树 | 出现章节 | 题数 |
|---|---|---|
| 我该选 Claude Code 还是 Codex? | 首页 + ch.01 末尾 | 2-3 题 |
| 这个任务我用 plan / edit / agent 模式? | ch.02 | 2 题 |
| 我该用 CLAUDE.md / Skill / Subagent / Hook / MCP? | ch.06 | 3 题(features-overview 触发器表) |

### 8. mental model 图(REQUIREMENTS 衍生#12)

每章首必有 1 个 SVG/CSS 图,讲清概念关系:

| 章节 | mental model |
|---|---|
| ch.01 | "1 个引擎 6 surface"图 |
| ch.02 | Plan/Edit/Agent 三态机 + 命令族 |
| ch.03 | "Goal/Context/Constraints/Done when" prompt 工单卡片 |
| ch.04 | CLAUDE.md 4 级 scope 嵌套图 + auto memory 流向 |
| ch.05 | explore-plan-implement-commit 循环 + verification 闭环 |
| ch.06 | 5 feature 决策矩阵图(features-overview 已有蓝图)|
| ch.07 | git workflow:本地 → CC/Codex 中介 → 远程 |
| ch.08 | token 流向 + 4 节流杠杆 |
| ch.09 | 错误分类树(install/runtime/auth/context)|

### 9. check 练习(REQUIREMENTS Yuki Q4 + 衍生#13)

- **小白层**:每章末**强制弹出** 2-3 题 + 1 个 reflection prompt("用你自己的话说,这章解决了什么问题?")
- **中级层**:默认折叠,可手动展开
- **进阶层**:无强制,只在章末提供"check yourself"入口

---

## 9 个主题细化矩阵

> 每个主题表格:行 = 难度层,列 = Claude Code 路线 / Codex 路线 / 对比节点。

---

### Topic 1 · 安装与首次握手 (`ch.01 install`)

**Mental model**:Claude Code 不是"一个 CLI",是 6 surface(CLI/VS Code/JetBrains/Desktop/Web/iOS)的统一引擎;选什么 surface = 选什么使用场景。Codex 嵌入 ChatGPT 订阅,无需单独安装可达零配置。
**主交互**:6-surface 选择卡片(Resend-style)+ 假终端(终端动效演示首次成功)
**理由**:**反 Astro 模式**——Astro 直接假定你要 npm create,我们让你先选 surface。这是小琳(怕弄坏电脑)和 Marcus(选企业部署路径)的共同诉求点。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | surface 选择 → CLI 路径 → `curl -fsSL https://claude.ai/install.sh \| bash` → `claude` → 第一句对话。**5 分钟成功路径,每步配截图**。**故意失败弧线**:"如果你看到 `command not found: claude`...PATH 修复"(troubleshoot-install 子集) | 选 ChatGPT 订阅入口(Plus/Pro 已含)→ 浏览器登录 codex.openai.com → 第一句对话。**零配置 30 秒成功**。 | "CC 安装 5 分钟" vs "Codex 0 安装"并排截图 + 1 题 check:"我这种场景该选哪个?" |
| **中级** | Native install vs Homebrew vs WinGet 三种方式 + auto-update 机制 + `/login` 流程 + `/init` 生成 CLAUDE.md | `npm i -g @openai/codex` + `codex login` + `/init` 生成 AGENTS.md + `~/.codex/config.toml` profile 概念 | `/init` 双轨产出对比(CC 的 CLAUDE.md vs Codex 的 AGENTS.md 文件结构差异)|
| **进阶** | Managed policy(`/Library/Application Support/ClaudeCode/CLAUDE.md`)+ devcontainer + Bedrock/Vertex/Foundry 企业部署链 + LLM gateway 配置 | `config.toml` profile 切换 + sandbox 模式(read-only/workspace-write/danger-full-access)+ `codex app-server` remote + `codex sandbox` 命令 | "企业部署决策图":CC managed policy vs Codex profile + sandbox 哪个适合你的合规要求? |

---

### Topic 2 · CLI 基础与三种模式 (`ch.02 cli`)

**Mental model**:Plan/Edit/Agent 三态机 + slash commands 是工具的"命令族"。
**主交互**:**假终端**(沙盒,可输入 `/help` `/init` `/cost` `/diff` 看真实输出格式)+ **速查表**(分类树,Tailwind-style)+ **决策树**(plan vs edit vs agent)
**理由**:阿泽 + Marcus 都偏好速查表 + 决策树;小琳偏好假终端(瞎点不怕弄坏)。这是 v2-terminal 已实装的核心交互组合。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | 必学 6 个命令:`claude` / `/help` / `/init` / `/clear` / `/cost` / `/diff`。三种模式概念入门:plan(只想 / 不改)、edit(改文件)、agent(全自动) | 必学 6 个命令:`codex` / `/help` / `/clear` / `/init` / `/status` / `/diff`。**Codex 独有友好命令**:`/personality friendly` / `/goal "..."` 让 AI 行为更可预测 | 双轨"必学 6 命令"并排,差异色标(共有/差异)|
| **中级** | 完整 slash commands(/agents /commit /compact /loop /resume)+ 模式切换 keybindings(Shift+Tab 切 plan)+ `claude -p` 非交互 + `claude -c` 续会话 | 30+ 命令完整清单 + Tab queue(命令运行时排队)+ `/side` `/fork` `/new` 多 thread + `/review` 工作树变更 + `--ask-for-approval` flag | 命令速查表分类树:`session / context / git / mcp / debug` 5 类双轨并列;**可下载 PDF**(REQUIREMENTS C7) |
| **进阶** | Keybindings 自定义(`/keybindings`)+ statusline 配置 + `/loop` CLI 内调度 + `--worktree` 并行会话 + `--from-pr <num>` 续 PR | `~/.codex/config.toml` profile 切换 + `codex execpolicy` 验证沙盒规则 + `codex completion` 生成 shell 补全 + `codex cloud` 云任务管理 | 决策树:**"我这个任务该用 plan / edit / agent / cloud / worktree?"**(双轨同一棵树,叶子节点指向 CC 或 Codex 命令)|

---

### Topic 3 · 写好 prompt (`ch.03 prompt`)

**Mental model**:好 prompt 是给 AI 同事的工单,**4 元素**:Goal(做什么)/ Context(哪些文件相关)/ Constraints(约束)/ Done when(怎么算完)。**Codex 显式给了这个框架**,我们直接用作教学骨架,然后用 CC best-practices 的 verification + scaffolding 加分。
**主交互**:**Prompt 沙盒**(v2-terminal 已实装的 bad/good 对比,扩展为 4 元素填空)+ **对比滑块**(同任务双轨 prompt 写法)
**理由**:阿泽 + 林姐都把 Prompt 沙盒列为偏好;Yuki 强调"必须给评分反馈"。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | 4 元素入门 + 1 个 bad/good 例:bad="修登录 bug" vs good="登录页 src/auth/Login.tsx Safari 上点登录无响应,Network 显示请求未发出..." | 同 4 元素 + reasoning level Low(节省 token,适合简单任务)+ 1 个对照范例 | "评分卡":Prompt 沙盒填空后给 5 分制评分,反馈缺哪个元素 |
| **中级** | explore-plan-implement-commit 4 阶段循环(best-practices 推荐)+ verification 策略(测试/截图/期望输出)+ 让 Claude interview 你 | PLANS.md 模板 + reasoning level 切换(Low / Medium / High / Extra High)何时用哪个 | **对比滑块**:同一任务"重构认证模块"双轨 prompt 写法(基于双轨对比表) |
| **进阶** | SPEC.md interview 工作流(让 Claude AskUserQuestion 来访问你)+ 用 subagent 隔离 context 做研究 + fan-out 模式 | Skills(`.agents/skills/SKILL.md`)打包 prompt 模式 + automations 调度 + worktree 并行 prompt 实验 | "工业级 prompt"双轨范例:CC SPEC.md vs Codex SKILL.md 文件并排 |

---

### Topic 4 · 上下文管理 (`ch.04 context`)

**Mental model**:AI 需要项目记忆。CLAUDE.md(CC)和 AGENTS.md(Codex)是"第一天上班给新同事的备忘录",**不是**配置文件。auto memory(CC 独有)是 Claude 自己记的笔记。
**主交互**:**CLAUDE.md/AGENTS.md 查看器**(v2-extras.js 已实装,点击下划线字段看注释)+ **对比滑块**(双轨配置文件并排)
**理由**:核心是"为什么每行有用",查看器是已实装的最佳形式。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | `/init` 生成 CLAUDE.md → 点击查看每段为什么有用(查看器交互)+ 该写什么(✅ 表)/ 不该写什么(❌ 表)+ **200 行上限** | `/init` 生成 AGENTS.md → 同样查看器交互 + Codex best-practices 推荐结构(repo 布局 / build & test / 约定 / 不要碰的地方 / done when) | **对比滑块**:同一项目 CLAUDE.md(CC)vs AGENTS.md(Codex)文件并排,行级标注差异(几乎只有标题不同)|
| **中级** | 4 级 scope:managed policy / project root / `~/.claude/` / `CLAUDE.local.md`。`@path` import 语法。`AGENTS.md` 兼容(可 import 或 symlink) | 3 级 scope:`~/.codex/AGENTS.md`(global)/ `.codex/AGENTS.md`(repo)/ subdirectory override。Profile 切换允许多套 AGENTS 共存 | "scope 优先级表"双轨并排;**注意**:CC 有 managed policy 等同物,Codex 通过 profile 实现近似效果 |
| **进阶** | `.claude/rules/` 路径作用域规则(YAML frontmatter `paths: [...]`)+ auto memory(`~/.claude/projects/<>/memory/MEMORY.md`,前 200 行/25KB 加载)+ `/compact` 策略 + InstructionsLoaded hook 调试 | 嵌套 AGENTS.md 减少 context 注入(pricing 节流策略 #2)+ profile 套配 + 限制 MCP servers 数量 | "context 节流"双轨建议表:CC 用 .claude/rules/ + auto memory + /compact;Codex 用嵌套 AGENTS + profile + 少 MCP |

---

### Topic 5 · 调试 & 自动测试 workflow (`ch.05 debug`)

**Mental model**:explore-plan-implement-commit 4 阶段循环,verification 闭环优先。AI 写测试有 vanity test 风险(永远 pass 但没真测到)——林姐 killer feature。
**主交互**:**可拖动 workflow**(v2-extras.js 已实装的 5 步 + 跑题率分析)+ **假终端失败弧线**(故意失败→报错→诊断→修复)
**理由**:林姐 + Yuki 强烈共识"失败案例真实弧线"(REQUIREMENTS C5)。拖动 workflow 跑题率已部分实装,扩展即可。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | 一句话 prompt:`claude "实现登录验证并跑测试,修到全绿"` → 看 Claude 自己迭代。**故意失败弧线**:第 3 次测试失败时 Claude 怎么诊断 | 一句话 prompt(用 4 元素):"Goal: 登录验证 / Context: src/auth/ / Constraints: 不重构 / Done when: tests pass" → /plan → 实施 | 同任务双轨执行视频(假终端动效循环,plan→edit→test→fix→commit)|
| **中级** | explore-plan-implement-commit 4 阶段(best-practices)+ verification 策略(provide tests/screenshots/expected outputs)+ Course-correct early(/rewind / Esc) | subagent 分解(/agent 切线程,off-load 边界 case 探索)+ /review 工作树 + worktree 并行测试 | "fix-loop 速查表"双轨:CC 的 /rewind / Esc / /clear vs Codex 的 /fork / /side / /clear |
| **进阶 + 林姐 SDET 子章节** ⭐ | **anti-vanity-test 检查清单**(林姐 killer):AI 自查 prompt 模板 + page object/fixture 喂入策略 + test coverage 反思 workflow + skills 打包 SDET 团队共享 | Skills(`.agents/skills/test-coverage.md`)+ automations 调度 nightly test + AGENTS.md 写明 test framework + plugin 团队分发 | "SDET 团队 onboarding 包"双轨:可下载的 CC skill + Codex skill 双 zip,REQUIREMENTS 林姐 killer feature |

---

### Topic 6 · MCP / 插件 / 工具扩展 (`ch.06 mcp`)

**Mental model**:5-feature 决策矩阵(features-overview)— CLAUDE.md / Skill / Subagent / Hook / MCP 该用哪个?触发器表回答。
**主交互**:**决策树**("我该用哪个扩展?",2-3 题)+ **配置文件并排**(JSON vs TOML)+ **可下载配置模板包**(Marcus killer)
**理由**:Marcus 进阶层 killer 是"可下载 settings/hooks/MCP 模板包"。决策树承载 mental model 是 Yuki 强烈推荐。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | MCP 是什么(让 AI 看到外部数据,如 GitHub issues / Slack / Figma)+ 1 个例子:`claude mcp add github` → 让 Claude "list our open issues" | 同 MCP 概念 + Settings UI 添加(避免直接编辑 TOML)+ 1 个例子 | "为什么用 MCP"小动画:从"Claude 看不到 GitHub" → "MCP 桥接" → "Claude 能 list issues" |
| **中级** | `claude mcp add` + 内置 registry(`api.anthropic.com/mcp-registry`)+ scope: local/project/user + JSON 配置(`.claude/settings.json`)| `codex mcp add` + scope:user/project + TOML 配置(`~/.codex/config.toml`)+ STDIO/HTTP/OAuth 三种 server 类型 | **对比滑块**:同一 server(如 Context7)的 JSON 和 TOML 配置并排,语法高亮 + 字段对照 |
| **进阶 + Marcus 团队** ⭐ | **features-overview 决策矩阵**:CLAUDE.md / Skills / Subagents / Hooks / MCP 完整对比表 + 触发器表(同样错误两次→CLAUDE.md / 数据 Claude 看不到→MCP / 每次必须发生→Hook)+ 自建 MCP server(`@anthropic/mcp-sdk`)+ plugin 打包分发 | Skills + automations + plugin marketplace + 自建 MCP server | **决策树**(双轨共用一棵树):"我这个需求该用 5 个机制中的哪个?"+ 可下载配置模板包(`settings.json` / `config.toml` / `.claude/skills/example/SKILL.md` / `.claude/hooks/post-edit.sh`) |

---

### Topic 7 · Git 集成与 PR workflow (`ch.07 git`)

**Mental model**:AI 不只写代码,还能完整接手 PR 全链路:commit → push → review → merge。可以用 CC、Codex 或 Cursor。
**主交互**:**三方对比滑块**(Cursor / CC / Codex 同一 PR 任务)+ 假终端(/diff /commit 流)
**理由**:阿泽 killer feature 是"Cursor → CC migration"——直接做成三方对比可同时服务"评估切换"和"双轨决策"两个用户群。**扩展 v2-extras.js 现有 2-way slider 为 3-way**。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | `claude "commit my changes with a good message"` → 看 Claude 写 commit message + push | `codex` 内 `/review` 看工作树变更 + 一句话提交 | "AI 写 commit message"双轨示例,看输出风格差异 |
| **中级** | `gh` CLI 集成(Claude 自动用)+ GitHub Actions PR 自动 review(`/en/github-actions`)+ `claude --from-pr <num>` 续 PR 会话 | GitHub PR review 集成 + `code_review.md` 自定义模板 + automations 触发 PR 事件 | **三方对比滑块**:同一 PR 任务(如"重构登录模块"),Cursor / CC / Codex 三者执行结果(diff / 耗时 / 测试通过情况) |
| **进阶** | GitLab CI/CD + GitHub Enterprise Server + ultraplan / ultrareview 云端深度多 agent review + GitHub Code Review 自动 | Cloud tasks(`codex cloud`)+ automations + worktree 多 PR 并行 + Business 计划的 PR review 限额 | "团队 PR workflow"双轨:CC 的 GitHub Actions + ultrareview vs Codex 的 cloud tasks + automations,**Marcus ROI 决策点** |

---

### Topic 8 · 成本控制 & 最佳实践 (`ch.08 cost`)

**Mental model**:token 是最重要的资源。context 满 = 性能下降。订阅 vs API key 路径选择影响 ROI。
**主交互**:**真实成本计算器**(Marcus killer:输入团队人数/月强度→输出估算)+ 速查表(节流策略)
**理由**:Marcus killer feature 直接驱动这个交互。Codex pricing 给了完整数字,可计算精确。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | `/cost` 看本会话花费 + Claude Pro $20 适合 1-2 次/周 + `/clear` 节省 context | ChatGPT Plus $20 已包含 Codex 无需单独订阅 + `/compact` 摘要式压缩 + 5 小时窗口限额概念 | "我该用哪个订阅?"决策树:1-2 次/周 vs 每天重度 vs 团队 → CC Pro / Codex Plus / Pro 5x / 团队 plan |
| **中级** | 4 节流策略:精简 prompt + 模型选择(Sonnet 4.6 vs Haiku 4.5 vs Opus 4.7)+ cache hit 优化 + 并行 worktree 节省 context | 4 节流策略:精简 prompt + AGENTS.md 嵌套 + 限制 MCP servers 数量 + GPT-5.4-mini(2 credits/msg vs 5.5 的 14)替代 boilerplate | "节流速查表"双轨并排,**关键发现**:两套工具的 4 个 lever 高度对应,只是名字不同 |
| **进阶 + Marcus 团队** ⭐ | 团队级 ROI:`analytics` 监控 + LLM gateway 路由 + ZDR(零数据保留)选项 + Bedrock/Vertex 企业 plan | Business(seat-based)vs Enterprise(credit-based)vs API key 路径 + Pro 20x $200 + 2× promo 至 2026-05-31 | **真实成本计算器**(Marcus killer):输入"团队人数 / 单人月强度"→ 双轨输出月费用估算 + breakeven 分析(>2000 msg/月订阅 vs <2000 API key)|

---

### Topic 9 · 常见踩坑 & FAQ (`ch.09 pitfalls`)

**Mental model**:Error Museum(Yuki killer)— 错误是学习路径上的同行者,不是失败。错误分类树:install / runtime / auth / context。
**主交互**:**搜索栏**(从错误信息搜解决方案,⌘K)+ **Pitfalls 卡片画廊**(Error Museum 风格,真实截图 + 修复路径)
**理由**:Yuki killer feature 是 Error Museum;CONTENT_INVENTORY 已经有 troubleshoot-install 30+ 错误目录的现成蓝本。

| 难度 | Claude Code | Codex | 对比节点 |
|---|---|---|---|
| **小白** | 30+ 安装错误目录(troubleshoot-install)前 10 个最常见 + "我的命令不被识别 / 我装不上 / 我装上但跑不起来" | ChatGPT 订阅相关 FAQ:为什么我的限额用完了?Codex 没出现?(Plus 订阅但 5 小时窗口已耗) | 错误分类树:install(共有)/ auth(双轨不同认证)/ runtime / quota |
| **中级** | 运行时错误(高 CPU / 卡顿 / auto-compact 问题)+ debug-your-config + InstructionsLoaded hook + `claude doctor` | `/debug-config` + `codex execpolicy` validate + sandbox 拒绝问题 + `/feedback` | "我的 X 没生效"决策树双轨:CC 走 debug-your-config / Codex 走 /debug-config |
| **进阶** | 企业级问题:Bedrock/Vertex 凭证链 / 代理证书 / WSL1 regression / Linux musl/glibc 错配 / OAuth 在 SSH/容器中 | API key 路径 vs 订阅路径选择 / Cloud tasks 失败重试 / sandbox 模式策略冲突 | 企业部署故障树双轨,通向各自 troubleshoot 主页 |

**ch.09 特别附加**(REQUIREMENTS Yuki killer):**Error Museum** 卡片画廊 30 个真实错误(基于 troubleshoot-install + 社区贡献),每张卡:错误截图 + 你做了什么 + 实际原因 + 修复 + 反思("如果重来你会怎么避免?")。

---

## 给 Phase 5(实现)的传递清单

按优先级:

### 5.3 核心交互组件库要做 / 扩展的:

1. **6-surface 选择卡片**(新组件)— ch.01 install
2. **假终端**(已实装)— 扩展支持"故意失败 → 修复"序列(REQUIREMENTS C5)
3. **速查表**(已实装基础版,v2-extras.js)— 加分类树 + ⌘K 搜索 + 可下载 PDF
4. **Prompt 沙盒**(已实装基础版)— 加 4 元素填空 + 评分卡
5. **CLAUDE.md/AGENTS.md 查看器**(已实装)— 双轨支持(根据 vendor 切换文件)
6. **可拖动 workflow**(已实装)— 跑题率扩展(双轨)
7. **决策树**(已实装基础版)— 扩展为多树:首页(CC vs Codex)/ ch.02(plan vs edit vs agent)/ ch.06(5 feature)
8. **对比滑块**(已实装 2-way)— **扩展为 3-way 给 ch.07**
9. **真实成本计算器**(新组件)— ch.08
10. **搜索栏**(已实装)— 扩展支持错误信息搜索 + Pitfalls 跳转
11. **Pitfalls 画廊**(扩展现有 6 mini-cards)— 升级到 30 张 Error Museum 卡

### 5.4 Settings 抽屉要支持:

- 已有 6 项 Tweaks(theme/accent/font/hero/progress/motion)
- **新增 1 项**:难度层 segmented control(小白/中级/进阶,默认按浏览器 IP 推荐)
- 已有的双轨 vendor toggle 保留

### 5.5 内容填充优先级(按 Phase 5.5 每轮 1 cell 节奏)

按用户主路径优先级填:
1. ch.01 全 9 cell(小琳 5 分钟首次成功是绝对优先)
2. ch.02 全 9 cell(基础后必学)
3. ch.03 全 9 cell(prompt 沙盒承载,卖点之一)
4. ch.07 全 9 cell(对比滑块,阿泽 killer)
5. ch.04 全 9 cell
6. ch.06 全 9 cell(features-overview 决策矩阵)
7. ch.05 全 9 cell(SDET 子章节,林姐 killer)
8. ch.08 全 9 cell(成本计算器,Marcus killer)
9. ch.09 全 9 cell(Error Museum,Yuki killer,集大成)

总计 81 cell × 1 cell/iter = 81 轮,但实际可能 1 iter 填 2-3 cell(同主题不同难度共享 mental model 图等)。**预估 30-40 轮**完成 5.5。

### 给 Phase 6 E2E 的提醒

5 个 persona 验收时验证:
- 小琳:ch.01 走完 5 分钟首次成功路径,假终端失败弧线能看懂
- 阿泽:ch.07 三方对比滑块拉动流畅,migration guide 命中
- Marcus:ch.06 决策树准确,ch.08 成本计算器双轨数字合理,可下载模板包结构清晰
- 林姐(角色 A):ch.05 SDET 子章节有 anti-vanity-test 清单,test-prompt 模板包能下载
- Yuki:ch.09 Error Museum 风格成立,ch.04 mental model 图清晰,小白章末有强制 check 练习
