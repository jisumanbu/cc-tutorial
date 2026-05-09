# Audit · L1 教学法 6 子维

**审计范围**: cc-tutorial 当前网站 (源码 read-only)
**时间**: 2026-05-09
**审计 agent**: audit-pedagogy (Round 9 Phase B)

读取统计: 47 处 `data-level-only`(beginner 9 / intermediate 16 / advanced 17 + 5 杂项)、9 个 `mark-read-btn`(覆盖全 9 章)、9 处显式 `<b>反思:</b>` prompt、22 处 `check yourself` block、3 棵 decision tree(`vendor-pick`/`mode-pick`/`ext-pick`)、22 个 chXX-h-{beg/mid/adv} i18n key 在 HTML 用但 STR 字典**未定义**(EN 切换 fallback 到 inline zh)。

---

## L1.1 Diataxis 四象限完整度
**分数**: **3.5/5**

**证据**(逐章模式定位):

| ch | id | 主体模式 | 证据 |
|---|---|---|---|
| 01 | install | **Tutorial + How-to 混合** | 6-surface picker(How-to:选 surface 给命令)+ 5-min 首次成功路径(Tutorial,L.1268-1289)+ 中级"安装方式选择 + 配置初始化"(How-to)+ 进阶企业部署(Reference) |
| 02 | cli | **Tutorial + Reference + Explanation** | 假终端 demo(Tutorial)+ 6 命令小白学(Reference)+ mode-pick decision tree(Explanation,L.1453-) |
| 03 | prompt | **Tutorial + Explanation** | 4 元素填空 sandbox(Tutorial,L.1547-)+ ch3 lead "好提示词 = 4 件事"(Explanation,STR.ch2-p2) |
| 04 | context | **Explanation + Reference** | CLAUDE.md 注释 + line numbers(Explanation,L.1656-)+ 字段含义(Reference) |
| 05 | debug/workflow | **Tutorial + How-to + Explanation** | 拖动 wf-list(Tutorial)+ explore-plan-implement-commit 4 阶段(How-to,L.1840)+ vanity test 反例(Explanation/SDET 进阶,L.1870) |
| 06 | mcp | **Reference + Explanation** | 5 机制 ext-pick decision tree(Explanation,L.2047)+ JSON vs TOML 配置(Reference,L.2010-2036)。**Tutorial 缺失** — 小白层只是"MCP 是什么 + 1 个例子"(L.1991-2002),没"跟我做"5 步流程 |
| 06b | commands | **Reference 纯模式** | cheat-grid 5 类(L.1956-1965),`<li>reference</li>` 元数据明示。Diataxis 最纯净的一章 |
| 07 | git/compare | **Explanation 主导 + Tutorial(对比演示)** | cmpr 2-way(L.2130)+ cmpr3 3-way 滑块(L.2189),后者落在 Cursor / CC / Codex(Explanation 模式)。git workflow 一句话(How-to,L.2266-)略薄 |
| 08 | pick | **Explanation 决策树** | 2 题决策(`vendor-pick`,L.2373-2395),纯 Explanation。1 min reading time |
| 08b | cost | **Reference + Tutorial** | 真实成本计算器(Tutorial,L.2478-)+ pricing 表(Reference)+ 4 节流杠杆(How-to) |
| 09 | pitfalls | **Reference 主导(20 张反例卡)+ Explanation(advanced 规律 2 条)** | 6 + 14 张 mini-card(Reference,L.2569-2718),advanced "70% 翻车 = install + auth"是 Explanation(L.2724-2727) |

**亮点**:
1. 9 章 + 2 子章合计**四象限齐全**,且 ch.06 commands(纯 Reference)和 ch.08 pick(纯 Explanation)Diataxis 边界**清晰未混淆**——这点比 third-party Handbook(章节模式混合)和 OpenAI Codex Quickstart(Tutorial 仅 ~800 词不走完整任务)都强
2. Onboarding 三步(L.1187-1219)**显式 Tutorial 入口**——"挑工具 / 摸假终端 / 看项目宪法",60 秒首次成功路径,Anthropic overview 没有这一步
3. 每章 `<aside class="chap-side">` 用 `<li>reference|cautionary|decision</li>`(ch.06/08/09)主动**给章节贴 Diataxis 标签**

**问题**:
1. **ch.06 mcp 小白层 Tutorial 太薄**(L.1991-2002):只 2 行 prerequisite(命令 + "list issues")就跳到中级。新手会卡在"我装好 MCP 了下一步呢"
2. **ch.07 git workflow 在 compare 章里被压缩**(L.2266-2276 只小白 2 行命令):git 是独立 chapter id 但被并入 ch-cmpr,"git PR 工作流"没有专门 Tutorial 完整路径
3. **ch.04 context 缺 How-to**:CLAUDE.md 字段注释解释为什么有用(Explanation),但没有"从 0 到 30 行"逐步建文档的 Tutorial。中级"多级 scope" + 进阶"节流"都偏 Reference / Explanation
4. ch.02 cli 章只用 ch1-h3 一个 i18n key 在英文不会断,但 ch.06 commands 章 lead 句"试一次胜过看十次"在 Diataxis 上是鼓励,**没有把命令输出和真实场景挂钩** — Reference 易变成 reference dump

**改进建议**:
1. ch.06 mcp 加"小白 5 步装 GitHub MCP" Tutorial(命令 → 重启 → 在会话里 ask → 看响应 → 删除/禁用),仿 ch.01 的 5-min 路径模板
2. 把 ch.07 git/PR workflow 拆成独立 `ch-git` section(目前 anchor `#ch-cmpr` 同时承担了 git——data.js chapter id `git` 但 anchor 共用,见 v2-terminal.js L.353 `'git': '#ch-cmpr'`),给 git 独立 5 分钟完整 PR 演练
3. ch.04 加"30 行 CLAUDE.md 模板填空" Tutorial(可复用 ch.03 pb4 的填空交互骨架)

---

## L1.2 认知负荷管理
**分数**: **3/5**

**证据**(密集组件审视):

| 组件 | 位置 | 同屏新概念数 | 是否过载 |
|---|---|---|---|
| Hero(双轨 hero) | L.1124-1184 | CC + Codex + 9章/8交互/75m + 2 CTA + grep + live demo + level + lang | **8-10**,接近 Miller 7±2 上限 |
| 6-surface picker | ch.01 L.1264 | 6 surface 卡片同屏 | **6**,刚好上限 |
| 三档 lvl + zh/en lang(顶部 nav) | L.1112-1120 | 3+2 = 5 状态切换 | OK,但与 vendor toggle 同存(`data-vendor-only` 路径切换)= 总轴 3+2+2 |
| cmpr3 3-way slider | ch.07 L.2189 | Cursor / CC / Codex 同屏 + 双手柄 + 3 段 terminal output(每段 14 行) | **3 vendor × ~50 行代码 = 150 行同屏**。重 |
| ext-pick 6 选项 decision tree | ch.06 L.2047 | mistake-twice / same-prompt / external-data / long-research / every-time / team-share → 6 机制 | **6 → 6 双侧映射**。在 advanced 层是合适的 |
| ch.06 cheat-grid | L.1956 | 5 tab × 5-6 命令 = 25-30 命令同页 | 用 tab 分离,**良好**(只 1 tab 同时可见,5-6 项) |
| 决策树 vendor-pick(ch.08) | L.2373 | 2 题 × (3+4) = 7 选项 | **2 题**符合 Miller |
| ch.05 wf-list(5 步骤) | L.1807-1812 | 5 步可拖动 | **5**,Miller 友好 |
| ch.09 mini-cards 20 张 | L.2569-2718 | 6 + 14 张 pitfall card | **20 张同列表**,但卡片是独立单元(每张 ≤4 行),scrollable - 类比 Anki box |

**亮点**:
1. 假终端、CLAUDE.md 注释、wf-list、mode-pick 这些组件都做到了"主任务 ≤5 元素"——基本符合 Mayer coherence
2. **三档 lvl 不让所有内容同屏堆叠** —— 47 个 `data-level-only` block 用 CSS `display:none/revert` 默认只看一档。是 cognitive load 减压的关键设计
3. ch.06 cheat-grid 用 tab 把 30 命令切成 5 类 5-6 项,classic chunking
4. 中级/进阶各章末的 `check yourself` 是单独 1-2 句,**不破坏阅读流**(L.1500/1504/1626/1630/...)

**问题**:
1. **Hero 同屏元素过多**(L.1124-1184):h1 + desc + 2 CTA + 4 metric tiles + 6-surface live demo(typing 14 行)+ grep search + winbar(7 nav 元素 + 2 toggle)= 接近 Mayer redundancy 警戒线。**对 mobile/低分辨率读者尤其重**(虽然 Phase 8 优化过,但 desktop 模式同屏)
2. **cmpr3 3-way slider Mayer split-attention 风险**(L.2189-2260):3 段 terminal output 同时显示,用户必须左右滑动比较。比 cmpr 2-way 更难。**advanced 层位置正确**,但小白用户也会看到这屏(没用 `data-level-only` 包,见 L.2187)
3. **6 surface picker** 每张卡 4 段文本(icon/label/who/time)= 6×4=24 段同屏,对 mobile 是负担;`surf-detail` 选定后才展开命令 — 但 mobile 用户必须先滑过 6 张卡才到 detail
4. ch.01 中级层 1 屏内同时讲 **3 种安装方式 + 3 种登录账号 + /init** = 7-8 概念。中级层应≤5,目前临近上限(L.1296-1310)
5. **ch.05 SDET 林姐进阶层 12 行 prompt 模板 + 5 行 PoM 代码 + 5 行 SKILL.md**(L.1880-1916)= 三段 verbatim code,~25 行 + ~10 行解释。这是 Mayer extraneous load 候选

**改进建议**:
1. Hero `dl.meta` 4 个 metric(09/08/~75m/2026.05)合并到 1 行 byline,同时 cmpr3 用 `data-level-only="intermediate advanced"` 包(让 beginner 默认只看 cmpr 2-way)
2. ch.07 cmpr3 3 段并列改为 tab 切换(只看 1 段),把 split-attention 转成 sequential
3. ch.05 林姐进阶把 12 行 prompt 模板抽成"复制到剪贴板"按钮(可点击折叠,默认折叠) — Mayer signaling
4. ch.01 surf-grid 上方加"如果你不知道选哪个 → 默认网页版"已经存在(L.1260),应**视觉强化**(目前是 `data-level-only="beginner"` 的提示框,中级/进阶看不到 — fine)

---

## L1.3 渐进披露 (ZPD)
**分数**: **4.5/5**

**证据**:

- `data-level-only` 在 v2-terminal.html 出现 47 次(其中 42 次是 chapter content blocks):**beginner 9 / intermediate 16 / advanced 17**。换句话说 ch.01-09 每章平均 4-5 个 level block(beginner ≈1 / intermediate ≈2 / advanced ≈2)
- `<html data-level>` 切换由 v2-terminal.js L.152-173 `initLevel()` 处理,用 CSS rule(L.166-170)`html[data-level="..."] [data-level-only~="..."]{display:revert}` 做隐藏切换
- **localStorage 持久化**(`cc.level`,L.154/170):跨刷新和跨章节稳定
- 全 9 章都有 advanced block:install/cli/prompt/context/debug/mcp/git/cost/pitfalls 都至少 1 处。**渐进披露覆盖 100% 章节**
- **难度 segment 视觉**:顶部 nav `<span class="lvl">` 3 按钮(小白/中级/进阶),Phase 5.4 起 aria-pressed 同步(v2-terminal.js L.158-170)
- **路径作用域 = vendor + level 二维**:`data-vendor-only` × `data-level-only` 复合(如 ch.01 L.1296-1310 中级 + claude vs L.1313-1324 中级 + codex)— 理论上 6 surface 选择的乘积空间(2 vendor × 3 level = 6 视图)

**测试逐档独立可读性**:
- **beginner 档**:9 章每章都有 beginner block + 通用引言(`p.chap-lead`,~9 段)+ 主交互组件(假终端、surf-picker、cmpr2 等)。**自包含独立可读** ✓
- **intermediate 档**:9 章每章都有 intermediate block(16 个),覆盖中级 4 阶段循环、4 节流杠杆、JSON vs TOML 等"该深入了的"主题
- **advanced 档**:9 章每章都有 advanced block(17 个),覆盖企业部署、SDET vanity test、ext-pick 决策树、cost calculator、Error Museum 规律。**advanced 用户不会被基础内容噪声干扰**:CSS `[data-level-only]{display:none}` 默认隐藏,advanced 切换时 beginner/intermediate 不显示 ✓

**亮点**:
1. **每章每档都有 1 个 `check yourself` 反思 block**(分布:每章末 22 个,~2.4 个/章),让档间区分不只是"内容深浅",还是"反思深浅"
2. **vendor + level 二维矩阵**:`<div data-vendor-only="claude" data-level-only="advanced">...` 这种双约束在 ch.01/05/06/08 都有完整实例,做到"我是 Codex 用户 + 我是进阶 → 我看到的是 Codex 进阶子集"(理论上 12 个独立视图,实际上每章实现 6 个)
3. **跨刷新持久化**(`cc.level` localStorage)— 用户回站不需要重选档
4. data.js chapter `difficulty` 字段是元数据(`入门/基础/进阶/专家/全员`,5 段),与 `data-level` 三档**独立**——TOC 用前者,内容渲染用后者。两层并不矛盾,但**学习者一开始可能困惑**:他选了 difficulty 为"专家"的章,内容档却切到 beginner 会看到啥?

**问题**:
1. **STR 字典缺 22 个 chXX-h-{beg/mid/adv} 翻译**(v2-terminal.js L.7-106):HTML 用了 `data-i18n="ch01-h-mid"` 等 22 个 key 但 STR 表里**只有 ch4-h, ch5-h, ch6-h, ch7-h, ch8-h, ch9-h** 6 个 mid/beg/adv 都不在。EN 用户切语言时这些 h3 保留 inline zh 默认值 — 即"渐进披露在 EN 模式 i18n 缺位"
2. ch.06 commands 章**完全没有 `data-level-only` 分档**(L.1939-1971):cheat-grid 是统一展示。如果"小白 6 命令必学" vs "进阶 30 命令"分档会更顺,但这章被定位成 Reference 也合理
3. ch.08 pick 章(`#ch-pick`)同样**不分档**(L.2357-2398)— 1-min decision tree 三档显示一样。意图是"快速分流",分档反而干扰
4. **beginner 档某些章 block 偏短**:ch.07 第 2 个 cmpr3 3-way slider 不在 beginner-only 里(L.2187-2260),小白也会看到 — split-attention 风险见 L1.2

**改进建议**:
1. **补齐 22 个 chXX-h-{beg/mid/adv} 的 EN 翻译**(v2-terminal.js STR 表)— 这是 EN 模式下 ZPD 完整性最直接修复
2. ch.07 cmpr3 加 `data-level-only="intermediate advanced"`(空格分隔多值 CSS 已支持,见 L.166-170 `~=`)— beginner 只看 2-way
3. data.js chapter.difficulty(5 段)和 `data-level`(3 档)**统一文案**或加 mapping 注释,避免学习者认知冲突
4. (可选)在每章顶部 `chap-side` 加"档差异 1 行"(如 ch.01 L.1251 已有"小白 ✓ 中级 ✓ 进阶 ✓"标记,但其它章不一致)— 让用户切档前知道这章是否有该档内容

---

## L1.4 Bloom 6 阶覆盖
**分数**: **4/5**

| Bloom 阶 | cc-tutorial 哪里支撑 | 评分依据 |
|---|---|---|
| **记忆术语** | ch.06 commands 速查(cheat-grid L.1956-1965,5 类 25-30 命令)+ ch.04 CLAUDE.md 字段注释(L.1656-1685,9 个标注字段)+ ch.09 20 张错误卡片(短词 + 一句症状) | **4/5**:Reference 完整,但**没有 flashcard / 间隔重复**机制(对比 DeepLearning.AI 也没,但是 cc-tutorial 已经具备 mark-read 持久化基础设施,加 flashcard 工作量不大) |
| **理解原理** | 9 章 `p.chap-lead`(~9 段抓主旨)+ ch.05 explore-plan-implement-commit(L.1840)+ ch.04 "CLAUDE.md 是 day-1 briefing" + ch.07 "Cursor 是 diff-first / CC 是 plan-first"(STR.ch7-p) + ch.08 "成本控制本质是 context 控制"(L.2416 chap-lead)+ Yuki 错误博物馆"错误是同行者"反思(L.2751) | **5/5**:每章 chap-lead 都有显式 mental model 表述。但 Anthropic 文档"context window 是核心约束"那种贯穿性回扣 cc-tutorial 偏弱(每章 mental anchor 不重复回扣),benchmark-anthropic Top 5 已点出 |
| **应用动手** | 假终端 sandbox(7 个 slash 命令 + `/demo fail-and-fix` 12 步演示)+ 4 元素填空 pb4(L.1547-1556)+ wf-list 拖动重排(L.1807-1812)+ CLAUDE.md 字段点击(L.1685)+ surface 卡片选中 + cmpr 滑块拖动 + cmpr3 双手柄 + cost calculator slider(L.2486)+ 3 棵 decision tree | **5/5**:**8 个交互演示**都是 Apply 层(对比 Anthropic 0 / Codex 0 / FreeCodeCamp Handbook 0 / DeepLearning.AI Jupyter 是真 Apply 但需下载)。cc-tutorial 是行业内**浏览器内 Apply 密度最高**之一 |
| **分析对比** | ch.07 cmpr 2-way + cmpr3 3-way(Cursor / CC / Codex)+ ch.06 ext-pick 决策树(5 机制 → 1 选择)+ ch.08 vendor-pick 决策树 + ch.06 mid 层 JSON vs TOML 配置并排(L.2010-2036)+ ch.09 advanced "20 张卡 → 2 条规律"(L.2722-2727,Yuki 教学法"从样本看模式") | **5/5**:**3 棵决策树 + 2 个对比 slider** = Analyze 层支撑非常厚。ch.09 advanced 的"6 个 install 卡 → 11/20 = 70% 占比"明确把"分析"作为高阶认知任务 |
| **评估决策** | cost calculator(team size + intensity → 月费 / 推荐 plan,L.2478-2504)+ ch.08 pick 2 题决策(vendor-pick)+ ch.05 SDET 林姐"3 反 vanity-test 实践,你团队明天采纳哪招"(L.1932 check yourself · 进阶) | **4/5**:Evaluate 主要靠 calculator 和 decision tree。**缺少"评估输出"的 rubric** —— 比如让用户对比两段 AI 输出选好的(对照 OpenAI Codex L1.4 audit:"Evaluate 缺失 — no rubrics, no rate this output"。cc-tutorial 同弱) |
| **创造反思** | 22 个 `check yourself` block(分布:每章 ≥2 个,beginner / intermediate / advanced 各 1)+ 9 个显式 `反思:` prompt + 9 个 mark-read button + Yuki "把你修过的错误也写成卡片,贴团队 wiki,你就是策展人"(L.2751)+ ch.05 SDET "把三件套打成 SDET onboarding zip"(L.1921) | **4/5**:Create 层主要在 reflection 中触发"做你的版本"——但**缺少 capstone task**(端到端 9 章打通的综合任务)。benchmark-thirdparty Handbook 也无 capstone(打 2/5),DeepLearning.AI Jupyter 有 capstone(4/5),Scrimba calendar app(5/5)— cc-tutorial 应取经 |

**问题**:
1. **Evaluate 弱**:没有让用户对比两段 AI 输出选好的(rubric-based)。pb4 4 元素填空有评分但只是"够具体没",不是"评估输出质量"
2. **Create 缺 capstone**:9 章独立通,但没有"完成 X 项目用 ch.01-09 全套"的终极任务。Scrimba calendar app 是这个,DeepLearning.AI Figma→app 是这个 — cc-tutorial 没有
3. **记忆层缺 spaced repetition**:9 个 mark-read 是单次 toggle,不是间隔重复

**改进建议**:
1. 加 ch.10 (或 ch.09 末尾)"capstone:用全套 cc-tutorial 的工具完成 1 个真任务"——可以是"给一个开源 repo 加 PR(用 plan / context / debug / cost 全套)" 5-min 微 capstone,比 Scrimba/DLAI 短但闭环
2. ch.03 pb4 加"双 prompt 评分对比"模式:给两段 prompt,让用户用 4 元素 rubric 打分,比"自己写一段"高一阶(Evaluate)
3. 9 个 mark-read 加"上次回访"展示("你 12 天前读过 ch.04,要不要复习反思 prompt?") — 利用 localStorage timestamp,单 commit 就能加

---

## L1.5 范例-练习比
**分数**: **3.5/5**

**证据**:

| 章 | 范例数 | 练习数(可点击/输入) | 比例 |
|---|---|---|---|
| ch.01 install | 6 surface 卡片(范例)+ 5-min 路径(范例)+ 中级 3 安装(范例)+ 进阶 4 部署(范例)= ~14 个 worked example | check-yourself "你为什么选了 surface" + "用一句话复述" 2 题 | ~7:1 |
| ch.02 cli | /help / /init / /cost / /clear / /agents / /diff / /demo 命令(7 范例)+ 中级完整 slash + 进阶并行 | **假终端可输入**(无限练习面)+ check-yourself 2 题(中级/进阶) | ~5:1 但假终端是**练习无限延伸** |
| ch.03 prompt | bad / good prompt 对照(2 范例)+ 中级 4 阶段 + 进阶工业级 | **pb4 4 元素填空(强制练习,有评分)**+ check-yourself "你最不清晰的元素是" | ~3:1 |
| ch.04 context | 30 行 CLAUDE.md 全文(1 范例 + 9 字段注释)+ 中级 scope + 进阶节流 | check-yourself "Claude 自己读代码能猜到吗?" 1 题 | ~10:1 |
| ch.05 debug | wf-list 5 步骤(范例,可拖)+ /demo fail-and-fix 12 步弧线(范例)+ 4 阶段循环 + SDET 3 反 vanity-test 范例 | **wf-list drag 重排(强制练习)**+ check-yourself 3 题(beg/mid/adv) | ~5:1 |
| ch.06 mcp | MCP 1 例子(GitHub)+ JSON vs TOML 配置(2 范例)+ ext-pick 决策树(6 范例) | ext-pick decision tree 6 选项点击 + check-yourself 1 题 | ~6:2 |
| ch.06 commands | 25-30 命令(全范例) | cheat-grid 点击展开(伪练习)| ~30:0 — 纯 reference |
| ch.07 git/compare | cmpr 2-way + cmpr3 3-way 各 ~50 行 terminal output(2 范例)+ git workflow 命令 | cmpr / cmpr3 滑块拖动 + check-yourself 1 题 | ~4:1 |
| ch.08 pick + cost | pick 2 题决策(0 范例,纯练习)+ cost 4 节流 + Marcus ROI 5 类(范例)| **vendor-pick + cost calculator 双交互** + check-yourself 2 题(中级/进阶) | ~5:2 |
| ch.09 pitfalls | 20 张错误卡(全范例)+ 2 条规律(advanced)| check-yourself 2 题(中级/进阶,Yuki 反思要求"挑 1 张你真遇到过的卡") | ~20:2 |

**亮点**:
1. **早期章 ch.01-04 范例充分**:install 14 范例 / cli 7 命令 / prompt bad-good 对照 / context 9 字段注释 = scaffolding 厚实
2. **后期章 ch.05-09 引入交互式练习**:wf 拖动 / decision tree 点击 / cost slider / cmpr 拖动 = 6+ 个不同形态 hands-on
3. **22 个 `check yourself` 是显式练习**(平均 2.4/章):覆盖 beginner / intermediate / advanced 三档,问题质量高(不是"是否记住命令",而是"哪个元素你最不清晰" / "你团队过去 3 个月反复出现的问题对应哪个机制")— 这是真 metacognitive prompt
4. **pb4 4 元素填空**(L.1547-1556)是**全站唯一带打分的练习**:rule-based 评分(非 LLM),"够具体没"即时反馈。是 Bloom Apply + Evaluate 双层
5. **wf-list drag 重排**(ch.05 L.1807-1812)是"做错了看反应"的 productive failure 实例 — 学员把 plan 拖到 edit 后面会看到 trace 提示"会跑题率从 5% 升到 25%"

**问题**:
1. **没有"开放挑战"组件**(对比 Scrimba calendar app capstone):全部练习都是闭合的(填空 / 选项 / 拖动)。Bloom Create 层因此弱化(L1.4 也提到)
2. **ch.09 pitfalls 20 张卡是范例堆**(20:2),advanced 才有 1 个反思。前半 ch.09 用户**只能阅读不能操作** — 可加"哪几张你遇到过 → 标记"小交互
3. **ch.06 commands 30 范例 0 练习**:纯 Reference 章可以这样,但加一个"假终端里试这个命令" cross-link(到 ch.02 假终端)会更好
4. ch.04 context 10:1 比例**偏高**(中后期章节范例多于练习)— 9 字段全靠"点击展开"被动观察

**改进建议**:
1. 加 capstone(见 L1.4 改进建议)——可作为 ch.10 或站点 footer 的"试试自己跑一遍"开放任务
2. ch.09 加"Pitfall 自检 checklist":20 张卡前面加 "我遇到过 ✓" 复选框,localStorage 持久化(复用 mark-read 基础设施),完成后看到"你识别了 X / 20 → 你的盲区在 install / auth / runtime 哪类"
3. ch.04 加"30 行 CLAUDE.md 起步模板填空"练习(类似 ch.03 pb4 但针对 CLAUDE.md 字段)
4. ch.06 commands 把每条命令右侧加"在假终端试试"按钮,跳到 ch.02 假终端并预填命令

---

## L1.6 检索 + 反思闭环
**分数**: **3.5/5**

**证据**:

- **mark-read 按钮覆盖 9/9 章**(v2-terminal.html L.1357/1507/1633/1784/1934/2108/2351/2546/2760)— 100% 章节覆盖
- **localStorage `cc.read.<chapter-id>` 持久化**(v2-terminal.js L.246):写双 key(`cc.read.<id>` + 老 `term-done` JSON 兼容),读时优先 `cc.read.<id>`(L.224-241)— 即"权威源 + legacy fallback",架构良好
- **cross-tab sync 基础**:v2-terminal.js L.248 dispatch `cc:read-changed` CustomEvent — 但**只在同 tab 内通知 rail**,跨 tab 用 `storage` event 监听**未实现**(grep 不到 `addEventListener.*storage`)
- **22 个 `check yourself` reflection block**(分布):
  - ch.01: 1 (beg) — L.1281
  - ch.02: 1 + 2 (beg, mid, adv) — L.1406/1500/1504
  - ch.03: 1 + 2 (beg, mid, adv) — L.1561/1626/1630
  - ch.04: 1 + 2 (beg, mid, adv) — L.1715/1777/1781
  - ch.05: 1 + 2 (beg, mid, adv) — L.1828/1927/1931
  - ch.06 mcp: 0 + 2 (mid, adv only) — L.2101/2105 (没有 beginner check yourself,但 advanced reflection 在 L.2106 一段)
  - ch.06 commands: 0(纯 Reference)
  - ch.07 cmpr: 1 + 2 (beg, mid, adv) — L.2275/2344/2348
  - ch.08 cost: 1 + 2 (beg, mid, adv) — L.2441/2539/2543
  - ch.09 pit: 0 + 2 (mid, adv) — L.2757(原文显示截断,但确认 L.2748 advanced 有完整 reflection card)
  - **总计 22 块,任务报告说"17 reflection blocks(Phase 8 R8 加的)" — 实际比目标多 5 块,Phase 8 之后又补了**
- **9 个显式 `<b>反思:</b>`**(grep 9 处):L.1287/1413/1563/1717/1830/2106/2443/2749 + 1 处 Yuki 反思 tag(L.2749)— 这是结构化反思 prompt,question 形式而非陈述
- **3 棵 decision tree** 是隐式自测:用户必须做出选择才看到结果(`vendor-pick` ch.08 / `mode-pick` ch.02 / `ext-pick` ch.06)
- **没有真"自测 quiz"**:没有"对/错"或"多选"评分,pb4 是规则评分(Apply 而非 retrieval)
- **resume 体验**:进站时 v2-terminal.js L.250-261 启动同步 doneMap,但没"上次读到 ch.04 -> 红点提示从这继续"的 UX 激励

**亮点**:
1. **9/9 章 mark-read 100% 覆盖** + **22 reflection blocks > 9 章**意味着**每章平均 2.4 reflection** — 在 17 维 benchmark 中,Anthropic 0 / OpenAI Codex 0 / FreeCodeCamp Handbook 0 / DLAI 1 quiz / Scrimba 1 assignment。**cc-tutorial 是 retrieval+反思闭环的行业领跑者**
2. **localStorage 双键模型**(`cc.read.<id>` + `term-done`):向后兼容 + 权威源单点,Phase 5.6 解决 ISSUE #006 后架构干净
3. **反思 prompt 质量高**(非"你记住了吗",而是"那件事 Claude 自己读代码能猜到吗 → 能不要写,猜不到必写")— 直接桥到行动决策
4. Yuki 反思"挑 1 张你真遇到过的卡片,对比解决时间"(L.2750)是**经典 metacognitive prompt**,引导学员把抽象 lesson 落到自己经验

**问题**:
1. **没有真自测 quiz**(对错评分 / 多选打分):check-yourself 都是开放问题,无评分反馈。Anthropic 没,Codex 没,但 DLAI 有 graded quiz / Scrimba 有 graded assignment — **cc-tutorial 应该补一组(每章 1-2 题)**
2. **cross-tab sync 未实现**:用户在两个 tab 里读会冲突(各 tab doneMap 独立,localStorage 不互通到 DOM)
3. **ch.06 commands 章 0 reflection**(L.1939-1971):纯 Reference 章可以无,但**章末缺 mark-read button**——经查无 `data-mark-read="commands"`,因为 data.js 没有 `commands` chapter id(commands 子章用了 `cli` 章的 mark-read)
4. **resume UX 弱**:v2-terminal.js progress rail(L.1119-1247)有"已读 cell 高亮",但**进站不主动滚到上次位置**或显示"上次读到 X,要继续吗?"
5. **9 个 `反思:` prompt 散布在章节中,不在章末聚集** — 学员读完章 → 章末看到 mark-read → 但反思 prompt 在更早位置已读过,不形成"章末复盘"仪式

**改进建议**:
1. **每章末加 1-2 题真 quiz**(mark-read 之前):多选或 true/false,JS 即时评分,localStorage 持久化"做对几题 / 几次尝试"。复用现有 `cc.read.<id>` 命名空间扩成 `cc.quiz.<id>.score`
2. **加 `storage` event listener** for cross-tab sync(v2-terminal.js + v2-extras.js progress rail):一行代码 `window.addEventListener('storage', e => { if (e.key.startsWith('cc.read.')) reapplyDoneMap(); })`
3. ch.06 commands 章加 mark-read button(用 `data-mark-read="commands"` 但要先在 data.js 加 commands chapter id 或使用现有 `cli` id,后者会重复 toggle ch.02)
4. **resume hint**(进站显示):if `localStorage.cc.read.*` 至少 1 个 `'1'` → 在 hero 下方加 "上次读到 ch.04(2 天前)→ 继续" 一行链接
5. **章末聚集所有 reflection prompts**:章末 mark-read 按钮上方加"本章反思回顾"折叠区,聚合该章所有 `<b>反思:</b>` block 的 questions(简短列表),方便回访时快速回想

---

## 综合评分

| L1 子维 | 分 |
|---|---|
| L1.1 Diataxis 四象限 | 3.5/5 |
| L1.2 认知负荷 | 3/5 |
| L1.3 渐进披露 ZPD | 4.5/5 |
| L1.4 Bloom 6 阶 | 4/5 |
| L1.5 范例-练习比 | 3.5/5 |
| L1.6 检索-反思闭环 | 3.5/5 |
| **L1 总分** | **22/30**(73.3%) |

**与 Phase A benchmark 横向**:
- Anthropic 官方 L1 平均(估算各项 + 综合):4 / 3 / 3 / 3 / 2 / 2 = 17/30 → **cc-tutorial 22/30 显著领先**
- OpenAI Codex L1 平均:4 / 3 / 3 / 3 / 2 / 1 = 16/30 → **cc-tutorial 显著领先**
- FreeCodeCamp Handbook L1:5 / 4 / 5 / 3 / 2 / 1 = 20/30 → **cc-tutorial 微领先**(Diataxis Handbook 5 vs 我们 3.5,但 retrieval / interactive 我们碾压)
- DeepLearning.AI L1:4 / 4 / 5 / 4 / 3 / 3 = 23/30 → **cc-tutorial 微落后 1 分**(主要在范例-练习比, DLAI Jupyter 真跑代码 + Anthropic 工程师授课)
- Scrimba L1:3 / 4 / 4 / 5 / 5 / 3 = 24/30 → **cc-tutorial 落后 2 分**(Scrimba scrim format 互动+练习比 5/5,这是行业天花板;capstone 完整)

**cc-tutorial 当前位置**:**第三方/官方文档之上,第一梯队互动课程之下** — 在"web 教程"形态里属第一档,但比 Scrimba/DLAI 这种"嵌入式 IDE / 真跑 Jupyter"的差一档 capstone 落地。

---

## Top 5 教学法层 actionable 改进

| # | 改动 | 优先级 | 工作量估 | Impact |
|---|---|---|---|---|
| 1 | **每章末加 1-2 题真自测 quiz**(true/false 或多选,即时评分 + localStorage 存历史成绩),关闭 retrieval 闭环最后一里 | **P0** | 中(1-2 天:~9 章 × 2 题 = 18 题写作 + JS 评分组件 + UI 设计)| 把 L1.6 从 3.5 推到 4.5,直接对标 DLAI / Scrimba |
| 2 | **补齐 22 个 chXX-h-{beg/mid/adv} EN 翻译**(v2-terminal.js STR 字典),让 EN 用户切档时不卡 inline zh | **P0** | 小(0.5 天,纯翻译填空 22 行)| L1.3 ZPD 在 EN 模式从"形似而神不似"提升到"完整支持" |
| 3 | **加 capstone 任务**(ch.10 或 ch.09 末尾):"用全套工具给一个开源 repo 加 PR" 5-min 微项目,贯通 prompt / context / debug / cost 4 章,产出真 commit message | **P1** | 中-大(2-3 天:任务设计 + 互动脚本 + 验收 checklist) | 把 L1.4 Bloom Create 从 4 推到 5,补齐当前唯一 capstone gap |
| 4 | **resume hint + cross-tab sync**:进站显示"上次读到 ch.X(N 天前)→ 继续"+ `storage` event listener 跨 tab 同步 mark-read | **P1** | 小(0.5 天:加 timestamp 字段 + 1 个监听器 + 1 个 hero 按钮)| 把 L1.6 retrieval 持久化从"被动存"提升到"主动 resume" |
| 5 | **ch.07 cmpr3 加 `data-level-only="intermediate advanced"`**(beginner 默认不看 3-way 滑块) | **P1** | 极小(1 行改 attribute) | 把 L1.2 认知负荷从 3 推到 3.5(减 split-attention),L1.3 ZPD 进一步纯净 |

(P2 候选:capstone 之外加 ch.04 CLAUDE.md 填空 / ch.09 pitfall checklist / 反思 prompt 章末聚集 / ch.06 mcp 小白 5 步 Tutorial / Bloom Evaluate rubric 双 prompt 对比)

---

## 与 Phase A benchmark 对照

读取 `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/team-reports/benchmark-{anthropic,openai,thirdparty,interactive}.md` 得到的 L1 cross-reference:

| L1 子维 | Anthropic | OpenAI Codex | FCC Handbook | DLAI | Scrimba | runoob | **cc-tutorial 自评** | 我们 vs 对手 |
|---|---|---|---|---|---|---|---|---|
| L1.1 Diataxis | 4 | 4 | **5** | 4 | 3 | 3(估)| **3.5** | 落后 Handbook 1.5(单页长文 25 章 mode 边界更清),持平 DLAI/Codex |
| L1.2 认知负荷 | 3 | 3 | 4 | **4** | 4 | 3 | **3** | 落后 Handbook/DLAI/Scrimba 1 分(Hero 同屏元素多 + cmpr3 split-attention) |
| L1.3 渐进披露 | 3 | 3 | **5** | 5 | 4 | 3 | **4.5** | 微落后 Handbook(spiral pattern Plan Mode 在 Ch11/Ch20 二回扣 vs 我们 ch.02 mode-pick + ch.05 4 阶段)— Handbook 螺旋更深,但我们显式分档更利非线性 |
| L1.4 Bloom | 3 | 3 | 3 | 4 | **5** | 2 | **4** | 落后 Scrimba 1 分(scrim format = 强制 Apply,calendar app capstone = Create) |
| L1.5 范例-练习比 | 2 | 2 | 2 | 3 | **5** | 3 | **3.5** | 落后 Scrimba 1.5(scrim 范例-练习无缝切),领先 Anthropic / Codex / Handbook 1.5 |
| L1.6 检索-反思 | 2 | 1 | 1 | 3 | 3 | 1 | **3.5** | **领先所有对手** 0.5-2.5 分(22 reflection blocks + mark-read 持久化是行业稀有) |
| **L1 总分(估)** | 17 | 16 | 20 | 23 | 24 | 15 | **22** | 第二梯队 top(只输 Scrimba 2 / DLAI 1) |

**总结**:cc-tutorial 在**渐进披露 + 反思闭环**两项是行业领跑(超过所有 6 个对手),在 **Diataxis + Bloom + 范例练习比** 是中上游,在 **认知负荷** 是中游(密集组件多)。最可补的 1 项是 L1.6 quiz(单点提升至天花板,工作量小),最难补但 ROI 高的是 L1.4 Create(capstone)。

---

## 研究过程

读取的源码文件 / 关键行号(Read tool):
- `/Users/jliu/Projects/cc-tutorial/site/data.js` 全文(303 行)— chapter 元数据 + 假终端命令字典
- `/Users/jliu/Projects/cc-tutorial/site/v2-terminal.js` 全文(465 行)— STR i18n 字典 + applyLang + initLevel + mark-read + progress
- `/Users/jliu/Projects/cc-tutorial/site/v2-terminal.html` 抽样 L.1100-1190(hero/onboarding)、L.1239-1361(ch.01)、L.1790-1937(ch.05 完整)、L.1939-1971(ch.06 commands)、L.1973-2058(ch.06 mcp)、L.2114-2273(ch.07 cmpr/cmpr3/git)、L.2357-2398(ch.08 pick decision tree)、L.2402-2549(ch.08 cost)、L.2552-2762(ch.09 pitfalls)
- `/Users/jliu/Projects/cc-tutorial/site/v2-extras.js` 抽样 L.115-192(cheat sheet)、L.486-505(cost calc data)、L.640-712(surf-grid)、L.713-740(cmpr3)、L.783-887(decision tree 3 棵)、L.1040-1117(hero demo)
- `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/team-reports/benchmark-{anthropic,openai,thirdparty,interactive}.md` Phase A 4 份 benchmark(对照评分参考)

Grep 结果定位:
- `data-level-only` × 47 处(beginner 9 / intermediate 16 / advanced 17 + 5 杂项)
- `data-mark-read` × 9 处(install/cli/prompt/context/debug/mcp/git/cost/pitfalls)
- `<b>反思:</b>` × 9 处
- `check yourself` × 22 处
- `data-tree` × 3 处(mode-pick / ext-pick / 默认 vendor-pick)
- 22 个 chXX-h-{beg/mid/adv} i18n key 在 HTML 引用但 STR 字典未定义(EN i18n gap)

读取量:Read ≤30(实际 8 个不同文件 / sub-region) / Grep ≤20(实际 ~14 次)。预算用尽前完成。
