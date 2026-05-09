# Benchmark: 互动平台 + 中文社区代表

> Round 9 教学法 lens · agent: bench-interactive (retry)
> 评分制: 1=缺失 / 2=弱 / 3=合格 / 4=强 / 5=标杆
> 重点: **L3.14 互动深度** · **L1.4 Bloom 应用层**

---

## A · 互动课程平台

### 入选 1: DeepLearning.AI — Claude Code: A Highly Agentic Coding Assistant
- URL: https://learn.deeplearning.ai/courses/claude-code-a-highly-agentic-coding-assistant/
- 描述: Andrew Ng × Anthropic Elie Schoppik 联合短课, 11 视频课 + 1 阅读 + 1 测验, ~120 min, 含 Jupyter notebook 实操、GitHub Issue 自治 PR、Figma MCP 三个项目。

#### 17 维评分

| 维度 | 分 | 证据 |
|---|---|---|
| L1.1 Diataxis | 4 | 视频课程 = Tutorial 主导, 阅读+Quiz 兜底 Reference, How-to 通过 Jupyter 实操承担; 缺独立 Explanation 章。 |
| L1.2 认知负荷 | 4 | 每节 9-17 min, 单一主题; Lesson 7 "并行多 feature" 略密集但有暂停点。 |
| L1.3 渐进披露 | 5 | 1→2 概念 → 4 setup → 5-6 单 feature → 7 多 feature 并行 → 8 Hooks → 9-10 真实项目, 严格阶梯。 |
| L1.4 Bloom 6 | 4 | Apply (Jupyter 实战) + Analyze (refactor notebook) + Create (Figma→app), 但仍以"看 Elie 演示"为主, 学员主动 Create 的脚手架不强。 |
| L1.5 范例:练习比 | 3 | 视频示范多, 配套 notebook 可下载但无强制 checkpoint; quiz 仅 7 min。比例约 8:2 偏 worked-example。 |
| L1.6 检索/反思 | 3 | 末尾 Graded Quiz + "Prompts & Summaries" 阅读做反思, 但无间隔重复或自评 rubric。 |
| L2.7 时效准确 | 5 | 由 Anthropic 官方工程师授课, MCP/subagent/Hooks 均为 2026 最新形态。 |
| L2.8 概念-范例-反例 | 3 | 范例丰富, 反例(failure mode 演示)几乎没有。 |
| L2.9 心智模型 | 4 | "highly agentic"框架贯穿全程, 把 CC 定位成"分钟级自治"而非补全, 学员能建立正确 mental model。 |
| L2.10 信息密度 | 4 | 每分钟密度高, 但视频本身可暂停; 不会过载。 |
| L2.11 跨章节链接 | 3 | 顺序线性, 课内 cross-ref 较弱; 通过 "Prompts & Summaries" 阅读做事后回看。 |
| L3.12 入口分流 | 2 | 单一 linear pathway, 没有"工程师/PM/小白"角色分流。 |
| L3.13 导航/搜索 | 3 | 左侧 lesson list + "My Learning" dashboard, 但课内无全文搜索。 |
| **L3.14 互动深度** | **4** | Jupyter notebook 真实可跑 + GitHub/MCP 真实集成; 但视频本身仍是被动播放, 不像 Scrimba 可"暂停就改代码"。Quiz 是低阶选择题。 |
| L3.15 进度持久化 | 4 | "My Learning" 跨设备同步进度+完成度。 |
| L3.16 多语言 | 3 | 仅英文+西语字幕, 无中文界面/转写。 |
| L3.17 a11y | 4 | 字幕/速度/PiP/quality 切换/响应式 nav 齐全, 符合 DLAI 平台基线。 |

#### Top 3 Best Practices
1. **真实工件作为 capstone**: Jupyter notebook 可下载, 学员在自己机器跑真 e-commerce 数据 → Bloom Apply/Analyze 落地。
2. **官方工程师讲师 = 时效×权威双满分**: Elie 直接展示 Anthropic 内部 workflow (Git worktrees + 多 subagent), 课程随产品更新滚动。
3. **120 min 极限压缩**: 11 节短视频, 不堆 fluff; 把"上手→并行→GitHub 自治→Figma→app"完整链路压在 2 小时内, 适合工作开发者。

#### Anti-patterns
- 视频被动观看, 没有 Scrimba 式"在课内编辑代码"; Bloom 顶端 Create 靠学员自驱, 容易半途而废。
- 单一线性路径, 不为 PM/初学者分流, "Notes"是第 3 节而非可跳过的 onboarding。
- 反例/失败演示几乎为零, 学员没机会 Evaluate "什么时候 CC 会做错事"。

---

### 入选 2: Scrimba — Vibe Coding with Claude Code (via Coursera)
- URL: https://www.coursera.org/learn/introduction-to-claude-code
- 描述: Scrimba 招牌"scrim"格式 (录制 DOM 事件而非像素), 学员可暂停视频直接编辑讲师代码; 12 视频 (48 min) + 1 graded assignment (15 min) + calendar app project, intermediate (需 JS 基础)。

#### 17 维评分

| 维度 | 分 | 证据 |
|---|---|---|
| L1.1 Diataxis | 3 | Tutorial 强 (calendar app 串起来), How-to/Reference 较弱, 单一 module 未细分类型。 |
| L1.2 认知负荷 | 4 | 每 scrim 3-6 min, 极小单元; 但 12 节塞 "Rules+Plan+Checkpoints+Image+Hooks+Slash+Agent+MCP" 略多。 |
| L1.3 渐进披露 | 4 | 从 setup → Rules → Plan → 安全 → 多模 → 自动化 → Agent → MCP, 阶梯清晰; 直接跳到 calendar app 略陡。 |
| L1.4 Bloom 6 | 5 | **平台核心优势**: 暂停就改代码 = 强制 Apply; calendar app 项目 = Create; assignment 评分 = Evaluate。Bloom 中高层占比远高于 DLAI。 |
| L1.5 范例:练习比 | 5 | scrim 形式天然让范例与练习无缝切换, 比例接近 5:5; 这是行业内最高水平。 |
| L1.6 检索/反思 | 3 | 1 个 graded assignment, 没看到间隔小测或反思 prompt。 |
| L2.7 时效准确 | 4 | 2026 课, 覆盖 hooks/slash/MCP, 但部分内容随 CC 高速迭代会过时, 更新节奏弱于 Anthropic 官方。 |
| L2.8 概念-范例-反例 | 3 | 概念+范例齐全, 反例稀缺。 |
| L2.9 心智模型 | 4 | "Vibe coding"框架明确把 CC 定位为协作伙伴, 但容易让初学者误以为只是"chat with code"。 |
| L2.10 信息密度 | 4 | 短 scrim 控制良好, 不过载。 |
| L2.11 跨章节链接 | 3 | 单 module 内线性; 跨课程跳转靠 Coursera 推荐而非内嵌 cross-ref。 |
| L3.12 入口分流 | 2 | 单一难度 (intermediate), 不为非 JS 用户/PM 分流。 |
| L3.13 导航/搜索 | 3 | Coursera 标准侧边栏, scrim 内可拖时间轴; 无全文检索。 |
| **L3.14 互动深度** | **5** | **行业标杆**: scrim format = "暂停就能改讲师代码并立即跑", 这是视频课程做不到的。calendar app 是真项目 capstone。 |
| L3.15 进度持久化 | 4 | Coursera 跨设备同步, 含证书申请。 |
| L3.16 多语言 | 3 | Coursera 字幕通常多语, 但 scrim 内代码注释为英文。 |
| L3.17 a11y | 3 | scrim 依赖键盘+DOM 编辑, 屏幕阅读器友好度高于纯视频; 但官方未明确 a11y 声明。 |

#### Top 3 Best Practices
1. **Scrim format = 互动深度天花板**: 录制 DOM 事件而非像素, 学员暂停后讲师 IDE 变成自己的 IDE, 把"看→做"的切换成本压到零。这是 cc-tutorial 假终端的进阶版灵感来源。
2. **Project-based capstone**: calendar app 贯穿 hooks/slash/MCP, 让学员把零散功能组合成一个真东西 → Bloom Create 自然达成。
3. **极小单元 (3-6 min/scrim)**: 比 DLAI 的 9-17 min 视频更碎, 适合通勤/午休; 配合"暂停即编辑"形成"看 30 秒-改 1 分钟"高频循环。

#### Anti-patterns
- 单一 module 缺乏 Diataxis 类型区分, 学员想做 reference lookup 时只能拖时间轴。
- 入口仅 intermediate, JS 零基础或 PM 用户被排除在外。
- 部分 scrim 内容随 CC 升级 (e.g., Plan Mode UI) 容易过时, 但更新节奏看不出官方 SLA。

---

## B · 中文社区代表

### 入选: 菜鸟教程 (runoob.com) — Claude Code 完整教程
- URL: https://www.runoob.com/claude-code/claude-code-tutorial.html (主入口) + https://www.runoob.com/ai-agent/claude-code.html (入门)
- 描述: 中文 IT 教程门户, 40+ 章节, 覆盖 简介→安装→API/DeepSeek/Aliyun/Zhipu→VS Code/JetBrains→项目初始化→CLAUDE.md→上下文/权限→MCP/subagent/插件/记忆/Skills/Hooks→CLI 参考→斜杠命令→Checkpoints→Chrome→并行→Git→GitHub Actions。最具广度的中文 reference。

#### 17 维评分

| 维度 | 分 | 证据 |
|---|---|---|
| L1.1 Diataxis | 4 | 入门 = Tutorial, 主目录 ≈ Reference (CLI 命令表 30+), 多个"完整使用指南"=How-to; Explanation 部分通过对比表(Claude Code vs Web Chat)承担。结构最接近 Diataxis 四象限。 |
| L1.2 认知负荷 | 3 | 单页内信息量大 (e.g., 入门页 6 张图+4 安装方式+30+ 命令表), 缺分块的"先读这 3 个"提示。 |
| L1.3 渐进披露 | 4 | 左侧 sidebar 严格"基础→集成→进阶 (MCP/skills/hooks)→高阶 (并行/GitHub Actions)"。 |
| L1.4 Bloom 6 | 2 | **核心短板**: 纯阅读教程, 没有强制 Apply; 学员只能"读完去自己 terminal 试", 没有 in-page 沙盒/挑战题; 全程停在 Remember/Understand。 |
| L1.5 范例:练习比 | 2 | 范例丰富但练习几乎为零 (无章末挑战、无自检题)。 |
| L1.6 检索/反思 | 2 | 无章末小测、无反思 prompt; 仅有"分享笔记"按钮做社交化。 |
| L2.7 时效准确 | 4 | 覆盖 Skills/Plugins/Checkpoints 等 2026 新特性; 国内特色: DeepSeek/Aliyun/Zhipu 接入 = 中文用户刚需, 海外课不会教。 |
| L2.8 概念-范例-反例 | 3 | "Claude Code vs Web Chat" 对比表是亮点反例提示; 失败案例(权限误开/上下文炸了)未系统化。 |
| L2.9 心智模型 | 4 | 首页明确 "Claude Code 是 Agent 不是 Chat", 强调"高权限/上下文感知/工程任务"三要素, mental model 立得住。 |
| L2.10 信息密度 | 3 | 单页过密, 但全站 40+ 章使每章可控。 |
| L2.11 跨章节链接 | 4 | 全站 sidebar + breadcrumb + 顶部"上一篇/下一篇"+ 站内交叉引用做得扎实, 是中文教程少见的好导航。 |
| L3.12 入口分流 | 2 | 仅 sidebar, 无角色分流(初学者/前端/后端/PM); "至少一门编程语言"门槛被一句话带过。 |
| L3.13 导航/搜索 | 4 | 站内搜索+sidebar+本地书签+breadcrumb 四件套齐全, 中文教程标杆水准。 |
| **L3.14 互动深度** | **2** | **核心 gap**: 纯静态 HTML, 没有 try-it 编辑器/沙盒/演示视频; 仅"复制代码"+"分享笔记"两个交互。和 Scrimba/cc-tutorial 互动组件差距大。 |
| L3.15 进度持久化 | 1 | 无登录、无进度追踪, 关掉浏览器就丢。 |
| L3.16 多语言 | 4 | 中文为主 + 站内 15+ 编程语言交叉链接; 中文术语(子代理/记忆系统/检查点)翻译统一。 |
| L3.17 a11y | 3 | 标准 HTML + 字号可缩放, 但无 ARIA landmark 声明、无暗色模式 toggle。 |

#### Top 3 Best Practices
1. **Diataxis 实质达成**: 入门(tutorial) + 完整使用指南(how-to) + CLI 命令表(reference) + Agent vs Chat 对比(explanation) 四类内容齐全, 是中文社区少见。
2. **国内本地化深度**: DeepSeek/Aliyun/Zhipu 三个 API 接入章节, 直接解决"中国用户访问 Anthropic 难"的痛点, 海外教程零覆盖。
3. **40+ 章 sidebar + breadcrumb**: 在静态文档形态下做出最强导航, 跨章节链接和上一篇/下一篇让 reference 查阅效率高。

#### Anti-patterns
- **零互动**: 没有 in-page 沙盒、没有挑战题, 学员卡在 Bloom Remember/Understand; 与 cc-tutorial 假终端/3-way slider 完全不在同一形态。
- **无进度持久化**: 关浏览器即丢, 不利于碎片化学习多次回访。
- **入口不分流**: PM/前端/后端/小白挤一个 sidebar, 第一次访问无 onboarding 引导。
- **章末无自检**: 缺反思/小测, 学完不知道学没学会。

---

## 综合洞察

### 互动设计 vs 静态文档关键差异 (L3.14 高分实践)

| 形态 | 代表 | L3.14 分 | 关键机制 |
|---|---|---|---|
| 静态 HTML 文档 | 菜鸟教程 | 2 | 仅复制+分享, 全靠学员自驱去 terminal 实操 |
| 录屏视频 + 真工件 | DLAI Claude Code | 4 | 视频被动观看, 但 Jupyter notebook 可下载真跑 |
| Scrim (DOM 事件录制) | Scrimba Vibe Coding | 5 | **暂停即编辑讲师 IDE**, 看做无缝切换, 范例:练习≈5:5 |
| 自研互动组件 (cc-tutorial) | 假终端/slider/树/calc/sandbox | (待评) | 在浏览器内闭环, 不需切到终端 |

**关键洞察**: Scrimba 之所以能拿 5 分, 是因为它**消除了"看视频→切到 IDE"的认知摩擦**。cc-tutorial 的假终端在哲学上和 Scrimba 同构 — 都是"在阅读流中嵌入可执行环境"; 但 cc-tutorial 是组件化的(每个交互负责一个具体技能点), Scrimba 是"全 IDE 编辑"通用方案。**两条路线各有优劣**: Scrimba 通用但学员容易迷失, cc-tutorial 精准但需要为每个概念设计专用组件。

### 中文教学本地化亮点
1. **API 国内通路** (菜鸟教程): DeepSeek/Aliyun/Zhipu 三个独立章节解决"国内访问 Anthropic 难+计费贵"双重痛点, 是 Easy-Vibe/海外课都没有的差异化。
2. **统一术语表**: "子代理/记忆系统/检查点/斜杠命令" 翻译保持一致, 不会一会儿"sub-agent"一会儿"子智能体"。
3. **本地工具链整合**: VS Code/JetBrains/Chrome/Git/GitHub Actions 章节与中文开发者日常工具栈贴合。

---

## Gap to cc-tutorial

我们已有: 假终端 / 3-way slider / 决策树 / cost calculator / 4 元素 prompt sandbox

### 他们做得更好 (3-5 点)
1. **Scrimba scrim format** (L3.14 互动深度): 学员可暂停讲师视频并**直接修改 IDE 状态**, 这是我们假终端没法做的"通用编辑"。我们的组件是**精准但封闭**, 不能让学员"任改任跑"。 → 启发: 在 sandbox 类组件里加"自由编辑模式", 不只允许预设几个分支。
2. **DLAI Jupyter notebook 真工件** (L1.4 Bloom Create): 学员下载真数据集真跑 refactor, 这是我们决策树/slider 无法替代的"真项目级 Apply"。 → 启发: cc-tutorial 应在每章末尾提供一个可下载的 mini-project (e.g., 第 3 章末: 一个 messy notebook 让学员用 CC 重构)。
3. **DLAI 进度持久化** (L3.15): "My Learning"跨设备同步, 知道哪节做完了。我们目前是匿名静态站, 关闭即丢。 → 启发: 即便不做账号, 也可 LocalStorage 存进度+完成 checkbox。
4. **菜鸟教程 Diataxis 四类齐全** (L1.1): 我们现在 9 章是"双轨实操教程"(Tutorial + How-to 混合), Reference (CLI 命令速查/MCP 速查) 偏弱, Explanation (为什么 Agent 不是 Chat 这种心智模型章) 也散落。 → 启发: 加一个独立 Reference index 页 + "Concepts"页面群。
5. **菜鸟教程跨章节链接** (L2.11): 上一篇/下一篇/相关章节做得很扎实。我们当前导航主要是 sidebar, 章末"下一步建议"较弱。

### 我们做得更好 (2-3 点)
1. **互动组件多样性**: 我们有 5 类专门组件(假终端/slider/决策树/cost calc/sandbox), 每个针对具体技能点; Scrimba 只有"通用 IDE 编辑", DLAI 只有"看视频+下 notebook"; 菜鸟教程零互动。在概念解释类 (e.g., "MCP 模型上下文如何流动")上我们的可视化优于他们。
2. **双轨 (Claude Code + Codex) 对比**: 三方都是单一工具讲解, 我们是双轨 + 3 难度档, 同一 task 看两家做法 = Bloom Analyze 的天然脚手架。Scrimba 论坛有人提需求要"hybrid Cursor/Windsurf/Codex 课"但还没出。
3. **a11y 97 / CLS 0**: 我们 Phase 8 做到的水平在三个 benchmark 里只有 DLAI 接近(平台基线), 菜鸟教程明显弱 (无 ARIA/无暗色 toggle), Scrimba 未公开 a11y 声明。

### 应该学过来 (3-5 actionable)
1. **[假终端组件]** 增加"自由模式"开关 — 默认仍是预设分支引导(适合初学者), 高级用户可切到"任意输入命令"模式 (前端 mock 一个轻量 shell parser)。原因: 借鉴 Scrimba 暂停即编辑的开放性, 但保留我们结构化引导的优势。
2. **[每章末尾]** 加一个"Mini Capstone": 提供一个可下载的小工件 (messy notebook / 半成品代码仓 / Figma mockup) + 一个 task 描述, 让学员用本地 CC/Codex 真跑一遍。原因: DLAI 模式 → 把 Bloom 从 Apply 提升到 Create。
3. **[整站]** LocalStorage 进度持久化: 每章完成 checkbox + sidebar 显示 ✓; 顶部"我的学习"小卡片显示 N/9 完成。原因: DLAI 进度持久化是低成本高回报 UX 提升, 不需要后端账号。
4. **[导航]** 加 Reference 索引页: 列出所有 CLI 命令/Skills/Hooks/MCP 速查表 (从各章抽取), 并在每个概念出现处加锚点回链。原因: 菜鸟教程 Diataxis Reference 维度做得最好, 我们目前缺这个层。
5. **[章末]** 加 3-5 题 self-check (选择题或"预测输出"题), 答案折叠展开。原因: L1.6 检索反思在三家都偏弱, 我们做了能直接领先 — Bloom Remember/Understand 巩固, 同时把"看完不知学没学会"的痛点解决。

---

## 研究过程

- WebSearch (3 次, 用量 3/12):
  1. DeepLearning.AI Claude Code 课程定位
  2. Scrimba Claude Code/Codex 互动课程
  3. 中文社区 Claude Code 教程
- WebFetch (5 次, 用量 5/10):
  1. DLAI 课程详情页 → lesson list/时长/a11y
  2. Coursera Scrimba Vibe Coding → module/duration/scrim 描述
  3. 菜鸟教程主入口 → sidebar/导航/40+ 章
  4. Scrimba "Best Claude Code Tutorials 2026" 文章 → scrim format 自述
  5. 知乎 Claude Code 最佳实践 (403 → 改用 Easy-Vibe Datawhale + 菜鸟入门页 各 1 次)
- 总用时: ~9 min, 在节流 8-10 min 区间内
- 弃选理由:
  - **Educative**: 搜索结果未出现 Claude Code 专项, 暂无相关性。
  - **Codecademy/DataCamp**: 同上, AI Coding agent 课程少。
  - **知乎最佳实践**: 403, 改用同类替代源做交叉验证。
  - **Easy-Vibe (Datawhale)**: 候选过, 但偏"vibe coding"概念扫盲, 单维深度不如菜鸟教程在中文社区代表性强 (菜鸟有 40+ 章 + 3 个国内 API 接入是杀手级差异化)。
  - **CSDN/博客园**: 单篇文章 vs 系统教程, 不适合作为"代表"。
- 评分基准: 同 bench-anthropic 17 维 1-5 分制, 重点 L3.14/L1.4。
