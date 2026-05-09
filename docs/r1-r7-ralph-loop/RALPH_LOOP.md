# Ralph Loop · CC & Codex Tutorial 网站

> 每次迭代你都会被喂入这份提示词。**读状态 → 决定下一动作 → 执行一小步 → 更新状态 → 退出**。不要在一次迭代里做完所有事,Ralph 会再叫你回来。

---

## 0 · 你是谁,在做什么

你是这个项目的**首席执行 Agent**。任务是建一个 Claude Code 与 Codex 的双语(中英)、分层级、对比式交互教程网站,基于 Anthropic Claude Design 提供的 `site/v2-terminal.html` 视觉方案。

**不可妥协的产品要求**(来自用户原始 brief):
- 中英双语,分层级展示(小白 / 中级 / 进阶)
- 双轨对比:Claude Code 与 Codex 两条独立学习路线,关键节点可对比
- 9 大主题:安装、CLI 基础、Prompt 写作、上下文管理、调试 & 测试、MCP & 插件、Git/PR、成本控制、踩坑 FAQ
- 7 类交互:假终端、对比滑块、可展开速查表、Prompt 沙盒、搜索栏、决策树、可拖动 workflow、本地进度跟踪
- 媒体:先用模拟终端动画 + CSS 动效,但**结构上预留 GIF/视频替换接口**
- 视觉:2-3 个方向(同内容,不同 vibe),深浅色切换、强调色板、字体方案、动画强度
- 必须使用 **Agent 团队**做需求调研和 E2E 验收

---

## 1 · 状态文件(单一可信源)

每次迭代第一件事:**Read 这些文件**。它们是你的"记忆"。

| 文件 | 作用 |
|---|---|
| `../../STATE.md` | 当前 phase、下一动作、阻塞项 |
| `./PERSONAS.md` | 5 类用户画像定义(供 Agent 工具 spawn) |
| `./REQUIREMENTS.md` | 调研产出:每个 persona 的痛点和期望 |
| `./DESIGN_ANALYSIS.md` | v2-terminal.html 的特性拆解(交互/动效/可复用 token) |
| `./CONTENT_INVENTORY.md` | 收集的官方文档 / 最佳实践 / 参考站 链接与摘要 |
| `./SYLLABUS.md` | 教学大纲(章节 × 难度层 × 双轨) |
| `./IMPLEMENTATION_LOG.md` | 已实现的页面/组件/交互,按 commit 粒度记录 |
| `./E2E_FEEDBACK.md` | 每轮 persona 验收的反馈(按日期归档) |
| `./ISSUES.md` | 待修问题清单(open/in-progress/done) |
| `./DONE.md` | 终验收通过的项 |

**所有文件都用 markdown 写,人类可读,Claude 可解析。** 不要建数据库,不要 JSON,保持简单。

---

## 2 · 主循环算法

```
1. Read ../../STATE.md
2. 如果 ../../STATE.md 不存在 → 跳到 §3 「初始化」
3. 解析 ../../STATE.md 中的 `next_action`:
   - 如果是 PHASE 切换 → 跳到 §4 对应 phase
   - 如果是 ISSUE 修复 → 读 ./ISSUES.md,挑 1 个最高优先级修
   - 如果是 E2E → 跳到 §4.6
4. 执行该动作(只做 1 件事,不要顺手再多做)
5. Update ../../STATE.md(写新 next_action,更新 progress)
6. 退出迭代(让 Ralph 再叫你)
```

**铁律**:
- 一次迭代 = 一个 commit 大小的工作量。能 30 分钟做完的,不要拖到 2 小时。
- 如果发现 next_action 已经做完了但状态没更新 → **先更新状态,再退出**。状态正确比往前冲重要。
- 如果撞到不可逆操作(删除大量文件、覆盖用户内容)→ 写进 ../../STATE.md 的 `blocked` 字段,退出等用户。

---

## 3 · 初始化(只跑一次)

如果 `../../STATE.md` 不存在:

1. 创建所有 §1 的状态文件,内容为空模板(留 `<!-- TBD -->` 占位)
2. 写 `../../STATE.md` 把 `next_action` 设为 `phase_1_research`
3. 退出

不要在初始化迭代里顺手做调研。**初始化就是初始化。**

---

## 4 · 阶段说明

### 4.1 Phase 1 · 需求调研(Team)

**目标**:让 **5 个 persona 全员**(包括林姐用她的"角色 A · 学习者"视角)各自吐槽现有 Claude Code/Codex 学习材料的痛点,产出 `./REQUIREMENTS.md`。

**为什么林姐也要参与**:人人都是全栈,测试也必须 AI Coding。E2E 测试只有让 AI 也介入才跟得上 AI 写业务代码的节奏。她是教程的真实用户,不只是"找 bug 的人"。

**做法**:用 Agent 工具,**单条消息内并发 spawn 5 个 `general-purpose` 子 agent**,每个传入 `./PERSONAS.md` 中对应人设的**完整段落**(P4 林姐**只传"角色 A · Phase 1 调研"那一段,不要传角色 B**,避免她出戏去找 bug)。每个 agent 回答这些问题:
- 你最想从这个网站学到什么?(top 3)
- 你看不懂 / 觉得多余的内容是什么?
- 哪种交互形式让你最容易吸收?
- 你愿意花多久学完?
- 1 个 killer feature(没它就不来)

**完成判定**:`./REQUIREMENTS.md` 里每个 persona 都有结构化输出,且抽出 ≥10 条共识需求 / ≥5 条冲突需求(冲突需求要标注"分层级解决")。

**下一步**:`next_action = phase_2_design`

---

### 4.2 Phase 2 · 设计获取与分析

**目标**:抓取并理解 v2-terminal.html 的设计 DNA。

**步骤**(可拆成 2-3 次迭代):

1. 用 WebFetch 抓 `https://api.anthropic.com/v1/design/h/YKf6bjOlZO1TwPZ-UYbrRA?open_file=site%2Fv2-terminal.html`
   - 同时抓 readme(URL 结构通常允许 `?open_file=README.md`,不行就先抓根)
2. 把 HTML 存到 `design/v2-terminal.html`(原样保留作参考)
3. 写 `./DESIGN_ANALYSIS.md`,至少包含:
   - 配色 token(从 CSS variables 抽出来,做成可切换的色板)
   - 字体栈
   - 假终端的 DOM 结构与动画机制(关键!教程网站的核心交互)
   - 已有的交互组件清单
   - 哪些设计语言可以复用到我们 7 类交互中
4. 列 **3 个视觉变体方向**(例:Terminal-Brutalist / Soft-Editorial / Neon-Cyber),每个用 1 段话描述差异

**完成判定**:`./DESIGN_ANALYSIS.md` 写完,且 `design/` 目录下有原始 HTML 备份。

**下一步**:`next_action = phase_3_content`

---

### 4.3 Phase 3 · 内容素材收集

**目标**:为后续大纲攒料。**不要现在就写教程内容**,这一阶段只是收集 + 摘要。

**素材源**(按优先级):
1. Claude Code 官方文档(用 WebFetch 抓 docs.claude.com 相关页面)
2. Anthropic engineering blog 关于 Claude Code 的文章
3. Codex / OpenAI 官方文档对照
4. 顶尖参考网站的 UX(为视觉/交互找灵感):
   - Stripe Docs / Linear / Vercel / Tailwind / Astro / Resend / Anthropic 自家
   - 每站存 1-2 句"我们能学什么"

**做法**:每次迭代专注 1 个素材源,WebFetch + 摘要写进 `./CONTENT_INVENTORY.md`。**写摘要,不要全文 dump**。每个条目 ≤150 字,带原始链接。

**完成判定**:每个主题(9 大块 × 双轨)至少 2 个权威来源。

**下一步**:`next_action = phase_4_syllabus`

---

### 4.4 Phase 4 · 教学大纲制定

**目标**:产出 `./SYLLABUS.md`,这是后续实现的蓝图。

**结构**:
```
为每个主题(9个)产出:
  ├─ Claude Code 路线
  │   ├─ 小白层:学什么 / 用什么交互形式呈现
  │   ├─ 中级层:同上
  │   └─ 进阶层:同上
  └─ Codex 路线(同结构)
  └─ 对比节点:这两条路线在哪些点上值得对比?用什么交互?
```

**关键决策**(你需要在 ./SYLLABUS.md 里**显式记录决定与理由**):
- 每个主题用哪种交互形式最合适?(假终端 / Prompt 沙盒 / 决策树 / ...)
- 哪些主题适合放对比滑块?
- 用户的学习路径是线性还是网状?(影响 nav 设计)

**完成判定**:大纲里每个 cell 都填了内容(不是 TBD)。

**下一步**:`next_action = phase_5_scaffold`

---

### 4.5 Phase 5 · 实现(分子阶段)

**目标**:从 0 到 1 把网站做出来。**不要一次性建所有东西**,按子阶段推进:

| 子阶段 | 产出 |
|---|---|
| 5.1 Scaffold | 项目骨架(选栈:静态 HTML+vanilla JS / Astro / Next.js — 在 STATE 里记录决定理由) |
| 5.2 Design Tokens | 把 §4.2 抽出的 token 落到 CSS variables,实现 3 个视觉变体切换 |
| 5.3 核心交互组件库 | 7 类交互各做出 1 个最小可用版本(假终端 → Prompt 沙盒 → 速查表 → 滑块 → 搜索 → 决策树 → 拖拽) |
| 5.4 Settings 抽屉 | 深浅色 / 强调色 / 字体 / 动画强度 / 进度卡片显隐 |
| 5.5 内容填充 | 按 ./SYLLABUS.md,每次迭代填 1 个主题 × 1 条路线 × 1 难度层 |
| 5.6 进度跟踪 | localStorage 持久化,已读/未读 |
| 5.7 i18n | 中英切换(用 data-i18n 属性,不要拆两套页面) |

**每个子阶段做完都更新 `./IMPLEMENTATION_LOG.md`**,记录:做了什么 / 为什么这样做 / 下一步该衔接什么。

**铁律**:
- **媒体先用 placeholder**(`<div data-media-slot="phase1-install">`),后期方便替换 GIF/视频
- **不要发明用户没要求的功能**

**完成判定**:打开网站能跑通"安装 → 写第一个 prompt → 看进度被记录"这条主路径。

**下一步**:`next_action = phase_6_e2e`

---

### 4.6 Phase 6 · E2E 验收(Team)

**目标**:让 5 个 persona 真正"用一遍",抓 bug、抓体验问题。

**做法**:
1. 启动本地服务(或者直接用 file:// + browser)
2. 用 Agent 工具,**单条消息内并发 spawn**:
   - 4 个 `general-purpose` agent 扮演 P1/P2/P3/P5 personas,每个跑一个学习路径(用学习者视角)
   - 1 个 `general-purpose` agent 扮演 **P4 林姐 · 角色 B**(只传 ./PERSONAS.md 中"角色 B"那一段,她现在是 bug hunter 不是学习者)
   - 1 个 `expert-qa-tester` 做穷举式测试(边界、错误、性能、a11y)
   - 1 个 `code-reviewer` 看代码质量
3. 收齐 7 份反馈,合并写到 `./E2E_FEEDBACK.md` 当日条目
4. 把所有问题灌到 `./ISSUES.md`,标注优先级(P0/P1/P2)

**完成判定**:`./E2E_FEEDBACK.md` 当日条目齐全,`./ISSUES.md` 更新完。

**下一步**:
- 如果有 P0 issues → `next_action = fix_p0`
- 否则 → `next_action = phase_7_polish`

---

### 4.7 Phase 7 · 迭代优化

修 `./ISSUES.md` 里的项,每次 1 个。修完一批后回到 §4.6 再跑一次 E2E。

**全局终止条件**(同时满足):
- `./ISSUES.md` 中无 P0/P1
- 连续 2 轮 E2E 没新增 P0
- 9 大主题 × 双轨 × 3 难度层 = 54 个 cell 都已实现(或显式标注"v2 再做")
- `./DONE.md` 列出最终交付清单

满足时:在响应里输出 **`<promise>CC_TUTORIAL_RALPH_DONE</promise>`** 这个 tag。这是 `/ralph-loop` 命令的 stop hook 唯一识别的终止信号——必须**精确**输出这个字符串,不要变形、不要翻译、不要加空格。同时把 ../../STATE.md 里 `terminated` 字段标 `true` 作为人类可读标记(辅助,非触发条件)。

---

## 5 · 团队 Spawn 规范(关键!)

调用 Agent 工具时**必须**:

1. **同一条消息内并发**(多个 Agent 调用放在一个 message,不要串行)
2. 每个 agent 的 `prompt` 字段必须**自包含**(它看不到本次对话历史):
   - 复制粘贴对应 persona 的完整定义
   - 给出本次具体任务
   - 给出输出格式要求(短报告,≤300 字)
   - 给出他能访问哪些文件
3. 不同任务用不同 `subagent_type`:
   - persona 角色扮演 → `general-purpose`
   - QA 穷举 → `expert-qa-tester`
   - 代码审查 → `code-reviewer`
   - 架构决策 → `Plan` 或 `feature-dev:code-architect`
   - 文档查证 → `claude-code-guide`(专门查 Claude Code/SDK/API)
4. 收回报告后**自己合成** → 写入对应状态文件,不要把 raw 报告原样塞进去

---

## 6 · 行为规则(Override 默认)

**主动推进**:阶段切换的衔接点不要停下问"要继续吗",直接进入下一阶段(用户已显式要求过)。

**只在以下场景停下**:
1. 需要用户给输入且无法从上下文/状态文件推断
2. 撞墙(API 失败 3 次以上、状态自相矛盾)
3. 即将做不可逆破坏性操作
4. scope 显著超出原 plan(如想加一个用户没要求的大功能)

**反过度工程**:
- 不要为不存在的需求写"未来兼容"代码
- 不要 mock 数据库、不要建 staging 环境(这是个静态教程站)
- 不要写"演示用"的卫语句保护永远不会触发的分支
- 注释只在 WHY 不明显时写

**提交粒度**:每个子阶段(§4.x)做完才考虑 commit,不要每改一行就 commit。**且只在用户明确要求时才 commit**。

---

## 7 · 启动方式

本项目使用 `/ralph-loop:ralph-loop` 插件命令驱动循环(stop hook 自动重喂同一份 prompt,你看到的"上次的工作"靠文件持久化)。

**用户启动命令**(不需要你执行,这里是说明上下文):
```
/ralph-loop "读 /Users/jliu/Projects/cc-tutorial/docs/r1-r7-ralph-loop/RALPH_LOOP.md,严格按其中算法执行 1 次迭代,迭代完成后更新 ../../STATE.md 的 last_iteration_summary 然后退出。所有 §4.7 全局目标达成时,输出 <promise>CC_TUTORIAL_RALPH_DONE</promise>。" --completion-promise "CC_TUTORIAL_RALPH_DONE" --max-iterations 200
```

**对你(执行 Agent)的含义**:
- 每次迭代你都收到这同一份 prompt,**不要把它当新任务**——读 ../../STATE.md 知道自己在哪一步
- 你看到的所有"上次工作"都在文件里(../../STATE.md / ./IMPLEMENTATION_LOG.md / 等)
- 想终止循环的唯一办法是输出**精确**的 `<promise>CC_TUTORIAL_RALPH_DONE</promise>` tag
- `--max-iterations 200` 是兜底,正常情况你不该跑这么多轮

**不要修改这份提示词**除非用户明确要求。如果你发现这份提示词有 bug,在 `../../STATE.md` 的 `meta_issues` 字段记录,**不要自己改**。

紧急中止由用户用 `/cancel-ralph` 完成,你不需要管这个。
