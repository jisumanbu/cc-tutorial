# Critique 2 · Senior Reviewer (Final)

**审议对象**: `../OPTIMIZATION_PROPOSAL_v2.md` (45 项 / 75h)
**reviewer**: Senior 综合 lens(Staff++ 工程 + 教学法 + 商业 ROI + 用户决策)
**时间**: 2026-05-09
**前序**: critique-1-pedagogist (8 issues) + critique-1-engineer (11 issues)

---

## Executive Summary

- **v2 reconciliation 评分**: ⚠ **Partial** — 19 个 critique-1 issues 中 16 个 evidence-based reconcile,2 个 cosmetic rename(D 合并 A 但内部仍是同文件 17h 串行未真解锁并发),1 个未真改方案只升优先级(B6 quiz 题型只在文字加 Evaluate 字样,B6a 8h 仍不足以保证 Bloom 分阶题质量)。
- **ready-to-implement 评级**: ⚠ **Yes-with-revisions**(发现 5 个 P0 阻断 + 4 个 P1 风险,但骨架 + Group + verifier 工具栈方向正确,改 5 处即可 ship)
- **v2 自己引入的新问题数**: **6 个**(详见后)
- **估计真实工时**: ~**85-92h**(vs v2 估 75h,缺口 13-22%,主集中在 B6 + A.style + V3 实施侧未估 + capstone 浮于 placeholder + e2e gating sweep)

**最严重 issue**: **S2.1** — A.markup → A.style 串行 17h "in-file 串行" 实际无法 enforce 真并发安全,且 v2 没说 git workflow 怎么 lock 文件;一旦 P0+P1 共 17h 工时压在 1 个 fixer 头上就成单点瓶颈,Day 2-3 跨 Group 并发就废一半。

---

## Substantive Issues (5 P0 + 4 P1,质量 > 数量)

### Issue S2.1 · A.markup → A.style 串行"假并发"未真解锁致命单点瓶颈 (P0 阻断)

**位置**: v2 第 75-92 行 Group 表 + 第 246-266 行 Phase E Day 1-3

**问题**:
v2 听了 critique-engineer E1.1 的反馈,把 D 合并进 A,改成 "A.markup (HTML body, ~12h) → A.style (CSS 块, ~5h) **串行**"。但**这是 cosmetic rename,不是真解决**:
1. A.markup 内部 16 项 sub-task(A1-A16 + A.S1-S4),其中 P0 7 项 ~2h + P1 10 项 ~10h + A.style P0 2 项 ~4.5h + P1 2 项 ~1.5h = 共 19 项任务在**同 1 个文件 v2-terminal.html (2859 行)** 上串行 17h。
2. v2 第 84 行写"❌ A.markup + A.style 不并发(同 v2-terminal.html)" — 但 A.markup 内部也是同 1 文件,**A1 改 1384 行 vs A6 改 ch1-ch9 9 章 prose 11 处**,如果 spawn 2 个 fixer agent 同时改不同 section,git 怎么 enforce 文件锁?v2 没说。
3. Day 1 Track 1 "A1 → A1b → A2 → A3 → A3.5 → A4 → A5 (~2h P0)" 串行执行,但**fixer 是 spawn 出去的 agent,session 之间无法共享 file lock**;如果两个 fixer 都 read-then-edit 同一文件,后写的会覆盖先写的(Phase 8 R8 实证,memory `feedback_team_checkpoints.md`)。
4. Phase E 实施顺序中 "Track 1 (Group A.markup, 串行)" + "Track 2 (Group B, 并发)" 同时进行,但 Track 1 单线 17h ≈ 2.1 工作日,**Track 1 完成前所有 Day 1 P0 都 stuck**(P0 ~2h 块完后 P1 才能开,但 P1 10h 会卡到 Day 3)。critique-engineer E1.1 警示的"合并冲突反复回滚"风险 v2 没真解决。

**v1/critique-1 是否已点过**: critique-engineer E1.1 已点(致命),v2 第 37-40 行回应"D 合并进 A 内部 sub-task 拆 markup→style 串行" — 但**只是把 6 Group 改成 5 Group**,**没回答"同 1 文件 17h 工作量怎么 enforce 串行"**,本质问题原封不动。

**严重度**: **P0**(直接破坏 75h 总工时假设;实际可能 17h 单线 = 2.5 day 卡 Day 1-3)

**ready-to-implement 影响**: **阻断**。除非 v3 给出明确的"single-fixer 锁"机制(team-lead 用 1 个 long-running fixer agent 串行做完 A 全套,而不是 spawn N 个并发),否则 Phase E Day 1-3 计划崩。

**建议改 v2(v3)**:
1. **明确 single-fixer 协议**: Group A 全程 only 1 个 long-running fixer agent,跨 P0/P1/A.markup/A.style 都串行,**不再 spawn 多个 A 的 fixer**。
2. **文件级 PR 序列化**: 每个 sub-task 完成后 single-fixer 立即 commit + push,team-lead 等 push 落定再发下一个 sub-task。即"A1 完成 commit 1 → A1b 完成 commit 2 → ..." 16 个 sub-commits in sequence。
3. **重估 Day 1 Track 1 真实工时**: A 全套串行 17h ≈ 2.1 工作日(8h/day),Day 1 ~2h P0 完后 Track 1 还要继续到 Day 2-3 中段。Phase E 时间表把 "Day 1 P0 完成" 当 gate 而非 "Group A 完成" 当 gate,这点要写清。
4. **加文档化 file-lock**: 在 v2 #V5 quality gate 加一条"Group A 全程使用 single-fixer,**禁止并发 spawn A.markup 和 A.style 的 fixer**"。

---

### Issue S2.2 · B6 quiz 题目 8h 撰写预算与 critique-pedagogist Evaluate 题型要求物理冲突 (P0 阻断)

**位置**: v2 第 142-143 行 (B6a 8h / B6b 8h),第 26 行 B6 工作量重估说明,第 339 行 "Critique 2 待审重点 #1"

**问题**:
v2 在 B6 重估时直接抄了"综合 critique-engineer 17h + critique-pedagogist 12h" → 取中位 16h(B6a 8h + B6b 8h)。**但这是分配错误**:
1. critique-engineer E1.4 估 17h 是"题目撰写 ~9h(30min/题 行业标准)+ 引擎 + UI + a11y + i18n + localStorage 共 8h" — engineer 估的 9h 题目是 **true/false / single-choice / multi-choice 题型** 的 30min/题。
2. critique-pedagogist Issue P1.1 估 12h 是"Evaluate 题型 ~1.5h/题 × 9 章" — pedagogist 估的 12h 是 **Evaluate / Analyze 级题型**(双 prompt 评分对比 / 输出 rubric 评估 / 反例识别)的高阶题型,**单题撰写时间 3 倍于 true/false**。
3. v2 第 143 行 B6a 写 "**18 题**(9 章 × 2 题)— 不只 true/false。题型: 双 prompt 评分对比 / 输出 rubric 评估 / 反例识别 / Bloom 高阶 metacognitive(critique-pedagogist Issue P1.1)"。这里说"18 题 + 高阶 Evaluate 题型" — **物理上做不出来**:
   - 如果 18 题里 9 题是 Evaluate 级(每章 1 题 Evaluate),按 pedagogist 1.5h/题 × 9 = 13.5h,加上其他 9 题 retrieval 题 ~30min × 9 = 4.5h,**纯撰写就 18h**,B6a 8h 缺口 10h。
   - 如果 B6a 8h 死守,18 题里只能 ~16 题 retrieval + 2 题 Evaluate,**违反 v2 自己写的"每章至少 1 题 Evaluate / Analyze 级"**(行 143 原话)。
4. v2 抄了双 critic 的目标但没抄方法论,陷入"既要又要"陷阱。

**证据**:
- critique-pedagogist 行 29 "Evaluate 题撰写难度从'想个对错'升到'想 2 段对照内容 + 评分 rubric',**实际工作量 ~12-15h 而非 8h**(critique-pedagogist 估 1.5h/Evaluate 题)"
- critique-engineer 行 67 "题目撰写 18 题 × 30 min = 9h(纯 content,不含 UI)"
- v2 行 143 自我矛盾:"18 题 — **每章至少 1 题 Evaluate / Analyze 级**" + 总工时 8h

**v1/critique-1 是否已点过**: critique-engineer E1.4 + critique-pedagogist P1.1 各自点了不同侧面;v2 试图融合但**算术上没融**,题型升级和工时缩水冲突。

**严重度**: **P0**(护城河 L1.6 的核心交付,做不到 Evaluate 题型 = 复制菜鸟教程 Remember 反模式 = 拉低 22 个 check-yourself 的 Bloom 平均阶位,与 v2 行 67 "守护城河"宣称矛盾)

**ready-to-implement 影响**: **阻断**。如果按 8h 死做,9 题 Evaluate 一定写不出来,实际交付会 18 题全 retrieval = critique-pedagogist 警示的 Dunning-Kruger 反模式。

**建议改 v2(v3)**:
1. **诚实路线 A · 工时改 12h**: 把 B6a 工时从 8h → 12h,9 题 Evaluate 级(1.5h/题 × 9 = 13.5h 略超,接受 12h 是 95% 完成度)+ 9 题 retrieval(0.5h/题 × 9 = 4.5h 不在 12h 内,改为只做 9 题或合并 retrieval 进 Evaluate 题的"题干"部分)。**总 B6 = B6a 12h + B6b 8h = 20h**。
2. **诚实路线 B · 题量改 9 题**: 每章只 1 题,但保证 **9 题全 Evaluate 级**(1.5h/题 × 9 = 13.5h)。简化但更扎实。**总 B6 = 13.5h + 8h = 21.5h**。
3. **不诚实路线**(不推荐): 维持 8h + 18 题,但**显式标注"placeholder, 真 Evaluate 题留 v1.1"** — 与 v2 行 67 "守护城河" 的 ROI 宣称矛盾,会让 user 误判出口分数。
4. **决策点**: v3 必须明示选哪条路。当前 v2 是 **route C(物理矛盾 silent)**,senior 不接受。

---

### Issue S2.3 · E1 capstone "五件套 8h" 仍然是 placeholder,8h 不够端到端 Bloom Create 落地 (P0 阻断)

**位置**: v2 第 172 行 E1(8h, P1)

**问题**:
v2 第 172 行 "**五件套设计**:任务 (1.5h, scope 收窄到 4-5 章脊椎) + 半成品 repo zip (2h) + 验收 rubric (1h) + 反思 prompt (1h) + 自评 form / checklist (2.5h)" 共 8h。这是把 critique-pedagogist Issue P1.2 的 8h 五件套**字面照抄**,**但没回应 P1.2 的核心警告**:
1. critique-pedagogist 行 58 原话:"v1 主体方案下应加一行 deferred:**'5-min 微项目'是占位 — 真正 Bloom Create capstone 需要后续单独 round 设计完整工件 + 反馈环**(诚实标注 scope)" — 即 8h 是底线 placeholder,不是真完整 capstone。
2. v2 第 339 行 "Critique 2 待审重点 #2" 自己写"E1 capstone 8h 是否真做出 Bloom Create 落地?— critique-pedagogist Issue P1.2 警告 3h 是 placeholder,8h 五件套是底线,真正 capstone 可能需要 16h+。本轮 8h 是否要诚实标'P1 占位,真 capstone 留 v1.1'?" — **v2 自己识别了问题但没改方案**,只把 placeholder hint 推给 senior。
3. **8h 五件套 vs DLAI/Scrimba 的现实差距**:
   - 半成品 repo zip 2h: 类比 cc-team-baseline.zip 用了 Phase 8 R8 整个 Group E 5h(README + CLAUDE.md template + settings.json + .mcp.json + 3 hooks/.sh + 3 prompts/.md = 11+2 entries)。一个新的 capstone repo zip 4-5 章脊椎(prompt + CLAUDE.md + 4 阶段 + cost + pitfall)真要做扎实需要 5-6h,2h 是 placeholder。
   - 自评 form / checklist 2.5h: 真做交互式 self-assessment(带评分逻辑 + localStorage 持久化 + 双语 + a11y)= ~5h,2.5h 是 paper checklist。
   - 验收 rubric 1h: 真 rubric 要 4-5 维度 × 各 3-4 档 = ~16-20 cell 描述 + 双语 = ~3h,1h 是 paper rubric。
   - **诚实总工时 ~13-15h**,而非 8h。

**证据**:
- critique-pedagogist 行 50 "v1 自己 critique 第 6 条已点'选什么开源 repo / 半成品形态' — 但没体现在工作量估算里"
- critique-pedagogist 行 58 已警告 "本轮只占位"
- benchmark-interactive 行 38 + 70 显示 DLAI/Scrimba capstone 是多课时累积,不是 1 天工程
- Phase 8 R8 Group E cc-team-baseline.zip 单个 zip 实际 ~5h(../../../STATE.md 行 56 + ../../r1-r7-ralph-loop/DONE.md 引证),capstone repo zip 复杂度 ≥ team-baseline.zip

**v1/critique-1 是否已点过**: critique-pedagogist Issue P1.2 已警告 8h 是底线;v2 抄了 8h 但**没加诚实 disclaimer**,反而 v2 第 67 行 ExecSum 把 L1.4 capstone 当主要 ROI 项。

**严重度**: **P0**(护城河 L1.4 的核心交付。如果 8h 做出来是 placeholder,出口分数 4.5 是数字游戏,user 会从 ../ROUND_9_DELIVERY.md 读到 4.5 → 实际试用感觉是"task description + paper rubric" → 信任崩)

**ready-to-implement 影响**: **阻断**。要么 v3 把 E1 工时改 13-15h,要么诚实标注 "L1.4 placeholder, 完整 capstone 留 v1.1, 出口分 4.0(占位)而非 4.5"。

**建议改 v2(v3)**:
1. **路线 A · 真做完整 capstone**: E1 工时 8h → 14h(任务 1.5h + 半成品 repo 5h + 验收 rubric 3h + 反思 prompt 1h + 自评 form 3.5h)。**总 v2 工时 75h → 81h**。
2. **路线 B · 诚实降级 placeholder**: E1 维持 8h,但 v2 #E1 行加 "**注:本轮 capstone 是 v1 占位(任务 + paper rubric + zip stub),完整 Bloom Create capstone(交互式自评 + 评分 logic + 多 surface 反馈)留 v1.1。出口 L1.4 = 4.0 而非 4.5**"。同时调整 baseline 表 (v2 行 200) "L1.4 出口目标" 不写 5.0 而写 4.0。
3. **路线 C(senior 推荐)**: v3 给 user 两个选项让 user 选,team-lead 不擅自决定。但要求 v3 必须**明示 trade-off**: $A 路线 14h 多 6h 但能拿 4.5,$B 路线 8h 占位但只 4.0$。

---

### Issue S2.4 · A.S1 reduced-motion `:not(.fn-tx)` 30min 严重低估,实施前需先给所有功能性 transition 加类 (P0 实施风险)

**位置**: v2 第 120 行 A.S1(30 min, P0)

**问题**:
v2 第 120 行 A.S1 改 critique-engineer E1.8 的方案为 "JS 路径 `dataset.motion='off'` 复用既有协议... CSS 加 `html[data-motion="off"] *:not(.fn-tx){animation:none!important;transition:none!important}`,豁免功能性 `.fn-tx` 类(mark-read / tweakr swatch)"。但**实施时发现**:

1. **`.fn-tx` 类当前不存在**(grep 全站 0 hit,见 senior 抽源验证)。要做这个方案需要先**给所有功能性 transition 元素加 `class="fn-tx"`**:
   - mark-read button (`.mark-read-btn` 9 处) → 加 fn-tx(行 178-185 transition: all .15s 是 ○ → ✓ 视觉反馈)
   - tweakr-sw swatches → 加 fn-tx
   - TOC `.toc-row .arr` → 加 fn-tx(行 379 transition transform .15s 是 done dot 旋转)
   - cmpr / cmpr3 handle → 看是否豁免(B1 加 keyboard nav 后 transition 是否需保留)
   - vd-pulse / vendor switch → 评估
   - mdview h4 / chap-row hover → 评估
2. **现有 `html[data-motion="off"]`** 已经是全局 `*` 禁 transition(v2-terminal.html 行 69-71),v2 A.S1 的 "JS 路径强制 motion='off'" 实际上是把现有规则**激活时机**改了(reduced-motion 时强制),不是新规则。
3. 真正工作量 = 评审 5+ functional transition 类(20-30 min) + 加 fn-tx 类到 ~10-15 处元素(45 min) + JS hook 加 5min + 跨浏览器测(Chrome/Safari/Firefox 看 reduced-motion 各自表现 30-45 min) = **~2h 而非 30 min**。
4. 风险:如果漏加 fn-tx 到某个功能性 transition,前庭障碍用户启用 reduced-motion 后看不到 mark-read 反馈/swatch 切换,WCAG 2.3.3 修了反而 fn-tx 视觉反馈丢失,L1.6 / L3.17 双扣分。

**证据**:
- senior 抽源 grep `fn-tx` = 0 hit(全站不存在)
- senior 抽源 v2-terminal.html 行 69-71 已存 `html[data-motion="off"] *` 全局 reset
- critique-engineer E1.8 警告"D1 全局 `*` reset 会破坏 mark-read affordance"
- v2 第 120 行 30 min 工时 vs senior 估 2h(缺口 1.5h)

**v1/critique-1 是否已点过**: critique-engineer E1.8 提出豁免方案,v2 抄了但**没估实施细节**(给元素加 class 是真活)。

**严重度**: **P0**(护城河组件 mark-read 的视觉反馈是 L1.6 闭环关键,reduced-motion 启用时如果丢反馈直接破护城河)

**ready-to-implement 影响**: **风险**。30min 一定不够,如果 fixer 死守 30min 会跳过加 class 这一步,直接写 CSS 选择器没匹配元素 = bug。

**建议改 v2(v3)**:
1. A.S1 工时 30 min → **2h**,显式拆 sub-task:
   - sub-1 (15 min): 评审站内所有 transition 用法(grep `transition`),分功能性 vs 装饰性(列表)
   - sub-2 (1h): 给 mark-read-btn / tweakr-sw / .toc-row .arr / chap.opacity 等功能性元素加 `class="fn-tx"`
   - sub-3 (15 min): JS hook `matchMedia('(prefers-reduced-motion: reduce)')`
   - sub-4 (30 min): 跨浏览器测 + axe-core CLI 验
2. **总 A.style 工时**: 5h → 6.5h(A.S1 +1.5h)
3. **总 v2 工时**: 75h → 76.5h(单维 +1.5h)

---

### Issue S2.5 · V3 "章末 ritual 协调表" 是文档不是实施,缺 6 ritual 分档显隐 CSS / quiz JS / capstone 入口的真实施 (P0 实施缺口)

**位置**: v2 第 192 行 V3(1h, P1) + 第 219-240 行"章末 Ritual 协调表"

**问题**:
v2 第 192 行 V3 工时 1h "章末 ritual 协调表 (分档显示策略)"。第 219-240 行表格列出 6 ritual × 3 档显隐策略 + 3 项设计原则(mobile 折叠 / 视觉间距色阶 / tweaks 面板 ritual 显隐开关)。**但 1h 只够写表,实施这个表需要的 CSS / JS / HTML 改动 v2 没估**:

1. **6 ritual × 3 档分档显示** 实施成本:
   - quiz 1-2 题(B6 新)分档:`html[data-level="beginner"] .quiz[data-tier="hard"]{display:none}` — 需在 18 题题目 markup 上加 `data-tier`(0.5h)
   - 章末"相关阅读"3 卡(A7 新)分档:`html[data-level="beginner"] .related .card:nth-child(n+2){display:none}` 简化只 1 卡 — 0.3h
   - capstone 入口分档:E1 markup 上加 `data-level-only="advanced"`(中级折叠 / 进阶完整)— 0.5h
   - 反思 prompt 章末聚集分档:beginner 不显示 / 中级折叠 / 进阶折叠 — 需重排 22 个 `<b>反思:</b>` block 到章末聚合 + 加 `<details>` 折叠 — 1.5h
2. **3 项设计原则**实施成本:
   - mobile 默认折叠 ritual(避章末长尾占满屏)— 媒体查询 + `<details>` 改写 — 1h
   - ritual 视觉间距 + 不同色阶分组(check yellow / mark green / quiz blue / related neutral)— CSS 主题色定义 + 各 ritual 类上色 — 0.5h
   - **tweaks 面板加 "ritual 显隐"开关** — 这是 v2-extras.js applyTweaks() 协议改造 + 6 项 ritual 各加 `html[data-ritual-X="off"]` selector — 1.5h
3. 真实施工时:**~5.8h 而非 1h**。v2 V3 1h 只够写表,**没有把表里写的 ritual 分档真实施**,fixer 看到表会迷茫"我应该改 CSS 还是只是文档?"。
4. v2 第 339 行 "Critique 2 待审重点 #6" 自己问 "ritual 显隐开关在 tweaks 面板是否引入新心智?" — **senior 答:是,需要至少 1.5h 的 tweaks 面板改造,v2 没估**。

**证据**:
- v2 行 192 写 1h,但第 219-240 行 ritual 协调表逻辑覆盖 6 ritual × 3 档 + 3 设计原则 = 24+ 实施点
- senior 抽源 v2-extras.js 行 24-67 applyTweaks 协议结构,加新 dataset 字段是非平凡改造
- audit-pedagogy 盲点 5(行 290-301)已警告 28 类反思机制 + 6 ritual 协调,实际是大改造

**v1/critique-1 是否已点过**: critique-pedagogist 盲点 5 提出问题,但没估实施工时;v2 抄了文档化但**漏估实施**。

**严重度**: **P0**(如果只写文档不实施,所有 ritual 分档不生效;v2 baseline 表写 ritual 分档守 ZPD 但实际 baseline = 当前一样 = 出口数字虚高)

**ready-to-implement 影响**: **阻断 ritual 分档承诺**。如果 v3 不补实施工时,verifier-final 验出 ritual 没分档,会被打回去返工。

**建议改 v2(v3)**:
1. V3 拆为 V3a(协调表文档,1h) + **V3b(ritual 分档实施,5h)**:
   - V3b sub-1: quiz / capstone / 相关阅读 / 反思聚集 4 ritual 加 data-level-only / data-tier(2h)
   - V3b sub-2: mobile 折叠 + 色阶 CSS(1.5h)
   - V3b sub-3: tweaks 面板 ritual 显隐开关(1.5h)
2. V3 总工时 1h → **6h**(+5h)
3. **总 v2 工时**: 75h → 80h(单维 +5h)
4. 或:**降级 v3 把 V3b 推到 v1.1**,V3 只做文档 1h,但要在 baseline 表标注 "ritual 分档 deferred"。

---

### Issue S2.6 · A12 hero pill list 1h 严重低估 — 6 pill × i18n 双语 × jump-anchor × a11y(`role="navigation"` aria-label) 真要 2-3h (P1 工时低估)

**位置**: v2 第 110 行 A12(1h, P1)

**问题**:
v2 听了 critique-engineer E1.7 + critique-pedagogist Issue P1.7,把"hero cloneNode 6 卡"改成"hero 加 1 行 horizontal pill list"。第 110 行 "改方案:hero 加 1 行 horizontal pill list(`<div class="hero-pills">CLI · VSCode · JetBrains · Desktop · Web · iOS</div>`,每 pill 一句话 jump to ch.01 anchor)"。**1h 不够**:
1. 6 pill × HTML 改 + 加 ch.01 anchor 跳转(html anchor `#ch1` 已有,但每 surface 要跳哪个 ch.01 sub-anchor?surf-grid 用的是 `cc.surf.last` localStorage 不是 anchor)— 需要给 ch.01 6 surface 各加 anchor 或 hash 协议 — 30 min
2. **i18n 双语**: 6 pill label 各 zh/en + 1 句话 hover/sub-text 各 zh/en = 24 STR keys,加 STR 字典 + data-i18n 标注 — 30 min
3. **a11y**: `role="navigation"` + `aria-label="surface picker"` 双语 + 每 pill `aria-label="install for {surface}"` + 键盘 nav(Tab + Enter)+ focus-visible 已有但需测 — 30 min
4. **CSS**: `.hero-pills` flexbox + responsive(mobile 折成 2 行 vs desktop 1 行)+ pill design(border / hover / active)+ 与 hero 同屏元素的视觉权重协调(避免再过载)— 45 min
5. **测试**: 跨 zh/en 切换 + 键盘 nav + mobile vs desktop + persona-beginner 验"6 pill 是否过载小白 hero" — 30 min

总工时 ~3-3.25h,1h 缺口 2-2.25h。

**证据**:
- v2 行 110 "1h 工时"
- senior 抽源 v2-terminal.html 行 1124-1184 hero 现状,没有 hero-pills 类,需新建
- 现有 surf-grid 在 ch.01 行 1264 是 6 卡 grid,不是 horizontal pill,需新设计
- v2-terminal.js STR 字典加 6 pill × 4 字段 × 2 lang = 48 strings 是 audit-ux 行 50 警告的"i18n 残留"风险

**v1/critique-1 是否已点过**: critique-engineer E1.7 + critique-pedagogist P1.7 各自警告 hero 过载,v2 改方案但**抄了 critique-engineer "1h" 数字**(critique 也只是估算,senior 重估发现低估 2x)。

**严重度**: **P1**(不阻断,但工时缺口 ≥ 100% 一定影响 Day 2-3 进度)

**ready-to-implement 影响**: **风险**。fixer 接到"1h 做 hero pill"会简化掉 i18n / a11y,L3.16 / L3.17 出口扣分。

**建议改 v2(v3)**:
1. A12 工时 1h → **3h**(+2h)
2. 拆 sub-task: HTML/anchor (30min) + i18n (30min) + a11y (30min) + CSS (45min) + test (30min)
3. **总 v2 工时**: 75h → 77h

---

### Issue S2.7 · A3.5 e2e sweep 47 处 ZPD 1.5h 不够 — sweep + 决策注释 + 4+ 错锁追加修预算太薄 (P1 工时低估)

**位置**: v2 第 101 行 A3.5(1.5h, P0)

**问题**:
v2 第 101 行 A3.5 "audit-pedagogy 实证 47 处 `data-level-only`,只 e2e 测了 3 处 gating | e2e sweep 47 处,每处加 1 行注释说明 gating 决策(beginner/intermediate/advanced 看 X 因为 Y);如发现 4+ 错锁追加修(预算 +1h buffer)| 1.5h | P0"。**1.5h 是 P1.4 critique-pedagogist 的估算,但实施细节没拆**:

1. 47 处 sweep:每处需要(a)定位 markup(grep + 读上下文 ~30s)+(b)判断教学法决策是否合理(beginner/intermediate/advanced 各 persona 验 ~1min)+(c)写注释 ~30s = **~2 min/处 × 47 = 94 min ≈ 1.6h** 仅此一项。
2. 加 decision comment 47 处 markup 注释:虽然每处只 1 行,但需要术语统一(为什么中级看 / 进阶看 / beginner 看)— 编 narrative 需要 ~1min/处 × 47 = 47min ≈ 0.8h。
3. **如发现 4+ 错锁追加修 1h buffer** 是合理但**没说"如果 ≥10 错锁怎么办?"** — audit-pedagogy 行 91 数据是"中级 16 / 进阶 17 各档"但没做交叉对比表(中级 16 处 vs 进阶 17 处对应的内容是否镜像?有没有"该让中级看的进阶独占"?)。如果 sweep 出 8-12 处错锁,1h buffer 翻 2-3 倍。
4. 真实工时分布:乐观 1.5h(0 错锁,只写注释)/ 中位 2.5h(4-6 错锁)/ 悲观 4h(10+ 错锁,如 Phase 8 R8 经验)。v2 写 1.5h 是乐观估,**P0 任务应取中位/悲观**。

**证据**:
- audit-pedagogy 行 91 "47 处 `data-level-only`(beginner 9 / intermediate 16 / advanced 17 + 5 杂项)"
- v2 行 101 "1.5h | P0"
- critique-pedagogist 行 102 估 1.5h 但行 103 同时说 "如发现 4+ 错锁追加修(预算 +1h buffer)" — **buffer 已暗示真值是 2.5h**
- persona-intermediate 中级 SDET / 中级独立开发 / 中级评估 等画像 v1/v2 都没真测,中级 16 处可能比目前估的更多错锁

**严重度**: **P1**(P0 任务 buffer 用尽风险中等,不阻断但影响后续依赖)

**ready-to-implement 影响**: **风险**。如果 sweep 真发现 ≥6 错锁,Day 1 P0 块 12h 会延到 14-15h,Day 2 启动延后。

**建议改 v2(v3)**:
1. A3.5 工时 1.5h → **2.5h**(取中位)+ 显式标"悲观情况 4h"
2. 拆 sub-task:sweep 47 处(1.5h) + 注释撰写(0.5h)+ 错锁追加修 buffer(0.5-2h flex)
3. **总 v2 工时**: 75h → 76h(单维 +1h)

---

### Issue S2.8 · 真实用户 e2e 体验测试 fallback 缺位 — chrome-devtools-mcp 禁用后小白旅程靠什么验证 (P1 verifier 缺口)

**位置**: v2 第 86-87 行 V Group 关键并发禁令 + 第 195 行 V5 quality gate

**问题**:
v2 第 86-87 行 "❌ Group 间不允许使用 chrome-devtools-mcp(R8/R9 两次踩 page-closed)" + "❌ verifier-final 不允许靠 chrome-devtools-mcp 跑 lighthouse(memory feedback_browser_tools.md)"。**禁用是对的,但 fallback 不完整**:

1. v2 强制 `npx lighthouse@12 CLI` + axe-core CLI + pa11y CLI — 这些只能跑 a11y / perf / SEO 数字,**不能验"小白 5 分钟旅程"**(F-P0-1/2/3 等 friction 是体验,不是数字)。
2. v2 baseline 表(行 200)L1.6/L2.7/L2.11/L3.16 等子维出口目标 ≥ 4.0/4.5,**但这些子维是审计员主观打分**,不是 lighthouse 数字。verifier-final 怎么过这些 gate?
3. 现实选项:
   - 选项 A: spawn persona agent 重测(但 R8/R9 两次撞 chrome-extension cross-block,memory `feedback_browser_tools.md` 4+ persona 并发会废)— 选 ≤3 persona 真测?
   - 选项 B: 静态源码审计 + grep 自检(audit-pedagogy/audit-content/audit-ux 复跑)— 但耗时 ~10h 且不是真用户体验
   - 选项 C: 单 persona 串行真测(claude-in-chrome 1 个 instance,跑 3 个 persona 各 30min ~ 1.5h)— 需要在 v2 V1 工具栈文档里说清
4. v2 V1/V5 都没 fallback 到选项 C,只说"用 lighthouse@12 CLI" — **数字达标 + 真用户体验未验证**风险高。

**证据**:
- v2 行 87 "verifier-final 不允许靠 chrome-devtools-mcp 跑 lighthouse"
- v2 行 191 baseline 表"L1.6 检索反思 ≥ 4.5 / L2.7 时效 ≥ 4.5 / L3.16 多语言 ≥ 4.0" — 这些是审计员主观分,lighthouse 跑不出来
- memory `feedback_browser_tools.md` "4+ persona 并发用 claude-in-chrome 会撞 chrome-extension cross-block,需 fallback"
- audit-ux 行 177 chrome-devtools-mcp 实证失败

**v1/critique-1 是否已点过**: critique-engineer E1.9 已点出工具栈问题,v2 改了 lighthouse@12 CLI fallback,但**没回应"主观打分子维怎么验"**。

**严重度**: **P1**(verifier-final 通过性风险:数字过 ≠ 教学法过)

**ready-to-implement 影响**: **风险**。verifier-final 写出"L1.6 4.5 / L2.7 4.5"等分数会被 user 质疑"你是怎么测的"。

**建议改 v2(v3)**:
1. V1 加 sub-task: **single-persona 串行真测协议**(claude-in-chrome 1 个 long-running instance,跑 beginner / intermediate / advanced 3 persona × 30min = 1.5h),作为 lighthouse@12 CLI 之外的"L1-L3 子维主观分"验证手段。
2. V1 工时 1h → **2.5h**(+1.5h)
3. 同时显式声明:**主观子维(L1.x / L2.x)**靠 single-persona e2e + 静态审计员复跑;**客观子维(L3.17 a11y/perf)**靠 lighthouse@12 + axe-core CLI。
4. **总 v2 工时**: 75h → 76.5h(单维 +1.5h)

---

### Issue S2.9 · 工时表对中级 ZPD 16 处独立 audit 缺位 — A3.5 sweep 是 1 维(意外错锁)不是 2 维(是否该重新分级) (P1 系统性风险)

**位置**: v2 第 100-101 行 A3 + A3.5

**问题**:
v2 A3 修 2 处已知错锁(zip + calc 都改 `intermediate advanced`),A3.5 sweep 47 处加注释。**但缺一个维度**: 现有 47 处分档**是否本身就合理**?audit-pedagogy 行 91 数据 "intermediate 16 处 vs advanced 17 处" 几乎对称,但中级和进阶**学习目标不同**(中级=团队接入 / 进阶=企业部署 + SDET),16 处中级 block 是否真覆盖中级所有用例?
1. persona-intermediate 报告只测了 1 个画像(团队接入 SDET 林姐,实际是中级 + 一定 SDET 进阶混合),**没测中级独立开发者 / 中级评估画像**。
2. v2 A3.5 sweep 是"e2e 看 47 处 markup 是否被错锁"(是否中级误标 advanced),但**不是"中级 16 处 markup 是否覆盖中级用户全用例"**(是否中级有 gap)。
3. 这是单向 sweep 不是双向 sweep,会漏掉 "现有中级 16 处不够 / 需要再加 X 处" 的发现。
4. 修这个需要 cross-persona 表格:中级 SDET 林姐用例(她需要哪些 ch + 哪 surface)× 进阶 Marcus 团队 lead 用例 × 中级独立开发 Yuki 用例 = 3×9 章 27 cell,核对每章每 persona 是否有合适的 block。**这是大工程 ~3-4h**,不在 v2 scope。

**证据**:
- audit-pedagogy 行 91 数据
- persona-intermediate 行 138-148 只列 zip + calc + ultraplan 3 项,没说"我跑遍 47 处确认这是仅有的 2 处错锁"(critique-pedagogist 行 95 也指出)
- v2 A3.5 1.5h 工时无 cross-persona 表格预算

**v1/critique-1 是否已点过**: critique-pedagogist Issue P1.4 部分提到 "audit-pedagogy 行 91 数据明确:中级层共 16 个,但 v1 没列这 16 处 vs advanced 17 处的对应表" — v2 抄了 sweep 但**没抄对应表**。

**严重度**: **P1**(系统性 ZPD 完整性风险,不阻断但影响中级出口体验。中级是 v2 指出的"54/85 严重错配"档)

**ready-to-implement 影响**: **次要风险**。中级出口分可能仍 < 4.2(v2 baseline 表目标)。

**建议改 v2(v3)**:
1. A3.5 加 sub-task: **cross-persona ZPD 对应表**(beginner/intermediate/advanced × 9 章 = 27 cell,标每 cell 是否有合适 block)— 1.5h
2. 如发现中级 gap ≥ 3 处,追加 markup 加 `data-level-only="intermediate"` block(不在 v2 scope,留 v1.1)
3. A3.5 总工时 2.5h(已 +1h S2.7) → **4h**(+1.5h cross-persona)
4. **总 v2 工时**: 75h → 77.5h(单维 +1.5h)

---

## v2 没解决的 systemic risk

### Risk 1 · "在已临 Mayer 上限的工程现实上加东西" 整体战略只解决了 hero / ch.06 / ch.09 三个组件,没解决 quiz / capstone / ritual 协调表整体增量

v2 行 348-351 总结 "v1 加段加 ritual 系统性改成在已有结构上挂 inline tag + 视觉强化"。这只针对 A10/A11/A12 三处,**但 B6 quiz 18 题章末加(每章新增 1-2 题 ritual)+ E1 capstone 入口(章末新组件)+ V3 ritual 协调表(28 类 ritual + 6 章末 ritual 折叠 / 显隐策略)** 都是**新加东西**。Mayer 警戒线在 hero 修了,在章末和全站 ritual 层**反而新增 ritual 数量**。

修法: v3 加 "ritual 总数预算"(每章末 ≤ 4 ritual 默认,>4 触发自动折叠 / 默认隐藏),否则 quiz + capstone + 相关阅读 + check-yourself + mark-read = 5-6 ritual 每章末。

### Risk 2 · R8 baseline 不可信 disclaimer 缺位(critique-pedagogist 整体 critique 1.5)

v2 行 200-215 baseline 表用 R9 实测起点,这正确。但**没显式声明 "R8 文档不可信" disclaimer**。verifier-final 跑出来某项数字回退到 R8 数字之间会困惑。建议 v3 baseline 表加注释 "R9 实测起点优先于 R8 文档,verifier-final 用 R9 起点 + 修复目标判过/不过"。

### Risk 3 · single-fixer 文件锁协议没写到 V Group(senior 在 S2.1 提出但 v2 全文 0 处)

Phase 8 R8 实证有 file-lock 问题(memory `feedback_team_checkpoints.md` 提"verifier 后留 Phase 5 follow-up sweep 修 last-mile regressions" — 暗示 fixer 互相覆盖是已知风险)。v2 V Group 5 项无 single-fixer 协议条款,Phase E 实施会撞同问题。

### Risk 4 · capstone / quiz 出口分数虚高的 user 信任风险

v2 baseline 表 L1.4 ≥ 4.5 / L1.6 ≥ 4.5 是数字承诺。如果 capstone 是 8h placeholder(S2.3) + quiz 18 题 8h 撰写不出 9 题 Evaluate(S2.2),实际交付分 ≤ 4.0。verifier-final 给 user "L1.4 = 4.5" 但 user 试用感 "task description + paper rubric" → 信任崩。这是 v2 行 67 "守护城河" 战略最大商业 risk。

### Risk 5 · Phase 8 R8 / R9 / Round 9 三轮叠加 = ~135h 总投入,边际 ROI 递减

R8 已 50h(../../../STATE.md) + R9 v2 75h = 累计 125h。出口总分预估 60 → 70(标杆均 57)。**单轮 25h vs 单轮 50h 性价比**:R8 单轮 50h 修 24+12=36 issues / 子维 -3 提升 +2 / 是 1.0 ROI。R9 单轮 75h 修 45 项 / 子维 -? 提升 +10 / **每 7.5h 提 1 子维**,vs R8 每 5h 提 1 子维 = ROI 下降 33%。建议 v3 显式标注这个 vs R8 ROI 比较,让 user 知道边际效益。

---

## v2 引入的新问题(v1 没有的)

### 新问题 1 · A3.5 e2e sweep 47 处加注释会让 v2-terminal.html 文件 +47 行 / +~1500 字符

47 处 markup 各加 1 行 inline 注释 = +47 行;每行注释 ~30 字 zh × 47 = ~1500 字符。v2-terminal.html 已 2859 行,这个膨胀对 Phase 8 R8 修过的"hero 同屏 / 信息密度" Mayer 警戒线无影响(注释不渲染),**但维护成本增加** — 后续每次改一处分档要同步改注释,容易过时。

修法: 集中到 1 个 `<!-- ZPD-MAP --> ... <!-- /ZPD-MAP -->` 注释块在文件顶部,而非散落 47 处。

### 新问题 2 · V3 章末 ritual 协调表 + tweaks 面板 ritual 显隐开关引入新认知负担

v2 第 240 行 "用户可在 tweaks 面板加一个 'ritual 显隐' 开关,允许进阶用户全部隐藏" — **这是新心智模型**(ritual 是什么?为什么我要隐藏?)。tweakr 现有 6 项 (theme/accent/font/hero/progress/motion) 已是 Miller 上限,加 ritual 是第 7 项。

修法: ritual 显隐合并进既有 progress 开关("progress: show / minimal / off",minimal 隐 ritual),不加新开关。

### 新问题 3 · Group A 内部 markup → style 串行 17h 单线工作量过大,Day 1-3 cascade 风险

S2.1 已展开。新问题层面: v1 Group A 14h vs v2 Group A 17h,+3h 主要来自 critique fix(A1b/A3.5/A.S1 重写 / A12 改 pill list)— 但**没拆并发**。如果 v3 补 single-fixer 协议,这个 17h 就是 Day 1-3 的 critical path,Day 4 P2/verifier 推迟到 Day 5。

### 新问题 4 · B6a 题目撰写 8h 单点串行,无法 parallelize

v2 第 252 行 "B6a 题目撰写(8h, 单独 task,可批量)"。**8h 单 task 是单 fixer agent 串行做**,不能拆成 9 章 9 个 fixer 并发(因为题目质量需要全局一致 — Bloom 阶位 / 难度梯度跨章对齐)。Day 2 启动 B6b 引擎依赖 B6a 完成,Day 1 P0 7h 后 Track 2 启动 B6a → Day 1.5 才有 B6 引擎可启,**B6 16h 实际是 Day 2 全天 + Day 3 半天**,与 v2 第 273 行 "Day 2-3 ... B6b (8h, B6a 完后)" 一致但风险高。

修法: B6a 拆 9 章 = 9 个 sub-task,题目 rubric 先 1h 全局定义,然后 9 章 × 0.8h = 7.2h(可 spawn 3 fixer 各做 3 章,3 × 2.4h = 2.4h 真并发)。但题目质量审 1 个 review pass 还要 ~2h。**真做并发 B6a = 4-5h 而非 8h**,但需要 v3 重新设计 task 拆分。

### 新问题 5 · D 合并进 A 后 ../../../STATE.md / ../../r1-r7-ralph-loop/DONE.md / docs/superpowers/specs spec 的 Group 结构不一致

v2 改 Group 结构 6 → 5 + V,但 ../../../STATE.md (行 56) Phase 8 R8 写的是 "Group A/B/C/D/E/F",docs/superpowers/specs spec 引用 v2 Group 结构后 spec ↔ STATE 历史不一致。spec 必须解释 "v2 Group 结构 = R9 改的,vs R8 6-Group"。

修法: spec 加 changelog 字段说明 Group 结构演变。

### 新问题 6 · F1 calc-cost.ts 不在本轮 P0/P1 但 baseline 表(行 200)缺 L1.4 Evaluate 出口承诺

v2 baseline 表行 200 没单独行 "L1.4 Bloom Evaluate",F1 (calc-cost breakeven_msgs) 是 ROI 透明度但不是 Evaluate 闭环。critique-pedagogist Issue P1.1 已警示 quiz 不解 Evaluate,capstone 部分做但 placeholder。**v2 没承诺 L1.4 Evaluate 子维出口分**,这是 evidence-based gap。

修法: v3 baseline 表加 "L1.4 Bloom Evaluate(单独子项)" 入口 / 出口分,显式标 placeholder vs 真做。

---

## ROI 分析

| 维度 | 入口 | v2 出口承诺 | 真实工作量(senior 重估) | ROI 评 | 备注 |
|---|---|---|---|---|---|
| L2.7 时效 | 3.5 | ≥ 4.5 | 15 min(A1+A1b+A2)+ 1h(A13/A14)= 1.25h | **极高** | 修 fictional version + 加 2026 Q2 — 1.25h 提 1.0 子维 = 行业最优 ROI |
| L2.11 跨链接 | 2.5 | ≥ 4.0 | 30 min(A6 inline)+ 3h(A7 章末相关) = 3.5h | **极高** | 改 11 处 prose + 9 章末卡片,3.5h 提 1.5 子维 |
| L3.16 i18n | 2.0 | ≥ 4.0 | 8h(C1 50 STR + C2 5 字典 + C2.5 22 heading) | **高** | 200+ 字符串重构,8h 提 2.0 子维 |
| L3.17 a11y / CLS | 2.5 | ≥ 4.0 | 1.5h(B1 cmpr 键盘) + 2h(A.S1 reduced-motion · S2.4 改后) + 4h(A.S3 CLS desktop) + 1h(A.S4 axe failures) = 8.5h | **中-高** | CLS 0.81 → < 0.1 风险高(font-display: optional 可能引入新 BP 扣分,critique-engineer 已警告) |
| L1.6 quiz | 3.5 | ≥ 4.5(护城河) | B6 16h(critique 估 17h / 12h 中位) + 题型 Evaluate 真做要 12h + 8h = **20h**(S2.2) | **中**(若降级到 retrieval 题 = ROI 高,若 Evaluate 真做 = ROI 中) | quiz 是双 critic 关注点,但 Bloom 阶位陷阱:每章 1-2 题易做成 Remember = 实际 4.0 不是 4.5 |
| L1.4 capstone | 4.0 | ≥ 4.5(承诺) | E1 8h(placeholder) + 真做 14h(S2.3) | **中-低**(若 8h placeholder) / **中-高**(若 14h 真做) | placeholder 风险 user 信任崩,真做工时 +6h |
| L1.3 ZPD sweep | 4.5 | ≥ 4.5 | A3.5 1.5h(sweep 注释)+ 1h buffer(错锁追加) = 2.5h(乐观) | **中** | 单向 sweep,2 维补 1.5h 追加(S2.9) |
| L3.12 入口分流 | 4.0 | ≥ 4.5 | A12 1h → 3h(S2.6) | **高** | hero pill 设计 + i18n + a11y |
| Phase 5 last-mile | — | — | verifier-final 3h(原)+ V3b ritual 实施 5h(S2.5)+ V1 single-persona e2e 1.5h(S2.8)= 9.5h | **元工作量** | v2 估 元工作量 10h,senior 估真元工作量 ~13-15h |

**子维总分提升预估**:
- 17 子维平均提升 +0.5(乐观)→ 总分 60 → 68.5(乐观,vs v2 承诺 70)
- 17 子维平均提升 +0.7(若 S2.2/S2.3 真做)→ 总分 60 → 71.9
- 标杆均 57,**v2 实施后预估 68-72**,行业标杆 / 第一梯队边缘

**总工作量真实估算**:
- v2 估: 75h(含 10h 元工作量,纯实施 65h)
- senior 重估: **85-92h**(纯实施 ~75-82h + 元工作量 ~10-13h)
- 缺口: +10-17h(主集中在 S2.2 quiz +4h / S2.3 capstone +6h / S2.4 reduced-motion +1.5h / S2.5 ritual 实施 +5h / S2.6 A12 +2h / S2.7-9 sweep +2.5h / S2.8 e2e fallback +1.5h)
- **诚实标注**: 4 工作日 1 人 ≈ 32h 不足以 ship,实际需 5-6 工作日 1 人 / 3 工作日 2 人 / 1.5 工作日 4 人

---

## Final Verdict

### ready-to-implement: ⚠ **Yes-with-revisions**

v2 方向正确(消化大部分 critique-1 / Group 拆分修正 / verifier 工具栈强制 / baseline 表 / ritual 协调表),但**5 个 P0 阻断 + 4 个 P1 风险**必须改后才能 ship。如果 v3 按以下 top 3 调整,可以从 Yes-with-revisions 升 Yes。

### 推荐 v3 调整 (top 3)

| # | 调整 | 影响 | 工时 Δ |
|---|---|---|---|
| 1 | **single-fixer 协议明文化 + Group A 17h Day 1-3 critical path 接受**(S2.1) — V5 加条款"Group A 全程 single-fixer,A1→...→A.S4 串行 commit" | 解决 file-lock systemic risk | 0h(只调度) |
| 2 | **B6 quiz + E1 capstone 二选一诚实路线**(S2.2 + S2.3) — B6 走"12h Evaluate 题真做"或"8h retrieval placeholder + L1.6 出口 4.0";E1 走"14h 真 capstone"或"8h placeholder + L1.4 出口 4.0"。**v3 必须给 user 明示 trade-off**,team-lead 不擅自决定 | 解决 user 信任 risk + 出口数字虚高 | +6-10h(若真做) / +0h(若 placeholder + 改 baseline) |
| 3 | **A.S1 reduced-motion + V3 ritual 实施 + A12 hero pill 工时补全**(S2.4 + S2.5 + S2.6) — A.S1 30min → 2h / V3 1h → 6h(V3a 文档 + V3b 实施)/ A12 1h → 3h | 解决实施侧低估 | +9.5h |

调整后:
- **乐观路线**(S2.2/S2.3 走 placeholder + 改 baseline): v3 工时 = 75h + 9.5h = **84.5h**,L1.4/L1.6 出口分 4.0(诚实),其余子维出口达标。
- **真做路线**(S2.2/S2.3 真做): v3 工时 = 75h + 9.5h + 6-10h = **91-94h**,L1.4/L1.6 出口分 4.5(承诺达标),总分预估 70-72。

### spec 应包含的字段(给 docs/superpowers/specs/2026-05-09-tutorial-quality-design.md)

senior 推荐 spec 字段(精简 design doc 形式,而非 v2 全文):
1. **Decision summary**: 5 行结论(quiz Evaluate vs retrieval / capstone 真做 vs placeholder / Group 5+V vs 6 / verifier 工具栈 / baseline 起点)
2. **Group 结构 changelog**: R8 6-Group → R9 5-Group + V Group 演变,显式标"D 合并 A 是 cosmetic but in-file串行"
3. **Baseline contract**: 17 子维入口 / 出口数字 + R9 实测优先 disclaimer + 客观 vs 主观子维验证手段(lighthouse@12 vs single-persona e2e)
4. **Trade-off table**: B6 / E1 二选一 trade-off 明示 + v1.1 deferred list
5. **File-lock protocol**: single-fixer per Group 协议 + commit sequence 规则
6. **Tooling**: 强制 lighthouse@12 CLI + axe-core CLI + pa11y CLI / 禁 chrome-devtools-mcp 并发
7. **Ritual budget**: 章末 ritual ≤ 4 默认 + 折叠 / 显隐策略
8. **Rolling cost**: R8 50h + R9 v3 ~85-94h = 累计 ~135-144h,vs 标杆均 57 出口 70-72,边际 ROI 递减声明
9. **Risk register**: 5 systemic risk(R8 baseline / single-fixer / capstone placeholder 信任 / Mayer 警戒 / 边际 ROI)
10. **v1.1 deferred**: 真 capstone / quiz Evaluate 升级 / cross-persona ZPD 表 / B5 自由模式真"任意输入" / Vercel preview lighthouse / iPad PointerEvents 真测

### user executive summary 应突出的 3 件事

1. **诚实总投入 ~85-94h(vs v2 估 75h)** — 1.5-2 周全职 1 人,或 3-5 工作日 2-4 人并发。R8 50h 后累计 135-144h,边际 ROI 递减(R8 每 5h 提 1 子维 / R9 每 8.5-9.5h 提 1 子维)。
2. **L1.4 / L1.6 出口承诺 trade-off 决策** — quiz Evaluate 题 + capstone 真做 = +6-10h 但拿 4.5(承诺达标);走 placeholder = 节省 6-10h 但只 4.0(诚实降级)。**user 必选一条**,team-lead 不擅自决定。
3. **R8 baseline 不可信 + 5 systemic risk 标注** — desktop CLS 0.81 是 R8 P0 没修(R8 文档写 0)。R9 verifier-final 用 R9 实测起点,不再信 R8 文档。其他 4 个 systemic risk(single-fixer / capstone 信任 / Mayer 警戒 / 边际 ROI)写到 spec / risk register。

---

## 总结(给 team-lead)

**9 个 substantive issue(5 P0 + 4 P1)**,**最严重 1 个**: S2.1 — A.markup → A.style 17h 串行"假并发"未真解锁,缺 single-fixer 文件锁协议。修法:V Group 加条款 "Group A 全程 single-fixer 串行 commit,禁 spawn 多个 A 的 fixer"。

**第二严重**: S2.2 + S2.3 双胞 P0 — B6 quiz 18 题 8h 撰写预算 vs Evaluate 题型物理冲突 + E1 capstone 8h placeholder 但 baseline 表承诺 4.5 = user 信任虚高风险。修法:v3 给 user 明示 trade-off("Evaluate 真做 +6h 拿 4.5" vs "retrieval placeholder 节省 +0h 但 4.0"),team-lead 不擅自决定。

**v2 真实工时**: 75h → ~85-94h(缺口 10-17h,主集中在 quiz / capstone / ritual 实施 / a11y reduced-motion / hero pill / e2e fallback)。

**Final verdict**: ⚠ **Yes-with-revisions**(改 top 3 后可以 ship)。**不允许 rubber-stamp**:v2 战略方向对(quiz 升 P0 / capstone 五件套 / Group 拆分 / verifier 工具栈),但实施侧 5 个 P0 阻断需修。
