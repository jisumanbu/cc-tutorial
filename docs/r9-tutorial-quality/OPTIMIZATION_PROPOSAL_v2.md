# Optimization Proposal v2 · cc-tutorial Round 9

**生成时间**: 2026-05-09 (Phase D synthesis,集成 critique-1 双 critic)
**输入**: v1 (40 项 / 50h) + critique-1-pedagogist (8 issues) + critique-1-engineer (11 issues)
**版本**: v2(待 Critique 2 senior reviewer 终审)

---

## v2 vs v1 Changelog

19 个 critique issues 全部消化,核心变更:

### 工作量重估 50h → **~75h**(诚实)
- 元工作量(critique × 3 + verifier-final + spec write)+10h
- B6 quiz 8h → 16h(B6a 题目 8h + B6b 引擎 8h,题目撰写最大头)
- E1 capstone 3h → 8h(五件套:任务+工件+rubric+反思+自评 form)
- C1+C2 4h → 7h(+22 hard-coded zh heading + aria-label)
- D3 CLS desktop 修 2h → 4h(font-display + min-height + 跨浏览器测)
- A3.5 新增 e2e sweep 47 处 ZPD 1.5h
- A1b 新增 v2-terminal.js + 全站 grep 5 min
- C2.5 新增 22 heading 双语 1h
- V1/V2 新增 verifier 工具栈文档 + baseline 表 2h
- A12 hero pill 设计 2h → 1h(降工作量,改路线)
- B5 自由模式 6h → 4h(改"命令组合扩"路线 + 降 P2)
- A11/A10 反例库改 inline tag 不加段 5h → 3h(降认知载荷)

### 优先级调整(8 项)
- **B6 quiz 升 P0**(critique-engineer E1.11 + critique-pedagogist Issue P1.1)— 护城河项,L1.6 +1.5 行业领跑,守住 ROI > 短板修补
- **D3 CLS desktop 升 P0**(critique-pedagogist 整体 critique #5)— R9 实测 0.81 严重不达标,不是 P1 stretch
- **A3.5 e2e sweep 47 处 ZPD 升 P0**(critique-pedagogist Issue P1.4)
- **C2.5 22 heading 双语升 P0**(critique-pedagogist Issue P1.8)— 保 EN-mode SR a11y
- B5 自由模式降 P2 + 重新设计(critique-engineer Issue E1.3 + critique-pedagogist Issue P1.6)
- A12 hero surface picker 降 P2 + 重设计 pill list(critique-engineer Issue E1.7 + critique-pedagogist Issue P1.7)
- A4 onbd DOM 重排降级 + 改文案版(critique-pedagogist Issue P1.5)
- B7 ch.06 mcp 小白 Tutorial 升 P1(critique-pedagogist 整体 critique #1)

### Group 拆分修正(critique-engineer E1.1 致命)
- **D 合并进 A**(同 `site/v2-terminal.html` 文件,无法并发)
- A 内部 sub-task 分为:**A.markup**(HTML body)→ **A.style**(CSS block)串行
- 新 6-Group 结构:A(HTML+CSS)/ B(JS)/ C(i18n)/ E(资产)/ F(后端)/ V(验证)— 删 D,加 V

### 新增任务(8 项)
- A1b: v2-terminal.js:373-374 + 全站 grep `claude-code v\d`
- A3.5: e2e sweep 47 处 `data-level-only`,每处加 gating 决策注释
- C2.5: 22 hard-coded zh heading + aria-label 双语化
- V1: verifier-final 工具栈文档(强制 `npx lighthouse@12 CLI`,禁 chrome-devtools-mcp 并发)
- V2: 入口/出口 baseline 表(R9 实测起点 → 出口目标)
- V3: 章末 ritual 协调表(28 类反思机制 vs 6 章末 ritual,避 fatigue)
- V4: ESC() 全面 audit + 加 `>` `"` `'` 三字符(B5 前置 task)
- V5: 每 Group 完后 grep 自检 + axe-core CLI(每 P0 后 enforce)

### 设计修正(critique 反方意见全采纳)
- A11(ch.09 5 大反模式)→ 改"既有 20 张分类视觉强化"(install/auth/runtime 三色标 + 1 句规律前置)
- A10(ch.06 反例)→ 改"决策树内嵌反例标记"(不加新段)
- A12(hero surface picker)→ 改"hero 加 1 行 horizontal pill"或仅中级/进阶显示
- A4(onbd 顺序)→ 改"step 01 卡片加一行小字"(5 min)
- D1(reduced-motion)→ 改 JS 路径 `dataset.motion='off'` 复用既有协议,豁免功能性 transition

---

## Executive Summary

Round 9 用三层 17 子维教学法 lens 评估 cc-tutorial,产 **45 项可执行优化**(P0×14 + P1×24 + P2×7),**~75 工时**(含 ~10h 元工作量)。

**核心战略**:
- **守护城河**:L1.6 反思闭环 / L3.15 进度持久化 / L1.4 Bloom Apply / L3.14 互动深度 / L3.12 入口分流 — 5 项行业领跑 → 守住 ROI 优先(quiz 升 P0,Evaluate 题型)。
- **修关键短板**:L2.11 跨链接 -1.3 / L2.7 时效 -1.2 / L3.16 i18n -0.8 / L3.17 a11y -1.0 — 都是低工作量高 ROI(共 ~12 工时)。
- **解 persona 错配**:小白档体验 74/85 已超标杆,中级档 54/85 因 gating 错锁 — 修 2 行 attribute → 4.2(立竿见影)。
- **避 critique 警示坑**:hero 不再叠卡 / 反例不再加段 / quiz 不只 true-false / capstone 五件套 / verifier 用 CLI 隔离 Chrome。

---

## Group 拆分(v2 修正,5 Groups + 1 Verification)

| Group | 主战场 | 工作量 | 并发性 |
|---|---|---|---|
| **A · HTML/CSS markup** | `site/v2-terminal.html` (含 `<style>` 块) | ~17h | 内部 A.markup → A.style **串行** |
| **B · JS interaction** | `v2-terminal.js / v2-extras.js` | ~30h | A/B 并发 |
| **C · 内容/i18n 字典** | `v2-terminal.js STR + v2-extras.js data` | ~7h | A/B/C 并发 |
| **E · 资产** | 新文件 `assets/sdet-pack.zip / public/llms.txt / capstone/` | ~11h | 全程并发 |
| **F · 后端** | `api/calc-cost.ts` 增强(可选 P2) | ~1h | 全程并发 |
| **V · 验证** | 文档化 + verifier 工具栈 + ritual 协调表 | ~3h | 整轮通用 |

**关键并发禁令**:
- ❌ A.markup + A.style 不并发(同 v2-terminal.html)
- ❌ Group 间不允许使用 chrome-devtools-mcp(R8/R9 两次踩 page-closed,强制 lighthouse@12 CLI)
- ❌ verifier-final 不允许靠 chrome-devtools-mcp 跑 lighthouse(memory feedback_browser_tools.md)

---

## Group A · HTML/CSS markup (~17h,内部串行)

### A.markup(HTML body,~12h)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| **A1** | L2.7 | `v2-terminal.html:1384` 假终端 banner `claude-code v2.4.0`(虚构号) | 改 `claude-code v2.1` | 2 min | **P0** |
| **A1b** | L2.7 | `v2-terminal.js:373-374` `intro()` 也写 `claude-code v2.4.0`(critique-engineer E1.2 漏改)+ 全站 grep `claude-code v\d` 看其他位置 | 同步改 v2.1 + 验证全站无漏 | 5 min | **P0** |
| **A2** | L2.7 | `data.js:196` 双语 fallback `claude-sonnet-4-5`(已 Legacy) | 改 `claude-sonnet-4-6` | 3 min | **P0** |
| **A3** | L1.3 + persona | `v2-terminal.html:2097` (zip) + `2474` (calc) `data-level-only="advanced"` 错锁 | 都改 `data-level-only="intermediate advanced"` | 5 min | **P0** |
| **A3.5** | L1.3 (新) | audit-pedagogy 实证 47 处 `data-level-only`,只 e2e 测了 3 处 gating | e2e sweep 47 处,每处加 1 行注释说明 gating 决策(beginner/intermediate/advanced 看 X 因为 Y);如发现 4+ 错锁追加修(预算 +1h buffer) | 1.5h | **P0** |
| **A4** | persona | onbd step 01 让小白先选 vendor(反小白直觉) | **改文案版**:在 step 01 卡片加一行 `<small>`"如果你不知道 CC 和 Codex 区别,先跳 step 02 在浏览器里试试再回来选 →"(critique-pedagogist Issue P1.5,避 DOM 重排) | 5 min | **P0** |
| **A5** | L1.6 视觉一致 | 8 个 `check yourself · 中级` 缺 `<b>反思:</b>` label | 加 `<b style="color:var(--amb)">反思:</b>` 前缀 | 15 min | **P0** |
| A6 | L2.11 | 9 章正文 0 个 inline `href="#ch..."`,11 处 prose mention | 11 处 → `<a href="#ch-...">ch.0X</a>` | 30 min | **P1** |
| A7 | L2.11 + L1.6 | 章末仅 mark-read,无"相关阅读" | 9 章末加 `<aside class="related">` 2-3 卡片(按概念依赖图) | 3h | **P1** |
| A8 | L2.10 + L2.8 | 27 个 H3 下没 1 句 takeaway | 加 `<p class="tip">` 1 句斜体摘要 + STR 字典双语 27×2 entry | 3h | **P1** |
| A9 | L2.8 | ch.04 context 缺反例对照 | 加 1 段 `.b-vs-a` 双列(基于 ch.03 pb-good/pb-bad CSS):kitchen sink / 写废话 / 与 Claude 对抗 / 太长被忽略 / 不更新 5 条 | 2h | **P1** |
| **A10** | L2.8 | ch.06 mcp 没显式 anti-pattern 段(critique-pedagogist Issue P1.3:加段会过载 Miller 上限) | **改方案**:在 ext-pick 6 触发→5 机制 decision tree 节点上挂 `⚠ 反模式` inline tag(MCP 全开 / Skill always-on / Hook 死循环 / Subagent 滥用),不增同屏新概念 | 1h | **P1** |
| **A11** | L2.8 | ch.09 反例散落 20 张(critique-pedagogist Issue P1.3:加专题会变 reference dump) | **改方案**:既有 20 张分类视觉强化(install/auth/runtime 三色标 + 每类前置 1 句规律 "install 类: 70% 是环境异质性"),不加新区块 | 1h | **P1** |
| **A12** | L3.12 | hero 上没 surface picker(critique-engineer E1.7 + critique-pedagogist Issue P1.7:hero 已临 Miller 上限,加 6 卡过载) | **改方案**:hero 加 1 行 horizontal pill list(`<div class="hero-pills">CLI · VSCode · JetBrains · Desktop · Web · iOS</div>`,每 pill 一句话 jump to ch.01 anchor),负担 1 行 vs 6 卡 | 1h | **P1** |
| A13 | L2.7 | 0 处提 2026 Q2 新功能(`/powerup` `/btw` `/teleport` Routines Channels) | ch.06 末加 1 段 "2026 Q2 新增"(占位 1-2 句) | 1h | **P1** |
| A14 | L2.7 | 没提 "custom commands 已并入 Skills" | ch.06 5 机制对比表加一句脚注 | 15 min | **P1** |
| A15 | L3.13 | ch.07 Cursor migration table 4 行不够全 | 加 4 行:`@`/Composer Agent/Apply All/Composer terminal | 30 min | **P1** |
| **A16** | L1.3 | ch.07 cmpr3 在 beginner 也显示(critique-pedagogist Issue P1.4:对中级也累) | 改 `data-level-only="advanced"`(只进阶看 3-way,中级也只看 2-way) | 2 min | **P1** |

### A.style(CSS 块,~5h)— A.markup 完成后串行执行

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| **A.S1** | L3.17 (WCAG 2.3.3) | `prefers-reduced-motion` 全局零支持 | **改方案**:JS 路径 `window.matchMedia('(prefers-reduced-motion: reduce)').matches` → 强制 `dataset.motion='off'` 复用既有 motion 协议(v2-extras.js:24-31 已有);CSS 加 `html[data-motion="off"] *:not(.fn-tx){animation:none!important;transition:none!important}`,豁免功能性 `.fn-tx` 类(mark-read / tweakr swatch) | 30 min | **P0** |
| A.S2 | persona | 6-surface 卡片小白档同等大小 | `html[data-level="beginner"] .surf-card[data-id="web"]{transform:scale(1.5);border-color:var(--grn)}` + 其余 `opacity:0.6` | 30 min | **P1** |
| **A.S3** | L3.17 | CLS desktop 0.809(R9 实测,critique-pedagogist 整体 critique #5)— R8 baseline 失实 | font-display: optional(替 swap)+ `<link rel="preload" as="font">` + 动态注入容器 fixed `min-height` + `size-adjust` fallback metric 兜底;跨浏览器测(Chrome/Safari/Firefox);**升 P0** | 4h | **P0** |
| A.S4 | L3.17 (axe) | toc-row .n × 2 color-contrast / mdview h4 heading-order / rail link target-size × 14 | toc-row .n 提亮 / 改 h4 → h3 父级 / rail link padding ≥ 24×24 | 1h | **P1** |

### Group A 内部依赖

```
A.markup (12h, sequential same-file)
  ├─ P0 (A1, A1b, A2, A3, A3.5, A4, A5) ~2h
  └─ P1 (A6-A16) ~10h
A.style (5h, sequential after A.markup)
  ├─ P0 (A.S1, A.S3) ~4.5h
  └─ P1 (A.S2, A.S4) ~1.5h
```

---

## Group B · JS interaction (~30h)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| **B1** | L3.17 (WCAG 2.1.1) | cmpr / cmpr3 handle 完全无键盘 nav | `keydown` ArrowLeft/Right(±5%)+ `<button role="slider">` + `aria-valuenow/min/max` + `tabindex="0"`(注意 Safari pointerdown 兼容性,Phase 8 R8 修过 iPad) | 1.5h | **P0** |
| **B6a** | L1.6 (升 P0,critique-engineer E1.11 + critique-pedagogist Issue P1.1) | 22 reflection 都是开放问题,无 quiz | **题目撰写 18 题**(9 章 × 2 题,**每章至少 1 题 Evaluate / Analyze 级**)— 不只 true/false。题型:**双 prompt 评分对比 / 输出 rubric 评估 / 反例识别 / Bloom 高阶 metacognitive**(critique-pedagogist Issue P1.1)。题目 + 干扰项 + 解析 + 双语 | 8h | **P0** |
| **B6b** | L1.6 | quiz 引擎 + UI + 持久化 | JS 评分(支持 single-choice / multi-choice / true-false 3 题型)+ UI(展开 / 单选样式 / 提交反馈 / 错题解析)+ localStorage `cc.quiz.<id>.score` + 与 mark-read 协调(quiz 不 gate mark-read,平行存在)+ a11y(`role="radiogroup"` / `aria-describedby` / 键盘可达) | 8h | **P0** |
| B2 | L3.15 | hero / onbd 不显示用户上次到哪 | hero 顶部 progress card "已读 N/9 · ↳ 继续 ch.NN" | 1h | **P1** |
| B3 | L3.13 | 无 breadcrumb | winbar 下加 sticky breadcrumb 条 + IntersectionObserver(注意 mobile 高度) | 3h | **P1** |
| B4 | L1.6 + L3.15 | 进站不主动 resume,cross-tab `storage` event 未实现 | `window.addEventListener('storage', ...)` + 进站 timestamp resume hint | 1h | **P1** |
| **B7** | L1.1 (升 P1,critique-pedagogist 整体 critique #1) | ch.06 mcp 小白层 Tutorial 太薄(2 行 prerequisite) | "小白 5 步装 GitHub MCP"路径(命令 → 重启 → ask → 看响应 → 删除/禁用),仿 ch.01 模板 | 1h | **P1** |
| B8 | L1.1 (P1,critique-pedagogist 整体 critique #1) | ch.04 缺 How-to | 加 30 行 CLAUDE.md 填空练习(复用 pb4 sandbox 骨架 + 4 字段评分) | 2h | **P1** |
| **B5** | L3.14 (降 P2,critique-engineer E1.3 + critique-pedagogist Issue P1.6) | 假终端"自由模式"无 ground truth | **改方案**:扩 7 命令到 12-15 命令(`/teleport` `/from-pr` `/worktree` `/review` 等 2026 新)+ 允许多命令组合(`/init && /cost`),pre-recorded 反应链。**不做"任意输入解析"**,避无 ground truth 问题 | 4h | **P2** |
| B9 | L1.5 | ch.09 20 张卡只能阅读不能操作 | "我遇到过"复选框 + localStorage → 显示"识别 X/20,盲区在 install/auth/runtime 哪类" | 1h | **P2** |
| B10 | L2.11 | ch.06 commands 30 命令右无"试试"按钮 | 每命令右侧加按钮跳到假终端预填 | 30 min | **P2** |

---

## Group C · 内容/i18n 字典 (~7h)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| **C1** | L3.16 | 50 个 `chXX-h-{beg/mid/adv}` STR key 在 HTML 引用但字典完全无定义 | 在 v2-terminal.js STR 表补 50 个 zh+en | 2h | **P0** |
| **C2** | L3.16 (重估 critique-engineer E1.5 + critique-pedagogist Issue P1.8) | 5 个 JS 字典完全 zh-only(SURFACES 48 字符串 / DT_TREES ~100 / CHEATS+NOTES+WF_TRACES ~60)= ~200 字符串 | 重构为 `{zh, en}` 结构,渲染层改 `s.label[lang]`;C2a SURFACES+DT_TREES (3h) + C2b CHEATS/NOTES/WF_TRACES (2h) | 5h | **P0** |
| **C2.5** | L3.16 + L3.17 (新) | 22 个 hard-coded zh heading + aria-label(audit-ux 行 196,EN 模式 SR 读中文) | 22 heading + 5-10 个 aria-label 双语化 | 1h | **P0** |
| C3 | L2.9 | `explore-plan-implement-commit` 心智锚仅 ch.05 出现 1 次 | ch.02/04/06/08 lead 第 1 句加回扣 | 30 min | **P1** |
| C4 | L2.10 | "AGENTS.md ≈ CLAUDE.md" 重复 4 次 | 仅 ch.01 一次说清,其他用统称"项目宪法" | 15 min | **P2** |

---

## Group E · 资产 (~11h)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| **E1** | L1.4 Bloom Create (升级 critique-pedagogist Issue P1.2) | 无 capstone | **五件套设计**:任务 (1.5h, scope 收窄到 4-5 章脊椎: ch.03 prompt + ch.04 CLAUDE.md + ch.05 4 阶段 + ch.08 cost + ch.09 pitfall) + 半成品 repo zip(2h, 类比 cc-team-baseline.zip)+ 验收 rubric(1h, 让用户自评做到 X/Y/Z)+ 反思 prompt(1h)+ 自评 form / checklist(2.5h) | 8h | **P1** |
| E2 | L1.4 + advanced | 进阶档无 SDET onboarding pack | `assets/sdet-pack.zip`:anti-vanity-test prompt + page-object 命名约定 + CLAUDE.md `## test framework` 段 + write-e2e SKILL.md 模板 | 1h | **P1** |
| E3 | L2.7 + L3.13 | 没 `/llms.txt` | `public/llms.txt` 列 9 章双轨 × 3 档全索引(学 Anthropic 范式) | 2h | **P1** |

---

## Group F · 后端 (~1h)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| F1 | L1.4 Evaluate | calc-cost.ts 不暴露 breakeven_msgs | 输出加 `breakeven_msgs` 字段,UI 在 ROI 卡片下展示拐点 | 1h | **P2** |

---

## Group V · 验证 (~3h, 整轮通用)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| **V1** | 工具栈 | R8/R9 两次撞 chrome-devtools-mcp page-closed | 文档化 verifier-final 工具栈:**强制 `npx lighthouse@12 --headless` CLI + axe-core CLI + pa11y CLI**;**禁 chrome-devtools-mcp / claude-in-chrome 并发**;每 Group 完后 grep 自检 | 1h | **P0** |
| **V2** | baseline | R8 文档"a11y 97 / CLS 0"vs R9 实测 desktop a11y 92 + CLS 0.81 矛盾 | 入口/出口 baseline 表(基于 R9 实测起点,出口目标守 R8 mobile 数字 + CLS desktop 修到 < 0.1) | 30 min | **P0** |
| V3 | ritual fatigue | 28 类反思机制 + 6 章末 ritual(critique-pedagogist 盲点 5) | 章末 ritual 协调表(分档显示策略):见下"章末 Ritual 协调表" | 1h | **P1** |
| **V4** | a11y 安全 | esc() 只 escape `&` 和 `<`(critique-engineer E1.6) | 全面 audit + 加 `>` `"` `'` 三字符,统一到 escapeHtml;B5 实施前置 task | 15 min | **P0** |
| V5 | quality gate | 每 Group 完成需要哪些 gate? | 文档化:每 P0 后 grep 自检 + axe-core CLI + lang=en smoke test;每 Group 完成 spawn 1 verifier 跑 lighthouse@12 | 30 min | **P0** |

---

## 入口/出口 Baseline 表(critique-engineer 整体 critique #4 要求)

| 指标 | R9 实测起点 | 出口目标 | 来源 |
|---|---|---|---|
| desktop a11y | 92 | ≥ 95 | matrix:74 / persona-advanced |
| desktop CLS | 0.809 | **< 0.1** | matrix:78 / persona-advanced |
| mobile a11y | 97 | ≥ 95 | matrix:74 |
| mobile perf | 38 | ≥ 50 (回到 R8 45 + buffer) | matrix:80 |
| mobile CLS | 0 | 0 | persona-advanced |
| SEO desktop+mobile | 100 | 100 | persona-advanced |
| BP desktop+mobile | 96 | ≥ 95 | persona-advanced |
| EN-mode i18n 残留 | ~70-80% 中文 | < 5% | audit-ux:50 |
| L1.6 检索反思(护城河)| 3.5 | ≥ 4.5 | audit-pedagogy:240 |
| L2.7 时效 | 3.5 | ≥ 4.5 | audit-content:225 |
| L2.11 跨链接 | 2.5 | ≥ 4.0 | audit-content:225 |
| L3.16 多语言 | 2.0 | ≥ 4.0 | audit-ux:230 |

verifier-final 用此表过 / 不过,而非 R8 文档数字。

---

## 章末 Ritual 协调表(V3,critique-pedagogist 盲点 5)

cc-tutorial 当前 28 类反思机制 / 6 章末 ritual:

| Ritual | beginner | intermediate | advanced |
|---|---|---|---|
| `check yourself` 反思 prompt | 显示 1 个 | 显示 1 个 | 显示 1 个 |
| `mark-read` 按钮 | 显示 ✓ | 显示 ✓ | 显示 ✓ |
| **quiz 1-2 题(B6 新)** | 显示 1 题(easy retrieval) | 显示 1-2 题(Apply/Analyze) | 显示 1-2 题(Evaluate/Create) |
| 章末"相关阅读"3 卡(A7 新)| 显示(简化 1 卡) | 显示 2-3 卡 | 显示 3 卡 |
| 反思 prompt 章末聚集(P2,deferred)| 不显示 | 折叠 | 折叠 |
| Capstone 入口(E1 新)| 不显示(过深)| 折叠提示("挑战进阶")| 显示完整入口 |

设计原则:
- **小白档**:单一线性 ritual(check + mark + quiz easy + 1 卡 next),不超 4 个章末 stop
- **中级档**:增加 quiz 难度 + 相关阅读 2-3 卡,加 capstone 折叠提示
- **进阶档**:全套 ritual + 反思聚集 + capstone 完整入口

防 ritual fatigue 措施:
- 所有 ritual 在 mobile 默认折叠(避免章末长尾占满屏)
- ritual 之间用视觉间距 + 不同色阶分组(check yellow / mark green / quiz blue / related neutral)
- 用户可在 tweaks 面板加一个 "ritual 显隐" 开关,允许进阶用户全部隐藏

---

## 实施顺序(Phase E,如果 user 选 [A] 全部 / [B] 圈选)

```
Day 1 (~12h, P0 必修,critique fix 关键):
  Track 1 (Group A.markup, 串行):
    A1 → A1b → A2 → A3 → A3.5 → A4 → A5 (~2h P0)
  Track 2 (Group B, 并发):
    B1 (cmpr/cmpr3 键盘 nav, 1.5h)
    B6a 题目撰写(8h, 单独 task,可批量)
    B6b 引擎(8h,B6a 完后)— Day 2 启动
  Track 3 (Group C, 并发):
    C1 + C2 + C2.5 (~8h)
  Track 4 (Group V):
    V1 + V2 + V4 + V5 (~2h)
  
  Day 1 P0 完成 gate:
  - grep 全站 `claude-code v\d` = 0 hit (除 changelog)
  - grep `claude-sonnet-4-5` = 0 hit
  - lang=en 跑 smoke test:每张卡片 console.warn 数 < 5
  - axe-core CLI 跑 desktop:critical = 0
  - lighthouse@12 CLI 跑 mobile + desktop:a11y ≥ 95 / CLS desktop < 0.5(stretch < 0.1)

Day 2-3 (~30h, P1 主力, A → A.style → 其他):
  Track 1 (Group A.markup 收尾, 串行 续):
    A6 → A7 → A8 → A9 → A10 → A11 → A12 → A13 → A14 → A15 → A16 (~10h)
    然后 A.style:
    A.S2 → A.S3 → A.S4 (~5.5h)
  Track 2 (Group B, 并发):
    B6b (8h, B6a 完后)
    B2 + B3 + B4 + B7 + B8 (~8h)
  Track 3 (Group C, 并发):
    C3 + C4 (~45 min)
  Track 4 (Group E, 并发):
    E1 capstone 五件套(8h)
    E2 SDET pack(1h)
    E3 llms.txt(2h)
  Track 5 (Group V):
    V3 ritual 协调表(1h)
    
  Day 2-3 P1 完成 gate:
  - lighthouse desktop CLS < 0.1 ✓ (D3 关键)
  - lighthouse mobile perf ≥ 50 ✓ (D5 关键)
  - 17-criteria 自评 baseline 表入口/出口都达标

Day 4 (~10h, P2 stretch + verifier-final):
  Track 1 (P2 stretch):
    B5 命令组合扩(4h, 仅当 Day 1-3 没超时)
    B9 + B10 (~1.5h)
    F1 (~1h)
  Track 2 (verifier-final):
    spawn verifier 用 lighthouse@12 CLI + axe-core CLI 跑 17 子维 + 3 难度档 e2e 复测(~3h)
    产 ./ROUND_9_DELIVERY.md(1h)
  
  Day 4 完成 gate:
  - 17 子维矩阵 R9 出口分数齐全 + 每维 ≥ 入口
  - 5 大护城河项分数 ≥ 入口(L1.6 / L3.15 / L1.4 / L3.14 / L3.12)
  - 三难度档 e2e 复测都 ≥ 入口分数(beginner ≥ 74, intermediate ≥ 4.2, advanced ≥ 4.0)
  - ./ROUND_9_DELIVERY.md 写完含每改的 before/after diff 摘要
```

总 ~75h,Day 1-3 必需,Day 4 stretch + verifier。

---

## Risk / 不做的事

### Phase 8 R8 baseline 不回退(critique-engineer 整体 critique #4)
- **R9 实测 vs R8 文档矛盾**:R8 写 a11y 97 / CLS 0,R9 测 desktop a11y 92 / CLS 0.81。**v2 默认 R9 实测起点**,出口目标用 R9 起点 + 修复目标(见 baseline 表)。
- D3 CLS desktop 修 = 必修(P0),不再放 P1 stretch。

### 显式 deferred(本轮不做)
- 320px 极窄屏 reflow 复测
- iPad PointerEvents 真机回归(B1 加键盘 nav 后需复测,但本轮预算外)
- Vercel preview deploy 跑 lighthouse 看实际 LCP
- 配置模板包真用户 onboarding 验证
- ch.06 拆 ch-cmds + ch06-mcp 命名(critique-pedagogist 整体 critique #1 推到 v1.1)
- chapter id ↔ DOM anchor 统一
- DLAI Jupyter notebook 等价(后端 scope 外)
- 真账号跨设备进度同步
- light mode toggle
- B5 自由模式真"任意输入解析"(只做命令组合扩,无 ground truth 问题)
- B6 quiz 接 grade-prompt.ts 后端(走 fallback heuristic,避 ANTHROPIC_API_KEY 强依赖)

### 已知不修
- 单 dark theme(设计选择)
- cmpr3-h target-size <24px @ 320px(D7 mobile sticky 间接缓解,P2)
- AGENTS.md ≈ CLAUDE.md 重复 4 次(C4 P2)

---

## Critique 2 待审重点(给 senior reviewer 的 hint)

senior reviewer 终审时建议关注:

1. **B6 quiz 16h 是否合理?** — critique-engineer 估 17h / critique-pedagogist 估 12h,综合 16h。但 quiz 是 R9 旗舰特性(L1.6 +1.5 行业领跑护城河),16h 是否值得?如果 budget 紧,B5 (4h) + B9 (1h) + B10 (0.5h) 共 5.5h 可砍。
2. **E1 capstone 8h 是否真做出 Bloom Create 落地?** — critique-pedagogist Issue P1.2 警告 3h 是 placeholder,8h 五件套是底线,真正 capstone 可能需要 16h+。本轮 8h 是否要诚实标"P1 占位,真 capstone 留 v1.1"?
3. **A.style D3 CLS 修 4h 是否够?** — R8 标 P0 没修,可能比想象难;font-display: optional 可能引入新问题(用户字体加载完前不可见)。critique 是否担心引入新 BP 扣分?
4. **75h 工作量是否过载?** — R8 是 50h(已含测评 + verifier 5h),R9 v2 估 75h(含 ~10h 元工作量),纯实施 65h,比 R8 多 30%。本轮 scope 是 R8 + 教学法 lens 大补丁 + i18n 大补丁 + capstone,合理 vs 超载?
5. **Group A 内部 markup → style 串行是否真的避免冲突?** — A.markup ~12h + A.style ~5h = 17h 在 1 个文件,fixer agent 能否完美串行不互相覆盖?
6. **章末 ritual 协调表(V3)是否完整?** — quiz + capstone + check + mark + 反思 + 相关阅读 6 ritual 协调,会不会增加学习者认知负荷?ritual 显隐开关在 tweaks 面板是否引入新心智?
7. **入口/出口 baseline 表合规性** — verifier-final 用 R9 起点 vs R8 文档,是否需要 explicit "R8 文档不可信" disclaimer?

---

## v2 vs v1 核心区别一句话总结

v1 学了 Anthropic 显学(reflection / capstone / quiz / Tip / Before-After / surface picker),但**忽略了 cc-tutorial 已临 Mayer 上限的工程现实**;v2 把"加段加 ritual"系统性改成"在已有结构上挂 inline tag + 视觉强化",并把"显学 quiz" 升级到"Bloom 高阶 Evaluate 题型守护城河",同时**修正 A/D 同文件冲突 + chrome-devtools-mcp 并发死亡 + R8 baseline 失实** 3 个 systemic risk。

工作量从 50h(过度乐观)→ **75h(诚实,含 10h 元工作量)**,P0 14 项 + P1 24 项 + P2 7 项,5 Groups + V Group。
