# Content Inventory · 素材库

**Phase 3 进度**:Round 2 · 2026-05-09 · 已抓 10 篇官方文档 + 1 全索引文件
**摘要规则**:每条 ≤150 字,带原始 URL,标主题归属

> **关键进度**:`code.claude.com/docs/llms.txt` 全索引拿到——共 **130+ 页面**,覆盖从入门到企业部署全生命周期。已按主题分组并标注优先级。
>
> **重要发现**:
> 1. **CLAUDE.md 系统比预期复杂得多**:除了项目根 + `~/.claude/CLAUDE.md`,还有 managed policy(`/Library/Application Support/ClaudeCode/CLAUDE.md`)+ `.claude/rules/` 路径作用域规则 + auto memory(`~/.claude/projects/<project>/memory/`)。**ch.04 上下文管理**章节复杂度上调。
> 2. **troubleshoot-install 是 Error Museum 的现成金矿**——30+ 具体错误场景全部含"症状/原因/解决",**直接拿来重写 ch.09 是最高效路线**。
> 3. **Claude Code 已扩展到 plugins/skills/hooks/subagents/MCP/Channels/Routines/Remote Control 等多层扩展机制**——`/en/features-overview` 是这些的对比页,**ch.06 必读**。
> 4. **Codex 也支持 MCP / sub-agents / 审批模式**——双轨对比章节关键发现:这两套工具能力越来越像,差异主要在 surface 和 ecosystem。

---

## 1. Claude Code 官方文档(`code.claude.com/docs/en/`)

### 1.0 [llms.txt 全索引](https://code.claude.com/docs/llms.txt) ⭐
**主题归属**:导航元数据
**摘要**(78字):专为 LLM 设计的全文档索引,共 130+ 页面分组覆盖:install/setup、cli/interactive、平台集成、prompts/context、debugging、MCP/external、hooks、skills/subagents、permissions/security、costs/usage、Agent SDK(20+ 页)、plugins、workflows、checkpointing、config/deployment、whats-new 周报。
**对教程的价值**:**Phase 4 大纲设计的导航地图**,每个章节有哪些子页面有官方对应一目了然。

### 1.1 [Overview](https://code.claude.com/docs/en/overview)
(同 Round 1) 6 surface + 集成生态 + 全主题入口

### 1.2 [Quickstart](https://code.claude.com/docs/en/quickstart)
(同 Round 1) 8 步入门 + 命令速查

### 1.3 [CLI Reference](https://code.claude.com/docs/en/cli-reference) (50KB 持久化)
(同 Round 1) 完整命令/flag 参考,**待精读**

### 1.4 [Best Practices](https://code.claude.com/docs/en/best-practices) ⭐⭐
**主题归属**:ch.03 prompt + ch.04 context + ch.05 debug + ch.08 cost
**摘要**(150字):核心原则:context 窗口管理优先(LLM 性能随 context 填满下降)。**5 大模式**:1) 给 Claude 验证手段(测试/截图/期望输出);2) explore-plan-implement-commit 4 阶段(plan mode 适合多文件改);3) prompt 必须含具体文件/约束/范例;4) CLAUDE.md ≤200 行,定期 prune;5) /clear、/rewind、/compact 主动管 context。**5 个反模式**:kitchen sink session、反复 correction、CLAUDE.md 过载、信任不验证、无界 explore。**自动化**:non-interactive `claude -p`、parallel worktrees、fan-out 脚本、auto mode + 分类器。
**对教程的价值**:ch.03 prompt 章节 80% 内容来源,直接对应 P5 Yuki "scaffolding 梯度"和 P3 Marcus "干货"诉求。

### 1.5 [Memory (CLAUDE.md + auto memory)](https://code.claude.com/docs/en/memory) ⭐⭐
**主题归属**:ch.04 上下文管理(核心)
**摘要**(150字):2 套互补记忆系统。**CLAUDE.md**(用户写):4 级 scope(managed policy / project root / `~/.claude/` / `CLAUDE.local.md`),目录树自动 walk-up,from root to cwd 顺序拼接。`/init` 自动生成,`@path` 语法导入(5 跳上限),AGENTS.md 兼容(可 import 或 symlink)。`.claude/rules/` 路径作用域规则(YAML frontmatter `paths: [...]`)。**auto memory**(Claude 写):`~/.claude/projects/<project>/memory/MEMORY.md`,前 200 行/25KB 每会话加载,topic 文件按需读。`/memory` 命令查看编辑。
**对教程的价值**:ch.04 60% 内容来源,REQUIREMENTS Marcus "context 压缩策略"和 Yuki "mental model" 都来自这。

### 1.6 [MCP](https://code.claude.com/docs/en/mcp) (58KB 持久化)
**主题归属**:ch.06 MCP / 插件 / 工具扩展
**摘要**(82字):MCP server 接入,内置 registry(api.anthropic.com/mcp-registry/v0/servers)。`claude mcp add` 配置。完整内容含官方 server 表格(动态 fetch)和详细配置 JSON 范例。**未精读 50KB+ 部分**。
**对教程的价值**:ch.06 核心,Marcus killer feature 之一(自建 MCP 对接内部系统)。**下一轮可按需 Read 持久化文件**。

### 1.7 [Troubleshoot Install](https://code.claude.com/docs/en/troubleshoot-install) ⭐⭐⭐
**主题归属**:ch.09 踩坑 FAQ(决定性来源)
**摘要**(149字):**30+ 具体错误场景**完整目录,每个含"症状(error message)/ 原因 / 解决步骤"。覆盖:command not found(PATH 修复)、curl 56 网络中断、TLS/SSL 证书、proxy 配置、low-memory Killed(2GB swap)、PowerShell vs CMD 命令混用、32-bit Windows、WSL1 exec format error、macOS dyld、Linux musl/glibc 错配、Illegal instruction(老 CPU 缺 AVX)、permission errors、3 种安装路径冲突清理、authenticator OAuth 流程在 SSH/WSL/容器中的特殊处理、Bedrock/Vertex/Foundry credentials 链。
**对教程的价值**:**Yuki Error Museum 的现成蓝本**,ch.09 直接基于此结构重写 90% 不用动。

### 1.8 [Features Overview · Extend Claude Code](https://code.claude.com/docs/en/features-overview) ⭐⭐⭐
**主题归属**:ch.06 MCP/插件/扩展(决策矩阵)+ Marcus 进阶层
**摘要**(150字):**6 大扩展机制完整决策矩阵**:CLAUDE.md(persistent context)/ Skills(reusable knowledge & invocable workflows)/ MCP(external services)/ Subagents(isolated context)/ Agent teams(multi-session coordination)/ Hooks(lifecycle automation)/ Plugins(packaging)。**"何时加什么"触发器表**:同样错误两次→CLAUDE.md;反复打同 prompt→Skill;数据 Claude 看不到→MCP;输出炸 context→Subagent;每次必须发生→Hook;另一仓库要同样配置→Plugin。**6 个 vs 对比 tabs**:Skill vs Subagent / CLAUDE.md vs Skill / CLAUDE.md vs Rules vs Skills / Subagent vs Agent team / MCP vs Skill / Hook vs Skill。**context cost 表**:每个 feature 加载策略 + token 成本量化。
**对教程的价值**:**ch.06 章节的脊梁** + Marcus 进阶层"该用哪个"决策树的现成蓝本。**这页是 Phase 4 大纲设计的核心参考**——9 大主题之外的"扩展层"完整 mental model。

### 1.9 [Common Workflows](https://code.claude.com/docs/en/common-workflows) ⭐⭐
**主题归属**:ch.03 prompt + ch.05 debug
**摘要**(149字):8 个 step-by-step 配方。**了解新 codebase**(broad → narrow);**修 bug**(分享 stack trace → 给 fix 建议 → 应用);**重构**(找过期 API → 增量替换 → 跑测试);**写测试**(找未覆盖代码 → 生成 → 加边界);**创建 PR**(总结改动 → `gh pr create` → 改进描述);**文档**(找未注释代码 → 加 JSDoc);**图像分析**(拖拽截图 → 分析 UI/错误);**`@`引用 + MCP resources**(`@github:repos/owner/repo/issues`)。底部还含 worktree、plan mode、subagent delegation、pipe 范例。
**对教程的价值**:ch.03 / ch.05 的 step-by-step 范例直接源,REQUIREMENTS C5"失败→诊断→修"弧线的 prompt 范例都在这。

---

## 2. Codex 官方文档(`developers.openai.com/codex/...`)

### 2.1 [Codex CLI overview](https://developers.openai.com/codex/cli)
(同 Round 1) Rust + ChatGPT 订阅 + MCP/sub-agent/审批模式

### 2.2 [CLI Reference](https://developers.openai.com/codex/cli/reference) ⭐
**主题归属**:ch.02 CLI(Codex 路线)
**摘要**(150字):17 个全局 flag(`--add-dir / --ask-for-approval / --cd / --config / --image / --model / --profile / --remote / --sandbox / --search` 等)+ 14 个子命令(`codex` interactive、`app-server`、`exec`、`resume`、`fork`、`apply`、`cloud`、`login`、`mcp`、`mcp-server`、`plugin marketplace`、`features`、`sandbox`、`execpolicy`、`completion`、`update`、`debug`)。**配置文件**:`~/.codex/config.toml`(TOML 而非 CC 的 JSON),层级 CLI flags > inline overrides > profile > global。**沙盒模式**:`read-only / workspace-write / danger-full-access`。
**对教程的价值**:ch.02 Codex 路线核心。**对比 CC 关键点**:Codex 用 TOML,CC 用 JSON;Codex 有显式 `app-server` / `cloud` 子命令,CC 通过 surface 切换实现。

### 2.3 [Slash Commands](https://developers.openai.com/codex/cli/slash-commands) ⭐
**主题归属**:ch.02 CLI + ch.07 双轨对比
**摘要**(149字):**30+ 斜杠命令**。基础(同 CC):`/clear /compact /diff /init /logout /model /resume /status`。**Codex 独有**:`/permissions`、`/personality`(friendly/pragmatic/none)、`/goal`(任务目标 with pause/resume/clear)、`/agent`(切换 agent thread)、`/apps` `/plugins` `/mention`、`/fork` `/side` `/new`、`/review` `/keymap` `/title` `/statusline`、`/ps` `/stop`(后台终端)、`/fast on/off/status`、`/mcp` `/sandbox-add-read-dir`(Windows)、`/experimental` `/feedback` `/debug-config`。**Tab 队列**:命令运行时按 Tab 进入队列。
**对教程的价值**:ch.02 Codex 完整命令清单 + ch.07 对比章节素材。

### 2.4 [Best Practices](https://developers.openai.com/codex/learn/best-practices) ⭐⭐
**主题归属**:ch.03 prompt + ch.04 上下文 + ch.05 debug
**摘要**(150字):**Codex 的 4 元素 prompt 框架**(比 CC 更结构化):**Goal / Context / Constraints / Done when**。**reasoning level** 分 Low / Medium / High / Extra High。**AGENTS.md** = CC 的 CLAUDE.md 等价物:`~/.codex/AGENTS.md`(全局)+ `.codex/AGENTS.md`(repo)+ 子目录覆盖,`/init` 生成。**Plan mode** 通过 `/plan` 或 Shift+Tab 切换(和 CC 完全一样!)。**反模式 7 条**:durable rules 塞 prompt(应放 AGENTS.md)、不让 agent 看 build/test 命令、跳过 planning、过早 full permission、不用 worktree、过早 automate、**one thread per project 而非 per task**(双轨共识)。
**对教程的价值**:ch.03 prompt 章节"4 元素框架"是教学黄金教材;ch.04 ch.07 双轨对比章节关键来源。

### 2.5 [MCP](https://developers.openai.com/codex/mcp) ⭐
**主题归属**:ch.06 MCP(Codex 路线)
**摘要**(149字):**配置位置**:`~/.codex/config.toml`(user)/`.codex/config.toml`(project,需 trusted)。**配置格式**(TOML):
```
[mcp_servers.context7]
command = "npx"
args = ["-y", "@upstash/context7-mcp"]
[mcp_servers.context7.env]
MY_VAR = "value"
```
HTTP server 用 `url` + `bearer_token_env_var` + `http_headers`。**OAuth**:`codex mcp login <name>`,`mcp_oauth_callback_port=5555`。**推荐 servers**:OpenAI Docs、Context7、Figma、Playwright、Chrome DevTools、Sentry、GitHub。
**对教程的价值**:ch.06 Codex MCP 完整配置范例,**与 CC 的 JSON 配置形成精确对比**。

### 2.6 [Pricing](https://developers.openai.com/codex/pricing) ⭐⭐⭐
**主题归属**:ch.08 成本控制(Codex)+ Marcus killer
**摘要**(150字):**订阅模式**:Free/Go $8/Plus $20/Pro 5x $100/Pro 20x $200/Business(seat-based)/Enterprise/API key。**5 小时窗口的 message 限额**(以 Plus + GPT-5.3-Codex 为例):本地 30-150 / 云任务 10-60 / 代码 review 20-50 PRs。**Token 信用制**(2026-04-02 起,B/E):GPT-5.5 输入 125 credits/1M,缓存 12.5,输出 750;GPT-5.4-mini 仅 18.75/1.875/113。**4 条节流建议**:精简 prompt、缩小 AGENTS.md(嵌套)、限制 MCP servers 数量、boilerplate 用 5.4-mini(2 credits/msg vs 5.5 的 14)。
**对教程的价值**:Marcus 真实成本计算器的核心数据源。**与 CC 订阅成本对比**章节的硬数字。

---

## 双轨对比关键发现(给 ch.07 章节)

| 维度 | Claude Code | Codex |
|---|---|---|
| **持久指令** | CLAUDE.md(MD) | AGENTS.md(MD,概念几乎相同)|
| **多级 scope** | managed policy / project / `~/.claude/` / `.local.md` / `.claude/rules/` | global / repo / subdirectory(但无 managed policy 等同物文档化)|
| **scaffold** | `/init` | `/init` |
| **Plan mode** | `Shift+Tab` toggle | `Shift+Tab` 或 `/plan` |
| **Prompt 框架** | 隐式(best-practices 暗示)| **显式 4 元素:Goal/Context/Constraints/Done when** |
| **MCP 配置文件** | JSON | TOML |
| **MCP 命令** | `claude mcp add` | `codex mcp add` |
| **沙盒模式** | auto / 经典 ask | `read-only / workspace-write / danger-full-access` |
| **Surface** | 6 种(CLI / VS Code / JetBrains / Desktop / Web / iOS) | CLI / IDE 扩展 / Web / iOS / 嵌入 ChatGPT |
| **订阅** | Anthropic Pro/Max/Team/Enterprise | ChatGPT Plus/Pro/Business/Edu/Enterprise(zero-config!)|
| **后台终端** | (不显式)| `/ps` `/stop` 显式管理 |
| **个性** | (不可调) | `/personality friendly / pragmatic / none` |
| **任务目标** | (隐式) | `/goal` 显式状态机(pause/resume/clear) |
| **共识反模式** | one thread per task | one thread per task(原话相同!)|
| **Reasoning 等级** | (Opus / Sonnet / Haiku 模型选择) | Low / Medium / High / Extra High 单独维度 |

**核心叙事**(ch.07):**两套工具能力越来越像,差异主要在"哲学"——Codex 把状态显式 surface 化(personality / goal / sandbox 模式),CC 倾向于 invisible default 但用户可深度配置**。Cursor 转来的用户(P2 阿泽)对 Codex 的显式控制可能更熟悉,Marcus(P3)对 CC 的 hooks/managed policy 更感兴趣。

---

## 3. Anthropic Engineering 文章

<!-- 下轮:抓 1-2 篇 case study(如 "How Anthropic uses Claude Code") -->

## 4. 社区最佳实践

<!-- 下轮:Cursor 对比文章 / 用户实战分享 -->

## 5. 参考网站(UX 灵感)

> 6 个站并发抓取,每站只摘"我们能学什么"。映射到我们的具体设计决策。

### 5.1 [Stripe Docs](https://docs.stripe.com/)
**学到什么**(80字):**双路径导航**(场景 vs 产品),用例分级 + integration quickstarts。**对我们**:首页可设双入口"我要做什么"(场景:写测试/重构/调试/...) vs"我要学什么"(主题:CLI/Prompt/上下文/...),覆盖任务驱动 + 主题驱动两类用户。

### 5.2 [Linear Docs](https://linear.app/docs)
**学到什么**(75字):**极简卡片化**+ 25 字以内描述精炼 + Popular→basics→进阶 渐进。**对我们 v3 Studio 变体**:卡片式 9 章入口、每卡 1 句精炼描述、固定侧栏减少滚动迷茫。

### 5.3 [Tailwind Docs](https://tailwindcss.com/docs)
**学到什么**(95字):**⌘K 搜索**(我们已有)+ 双侧栏(左导航 / 右目录)+ **关键步骤编号化(01-06)**+ 类速查表分类树。**对我们**:速查表章节(ch.06 commands)直接学这种分类树,降低速查认知负荷;每章顶部加"Step 01-06"编号让小白有进度感。

### 5.4 [Astro Docs](https://docs.astro.build/en/getting-started/)
**学到什么**(85字):**Tutorial 6 个 Unit 渐进**+ Learn→Extend→Start 递进结构。**反面教材**:首页缺难度分级、缺为什么选 Astro 的对比、无嵌入 Playground——**这是我们必须做但 Astro 没做的**(分难度层 + Cursor 对比 + Prompt 沙盒)。

### 5.5 [Geist UI](https://vercel.com/geist/introduction)
**学到什么**(95字):**三档主题切换**(system/light/dark)+ 极致精简(无装饰)+ 网格驱动布局 + Foundations vs Components 分离。**对我们 v3 Studio 变体**:直接照搬 token 命名(--accent / --rule / --bg-2 已对齐)、设置抽屉的"system/light/dark"三档(我们的 Tweaks 系统已支持)、可访问性内置(WCAG 对比度前置于视觉)。

### 5.6 [Resend Docs](https://resend.com/docs/introduction)
**学到什么**(80字):**13 个 SDK 卡片快速开始**(语言优先思维)+ 漏斗式导航(入门→功能模块)+ 视觉分层(图标 + 文本)。**对我们**:首页"安装 + 首次握手"块可以做成"6 surface 卡片"(CLI / VS Code / JetBrains / Desktop / Web / iOS)让用户先选环境,而不是被"先装 CLI"假定。

---

## 综合设计决策(给 Phase 5 实现传递)

基于 6 个参考站 + Claude Design 已有 v2-terminal 实现,确认以下 Phase 5 实现细节:

1. **首页双入口**(Stripe-style):"我要做什么"(场景速通)vs"我要学什么"(9 章主题)
2. **章节顶部步骤编号**(Tailwind-style):每章 02-06 步流程,小白看得到进度
3. **6-surface 选择卡片**(Resend-style):ch.01 install 第一屏让用户先选 CLI / VS Code / JetBrains / Desktop / Web / iOS,而不是直接下命令
4. **三档主题切换**(Geist-style):system/light/dark,与 Tweaks 系统集成
5. **每卡 25 字以内精炼描述**(Linear-style):TOC 每章描述强约束精简
6. **双侧栏布局**(Tailwind-style):中级/进阶层用,小白层简化为单栏

---

## 主题素材覆盖度检查表

| 主题 | Claude Code 来源数 | Codex 来源数 | OK? |
|---|---|---|---|
| 1. 安装与首次使用 | 3(overview + quickstart + troubleshoot-install) | 1(cli overview) | ✅ |
| 2. CLI 基础(/commands、模式) | 3(quickstart + cli-reference + best-practices) | 2(cli/reference + slash-commands) | ✅ |
| 3. 写好 prompt | 2(best-practices + common-workflows) | 1(best-practices 4 元素框架) | ✅ |
| 4. 上下文管理 | 2(memory + best-practices CLAUDE.md 节) | 1(best-practices AGENTS.md 节) | ✅ |
| 5. 调试 & 自动测试 workflow | 2(common-workflows + best-practices) | 1(best-practices subagent 分解) | ✅ |
| 6. MCP / 插件 / 工具扩展 | 1(mcp 持久化) | 1(mcp TOML 配置) | ✅(2 路 1 各 = 形式对比够用) |
| 7. Git 集成与 PR workflow | 2(common-workflows PR + best-practices CLI tools) | 1(best-practices PR review) | ✅ |
| 8. 成本控制 & 最佳实践 | 1(best-practices token 管理) | 1(pricing 完整数字) | ✅ |
| 9. 常见踩坑 & FAQ | 1(troubleshoot-install 30+ 错误) | 0 | 🟡(CC 单源覆盖深,Codex troubleshoot 加分项,非阻塞)|

> **当前进度**:**9/9 主题全部至少 1 面有源,8/9 双轨齐备**。Phase 3 官方文档素材已基本充分。剩余只缺 Codex 端 troubleshoot(可选)+ 参考网站 UX 灵感(必做)。

---

## Phase 3 完成判定

✅ 9/9 主题至少一面有源(8/9 双轨齐备,ch.09 Codex 端非阻塞)
✅ 6 个参考网站 UX 已采集 + 综合设计决策已落
✅ CC 扩展机制完整决策矩阵(features-overview)已纳入
✅ 双轨对比关键发现表已写好,直接给 ch.07
✅ Marcus 真实成本计算器输入数据已就位(Codex pricing)

**可选未做**(不阻塞):
- Anthropic engineering blog 案例(Phase 4-5 期间需要时再补)
- CC skills/hooks/sub-agents 进阶子页(Phase 5.5 内容填充时按需精读)

**Phase 3 关闭。下一步:Phase 4 教学大纲制定**(./SYLLABUS.md)。
