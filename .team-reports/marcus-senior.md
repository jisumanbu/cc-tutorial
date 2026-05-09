# P3 Marcus · Round 8 评测报告

> 评测方式注:本轮浏览器 JS 执行被 Chrome 扩展冲突阻断(`Cannot access a chrome-extension:// URL of different extension`),
> Markup / JS 验证改为静态 grep + 源码审计 + 手算 calc 输出。所有 finding 引到行号可复核。

## 总评分
**3 / 5** (R1=3, R2=3, R3=3, R8=**3**)

Ship 决策: 团队 onboarding ☑ Ship · 资深个人 ☐ 不 ship

**理由**:R8 期望"动了 killer 才能升 4+,没动维持 3"。本轮 #020 / #016 仍未动,**整 5 轮原地踏步**。
disclaimer (#022) R2 起一直在,但不算 R8 改进。教程章节内容对资深个人**信息密度合理但深度不够**——讲到了 5 机制 / PR review / SSO,**没给可下载产物**(模板包 / hook 完整 JSON / 自建 MCP 完整 example)。

---

## Killer 三件事现状

| # | killer | R3 | R8 | 变化 |
|---|---|---|---|---|
| #020 | 配置模板包 zip | confirmed missing | **confirmed missing**(`/site/assets/` 不存在,`grep cc-team-baseline = 0`,无 GitHub gist 链接,无任何 download anchor) | ⊝ |
| #016 | 计算器精度 | crude | **crude**(msgPerSeat 仍 12/45/200 凭感觉,COST_API 0.12/0.10 $/msg,**未区分 Sonnet/Opus/Haiku**,**无 cache hit**,**无 input/output token 比例**) | ⊝ |
| #022 | disclaimer | done R2 | ✅ 仍在(`v2-terminal.html:2345-2347` amber banner "⚠ 估算粗粒度") | ⊝ (维持) |

**1 / 3 killer 落地**(就 disclaimer,且是 R2 的功劳)。

---

## 计算器深度评测

### 数字 case(手算 pickBest 算法 · 不需要执行就能验证)

| case | 算法推荐 | 月费 | 备注 |
|---|---|---|---|
| team=1, intensity=light, totalMsg=12 | OpenAI API key 路径 | $1 | OK,小用量 API 划算 |
| team=10, intensity=medium, totalMsg=450 | **CC Pro $20 + 超额 $20 = $40** | $40 | **❌ POLICY BUG**:Pro plan 是 1-人 plan,推荐让 10 人共用 1 个 Pro 账号 = 违反 ToS |
| team=50, intensity=heavy, totalMsg=10000 | **CC Max $640** | $640 | **❌ 同样 POLICY BUG**:50 人共 1 Max 账号 |

**根因**(`v2-extras.js:417-427` `pickBest`):loop 所有 plans,只看 `total = base + overage`,**不强制 perSeat=true 才能用于 team>1**。
Pro/Max/Plus 这些个人 plan 在 team>1 时也参与竞选,且因为 base 低,**经常胜出 Team plan / Business plan**。
推荐结果是"最便宜数字",不是"team 实际能跑的合规方案"。

→ Marcus 团队 ROI 决策**直接被误导**:计算器告诉他 10 人 $40/月,真实合规走 Team plan 是 $250/月,**6.25 倍误差**。

### 模型区分
- ☐ 无:Sonnet 4.5 / Opus 4 / Haiku 4 没出现在 `COST_PLANS` / `COST_INTENSITIES` 任何一处
- ☐ 无:cache hit 折扣(Anthropic 90% / OpenAI 50% 折扣)未建模
- ☐ 无:input/output token 比例(典型代码任务 1:0.3 vs prompt 重活 1:1.2)未建模

### Backend live pricing(Group F)
- ☐ 无:**未观察到任何 fetch / XHR**——`pickBest` 是纯 JS 字面量计算,无 backend
- 算法纯 client-side,数据来源是 `v2-extras.js:402-415` 硬编码字面量

### 法律风险
- ☑ 消解:disclaimer 横幅 line 2345 "⚠ 估算粗粒度 · 真实部署前去 docs.claude.com / developers.openai.com/codex/pricing 校准本月数字"
- 但 ⚠:**算法本身的 ToS 违规推荐 disclaimer 救不了**——用户读完 disclaimer 仍会拿"$40/月 10 人"去上报,被 Anthropic 销售挑战时直接打脸

---

## subagent / hooks / MCP / permission 深度评测

### subagent 编排
- ch.06 进阶层 5 机制对比表(line 1965-1981)指出 subagent **隔离 0 主会话开销**
- ch.05(debug)进阶层提到 `"用 subagent 调查 src/auth/Login.tsx 的 race condition"` 类用法(line 1768)
- **缺**:实际 subagent **YAML/JSON 配置 example**、subagent 能用的 tools 列表、在 `.claude/agents/` 下的目录结构、System prompt 模板
- **评价**:概念 OK,缺真东西。Marcus 团队部署需要的"writer/reviewer pattern" + "并行 PR review" 没具体配置示范

### hooks 配置
- 多处提到 PostToolUse / PreToolUse / InstructionsLoaded 字符串,**全文 0 个完整 settings.json hooks 段示例**(`grep "PostToolUse"` 命中 5 行,全是散文 prose)
- ch.09(pitfalls)line 2562-2564 "Hooks 没 fire" 给了 `chmod +x .claude/hooks/post-edit.sh` 调试招,**但没给 hooks 字段的 JSON shape**(`{"hooks":{"PostToolUse":[{"matcher":"...","command":"..."}]}}`)
- **评价**:**production-grade 失格**。Marcus 团队 hook 部署的第一关——格式范例——缺位

### MCP 自建
- ch.06 中级层(line 1907-1940)给了 `.claude/settings.json` mcpServers 配置 + Codex `~/.codex/config.toml` mcp_servers TOML——这是**接现成 MCP server**
- **缺**:**自建 MCP server 对 internal 系统**(JIRA / 内部 DB / 监控)的完整 example
  - 没有最小 Python/TypeScript MCP server 骨架
  - 没有 STDIO / HTTP / OAuth 哪种适合 internal 的决策
  - 没讲怎么把内部 API 包成 MCP tools(tools schema 写法)
- **评价**:Marcus 最关心这个,**0/100 命中**。讲了"怎么用 MCP",没讲"怎么写 MCP"

### permission mode
- line 1277 提到 3 种模式(auto / permission allowlist / sandbox)
- /permissions / /sandbox slash 命令在假终端可触发
- **缺**:plan / acceptEdits / dontAsk 4 模式区别和 trade-off 没讲清楚
- **缺**:"怎么禁止误删生产数据"的具体配置——比如 `allowedTools: "Edit,Bash(git !push *)"` 这种 negative pattern
- **评价**:概念覆盖,落地配置缺

### PR review 自动化
- ch.07 中级层(line 2170-2190)讲了 GitHub Actions / `gh CLI` 自动用 / `claude --from-pr 1234`
- ch.07 进阶层(line 2197-2214)讲了 ultraplan / ultrareview / GitLab CI / GitHub Enterprise / multi-agent review
- **缺**:**完整 GitHub Actions YAML**——上面的全是散文,Marcus 复制不走
- **评价**:思路全有,可下载 boilerplate **0**(再次回到 #020 缺位)

---

## CLAUDE.md viewer 注释评测

10 个 annotations(实际数 > Marcus 期待的 8 个),全在 `v2-extras.js:183-194` NOTES dict:

| key | h | 评价 |
|---|---|---|
| stack | 为什么写下技术栈 | ✅ 真知灼见(AI 不写就猜,第三轮才发现 React 17 假设) |
| backend | 后端栈很容易跑偏 | ✅ "Hono on Workers"具体到栈名 |
| conv-import | import 风格属于宪法 | ✅ "PR review 时间最大杀手"——团队工程师共鸣 |
| conv-style | 告诉它"不写什么" | ✅ negative constraint > positive 真理 |
| conv-test | co-locate vs __tests__ | ✅ 真两派之争 |
| dnt-migrations | 最重要的一段 | ✅✅ "不要碰的地方比该怎么做更值得写"——production-grade insight |
| dnt-vendor | legacy 代码自有逻辑 | ✅ "AI 看到丑代码会想重构,明文禁止" |
| dnt-secrets | 最严肃的 do-not-touch | ✅ ".env / wrangler.toml 是真钱" |
| style-small | 风格偏好需要写出来 | ✅ "AI 偏向展示能力" 准确 |
| style-error | 错误处理是隐藏文化 | ✅ "throw early, log structured" 1 行哲学 |

**评价**:**这是全站最 production-grade 的一节**。文字精炼,真有 insight,资深读了会点头。
讽刺的是它是网站里**唯一不需要下载、可现场看完**的资深内容——Marcus 该夸的就这块。

---

## 决策树 ext-pick 评测

`v2-extras.js:685-704` ext-pick 树。Marcus 测的 2 个分支:

| 我点的 | 实际 option(最近匹配) | 推荐 | reason 评价 |
|---|---|---|---|
| "跨工具同步状态" | "数据 Claude 看不到" (external-data) | **MCP** | reason "GitHub issues / Slack / 数据库 → 接 MCP server, claude mcp add <name> 即可" — **方向对,深度不够**(没讲 cross-tool 状态共享是 MCP 的核心价值) |
| "commit 前 lint" | "某操作每次必须发生" (every-time) | **Hook** | reason "lint after edit / format on save → Hook,确定性触发,不需要 Claude 决定" — ✅ **准确**,production-grade |

**评价**:决策树**正确性 OK,深度不够**。每个 reason 1 句话,Marcus 想看的"为什么 Hook 不是 Skill / 为什么 MCP 不是 plugin"对比没出来。可加 anti-pattern 段就能升级。

---

## Top 3 优化建议

1. **修 calc pickBest 的 ToS 违规推荐**(P0,半 commit-sized):
   - `v2-extras.js:417-427` 加约束:`if (team > 1 && !p.perSeat) continue;`(强制 team>1 必须用 perSeat plan)
   - 副作用:小团队推荐会从 $40 跳到 $250,**这才是真实数字**,Marcus 看完才信
   - 不修这个 disclaimer 救不了——用户拿 $40 报数会被销售打脸

2. **加 `cc-team-baseline.zip` 落地包**(#020,1 commit):
   - 内容:`settings.json`(含 hooks PostToolUse/PreToolUse 完整段) + `.mcp.json`(JIRA/内部 DB 占位 server) + `CLAUDE.md template`(用 NOTES 那 10 段做 production seed) + `hooks/pre-commit-lint.sh` + `hooks/block-prod-write.sh`
   - 路径:`/site/assets/cc-team-baseline.zip` + ch.06 进阶层加 `<a href="...">下载团队 baseline 包</a>`
   - 这一步落地,**Marcus 评分立刻 +1**

3. **加自建 MCP server 完整 example**(P1):
   - ch.06 进阶层加一节"自建 MCP server 对接内部系统",给 60 行 TypeScript 骨架(MCP SDK 标准)
   - 包含 tools 注册 / params schema / error handling
   - 讲清 STDIO(本地 daemon)vs HTTP(团队共享)选型

---

## Bug 清单

| # | 复现 | 预期 | 实际 | 严重度 | fix | 已知 # |
|---|---|---|---|---|---|---|
| B1 | calc team=10 medium → CC 推荐 | 推 Team plan $250 | 推 Pro $40(1 人 plan 给 10 人用) | **P0(法律 + ROI 误导)** | `pickBest` 加 perSeat 约束 | 新发现(#016 子集但更严重) |
| B2 | calc team=50 heavy → CC 推荐 | 推 Team / Enterprise | 推 Max $640(1 人 plan 给 50 人) | **P0** | 同上 | 新发现 |
| B3 | grep "cc-team-baseline" → 0 命中 | 200(下载链接 + zip) | 404(无文件无链接) | **P1** | 加 zip 落地包 | #020 5 轮未动 |
| B4 | grep `"hooks":\\s*\\{` → 0 命中 | hooks JSON 完整段示例 | 全文 0 个 hooks 完整 settings.json 段 | **P1** | ch.06 进阶层加 30 行 hook JSON example | 新发现(#020 子集) |
| B5 | 自建 MCP server example | TypeScript 骨架 60+ 行 | 仅讲怎么用现成 MCP | **P1** | ch.06 进阶层加 example | 新发现 |
| B6 | calc 模型区分 Sonnet/Opus/Haiku | 模型选项 + cache hit 折扣 | 0 模型字段 | P1 | 重写 calc | #016 5 轮未动 |

---

## ROI 推荐

> "团队 8 人引入 CC,预估月开销 **真实约 $200(8 × Team $25 seat)**,
> 不是计算器告诉你的 $40。**主要风险**:(1) calc 推荐让 1 人 plan 多人共用,部署会被 Anthropic 销售挑战;
> (2) hooks / 自建 MCP / 团队 baseline 配置无可下载产物,自己摸 1 周才能稳;
> (3) 计算器无 cache hit 折扣建模,实际可能比 disclaimer 数字便宜 30-50%。
>
> **建议先 Z 试点**:8 人里挑 2 个最熟 git workflow + hooks 的工程师,先订 2 seat Team plan + 自己手搓 hooks/MCP/CLAUDE.md template,
> 跑 4 周生产环境后再决定是否扩到全团队。教程网站对**第一周 onboarding** 价值很高(术语对齐 / 决策树 / 5 机制对比表 / CLAUDE.md viewer 那 10 段哲学),
> 但**第 2 周开始要落地配置时,网站基本不能再帮你了**——这就是为什么 #020 是 killer 而不是 nice-to-have。"

---

## 资深个人不 ship 理由 · 一句话

教程像一本好书的目录页,**但配套代码包没附**。
Marcus 想要的是 `git clone team-cc-baseline && ./bootstrap.sh`,网站给的是 "请阅读 8 章后自己写"。
4 轮过去这个 gap 没缩。
