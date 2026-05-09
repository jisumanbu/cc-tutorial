# Ralph State

> 这是 Ralph Loop 的"心跳"。每次迭代第一件事读它,最后一件事写它。

---

## current_phase
`round_9_done`
<!-- Round 9 教学法 lens 17 子维全部完成 (2026-05-09 phase E 终验)。R9 入口 60 → 出口 70.5 (+10.5)。 -->

## next_action
`round_9_done`
<!-- Round 9 完成。14 fixer 落地 45 项 P0/P1/P2(~94h 双 A 真做)。详见 docs/r9-tutorial-quality/ROUND_9_DELIVERY.md。 -->
<!-- Phase 8 R8 全部完成。6 Group 闭环 + verifier 终验 + team-lead Phase 5 跟进 3 关键缺口 → Lighthouse 终终评 a11y 97 / SEO 100 / CLS 0.0000 / BP 96。Perf 37 deferred 到 v1.1。 -->

## old_phase
`terminated`(R7 终止于 2026-05-09 Iter 41)
<!-- 可选值:phase_1_research | phase_2_design | phase_3_content | phase_4_syllabus | phase_5_scaffold | phase_5_tokens | phase_5_components | phase_5_settings | phase_5_content | phase_5_progress | phase_5_i18n | phase_6_e2e | phase_7_polish | fix_p0 | fix_p1 | terminated -->
<!-- 注:stub 文件已由人工初始化创建,跳过 init 阶段直接进入 phase_1 -->
<!-- Phase 1 完成于 Round 1,5 personas 调研合成已写入 docs/r1-r7-ralph-loop/REQUIREMENTS.md -->

## blocked
`false`
<!-- 如果 true,在 blocking_reason 里写原因,Ralph 会停下等用户 -->

## blocking_reason

## meta_issues
<!-- 这份 docs/r1-r7-ralph-loop/RALPH_LOOP.md 本身有 bug 时记在这里,不要自己改提示词 -->

**ralph-loop 插件 hook 鲁棒性 bug**(2026-05-09 Iter 13 后观察):
- Stop hook 内部用 `jq -rs` 解析 transcript 中最近 100 条 assistant message
- 如果任意一条 message 里有未转义控制字符(U+0000~U+001F),整个 jq slurp 失败
- 失败分支:`rm $RALPH_STATE_FILE; exit 0`(误判"transcript 损坏"→ 静默终止 loop)
- **触发时机**:读大 HTML/二进制混合文件后,tool_result 落 transcript 时偶发非法字符
- **影响**:Phase 5.5 内容填充阶段(频繁 Edit 大 HTML)是高风险触发点
- **缓解**:用户准备好 `/ralph-loop` 命令复制按钮,失败后立即重启;或考虑给上游提 issue 改 hook 用 `tail | jq -R 'fromjson? // empty'` 跳过坏行
- **不是我们这边的 bug**——只是 hook 实现脆弱,我们改不了它,也别尝试改(§7 强调"不要修改提示词除非用户明确要求")

## progress

| Phase | Status | Notes |
|---|---|---|
| 0 init | done | stub 文件由人工创建 |
| 1 research | done | Round 1 完成 · 5 personas · 7 共识 · 5 冲突 · 15 衍生设计决策 |
| 2 design | done | docs/r1-r7-ralph-loop/DESIGN_ANALYSIS.md 完整:v1/v2/v3 token 对照、v2-extras.js 9 大子模块拆解、3 视觉变体最终定位(A 编辑感 / B 终端 / C 产品级文档) |
| 3 content | done | 4 轮完成 · 总计 16 篇文档(10 CC + 6 Codex)+ llms.txt 全索引 + 6 参考网站 UX。9/9 主题双轨覆盖 + 双轨对比关键发现 + 6 条 Phase 5 综合设计决策 |
| 4 syllabus | done | 81 cell 全填 · 9 主题 × 双轨 × 3 层 + 对比节点 + 9 全局决策 + Phase 5 传递清单 |
| 5.1 scaffold | done | static HTML + vanilla JS · site/ 9 文件就位 · localhost:8765 跑通(128 关键元素命中)|
| 5.2 tokens | done | Claude Design 已基本做好;实质修改 = v1 masthead 补对称 vibe 切换;不抽 design-tokens.css 决策落定 |
| 5.3 components | done | 6/6 真组件完成:3-way 滑块 / 6-surface / /demo 失败 / 成本计算器 / Prompt 4 元素 / 决策树多树(Error Museum 推迟到 5.5 ch.09)|
| 5.4 settings | done | 3 项实装:Tweaks 6 项 localStorage 持久化 + 难度层 winbar 控件(用 <html data-level> + ~= CSS 选择器)+ lang 默认 navigator 推断+持久化。命名 cc.<key> namespace 统一 |
| 5.5 content | done | 9 章主体内容全完成 · 5/5 persona killer 落地 · 54/81 cell(对比节点 cell 已隐含 vendor-only 段)|
| 5.6 progress | done | localStorage 双 key 统一(term-done + cc.read.<id>)+ 章末 mark-read 按钮机制 + ch.01 实装验证 |
| 5.7 i18n | done | scope 转 deferred · 5 polish issues 收纳到 docs/r1-r7-ralph-loop/ISSUES.md(P1×1 + P2×3 + P3×1)等待 Phase 6 验收定 P0 |
| 6 e2e (round 1) | done | 7 路并发 spawn(5 personas + qa-tester + code-reviewer)· 评分均值 3.5/5 · 7 P0 / 10 P1 / 8 P2 灌入 ISSUES |
| 7 polish | done | Round 4 三路 0 新 P0 ✅ · 连续 2 轮无新 P0 满足 · docs/r1-r7-ralph-loop/DONE.md 已写 · §4.7 全部 4 项达成 |
| **8 UX optimization** | **done** | **Phase 8 R8 完成。team(8 agents)真并发测评 + 6 Group 闭环 + verifier 终验 + Phase 5 跟进 3 关键缺口。Lighthouse 终终评 a11y **97**(+6 / +21 recover)· BP 96 · SEO **100**(+20)· **CLS 0.0000**(-100% from 0.824)· Perf 37 deferred v1.1。20 known issues 修(P1 13/13 + P2 6/9 + P3 1/1)+ 3 NEW P0 全修 + 9 NEW P1 全修 + 12 NEW P2 修。Group E zip 15.5KB · Group F backend type-check pass · 9/9 mark-read · 17 reflection blocks · Cursor migration · #027 真 0-100 · #023 67 实例一次解 · NP0-1 ToS 前后端双层守 · NP0-2 CLS 爆降 · NP0-3 :focus-visible 全局** |
| **9 教学法 lens 17 子维** | **done** | **Round 9 完成 · ~94h 双 A 真做 · 14 fixer 实施 45 项(P0×14 + P1×24 + P2×7)。R9 入口 60 → 出口 70.5(+10.5)。**5 护城河守住或加固**:L1.6 检索-反思 3.5→4.5(quiz 18 题 6 Eval/3 Anal/4 Und/5 Rem + rubric 双语 + localStorage)· L1.4 Bloom Create 4.0→4.5(capstone 五件套真做:task 5979 字 + repo zip 3 failing tests + rubric 5 维 15 分)· L1.3 ZPD 4.5 守 · L3.15 进度 4.0→4.5 · L3.14 互动 4.0→4.5 · L3.12 入口 4.0→4.5。**中级 persona +20 分单点 ROI**(zip + cost-calc 解锁中级 + reflection label 一致化)。**3 项诚实未达 → v1.1**:desktop CLS 0.81→0.83(font-display:optional 不充分,需 self-host 字体)· mobile perf 38→35(Google Fonts 仍 blocking)· axe serious 1(.toc-row .n contrast 4.42 vs 4.5)。axe critical 0 / serious 1 / moderate 3 / minor 0。详见 `docs/r9-tutorial-quality/ROUND_9_DELIVERY.md`** |

## last_iteration_summary
<!-- 上一轮迭代做了什么,1-2 句话。Ralph 启动时这行让你快速回到上下文。 -->
**Round 9 教学法 lens 17 子维(2026-05-09 · phase E 终验)**:R9 入口 60 → 出口 **70.5**(+10.5),持平 Scrimba 第一梯队。**14 fixer 实施 45 项**(P0×14 + P1×24 + P2×7,~94h 双 A 真做)。**5 护城河守住或加固**:L1.6 检索-反思 3.5→4.5(quiz 18 题 / 9 章 × 2,Bloom 6 Evaluate + 3 Analyze + 4 Understand + 5 Remember,rubric 双语 + localStorage `cc.quiz.<id>.score`)· L1.4 Bloom Create 4.0→4.5(capstone 五件套真做:task.md 5979 字 + capstone-repo.zip 3 failing tests → 4 pass + rubric 5 维 15 分 + 反思 + form)· L1.3 ZPD 4.5 守(47 处 ZPD-MAP 集中文档 + 2 错锁修)· L3.15 4.0→4.5(B2 hero progress 卡 + B4 cross-tab `storage` event + V3 ritual 三态)· L3.14 4.0→4.5(B5 命令扩 + B6 quiz + E1 capstone + B9 self-check + B10 try-cmd × 16)· L3.12 4.0→4.5(A12 hero-pills + A.S2 beginner web 1.5x scale)。**中级 persona +20 分**(zip + cost-calc 解锁中级 + reflection label 一致化是单点最大 ROI)。**3 项诚实未达 → v1.1**:desktop CLS 0.81→0.83(font-display:optional 不充分,需 self-host 字体)· mobile perf 38→35(Google Fonts 仍 blocking)· axe serious 1(.toc-row .n contrast 4.42 vs 4.5)。axe critical **0** / serious **1** / moderate **3** / minor **0**。Lighthouse desktop a11y 92→95 ✓ / SEO 100 / BP 96。**Round 9 持平 Scrimba 第一梯队**(70 标杆),三档 persona 均 64.5→74.7(+10.2)。详见 `docs/r9-tutorial-quality/ROUND_9_DELIVERY.md`。

**Phase 8 R8 (2026-05-09 上半 · ux-optimization-round)**:8 agent 真并发测评(claude-in-chrome 在 ext 冲突下,4 personas fallback 到 source-code 静态审计 + lin-beginner 灵活转 chrome-devtools-mcp)+ 6 Group 闭环修复:**Group A** HTML markup(8 章 mark-read / Cursor migration 4 行映射 / 17 reflection blocks / footer 真外链 / 6 fact errors / aria-labels / heading order via role+aria-level / sr-only h3 桥)**Group B** JS(cmpr3 真 0-100 / iPad PointerEvents / 假终端 history append+100 cap / paint(keepFocus) / 5 segmented controls aria-pressed×31 / PB4 verb 白名单扩展 / fetch hooks for backend with 1.5s timeout fallback / rail href + history.pushState / setInterval polling 删 / chapterItems SSOT)**Group C** STR +26 keys / -2 dead / 28 data-i18n / 密度精简 2 处 **Group D** CSS(ink-3 #9aa691 dark + #6b6552 light / 全局 :focus-visible 12 行 / sr-only utility / mono CJK fallback / mono accent link underline / sechead 18→20 / 3 mobile @media / CLS hero/onbd min-height 防御)**Group E** cc-team-baseline.zip 15.5KB(11+2 entries · README + CLAUDE.md template + settings.json hooks + .mcp.json + 3 hooks/.sh + 3 prompts/.md)+ cheatsheet.md 5.6KB **Group F** 2 Vercel Functions(api/calc-cost.ts perSeat 强制约束根治 NP0-1 ToS / api/grade-prompt.ts Claude Sonnet 4.6 + cache_control + fallback 3 paths)+ vercel.ts 替换 vercel.json + tsconfig + package.json。终验完成。

## terminated
`true`
<!-- Phase 8 R8 → all green。终交付:docs/r8-ux-optimization/UX_OPTIMIZATION_ROUND.md(根目录)。-->
<!-- 2 个 deferred 到 v1.1:NP1-7 Google Fonts blocking(self-host)+ Perf TBT 11 模块串行 init(defer + requestIdleCallback)。-->
<!-- 1 个 deferred:i18n 完整翻译剩 ~16 keys + ~150 hard-coded 中文。-->
<!-- 1 个 deferred:Error Museum 真截图(text-demo OK)。-->
<!-- 1 个 deferred:320px 极窄屏 reflow 复测。-->
<!-- 1 个 deferred:prefers-reduced-motion 验证。-->
<!-- 1 个 deferred:Vercel 部署 push(本轮只 localhost 验证)。-->
<!-- 1 个 deferred:#013 Cursor migration EN 翻译(中文已上)。-->
<!-- 1 个 deferred:onboarding step 0 (#005,顶部"无需安装"已 implicitly 对冲)。-->
<!-- 1 个 deferred:LCP 6.6s(可能 lighthouse cold cache 异常,部署后回归)。-->
<!-- 1 个 deferred:#031 chapterId='git' 与 #ch-cmpr (mapping decision · 非 bug)。-->
<!-- 1 个 deferred:cmpr/cmpr3 键盘 alternative(箭头键调位置)。-->
<!-- 1 个 deferred:配置模板包真实测试(zip 内容审查由 user / Marcus 自验)。-->
<!-- 1 个 deferred:assets/cheatsheet.md 真用户验证(自下载真用)。-->
<!-- 1 个 deferred:接 Vercel AI Gateway(grade-prompt.ts 现直连 Anthropic SDK,后续可换 gateway 拿 cost tracking + failover)。-->
<!-- 1 个 deferred:多 tab toc 显示 storage event 验证(syncRead 已订阅但 cross-tab 实时同步未严测)。-->
<!-- 1 个 deferred:Vercel 上线后跑 lighthouse 看实际 LCP / TBT(本地 LCP 6.6s 可能 cold cache 异常)。-->
<!-- 1 个 deferred:Group F backend env var 设置 + preview deploy(本地走 fallback 路径已验)。-->
<!-- 1 个 deferred:tweakr-sw 键盘箭头 nav(role="radio" 标准是箭头键切,space 选;现仅 click 工作)。-->
<!-- 1 个 deferred:Persona 真重测(本轮 verifier 给的是预估,真重测留下轮)。-->

## persona_score_estimates
| | R7 | R8 final 预估 | R9 final 实测 | R9 Δ | R9 关键变化 |
|---|---|---|---|---|---|
| 小琳 (beginner 5-min)| 4.6 | 4.7-4.8 | **4.6** (78/85)| +0(已饱和)| Round 9 入口 74→78:hero-pills + beginner web 1.5x emphasis + reduced-motion;护城河 D7 绿框 / D11 假终端 / D13 mark-read 全守 |
| 阿泽 (intermediate 30-min team)| 3.5 | 4.4-4.5 | **4.35** (74/85)| +20 分(R9 单点最大 ROI) | A3 zip + cost-calc 解锁中级("intermediate advanced" gating)+ A5 16 处 `<b>反思:</b>` 一致化 + C3 心智锚 callback + quiz 中级档 1-2 题 Evaluate |
| Marcus (advanced budget) | 3.0 | 3.5-4.0 | **(并入林姐 advanced)** | — | calc-cost breakeven_msgs 暴露(api L137)+ ROI 矩阵 |
| 林姐 + Marcus (advanced 90-min)| A 3.5 / B 12 bugs | A 4.2-4.5 / B ≤3 P1 | **4.35** (74/85)| +8.5 | B1 cmpr/cmpr3 键盘 nav(WCAG 2.1.1)+ A.S1 reduced-motion(WCAG 2.3.3)+ E1 capstone Bloom Create + sdet-pack.zip 16.6KB + F1 breakeven_msgs。**残留:CLS 0.83 / mobile perf 35 推 v1.1** |
| Yuki (pedagogy auditor) | 4.5 | 4.8-4.9 | **4.9+** | +0.0-0.1 | quiz Evaluate 6 题 + 反例库 ch.04/06/09 + 反思聚集 / ritual budget · 4 章 lead 心智锚 |
**Round 9 三档总均**: 64.5/85 (R9 入口) → **74.7/85** (+10.2,持平 Scrimba 第一梯队 70.0)
<!-- 这个字段只是人类可读标记。真正终止循环靠在响应里输出 <promise>CC_TUTORIAL_RALPH_DONE</promise>。
     /ralph-loop 命令的 stop hook 只识别 promise tag,不会读这里。 -->
