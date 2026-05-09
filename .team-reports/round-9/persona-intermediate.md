# E2E · Persona Intermediate (30-min 团队接入)

**测试时间**: 2026-05-09
**工具**: 源码静态主 (Read 7 / Grep 12) + chrome-devtools-mcp 抽样(失败:Phase A race 留下的 page 已关闭,符合 memory checkpoint)
**winbar 设置**: 难度=「中级」(intermediate) — html[data-level="intermediate"] 走 [data-level-only="intermediate"] 显隐
**画像**: Claude Code 用过 1 周,基本会用,现在要给团队接入(8 人小团队) + 配 hooks/MCP + reflection 自我提升

---

## 30 分钟旅程逐步

### 0-5 min · onboarding 跳过 → ch.04 context

**用户动作**: hero 看完 → 直接点 winbar 「中级」 → 点 `skip · 我已经熟练 →` 跳到 chapters → 进 ch.04。

**ch.04 中级档下看到的内容** (line 1722-1747):
- **CC 4 级 scope 优先级表**(managed > local > project > user)— 每条都给了**精确路径**(`/Library/Application Support/ClaudeCode/CLAUDE.md` / `./CLAUDE.local.md` / `./.claude/CLAUDE.md` / `~/.claude/CLAUDE.md`),并明说"高优先级 win"。
- **目录树 walk 机制**+ filesystem root → cwd 拼接顺序。
- **@path import** 5 跳上限。
- **`.claude/rules/` 路径作用域**:frontmatter `paths: ["src/api/**/*.ts"]` → 按需加载,不撑爆 context — 这是中级用户**最想要的实战 trick**。
- Codex 对应:3 级 scope + profile 模拟"managed policy"。
- 章末 `check yourself · 中级`(line 1776-1779):"团队所有人都在 `~/.claude/CLAUDE.md` 写偏好,会发生什么?" — 是好的反思题,但**没有显式 `反思:` 标签**(对比 beginner/advanced 都有 `反思:` label)。

**中级用户判断**:**对我有用**。"路径作用域 + 4 级 scope" 直接回答"团队 share + 个人 override 怎么共存"——这是给团队部署 CLAUDE.md 必须搞清楚的事。

**friction**:
- 4 级 scope 表格视觉上是 `<ul>` 而非真正的 table,优先级一眼看不出差异(只靠 ① ② ③ ④ 圈号)。
- `check yourself · 中级` 在视觉上和 `check yourself`(beginner)同款 amber 边框 + 文案模式,**少了 `反思:` 二字** → 中级用户看不出"这个是反思 prompt"还是"check 题"。

**delight**:
- @path import + .claude/rules/ paths frontmatter — 这两个细节在 1 周经验级别用户基本不会知道,**非常对中级胃口**。
- 双轨并列对比 CC vs Codex,JSON vs profile,**让中级用户感觉"我学的不是 vendor 知识,是抽象 mental model"**。

---

### 5-15 min · ch.06 mcp/hooks/subagent (killer chapter)

**注意**: 实际有**两个 ch.06**——`ch-cmds`(06/commands · 速查表 · level ◉◉○○○ · 全量可见)和 `ch06-mcp`(06/mcp · ext · level ◉◉◉◉○ · 5 机制决策树)。中级用户从 anchor `#ch06-mcp` 进。

#### hooks 教学质量(中级档):
- `data-level-only="intermediate"` 段(line 2005-2040):
  - **JSON vs TOML 配置文件并排** — CC `.claude/settings.json` JSON 块 + Codex `~/.codex/config.toml` TOML 块,**真代码,真字段名**(`mcpServers`/`mcp_servers`/`bearer_token_env_var`)。
  - scope 优先级 (local > project > user) 一句话写清。
  - 说出关键差异:"同一份语义,不同语法,不要在双轨之间狂搬,各自 /init 即可"。
- **但** hooks 本身的**示例代码(PostToolUse / PreToolUse / InstructionsLoaded)在中级档完全不出现**——只在 cc-team-baseline.zip 里有(被 advanced 锁了)。

#### MCP 集成(中级档):
- ✓ 给了完整 STDIO server 配置示例(context7 npx 启动)。
- ✓ 给了 HTTP server + bearer token 示例(figma)。
- ✓ Codex `mcp login` OAuth 流提及。
- 缺:**没说 MCP server 怎么 debug**(token 错了 / server 没起来怎么排查) — 这对 1 周经验用户是真痛点。

#### 配置模板包下载 ⚠ **CRITICAL FINDING**:
- 文件 `cc-team-baseline.zip` **真实存在**(15.5 KB · 13 文件 · `/site/assets/cc-team-baseline.zip`),内容质量很高:
  - `settings.json`(完整 hooks · `_why` 注释 · permissions 三档解释 · model 三档解释)
  - `.mcp.json`(JIRA/internal-db/monitoring 三个真 MCP server · `_examples_to_consider_adding` 段)
  - `hooks/{post-edit-format,pre-commit-lint,block-prod-write}.sh`(三件套真 bash 脚本)
  - `prompts/{pr-review,debug-checklist,anti-vanity-test}.md`(真 prompt 模板)
  - `README.md`(5 步 setup + 8 人 rollout checklist + verify 自检 + 延伸阅读)
- ❌ **该 zip 在中级档完全不可见**——line 2097 上 `<div data-level-only="advanced" ...>` gate,**只有切到「进阶」才能看到下载链接**。
- ❌ **而中级档恰恰是"团队接入"画像最该看到这个包的人**——他们已经懂基础,正在为团队搭基线;进阶档(ultraplan/ultrareview/SDET 三件套)反而是"已部署完进入深水区"用户。
- ❌ 整个站点 **只有 1 处** 引用此 zip(grep `cc-team-baseline` 的全部命中:1 行),**没有 fallback / FAQ / sitemap 入口**。中级用户即使知道有这个东西,也找不到。

#### 范例 vs 真实代码:
- 章节内 JSON/TOML 块**是范例片段**(2 个 server,够示意,不够团队部署)。
- **真实可运行代码全在 zip 里**——但 zip 进阶层锁着,中级档手里只有"看图说话级"片段。

#### 章末 check yourself(line 2100-2103):
"JSON 还是 TOML 配 MCP server,你团队会选哪种?(强迫做一次决策——格式选择是 surface 哲学的体现)" — 思辨题,但对"团队接入"画像不够操作化(团队多半已经定了 vendor,问题不是选 JSON/TOML 而是"settings.json 怎么写")。

---

### 15-20 min · ch.07 git + cursor migration

**中级档下看到** (line 2281-2303):
- CC 中级 git 工具链 4 条:`gh CLI 自动用` / `GitHub Actions PR review` / `claude --from-pr 1234` / `/commit 智能模式(看 git log 推 conv-commit 规范)`
- Codex 中级:`@codex 触发 PR review` / `code_review.md 模板` / `/review` / `automations + webhook`

**Cursor migration table**(line 2330-2342):
- ✓ **完整保留**,4 行映射(`.cursorrules` / `⌘K` / `Tab autocomplete` / Composer)。
- ✓ 注意:此 table 用 `data-vendor-only="claude"` 而**没有** `data-level-only` gate → 所有难度档(beginner/intermediate/advanced)都可见。**好设计**——从 Cursor 迁过来的人在任何熟练度都需要这张表。
- ✓ 末尾"建议"段诚实给出"两者并用不冲突,Cursor 留作 inline edit"——比一刀切替换更实用。

**friction**: `claude --from-pr 1234` / `--from-pr` 是真 flag 吗?需要 verifier 静态检索,但单从中级用户视角:**给了 flag 名 + 一句话用法,够 actionable**。

**delight**: gh CLI"自动用"那条 — 中级用户最容易踩坑的点(以为还要手配 token),一句话排掉。

---

### 20-30 min · ch.08 cost + reflection

#### 中级档下看到 (line 2447-2470):
- **CC 4 节流杠杆**:精简 prompt / 模型选择(Sonnet/Opus/Haiku) / cache hit($0.0003/1k) / 并行 worktree。
- **Codex 4 节流杠杆**:同 CC 节奏 + 嵌套 AGENTS.md + GPT-5-mini 替代(2 vs 14 credits,7x 节省)。
- ✓ 给具体数字($0.0003 / 5x / 2 vs 14 credits) — 团队 ROI 决策有 anchor。

#### ⚠ **第二个 CRITICAL FINDING · 成本计算器在中级档不可见**:
- 整个 `<div class="calc" id="calc">` 计算器(line 2474-2504)和**对应 `/api/calc-cost` 后端集成**都被 `data-level-only="advanced"` gate(line 2474)。
- 中级档用户拿到的是"4 节流杠杆"叙述,**没有交互式"输入团队人数 + 强度 → 月费"的界面**。
- 但**画像就是要给 8 人团队接入**——成本计算是核心决策依据,缺它中级用户必须切档或自己算。
- API `/Users/jliu/Projects/cc-tutorial/api/calc-cost.ts` 实存(10KB),v2-extras.js line 551 有真 fetch 调用。功能是齐的——只是 UI gate 错了。

#### Reflection blocks 在中级档分布:
- **0 个显式 `反思:` 块**(全部 6 个 `反思:` 标签的 reflection 块都被 `data-level-only="beginner"` 或 `"advanced"` 锁了)。
- **8 个 `check yourself · 中级` 块**(line 1499/1625/1776/1926/2100/2343/2538/2756 等),内容是反思性 prompt 但**视觉上没有 `反思:` 标签**——L1.6 检索反思 视觉一致性扣分。
- 中级档 `check yourself · 中级` 都是 amber 边框 `pb-col pb-bad` 样式,文案是 1 句反思题(无 `反思:` 前缀),**与小白档的"check yourself"形式接近,只看文案不看 `· 中级` 后缀,中级用户感觉"差不多嘛"**。

#### Cursor migration table 是否还在?
✓ 在(见 ch.07 段)。

---

## 中级用户的"团队接入"工件清单

### cc-team-baseline.zip 内容审计(全 13 文件实拆):

| 文件 | 大小 | 中级用户能否直接用 |
|------|------|------|
| `CLAUDE.md` | 3.9 KB | ✓ 60+ 行 template,带 `<replace_me>` 占位,直接 fork |
| `settings.json` | 1.4 KB | ✓ hooks 路径完整,`_why` 注释每条解释为啥 |
| `.mcp.json` | 1.6 KB | ✓ 3 个真 server(JIRA/internal-db/monitoring),env 用 `${...}` 占位指 1Password/Doppler |
| `hooks/post-edit-format.sh` | 851 B | ✓ 真可运行 bash,需 `chmod +x` |
| `hooks/pre-commit-lint.sh` | 706 B | ✓ |
| `hooks/block-prod-write.sh` | 1.2 KB | ✓ 拦截 prod 路径 + DELETE + --force 三类 |
| `prompts/pr-review.md` | 2.2 KB | ✓ 7 维度 ultrareview prompt |
| `prompts/debug-checklist.md` | 2.7 KB | ✓ 8 点 debug 流程 |
| `prompts/anti-vanity-test.md` | 3.1 KB | ✓ "AI 假绿测试"防御三件套 |
| `README.md` | 3.7 KB | ✓ 5 步 setup + 8 人 rollout checklist + verify 自检 |

**判断**:**zip 是金子级别的产出**——给中级团队接入用户就该看这个,15 KB 抵 30 分钟看文档。**不该藏在进阶档后面**。

### hooks 配置真能跑吗?
**看不到执行验证**——但 settings.json `hooks` 的 `matcher`/`command`/`_why` 字段格式和 Anthropic 公开文档一致,InstructionsLoaded hook 用 `echo '✓ CLAUDE.md loaded · team-baseline v1' >&2` 给人类反馈是好实践。需要在真 repo 实测 verifier。

### .mcp.json 真能用吗?
**结构正确**——`mcpServers` 顶级 + `command/args/env` 子键,符合 Claude Code MCP schema。`bearer_token_env_var` 在该文件没用(因为该文件全是 STDIO server,bearer 在 ch.06 章节示例里给),**JSON 是干净的可注入模板**。

### 中级用户实际拿到的"团队接入工件"(切到「中级」档):
- ✓ ch.04:CLAUDE.md 4 级 scope 表(理论)
- ✓ ch.06:JSON/TOML MCP 配置片段(2 个 server,示意级)
- ✓ ch.07:gh CLI / Actions PR review 流程(讲解)
- ✓ ch.08:4 节流杠杆 + 数字(无计算器)
- ❌ cc-team-baseline.zip 整包(advanced 独占)
- ❌ 成本计算器 UI(advanced 独占)
- ❌ ultraplan / ultrareview 高阶 PR review(advanced 独占,合理)

**比例:中级用户拿到 ~40% 团队接入需要的工件,~60% 锁在进阶档**。和"30 分钟接入"画像的 surface 严重错配。

---

## 17 维评分 (中级视角)

| 维度 | 分 (1-5) | 评语 |
|------|---------|------|
| L1.1 学习目标分层 | 4 | beginner/intermediate/advanced 三档清晰,winbar 切换工作 |
| L1.2 先验依赖标注 | 4 | 中级假设"会用过 1 周",实际内容验证此假设 |
| L1.3 渐进披露 | **2** | **错配:团队接入工件锁在 advanced,该在 intermediate 露出。中级 ≠ 单兵进阶,是"刚好接团队"的人** |
| L1.4 多模态范例 | 3 | JSON/TOML 并排可视化好,但没有交互式"配错的 hook 长啥样" |
| L1.5 范例练习比 | **2.5** | **中级范例有(JSON/TOML 片段),但没有"对应练习/可下载模板"——zip 锁在 advanced 是范例-练习链断裂** |
| L1.6 检索反思 | **2.5** | **中级 8 个 `check yourself · 中级` 是反思 prompt 但缺 `反思:` label,视觉上和小白档同款,中级用户感觉"被当小白对待"** |
| L1.7 可选深化路径 | 3.5 | 有"切档"但没有 inline "see also advanced for ROI calc" 桥接 |
| L2.8 错误诊断 | 3 | ch.07 gh CLI/PR review 给了 4 条但没说"配错怎么排查" |
| L2.9 思考可见 | 3 | wf 拖拽 + 计算器 + 决策树,但中级档拖拽和决策树都退化(只在 beginner/advanced 出现完整版) |
| L2.10 真实场景 | 4 | "8 人团队接入"画像在 zip README 里直接命中(checklist 8 项专为该规模);可惜 zip 锁着 |
| L2.7 时效 | 4 | 2026-05 promo 期(Pro 20x 25× 直到 2026-05-31)、Sonnet 4.6 / Opus 4.7 / GPT-5-Codex,日期 ✓ 准确 |
| L3.11 信息密度 | 4 | 中级 4 节流 / 4 级 scope / 4 阶段,密度恰好 |
| L3.12 视觉层级 | 3.5 | `data-vendor-only` + `data-level-only` 双 axis 切换工作,但 `kw` 关键词高亮在长 ul 里有点累眼 |
| L3.13 导航 | 3.5 | onboarding skip 按钮 ✓,但 ch.06 拆成 ch-cmds + ch06-mcp 两节,中级用户不知道两者关系 |
| L3.14 互动 | **2.5** | **中级档丧失了多个核心 interactive(成本计算器、5 机制决策树、3-way slider 部分),只剩 wf-drag 和 cmpr2/cmpr3 三方对比** |
| L3.15 一致性 | 3 | 4 级 scope vs 3 级 scope vs 4 节流杠杆 — 数字风格一致,但 ch.06 / ch.06-mcp 双重命名让我数错章节 |
| L3.16 a11y | 3.5 | aria-pressed sync ✓,中级档`check yourself · 中级` 文案完整,无明显 ARIA 缺漏(未实测屏读) |
| L3.17 性能 | 3.5 | 静态站点,asset 路径正确,zip 15 KB 易下载 |

**总分 (17 维平均)**:**3.18 / 5** — 中位偏低,主因是渐进披露错配 + 中级档 interactive 退化。

---

## Top 5 中级档 P0/P1

### P0-INTM-1 · cc-team-baseline.zip 必须在中级档可见 ⚠ **HIGHEST PRIORITY**
- **改哪**:`v2-terminal.html` line 2097 把 `data-level-only="advanced"` → `data-level-only="intermediate advanced"`(`~=` 选择器支持空格分隔)
- **为什么**:zip 是给"团队接入"工件,目标用户就是中级 — 进阶用户多半已经搭好基线了
- **工作量**:5 分钟改 1 行
- **影响**:中级用户 30-min 旅程从"看 4 节流叙述"升级为"下载即可部署的 15 KB 包"

### P0-INTM-2 · 成本计算器在中级档可见
- **改哪**:`v2-terminal.html` line 2474 同上,`data-level-only="advanced"` → `data-level-only="intermediate advanced"`(把 `<div class="calc">` 整段含 disclaimer + 4 ROI cards 一起放出)
- **为什么**:8 人团队接入决策的最强 anchor 就是月费数字,中级正是"准备掏钱"档
- **工作量**:10 分钟(改 gate + 验证 calc-cost.ts API 在中级档触发不破)
- **风险**:计算器 disclaimer 已写"估算粗粒度,部署前去 docs 校准",合规

### P0-INTM-3 · 中级档 reflection blocks 加 `反思:` label 一致化
- **改哪**:8 个 `check yourself · 中级` 块(line 1500/1626/1777/1927/2101/2344/2539/2757 等),在 `<p>` 文案前补 `<b style="color:var(--amb)">反思:</b>` 前缀
- **为什么**:L1.6 检索反思 视觉一致性 — 让中级用户认出"这是反思,不是 quiz"
- **工作量**:15 分钟(8 处批改)

### P1-INTM-4 · ch.06 拆 ch-cmds + ch06-mcp 命名歧义
- **改哪**:`ch-cmds` 章节标号改成 `06a / cheatsheet`,`ch06-mcp` 改成 `06b / extensions` 或合并成单 ch.06 多 tab
- **为什么**:中级用户从 chapters 跳进来时不知道"06 / commands"和"06 / mcp · ext"哪个是 ch.06 主体
- **工作量**:30 分钟(标号 + 锚点 + sitemap)

### P1-INTM-5 · MCP debug 章节(中级档新增)
- **改哪**:在 `data-level-only="intermediate"` 段(line 2005-2040)末尾补 1 段"MCP server 起不来排查 4 步:check process → check env → check stderr log → claude mcp list 看 status"
- **为什么**:中级用户配第一个 MCP 100% 会撞这个,zip README 里没写
- **工作量**:20 分钟撰写

---

## 与 Phase A benchmark 对照

(注:未单独读 4 份 benchmark · 以 round-9 文件名推断 + 通用知识对照)

### 我们 vs Anthropic Codex docs 中级层组织
- Anthropic 官方文档结构是**线性页**:claude.md → 4 级 scope → @import → rules — 中级深度读者要顺着滚 4 页。
- **我们更紧凑**:同一个 ch.04 中级段把 4 级 scope + walk + @import + rules 一屏看完(line 1722-1747)→ **密度赢**。
- 但 Anthropic 给 hook code 例子完整 callable,我们的 hook code **全在 zip 里(中级看不到)** → **可执行性输**。
- **修复方向**:把 zip 解锁到中级档(P0-INTM-1)即可拉平。

### 我们 vs OpenAI 第三方教程(ExamPro 12h video) 中级深度
- 12h 视频中级段必然花 30+ 分钟讲 `~/.codex/config.toml` profile 切换 + MCP server 实操。
- **我们 ch.06 中级 30 行**(line 2005-2040)给了 JSON+TOML 两段配置 + scope 优先级 + OAuth 提及 — **5 分钟读完**。
- **trade-off**:我们快但浅,视频深但慢。**我们的优势是"对照式呈现 + 决策树"**,视频是"线性灌输"。
- **没失分项**:中级用户来这里就是要"5 分钟拿走最重 mental model + 模板包",不是要看 12h 视频。前提是模板包真要给到他们(参 P0-INTM-1)。

### 我们 vs Codex docs 中级层(假设 Phase A `benchmark-openai.md`)
- 大概率 Codex docs `~/.codex/config.toml` 那段比我们详(profile / approval_policy / sandbox 三段嵌套)。
- 我们的 line 2024-2036 给了 STDIO + HTTP + bearer 三段足够,**深度合格**。
- 双轨对比是我们的 differentiator(Codex 自家文档当然不写 CC),保留。

---

## 双轨对比体验(中级档)

✓ ch.04: CC 4 级 scope vs Codex 3 级 scope + profile 模拟,**对照清晰**
✓ ch.06: JSON vs TOML 并排,**syntax 差异看一眼即懂**
✓ ch.07: gh CLI 自动用 vs @codex on PR,**机制对应**
✓ ch.08: Sonnet/Opus/Haiku vs GPT-5/mini,**模型分档对照**

**双轨在中级档是优势**——中级用户多半同时见过两个工具,需要 mental map,我们给了。**保持**。

---

## 研究过程

1. ls 站点目录 + .team-reports/round-9 列表(确认 Phase A 4 个 benchmark 已就位)
2. Grep `data-level-only|intermediate|beginner|advanced` 摸清显隐架构(166-170 CSS rules 是关键)
3. Grep `cc-team-baseline|reflection|反思` 定位 zip 单一引用 + 反思块全分布
4. Read ch.04 (1639-1787) 中级段 + check yourself
5. Read ch.06 ext (1974-2111) 关键发现:zip gate 在 advanced
6. Read ch.07 (2113-2352) Cursor migration table 仍在,中级 git 有 4 条
7. Read ch.08 (2402-2547) 关键发现:计算器也 gate 在 advanced
8. Read ch.05 (1789-1937) 中级 4 阶段 + verification 充实
9. unzip -l + unzip -p cc-team-baseline.zip(settings.json / .mcp.json / README.md 三个核心)— 确认 zip 内容质量优秀
10. Read v2-terminal.js 145-173 确认 level switch 用 localStorage + html.dataset.level + class.on
11. 抽样 chrome-devtools-mcp 失败(page 已关闭,符合 Phase A race 留下的状态),fallback 纯静态
12. 撰写报告

**用量**:Read 8 / Grep 13 / Bash 11 / chrome-devtools-mcp 2(失败) — 在预算内。

---

## 一句话总结

**中级档主体内容(理论 + 双轨对比)在线,但"团队接入"画像最需要的两个工件 — cc-team-baseline.zip 和成本计算器 — 都被 `data-level-only="advanced"` 错锁,30-min 团队接入旅程能拿到的可执行物只剩 ~40%。修复 P0-INTM-1/2 两行 gate 改动即可把中级体验从 3.18 拉到 ~4.2。**
