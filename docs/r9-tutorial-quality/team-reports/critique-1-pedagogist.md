# Critique 1 · Pedagogist

**审议对象**: ../OPTIMIZATION_PROPOSAL_v1.md (40 项 actionable / 50 工时)
**critic**: 教学法 lens 反方(Bloom / Diataxis / ZPD / 认知负荷 / 反例 / capstone / 反思)
**时间**: 2026-05-09
**aim**: 撕开 v1 教学法层伪装,挑出 ≥ 5 个 substantive issue,evidence-based,**不允许 rubber-stamp**

---

## Substantive Issues (8 条)

### Issue P1.1: B6 quiz 引擎 Bloom 阶位错配 — true/false 多选只触 Remember/Understand 不是 Apply/Evaluate

**位置**: v1 #B6(Group B,8 工时,P1)

**问题**: v1 把 B6 quiz 定位为"L1.6 闭环最后一里 + 推到 4.5",但 quiz 题型是 **true/false 或多选**(v1 行 65)— 这是 Bloom **记忆 / 理解** 层的题型,不是 Apply / Analyze / Evaluate。把记忆/理解题包装成"反思闭环"是把 retrieval 层混淆成 metacognitive 层。问题在于:cc-tutorial 现有 22 个 `check yourself` 是 **Apply / Evaluate / Reflect 复合层**(audit-pedagogy 行 168-170 实证 — "哪个元素你最不清晰"是 metacognition;"团队过去 3 个月反复出现的问题对应哪个机制"是 Analyze)。**加 18 题 true/false 反而拉低反思块的 Bloom 平均阶位**,Dunning-Kruger 风险:用户答对 quiz "以为学会了",但其实只巩固了 Remember 层。

**证据**:
- audit-pedagogy 行 132 明确标 cc-tutorial **L1.4 Evaluate 弱**:"缺少'评估输出'的 rubric — 比如让用户对比两段 AI 输出选好的(对照 OpenAI Codex L1.4 audit:'Evaluate 缺失 — no rubrics, no rate this output')"
- audit-pedagogy 行 142 改进建议 #2 已点出更高阶题型:"ch.03 pb4 加'双 prompt 评分对比'模式:给两段 prompt,让用户用 4 元素 rubric 打分,比'自己写一段'高一阶(Evaluate)"
- benchmark-interactive 行 60 评 Scrimba L1.4 = 5/5 是因为"暂停就改代码 = 强制 Apply;calendar app 项目 = Create;assignment 评分 = Evaluate" — quiz 选择题在 Scrimba 都不是核心组件
- benchmark-interactive 行 100 评菜鸟教程 L1.4 = 2/5 直接说"全程停在 Remember/Understand"— 警示我们不要在 v1 里复制这种反模式

**严重度**: **P1 → 应改方案,不应升 P0**(B6 quiz 撰写 + UI 不该成为 R9 旗舰特性)

**建议改 v1**:
1. **B6 题目设计需分阶**:每章 1-2 题里至少 1 题用 **Evaluate / Analyze 级题型** — 比如"下列两段 prompt(A vs B),按 4 元素 rubric 打分谁高",或"看这段 AI 输出,1-5 分给具体打分理由"
2. 把"true/false"主题型降到次要,主推**双 prompt 评分对比 / 输出 rubric 评估 / 反例识别**
3. v1 工作量重估:18 题里 9 题做 Evaluate 题,撰写难度从"想个对错"升到"想 2 段对照内容 + 评分 rubric",**实际工作量 ~12-15h 而非 8h**(critique-pedagogist 估 1.5h/Evaluate 题)
4. quiz 不应是 mark-read 之前的 gate — 应是**章末 metacognitive ritual**(可选填),与现有 22 reflection 平行,不替代

---

### Issue P1.2: E1 Capstone 设计严重 underspec — 3h 工作量做不出 Bloom Create 落地

**位置**: v1 #E1(Group E,3 工时,P1)

**问题**: v1 行 102 标 capstone 是"用全套工具给开源 repo 加 PR"5-min 微项目 + 可下载半成品 repo,工作量 3h。这是 **典型的 capstone 反模式 — 把"任务描述"当成"capstone 设计"**。Bloom Create 层需要的是"端到端 9 章脊椎都被串起来 + 有验收 rubric + 有反思闭环"的项目,不是"给个 task 让用户自己做"。3h 工作量足以写 task description,但**远远不够设计 capstone 全套**:

1. **任务设计**(选什么 repo?选什么类型 PR?让用户用哪 5-7 个章节脊椎?)
2. **半成品 repo 工件**(代码 / CLAUDE.md 模板 / failing test / 缺失 feature 描述)
3. **验收 rubric**(怎么知道 capstone 完成了?Bloom Create 不是"做就行",是"做出可评判的产物")
4. **反思 prompt**(完成后让用户自评:用了哪几章工具?哪步最卡?哪步最 surprise?)
5. **互动反馈**(如果不能跑,至少要有 checklist + 自评 form)

**证据**:
- benchmark-interactive 行 38 描述 DLAI capstone:"Jupyter notebook 可下载, 学员在自己机器跑真 e-commerce 数据 → Bloom Apply/Analyze 落地"— **真工件 + 真数据 + 可跑** 是 capstone 三件套
- benchmark-interactive 行 70 评 Scrimba calendar app:"贯穿 hooks/slash/MCP, 让学员把零散功能组合成一个真东西 → Bloom Create 自然达成" — 不是 5-min 微项目,是**多课时累积的真实项目**
- audit-pedagogy 行 137 自承认 "Create 缺 capstone:9 章独立通,但没有'完成 X 项目用 ch.01-09 全套'的终极任务"
- v1 自己 critique 第 6 条(行 178)已点 "选什么开源 repo / 半成品形态" — 但没体现在工作量估算里

**严重度**: **P1 → 应升级 P0 工作量到 6-8h**(否则只是 placeholder,不是真 capstone)

**建议改 v1**:
1. **E1 工作量从 3h → 8h**(按 capstone 五件套拆分:任务设计 1.5h + 半成品 repo 2h + 验收 rubric 1h + 反思 prompt 1h + 自评 form / checklist 2.5h)
2. **任务范围收窄**:不要"用全套 9 章工具"(太大),应**指定 4-5 章脊椎**(比如:ch.03 prompt + ch.04 CLAUDE.md + ch.05 explore-plan-implement-commit + ch.08 cost calc + ch.09 pitfall avoidance)— 让 capstone 真有 Bloom Create 落地点而不是"啥都用一点"
3. **真工件 ≠ 描述**:必须 zip 出真半成品 repo(类比 cc-team-baseline.zip 已成熟范式),否则只是"看 task 文档"
4. v1 主体方案下应加一行 deferred:**"5-min 微项目"是占位 — 真正 Bloom Create capstone 需要后续单独 round 设计完整工件 + 反馈环**(诚实标注 scope)

---

### Issue P1.3: A11 反例库认知载荷冲突 — ch.06 / ch.09 信息密度已临界,加反例段过载

**位置**: v1 #A9 (ch.04 反例)、#A10 (ch.06 反例)、#A11 (ch.09 5 大反模式)— 3 项共 5 工时

**问题**: v1 引用 audit-content 行 70-78 加反例 Before/After,但**没引 audit-pedagogy 的认知负荷警告**。audit-pedagogy L1.2 自评 cc-tutorial = **3/5(认知负荷偏紧)**,具体:

- ch.06 ext-pick 已 6 选项决策树,5 机制 context 成本表 5 列(audit-pedagogy 行 59),已是 advanced 层 Miller 7±2 上限。**再加"4 反模式各配 Before/After"= 又 4-8 个新概念叠加在同屏**,会冲过认知负荷阈值
- ch.09 现已 20 张 mini-card(audit-pedagogy 行 63),v1 #A11 在顶部加"5 大反模式"专题 = 实质把 ch.09 变成 **5 张 highlight + 15 张 long-tail** 的双层结构。这让 ch.09 看起来更像 reference dump 而非 explanation,Diataxis 边界更糊(audit-pedagogy 行 28 明标 ch.09 主体 Diataxis 模式 = "Reference 主导 + Explanation 抽规律")

**证据**:
- audit-pedagogy 行 71-72 直接警告:"Hero 同屏元素过多 → 接近 Mayer redundancy 警戒线"
- audit-pedagogy 行 76 警告 ch.05 SDET 进阶层 12 行 prompt 模板 + 5 行 PoM + 5 行 SKILL.md = **三段 verbatim code, ~25 行 + ~10 行解释。这是 Mayer extraneous load 候选** — 警示我们不要再加 verbatim code 段
- audit-pedagogy 行 75 ch.01 中级层"3 种安装方式 + 3 种登录账号 + /init = 7-8 概念。中级层应≤5,目前临近上限"— v1 加反例段会让 ch.04 中级也临近上限
- audit-content 行 73 自承认"ch.06 反例最稀薄"但同时 audit-pedagogy 行 60(行 67)又说 ch.06 决策树已是 Miller 上限 — **两份审计自相矛盾,v1 没调和**

**严重度**: **P1 → 应改方案而不是直接加段**

**建议改 v1**:
1. **A10 (ch.06 反例) 应改成"决策树内嵌反例标记"**:不加新段,而是在 ext-pick 6 触发 → 5 机制的 decision tree 节点上标"⚠ 反模式"(MCP 全开 / Skill always-on / Hook 死循环 / Subagent 滥用)。这样不增同屏新概念,只在已有节点上挂反例 tag
2. **A11 (ch.09 5 大反模式) 应改成"既有 20 张分类视觉强化"**:不加新区块,而是给现有 20 张卡分 install / auth / runtime 三色标(已有色系),并在每类前置 1 句话规律("install 类规律: 70% 是环境异质性")。这样不增长度,只增 cognitive scaffolding
3. **A9 (ch.04 反例) 保留**(audit-content 行 72 标 ch.04 = "最该有反例对照的章却几乎只有 1 句话",ch.04 中级层目前不在 Miller 上限,加 5 行 Before/After 是合理的)
4. v1 应在每条 A9-A11 标注:"加之前先核对该章是否已临近 Miller 7±2,如已临近则改用 inline tag 而非新段"

---

### Issue P1.4: ZPD 修补不彻底 — v1 只修了 2 处错锁(zip + calc),audit-pedagogy 表格里 47 处 gating 错配可能还有更多

**位置**: v1 #A3(P0,2 行 attribute 修复 zip + calc),#A16(P1,ch.07 cmpr3)

**问题**: v1 #A3 只针对**已发现的两处 gating 错配**(`v2-terminal.html:2097` zip + `2474` calc 都改 `intermediate advanced`),audit-pedagogy 行 91 实证 cc-tutorial 共 **47 处 `data-level-only`**(beginner 9 / intermediate 16 / advanced 17 + 5 杂项)。v1 没有 e2e sweep 47 处看是否**还有其他类似 gating 错配** — persona-intermediate 报告只测了**中级团队接入旅程**,没测"中级 SDET / 中级独立开发 / 中级评估" 等其他中级画像。

**证据**:
- persona-intermediate 行 138-148 列了 中级用户能拿到的 vs 锁在 advanced 的工件清单,**只列了 zip + calc + ultraplan 3 项,没说"我跑遍 47 处确认这是仅有的 2 处错锁"**
- audit-pedagogy 行 91 数据明确:中级层共 **16 个 `data-level-only="intermediate"` block**,但 v1 没列这 16 处 vs advanced 17 处的对应表 — 哪 1-2 处可能还该让中级看到没人审过
- v1 #A16 把 ch.07 cmpr3 改 `intermediate advanced`(让 beginner 不看 3-way),这是**反方向 gating 收紧**(beginner 当前能看,改后看不到)— 与 #A3 的"放宽 advanced 到 intermediate"逻辑相反,v1 没说明"为什么这两个方向都做" — 教学法决策不清晰
- audit-pedagogy 行 113 标的"ch.07 cmpr3 不在 beginner-only 里, 小白也会看到 — split-attention 风险"是 Mayer 论据,但 #A16 工作量 2 min,**没经过严肃 ZPD 决策**

**严重度**: **P0(应升级:e2e sweep 47 处而不是只修 2 处已知)**

**建议改 v1**:
1. 加新条目 **A3.5: e2e sweep 47 处 `data-level-only`,每处加 1 行注释说明 gating 决策**(beginner 看 X 因为 X / intermediate 看 Y 因为 Y / advanced 看 Z 因为 Z),工作量 1.5h
2. 在 sweep 过程中,如发现 4+ 处中级不该锁的内容,追加修(预算 +1h buffer)
3. **A16 应改成 `data-level-only="advanced"`**(只让进阶看 cmpr3),而不是 `intermediate advanced` — 因为 audit-pedagogy 行 113 split-attention 论据**对中级用户也成立**(中级用户对 Cursor / CC / Codex 三方对比也累),不是只 beginner 受影响

---

### Issue P1.5: A4 onbd step 顺序按档拆分是过度工程 — 加文案"小白先跳 step 02"工作量 1/5,效果接近

**位置**: v1 #A4(P0,30 min)

**问题**: v1 的 A4 方案是"在 onbd-grid 用 `data-level-only` 包出 beginner 顺序 02→03→01,其他档保持 01→02→03"。这意味着 **DOM 重复 3 次** — 一份 onbd-grid 写 beginner、一份写 intermediate、一份写 advanced。这是过度工程:

1. **DOM 复制 3x = HTML 文件大小 +3KB,SEO 重复内容惩罚风险**
2. **复制 3 份难维护** — 后续 onbd 改文案要改 3 份,A4 没考虑维护成本
3. **小白心理研究证据更倾向"用文案引导"**:persona-beginner F-P0-1 (行 222-225) 给的建议是"加文案'小白先跳到 step 02'",**而非 DOM 重排**
4. 30 min 工作量低估了 — DOM 复制 3 份 + 维护字典 + 测试 3 档显隐 = 实际 1-1.5h

**证据**:
- persona-beginner 行 224-225 改进建议原文:"小白档下,把 onbd 三卡顺序换成 `02 假终端 → 03 项目宪法 → 01 挑工具(可选)`,**或加文案'小白先跳到 step 02'**" — 第二个 alternative 工作量 5 min vs 30 min
- audit-pedagogy 行 91 已实证 47 处 `data-level-only` 是高维护成本工具;v1 加 #A4 = 第 48 处,**应避免不必要的 gating**
- 心理学反驳:小白看到 step 01-02-03 顺序但**自由选择跳哪步**(已有 skip 链接 + 自由滚动)— 不是非线性 enforcement 教学。强制 DOM 重排是**家长式 ZPD**(I know better than you what to do first),违背 onboarding "用户自驱"原则

**严重度**: **P1**(降级 from P0 — 不影响小白核心体验,只是优化点)

**建议改 v1**:
1. **A4 方案改成简化版**:在 step 01 卡片上加一行小字"如果你不知道 CC 和 Codex 区别,先跳 step 02 在浏览器里试试再回来选 →"(类似 ch.01 绿框模式)。工作量 5 min,效果接近 DOM 重排
2. **如果一定要做 DOM 重排,工作量改 1.5h** — 不要低估
3. v1 应明确 trade-off:文案 vs DOM 重排两条路,选简化版作为默认

---

### Issue P1.6: B5 假终端"自由模式"6h 工作量低估 + 缺教学法理由 — Scrimba scrim 强大是因"讲师同时存在",纯 mock 无 ground truth

**位置**: v1 #B5(Group B,6 工时,P1)

**问题**: v1 #B5 借鉴 Scrimba 的"开放编辑模式",但**核心教学法机制理解错了**。Scrimba scrim 强大不是因为"用户能改任何代码",而是因为**讲师 IDE 状态被录制为 DOM 事件,用户暂停后讲师代码 = 用户代码,讲师 = ground truth**。我们假终端是纯前端 mock,**没有讲师维度,没有 ground truth**。"自由模式"只是"输入啥都能跑"会让用户更迷失,因为**没有反馈说"你这步对/错"**。

**证据**:
- benchmark-interactive 行 76 描述 Scrimba 灵感原理:"录制 DOM 事件而非像素, 学员暂停后讲师 IDE 变成自己的 IDE, **把'看→做'的切换成本压到零**" — 关键是 "看→做" 的切换,意味着前面有"看"(讲师演示)和"做"(用户复现);我们假终端只有"做"
- benchmark-interactive 行 139 关键洞察自承认:"**两条路线各有优劣**: Scrimba 通用但学员容易迷失, cc-tutorial 精准但需要为每个概念设计专用组件" — v1 #B5 试图把两条路线合并(精准组件 + 自由编辑),但**没解决"自由模式下用户怎么知道做对没"**的核心教学法 gap
- audit-ux 行 88 警告:"假终端的'自由模式'缺失" 但**没说怎么解决 ground truth 问题**
- 工作量低估:写一个"输入啥都能跑"的简易 shell parser ≈ 4h,但**真正可教学的自由模式需要**:解析任意命令 + 检查命令是否合法 + 给输出反馈 + 给"这步是否完成 task"判断 — 这 ≈ 8-12h(critique-engineer 也会同点)

**严重度**: **P1 → 应降级 P2 或重新定义**

**建议改 v1**:
1. **B5 重新定义**:不做"自由模式 = 任意输入",改做 **"扩展命令集 + 命令组合"**:从现有 7 个 slash 命令扩到 15-20 个,允许用户**多命令组合**(比如 `/init && /cost && /diff`),pre-recorded 反应链。这避免无 ground truth 问题,工作量 ≈ 4h
2. **如果一定要做"任意输入自由模式"**,工作量改 10h,且需先设计反馈机制 — "输入未识别时显示 didn't recognize, here's the closest match" + tagged with "未验证 / 教学外 scope"
3. v1 应解释:**为什么不用 Scrimba 路线全套**(讲师录制要做不到的话,自由模式就是空集)— 当前没解释,critique 会反问"那干嘛叫 Scrimba 灵感"

---

### Issue P1.7: A12 hero surface picker 加 6 卡片会让 hero 同屏元素过载 — Mayer redundancy 论据没考虑

**位置**: v1 #A12(Group A,2 工时,P1)

**问题**: v1 #A12 学 Anthropic overview 顶部 6-tab,在 hero `<aside>` 复用 surf-grid 6 卡片(cloneNode)。但 audit-pedagogy 行 71-72 已实证 cc-tutorial hero 当前同屏 **8-10 个新概念**(h1 + desc + 2 CTA + 4 metric tiles + hero-demo + grep + winbar 7 nav + 2 toggle),**已接近 Miller 7±2 上限**。再加 6 surface 卡片 = 总 14-16 元素,**冲过 Mayer redundancy 警戒线**。

Anthropic 之所以能在 overview 顶部放 6-tab,是因为他们 **hero 区只有 h1 + desc + tabs**(audit-ux 行 23 实证),元素总数 ≤8。我们 hero 区已经 dense,不能简单复用 Anthropic 范式。

**证据**:
- audit-pedagogy 行 71-72 直接打分:"Hero 同屏元素过多 ... 接近 Mayer redundancy 警戒线。**对 mobile/低分辨率读者尤其重**"
- audit-pedagogy 行 79 改进建议第 1 条:"Hero `dl.meta` 4 个 metric(09/08/~75m/2026.05)合并到 1 行 byline" — **建议是减元素而不是加元素**
- audit-ux 行 25 标 L3.12 = 4/5 改进建议 #1: "把 `<surf-grid>` 6 卡片复用一份,放在 hero `aside` 或 onbd-grid 上方一行"— 但 audit-ux 没考虑 audit-pedagogy 的认知负荷数据,**两份审计自相矛盾**
- v1 #A12 自己 critique 第 4 条(行 176)已意识到风险:"cloneNode 6 卡到 hero 上方是否会导致 hero 同屏元素再过载(Phase 8 R8 已修过 hero 同屏过多)" — 但没在主体方案里给 mitigation

**严重度**: **P1 → 实施前必须先减 hero 元素**

**建议改 v1**:
1. **A12 应分两步**:
   - **第一步(P0)**:减 hero 元素 — 把 dl.meta 4 个 metric 合并 1 行 byline + 把 grep search 改 collapsed by default(按 ⌘K 唤起),hero 同屏从 14 → 8 元素
   - **第二步(P1)**:再加 6 surface picker
2. 工作量 A12 从 2h → 3.5h(包括第一步减元素 1.5h)
3. 或 **A12 改路线**:不在 hero 加 surface picker,改在 onboarding section step 01 用 6 卡片代替"挑工具"链接 — 这样不冲 hero,且 step 01 (本就指 ch.08 decision tree)用 6 卡片更直观

---

### Issue P1.8: i18n 大补丁(C1+C2)4h 工作量严重低估 — audit-ux 实证 50 + 5 字典 + 22 heading 共 ~80 处

**位置**: v1 #C1(50 STR key zh+en,2h)+ #C2(5 个 JS 字典 zh+en 重构,2h)

**问题**: v1 估 i18n 大补丁共 4h,但 audit-ux 行 138-160 实证还有**额外 22 个 hard-coded zh heading 没 i18n 标注**(行 196 标 "22 个 `<h*>` 无 data-i18n 标注且含 zh 文本"),v1 没收编。同时:

- C2 重构 5 个 JS 字典,每个字典字段数:CHEATS = 19 entry × ~4 zh field = 76 字符串;NOTES = 10 × 2 = 20 字符串;WF_TRACES = 6 × 2 = 12 字符串;SURFACES = 6 × ~3 = 18 字符串;DT_TREES = 3 树 × 5-6 节点 × 2 = ~36 字符串。**总计 ~162 字符串需要重构 + 翻译**,2h 完成 = 每字符串 45 秒(翻译 + 嵌入数据结构 + 测试),严重低估
- C1 估 100 字符串(50 key × 2 lang × 25 字)= 2h = 每字符串 72 秒,看似合理但 STR key 不少是技术术语(`ch01-h-mid`、`ch07-h-mid`),需要查证而非直翻

**证据**:
- audit-ux 行 138-160 实证 i18n 漏洞 5 大类:50 STR key + 5 JS 字典 + JS 内 hard-coded zh L173 行 + 22 heading + aria-label 未 i18n
- audit-ux 行 244 自评 i18n 大补丁 P0 工作量 = **4h**(与 v1 一致),但下面行 169 改进建议 #2 又写"重构 ... 预计 2-3 工时" — 单 #2 就 2-3h,加上 #1 50 key 1-2h,总 3-5h(audit-ux 自相矛盾,平均 4h 是低估的中位)
- audit-ux 行 196 + 行 222 改进建议 P1 段提"22 个 zh-hard-coded heading + aria-label 加 data-i18n / 双语" — 工作量没估,但 22 个 heading × 双语 + 找 aria-label ≈ 1.5-2h,v1 没编

**严重度**: **P0 不变,但工作量改 6-7h**

**建议改 v1**:
1. **C1+C2 工作量从 4h → 6h**(C1 50 key = 2h, C2 5 字典共 162 字符串 = 3h, 22 heading + aria-label = 1h)
2. **加新条目 C2.5: 22 hard-coded zh heading + aria-label 双语化**(P0,1h)— 否则 EN 模式 SR 仍读中文(audit-ux 行 218 实证 "EN 模式下 a11y 实际下滑 — SR 读到大量未翻译中文内容,实测可能比 zh 模式低 3-5 分")
3. v1 总工作量 50h → **52h**

---

## 整体结构 critique

### 1. P0/P1/P2 优先级是否合理?

**主要不合理处**:

- **B6 quiz 标 P1 但 Bloom 阶位错配** (Issue P1.1) — 应保 P1 但**重新设计题型**,不应当作"L1.6 推到 4.5 的护城河"
- **B7 ch.06 mcp 小白 Tutorial 缺,标 P2** — audit-pedagogy 行 36 直接说"ch.06 mcp 小白层 Tutorial 太薄(只 2 行 prerequisite)就跳到中级。新手会卡在'我装好 MCP 了下一步呢'" — 这是 Diataxis Tutorial 缺位的硬伤,**应升 P1**
- **B8 ch.04 缺 How-to (CLAUDE.md 填空) 标 P2** — audit-pedagogy 行 38 标 "ch.04 context 缺 How-to" 是该章 Diataxis 第二缺,**应升 P1**(与 A9 ch.04 反例同章并列,可以 batch 做)
- **A3 zip + calc 错锁标 P0(对) 但只修 2 处** — Issue P1.4 提的 e2e sweep 47 处应升 P0
- **B6 quiz 8h vs E1 capstone 3h 工作量倒挂** — capstone 是 Bloom Create 旗舰功能,quiz 是 Remember 闭环;工作量却 quiz > capstone × 2.6 倍。**capstone 应是 R9 最大 P1 投入**(8h),quiz 缩到 4h(每章 1 道高质量题)
- **A11 ch.09 5 大反模式 P1** — Issue P1.3 论证认知载荷超载,**应改方案而不是加段**

### 2. Group 拆分是否最优?

Group A/B/C/D/E/F 6-Group 拆分**结构合理**(A/B 文件不冲突可并发 + C 字典独立 + D CSS 局部 + E 资产 + F 后端轻),与 Phase 8 R8 经验一致。但有 **3 处可优化**:

- **Group B 内部应拆 B-quiz / B-interaction / B-progress 三 sub-group** — B5 自由模式(纯交互) + B6 quiz(纯逻辑) + B2/B3/B4 progress(共 progress data store)是 3 类独立特性,可并发但 v1 把它们都塞进 "Group B JS interaction" 标签下,实施时容易优先 B5 / B6 而忽略 B2-B4 的小工作量高 ROI 项
- **Group E 资产应拆 E-capstone / E-onboarding-pack / E-llms** — E1 capstone 是设计任务(8h, Bloom Create),E2 SDET pack 是模板任务(1h),E3 llms.txt 是索引任务(2h) — 三者完全独立,可并发但应明确各自责任(避免 capstone 设计被打包成 zip 任务)
- **Group F 应改名 "Group F · Backend + Verification"** — 目前只 F1 calc-cost.ts 1h,工作量 underweight。应加上 verifier 任务(每 Group 后 spawn smoke verifier),工作量 +3h

### 3. 50 工时估算是否准确?

**严重低估**,真实工作量 ~62-68h:

| Issue | 调整 | Δ 工时 |
|---|---|---|
| Issue P1.1 B6 quiz Evaluate 题型升级 | 8h → 12h | +4h |
| Issue P1.2 E1 capstone 五件套 | 3h → 8h | +5h |
| Issue P1.4 A3 e2e sweep 47 处 | +1.5h | +1.5h |
| Issue P1.6 B5 自由模式重定义 | 6h → 10h(if 真做) | +4h |
| Issue P1.7 A12 hero 减元素先行 | 2h → 3.5h | +1.5h |
| Issue P1.8 C1+C2 i18n + 22 heading | 4h → 7h | +3h |
| **合计** | | **+19h** |

**真实工作量 ~50 + 19 = 69h**(还没加 Issue P1.3 改方案后的认知重新审计 ~1h)

加上 critique-1 + v2 + critique-2 + verifier-final ≈ 10-12h 元工作量,**Round 9 实际 ~80h**。v1 行 180 自承 R8 是 50 工时但已含 6 personas + verifier 测评 5h,**R9 不含测评只算 50h 就是低估 25-30%**。

### 4. Phase E 实施顺序是否合理?

v1 行 116-139 的 Day 1-3 顺序**基本合理**,但**遗漏关键 verification gate**:

- **Day 1 P0 后应加 e2e a11y / ZPD sweep gate**(verifier 跑 47 处 gating 检查 + axe a11y 跑分),避免 Day 2-3 累积 P1 后才发现 Day 1 gating 修复有遗漏
- **Day 2-3 P1 中 B6 quiz 8h 与 E1 capstone 3h 不应并行** — 两者都涉及 Bloom 阶位设计,应先做 capstone(高阶 Create)再做 quiz(低阶 Remember),避免 quiz 设计影响 capstone task scope
- **Day 3-4 P2 stretch 列表 8 项 ~10h** — 实际 stretch 工时取决于 Day 1-3 是否按时,v1 没列"如果 Day 1-2 超时,P2 哪些可砍"

### 5. Risk / out-of-scope 是否漏了关键风险?

v1 行 148-167 列了 6 项 Risk + 9 项 deferred,**主要漏的关键风险**:

1. **R8 baseline 文档化可信度** — v1 行 142 提"Phase 8 baseline 不回退",但 audit-ux 行 290 实证 "chrome session dead, 静态推断无回归" — 没真测过。e2e-advanced 实测 desktop CLS 0.81 + a11y 92,与 R8 文档"a11y 97 / CLS 0"严重不符。**v1 没追问 R8 baseline 可信度,只接受 R8 数据**。Phase E verifier 必须独立跑 lighthouse(不靠 chrome-devtools-mcp,直接 CLI),否则 R8 教训复发
2. **Issue P1.3 认知负荷** — 加 5 工时反例库可能让 ch.06 / ch.09 过载,v1 没列为 risk
3. **B6 / E1 顺序** — 如果先做 quiz 再做 capstone,quiz Bloom 阶位会"占位"低阶,后续 capstone 设计再纠正成本高
4. **C1+C2 EN 翻译质量** — 50 key + 162 字符串纯翻译,v1 没说"用谁来翻译/审核",zh→en 技术术语翻译错(比如 "项目宪法" → "project constitution" vs "project bible" vs "AGENTS.md")会导致 EN 用户体验更差
5. **Phase 8 已修 a11y 是否真在 desktop 也 97** — v1 行 142 假设"Phase 8 baseline 不回退"是 mobile 数据,desktop 一直没修过 — D3 CLS desktop 修不应是 P1 stretch,应是 **P0 必修**(因为 e2e-advanced 实测 0.81 严重不达标)

---

## 5 大教学法盲点(v1 完全没想到的)

### 盲点 1: B6 quiz 把 retrieval 闭环和 Bloom 阶位混淆 — quiz 是 Remember/Understand 而不是 metacognitive ritual

22 个 `check yourself` 是 metacognitive prompt(Bloom 反思 + 元认知),quiz 是 Remember/Understand 题型。**两者不可替代,quiz 不是闭环 last mile**。v1 把 "L1.6 闭环" 当成 "加 quiz" 的同义词,这是教学法概念混淆。真实闭环 last mile 应该是:
- **元认知 prompt**(check yourself 22 处,已有)
- **间隔回访**(spaced retrieval,v1 缺)
- **跨章 callback**(audit-content 行 95 已实证 "explore-plan-implement-commit 仅 ch.05 出现 1 次,没跨章 callback")

v1 加 quiz 只补了 retrieval(被动),没补 spaced retrieval(主动)和 cross-chapter callback(整合),L1.6 的真问题没解决。

### 盲点 2: capstone 设计是教学产品,不是工件下载

v1 把 E1 capstone 当成"任务描述 + 半成品 repo zip"(3h 工作量暗示),但 Bloom Create 层需要的 capstone 是**端到端学习产品**:任务 + 工件 + rubric + 反思 + 反馈。看 DLAI Figma → app 是数月项目(benchmark-interactive 行 38),Scrimba calendar app 是多课时累积(benchmark-interactive 行 70)— 两者都不是"3h 设计"能交付的。v1 capstone underbudget × 2-3 倍。

### 盲点 3: 反例不一定要"加段",可以"标记"(inline tag)

v1 #A9-A11 默认"反例 = 加 Before/After 段",但更高效是:**在已有内容上挂 anti-pattern tag**(决策树节点 + reference 卡片)。这避免认知载荷,且更符合"反例是隐性提示而非显性教学"的设计原则。Anthropic best-practices 行 39 列 5 failure patterns 是**集中段**,但同时也在每个 best-practice 段落里嵌入"do this / don't do that" — v1 只学了"集中段"没学"嵌入式"。

### 盲点 4: 47 处 `data-level-only` 不是 ZPD 自带 + 自动 ROI 工具,是高维护成本资产

每加一处 `data-level-only` = 47 + 1,意味着:
1. 后续改文案要 N 倍工作量(每档独立改)
2. SEO 重复内容惩罚(虽然 CSS 隐藏)
3. i18n 字典 N 倍(每档独立翻译)
4. 测试 N 倍(每档独立跑通)

v1 #A4 加 onbd 三档独立 grid + #A12 加 hero 6-card + #A16 加 cmpr3 gating + 47 处现有 = 50 处。Issue P1.5 已论证 #A4 应改文案。一般地,**每加一处 gating 应过 ROI 门槛**(文案能解决就别加 gating)— v1 没建立这套门槛。

### 盲点 5: quiz / capstone / 反例库都设计完后,如何与 22 个 check yourself + 9 个 mark-read 协调?

cc-tutorial 当前已有 4 类反思机制:check yourself 22 处 + 反思 prompt 9 处 + mark-read 9 处 + decision tree 3 棵。v1 又加 quiz 18 题 + capstone 1 个 + 反例库 5+5+1 处。**总反思机制 = 4 + 24 = 28 类,共 60+ 处**。用户在每章末看到:

- check yourself · beginner / intermediate / advanced(分档 reflection)
- 反思: prompt(显式 metacognitive)
- mark-read button(commitment)
- quiz 1-2 题(retrieval 评分)
- 章末"相关阅读"卡(v1 #A7)
- 章末"反思回顾"折叠区(audit-pedagogy 行 230 改进 #5)

= **6 个章末 ritual**,每个都让用户停一下做一件事。**这是 ritual fatigue 风险**。v1 没设计这些 ritual 之间的优先级 / 依赖 / 折叠逻辑(比如:小白档只看 mark-read,中级看 mark-read + quiz,进阶看全套?)。 ritual fatigue = 用户最终一个都不做。

---

## 推荐 v2 调整 (top 5)

| # | 调整 | 优先级 | 工作量调整 |
|---|---|---|---|
| 1 | **B6 quiz 题型升级 Evaluate**(每章 1-2 题里至少 1 题 Evaluate / Analyze 级,不只 true-false) | P1 | 8h → 12h |
| 2 | **E1 capstone 五件套设计**(任务 + 工件 + rubric + 反思 + 自评 form,scope 收窄到 4-5 章脊椎) | P1 | 3h → 8h |
| 3 | **A3 e2e sweep 47 处 ZPD gating**(每处加注释 + 发现额外错锁) | **升 P0** | +1.5h(新) |
| 4 | **A4 简化版**(加文案 "小白先跳 step 02" 不做 DOM 重排) + **A12 减 hero 元素先行**(dl.meta 合并 1 行 + grep collapse) | P1 | A4: 30min → 5min; A12: 2h → 3.5h |
| 5 | **D3 CLS desktop 升 P0**(R8 baseline 实测 0.81 严重不达标,不应是 stretch) | **升 P0** | 2h(不变) |

**附加 v2 必须出文档化的事**:
1. **章末 ritual 优先级表**(beginner / intermediate / advanced 分档每个 ritual 是否显示、折叠状态、视觉权重)— 避免 ritual fatigue
2. **47 处 `data-level-only` ROI 门槛**(每加新一处需说"为什么文案不能解决")
3. **R8 baseline 重测责任**(verifier 必须独立跑 lighthouse desktop + mobile,不靠 chrome-devtools-mcp)
4. **总工作量 50h → 62-68h(诚实标注)**,并标"含/不含元工作量(critique 轮 + v2 + verifier 共 ~10h)"

---

## 总结(给 team-lead)

**8 个 substantive issue**,**最严重的 1 个**: Issue P1.2 — E1 capstone 严重 underspec,3h 工作量做不出 Bloom Create 落地。capstone 是 R9 旗舰特性(L1.4 +1.0 推到 5.0 的关键路径),但 v1 只把它当占位项 — 应升级到 8h 完整设计 + scope 收窄到 4-5 章脊椎,或诚实标注"本轮只占位,真 capstone 留下轮"。

**第二严重**: Issue P1.1 B6 quiz Bloom 阶位错配,18 题 true/false 是 Remember/Understand 而非 v1 声称的"反思闭环",会拉低 cc-tutorial 22 个 check yourself 的 Bloom 平均阶位 — 必须升级一半题为 Evaluate / Analyze 级。

**总工作量真实估算 62-68h(不含元工作量),v1 估的 50h 低估 25-30%**。
