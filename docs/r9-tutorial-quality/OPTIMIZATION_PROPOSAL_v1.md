# Optimization Proposal v1 · cc-tutorial Round 9

**生成时间**: 2026-05-09 (Phase C team-lead synthesis)
**输入**: ./17-criteria-matrix.md + 4 Phase A benchmark + 6 Phase B audit/persona reports
**版本**: v1(待 Critique 1 双 critic 审,然后产 v2)

---

## Executive Summary

Round 9 用三层 17 子维教学法 lens 评估 cc-tutorial,产 40 项可执行优化(P0×9 + P1×23 + P2×8),~50 工时。

**核心发现**:
- cc-tutorial 在 **L1.6 反思闭环 / L3.15 进度持久化 / L1.4 Bloom Apply / L3.14 互动深度 / L3.12 入口分流** 5 项**领先所有标杆教程**(包括 Anthropic 官方 / Codex 官方 / FCC Handbook / DLAI / Scrimba / 菜鸟教程)。
- 主要短板 **L2.11 跨链接(-1.3)** + **L2.7 时效(-1.2)** + **L3.16 i18n(-0.8)** + **L3.17 a11y(-1.0)** 都是低工作量高 ROI 修复(共 ~12 工时)。
- **小白档体验 74/85 远超 Anthropic 63 / DLAI 62**(已是行业标杆),**中级档 54/85 反而最弱**(因 cc-team-baseline.zip + 成本计算器错锁 advanced — 2 行 markup 修)。

---

## Group 拆分(参 Phase 8 R8 6-Group 结构,避并发冲突)

| Group | 主战场 | 工作量估 | 可并发? |
|---|---|---|---|
| **A · HTML markup** | `site/v2-terminal.html` | ~14 工时 | 串行(同一文件) |
| **B · JS interaction** | `v2-terminal.js / v2-extras.js` | ~17 工时 | A+B 可并发 |
| **C · 内容/i18n 字典** | `v2-terminal.js STR + v2-extras.js data` | ~5 工时 | A+B+C 三路并发(不同文件) |
| **D · CSS 视觉** | `v2-terminal.html <style>` | ~5 工时 | C 后 D(D 改 style 块在 HTML 内,需等 A 完) |
| **E · 资产** | 新文件:`assets/sdet-pack.zip` / `public/llms.txt` / capstone 工件 | ~5 工时 | 全程可并发 |
| **F · 后端** | `api/calc-cost.ts` 增强(可选) | ~1 工时 | 全程可并发 |

---

## Group A · HTML markup (~14 工时)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| A1 | L2.7 | `v2-terminal.html:1384` 假终端 banner `claude-code v2.4.0`(虚构号) | 改成 `claude-code v2.1`(去补丁号,与 GitHub Releases v2.1.x 对齐) | 2 min | **P0** |
| A2 | L2.7 | `data.js:196` 双语 fallback `claude-sonnet-4-5`(已 Legacy) | 改成 `claude-sonnet-4-6` | 3 min | **P0** |
| A3 | L1.3 + persona | `v2-terminal.html:2097` (zip download) + `2474` (calc) `data-level-only="advanced"` 错锁,中级"团队接入"用户拿不到 | 都改成 `data-level-only="intermediate advanced"`(`~=` 选择器空格分隔) | 5 min | **P0** |
| A4 | L1.3 + persona | onbd step 01 让小白先选 vendor(反小白直觉) | 在 `v2-terminal.html:1199-1220` onbd-grid 用 `data-level-only` 包出 beginner 顺序`02→03→01`,其他档保持 `01→02→03` | 30 min | **P0** |
| A5 | L1.6 视觉一致 | 8 个 `check yourself · 中级` 缺 `<b>反思:</b>` label | 在 line 1500/1626/1777/1927/2101/2344/2539/2756 的 `<p>` 文案前加 `<b style="color:var(--amb)">反思:</b>` | 15 min | **P0** |
| A6 | L2.11 | 9 章正文 0 个 inline `href="#ch..."`,11 处 prose mention | 11 处 `ch.0X` prose mention 升级为 `<a href="#ch-...">ch.0X</a>` anchor | 30 min | **P1** |
| A7 | L2.11 + L1.6 | 章末仅 mark-read 按钮,无"相关阅读" | 9 章末加 `<aside class="related">` 列 2-3 卡片(按概念依赖图,见 audit-content.md L209-213) | 3h | **P1** |
| A8 | L2.10 + L2.8 | 每个 H3 下没 1 句 takeaway | 27 个 H3(9 章 × 3 难度) 下加 `<p class="tip">` 1 句斜体摘要(≤25 字),学 Anthropic best-practices 范式 | 2h | **P1** |
| A9 | L2.8 | ch.04 context 没 Before/After 反例对照(CLAUDE.md 反模式集中爆发地) | 加 1 段 `.b-vs-a` 双列对照(基于 ch.03 pb-good/pb-bad CSS class):kitchen sink / 写废话 / 与 Claude 对抗 / 太长被忽略 / 不更新 5 条 | 2h | **P1** |
| A10 | L2.8 | ch.06 mcp 没显式 anti-pattern 段(MCP 太多 token / Skill 总 always-on / Hook 死循环 / Subagent 滥用) | 加 1 段 `.b-vs-a` 4 反模式各配 Before/After | 2h | **P1** |
| A11 | L2.8 | ch.09 反例散落 20 张,缺"5 大反模式"集中显眼专题 | 在 ch.09 顶部加新区块 "5 大反模式"(抽 install/auth/runtime 高频前 5 张做卡片头部) | 1h | **P1** |
| A12 | L3.12 | hero 上没有 surface picker(Anthropic overview 顶部就有 6-tab) | 在 hero `<aside>` 复用 surf-grid 6 卡片(cloneNode 一份,直跳 ch.01 anchor) | 2h | **P1** |
| A13 | L2.7 | 0 处提 2026 Q2 新功能(`/powerup` `/btw` `/teleport` Routines Channels) | ch.02 进阶或 ch.06 末加 1 段 "2026 Q2 新增"(只占位 1-2 句,不深入) | 1h | **P1** |
| A14 | L2.7 | 没提 "custom commands 已并入 Skills" | ch.06 5 机制对比表加一句脚注 | 15 min | **P1** |
| A15 | L3.13 | ch.07 Cursor migration table 4 行不够全 | 加 4 行:`@` / Composer Agent / Apply All / Composer terminal | 30 min | **P1** |
| A16 | L1.3 | ch.07 cmpr3 3-way slider 在 beginner 档也显示(split-attention 风险) | `<div class="cmpr3">` 加 `data-level-only="intermediate advanced"` | 2 min | **P1** |

---

## Group B · JS interaction (~17 工时)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| B1 | L3.17 (WCAG 2.1.1) | cmpr handle (v2-extras.js:335-356) + cmpr3 h1/h2 (717-770) **完全无键盘 nav** | 加 `keydown` ArrowLeft/Right(±5%),给 handle `<button role="slider">` + `aria-valuenow/min/max` + `tabindex="0"` | 1.5h | **P0** |
| B2 | L3.15 | hero / onbd 不显示用户上次到哪 | hero 顶部加 progress card "已读 N/9 · ↳ 继续 ch.NN"(读 `cc.read.*`,5 行 JS) | 1h | **P1** |
| B3 | L3.13 | 无 breadcrumb,深入进阶层路径感弱 | winbar 下加 sticky breadcrumb 条,IntersectionObserver 同步当前章 H3 | 3h | **P1** |
| B4 | L1.6 + L3.15 | 进站不主动滚到上次位置,cross-tab `storage` event 未实现 | 加 `window.addEventListener('storage', e => { if (e.key.startsWith('cc.read.')) reapplyDoneMap(); })` + 进站 timestamp resume hint | 1h | **P1** |
| B5 | L3.14 | 假终端命令集预设(7 个 slash + `__natural` 兜底),没"开放编辑"模式 | 加 "free mode" toggle:开启后输入解析放宽,正则匹配多个命令 + fuzzy 匹配,反馈"未识别但记录"。借鉴 Scrimba scrim 灵感 | 6h | **P1** |
| B6 | L1.6 | 22 reflection 都是开放问题,无 quiz 评分 | 9 章 × 2 题 = 18 题 quiz 引擎:true/false 或多选,JS 即时评分 + localStorage `cc.quiz.<id>.score` 存历史成绩 + 9 章末 mark-read 之前显示 | 8h | **P1** |
| B7 | L1.1 (ch.06 mcp Tutorial 缺) | ch.06 小白档 mcp 只 2 行 prerequisite 就跳到中级 | 加"小白 5 步装 GitHub MCP"路径(命令 → 重启 → ask → 看响应 → 删除/禁用),仿 ch.01 5-min 模板 | 1h | **P2** |
| B8 | L1.5 | ch.04 context 9 字段全靠"点击展开"被动观察 | 加 30 行 CLAUDE.md 填空练习(复用 pb4 sandbox 骨架 + 4 字段评分) | 2h | **P2** |
| B9 | L1.5 + L1.6 | ch.09 20 张卡只能阅读不能操作 | 加"我遇到过"复选框(localStorage 持久化 → 显示"识别 X/20,盲区在 install/auth/runtime 哪类") | 1h | **P2** |
| B10 | L2.11 | ch.06 commands 30 命令右侧无"试试"按钮 | 每条命令右侧加按钮跳到 ch.02 假终端并预填命令 | 30 min | **P2** |

---

## Group C · 内容/i18n 字典 (~5 工时)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| C1 | L3.16 + L1.3 | 50 个 `chXX-h-{beg/mid/adv}` data-i18n key 在 HTML 引用但 `v2-terminal.js` STR 字典完全无定义 | 在 v2-terminal.js STR 表补 50 个 zh+en 双语 entry(50 × 2 = 100 字符串,每个 ≤ 25 字) | 2h | **P0** |
| C2 | L3.16 | `v2-extras.js` CHEATS / NOTES / WF_TRACES / SURFACES / DT_TREES 5 个 JS 字典完全 zh-only | 重构 user-facing 字段为 `{zh, en}` 结构,渲染时按 lang 选 | 2h | **P0** |
| C3 | L2.9 | `explore-plan-implement-commit` 心智锚仅 ch.05 出现 1 次,没跨章 callback | ch.02/04/06/08 lead 段第 1 句加 1 句回扣("context 是约束 / 4 阶段循环") | 30 min | **P1** |
| C4 | L2.10 | "AGENTS.md ≈ CLAUDE.md" 在 4 处重复(ch.01/04/04/06) | 仅 ch.01 一次性说清,其它章用统称"项目宪法(CLAUDE.md/AGENTS.md)" | 15 min | **P2** |

---

## Group D · CSS 视觉 (~5 工时)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| D1 | L3.17 (WCAG 2.3.3) | `prefers-reduced-motion` 全局零支持,typer + drag + handle + transition 都不 reset | 全局 `<style>` 块加 `@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}` + 给 typer / drag 加 reduce-motion 跳过路径 | 15 min | **P0** |
| D2 | L3.12 + persona | 6-surface 卡片在小白档同等大小,绿色"选 web"提示被对冲 | `html[data-level="beginner"] .surf-card[data-id="web"]{transform:scale(1.5);border-color:var(--grn)}` + 其余卡 `opacity:0.6` | 30 min | **P1** |
| D3 | L3.17 | CLS desktop 0.809(R8 标 P0 没修)— 字体 swap + 动态注入 | `<link rel="preload" as="font">` font + `font-display: optional` 而非 swap + 给动态注入容器固定 `min-height` 占位 | 2h | **P1** |
| D4 | L3.17 (axe failures) | `toc-row .n` 2 处 color-contrast / `mdview h4.notes-h` heading-order / `rail-list a` 14 处 target-size | toc-row .n 提亮 / 改 h4 → h3 父级 / rail link padding ≥ 24×24px | 1h | **P1** |
| D5 | L3.17 | mobile perf 45 → 38 退步(-7) | git bisect 找退步 commit + script defer/async + preload critical CSS | 2h | **P1** |
| D6 | L3.15 | TOC 仅每行 done dot,无顺序进度条 | TOC 上方加 9-segment bar | 1h | **P2** |
| D7 | L3.15 | mobile <960px rail 隐藏,无替代进度可视化 | 底部 sticky mini-progress(N/9 + 当前章 → 下一章 dots) | 2h | **P2** |

---

## Group E · 资产 (~5 工时)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| E1 | L1.4 Bloom Create | 无 capstone 任务(端到端 9 章打通) | 在 ch.10 或 ch.09 末新增 capstone:"用全套工具给开源 repo 加 PR" 5-min 微项目 + 可下载半成品 repo (`assets/cc-capstone/<...>`) | 3h | **P1** |
| E2 | L1.4 + advanced | 进阶档 SDET 章节缺 onboarding pack(对比 ch.06 的 cc-team-baseline.zip) | 生成 `assets/sdet-pack.zip`:anti-vanity-test prompt + page-object 命名约定 + CLAUDE.md `## test framework` 段 + write-e2e SKILL.md 模板 | 1h | **P1** |
| E3 | L2.7 + L3.13 | 没 `/llms.txt` 和 `/llms-full.txt`(Anthropic Top 2 actionable) | `public/llms.txt` 列 9 章双轨 × 3 档全索引(Phase A benchmark-anthropic 第 71 行 + 学 Anthropic 范式) | 2h | **P1** |

---

## Group F · 后端 (~1 工时)

| # | 子维 | 现状 | 修改方案 | 工作量 | 优先级 |
|---|---|---|---|---|---|
| F1 | L1.4 Evaluate | calc-cost.ts 输出 monthly $ 但未暴露 breakeven_msgs(超 N msg/月用 API key 比订阅贵的拐点) | 在 calc-cost.ts 输出 JSON 加 `breakeven_msgs: number` 字段,UI 在 ROI 卡片下展示拐点 | 1h | **P2** |

---

## 实施顺序(Phase E,如果 user 选 [A] 全部 / [B] 圈选)

按 Phase 8 R8 经验,Group 间避并发文件冲突:

```
Day 1 (P0,~7 工时,顺序):
  A1 → A2 → A3 → A4 → A5 (Group A markup, sequential 同文件)
  || (并发)
  B1 (cmpr 键盘 nav)
  || (并发)
  C1 → C2 (i18n 大补丁)
  || (并发)
  D1 (reduced-motion)

Day 2-3 (P1 主力,~25 工时,跨 Group 并发):
  Group A 串行: A6 → A7 → A8 → A9 → A10 → A11 → A12 → A13 → A14 → A15 → A16
  Group B 并发: B2 → B3 → B4 || B5 || B6 (B5 + B6 可独立做)
  Group C 串行: C3 → C4
  Group D 并发: D2 || D3 || D4 || D5
  Group E 并发: E1 || E2 || E3

Day 3-4 收尾 (P2 stretch,~10 工时,如果时间允许):
  B7 / B8 / B9 / B10 / D6 / D7 / F1
```

**关键 verification gate**:
- 每完成 Group P0 立即 `npx lighthouse@12` 跑 mobile + desktop 确认 Phase 8 baseline 不回退(a11y ≥95 / SEO ≥95 / CLS desktop 应在本轮 D3 修复后 < 0.1)
- 每 Group 完成 spawn 1 verifier(轻量级)做 smoke test,撞回归立即 Phase 5 last-mile fix(memory feedback_team_checkpoints.md)
- 全部完成后 spawn `verifier-final` 17 子维 + 3 难度档 e2e 复测,产 `./ROUND_9_DELIVERY.md`

---

## Risk / 不做的事

### 不动 Phase 8 已落地代码(除非 critique-engineer 论证)
- Phase 8 修过的 a11y NP0-3 / CLS 0 / cc-team-baseline.zip 内容 / api/calc-cost.ts perSeat ToS 守 / Cursor migration 4 行(只扩 6-8 不重写)/ etc. 都 keep
- 若本轮发现 Phase 8 有未修干净的(如 desktop CLS 0.81),追加单点 fix 而非全栈重做

### 显式 deferred
- 320px 极窄屏 reflow 复测
- iPad PointerEvents 真机回归
- Vercel preview deploy 跑 lighthouse 看实际 LCP
- 配置模板包真用户 onboarding 验证
- ch.06 拆 ch-cmds + ch06-mcp 命名(low impact)
- chapter id ↔ DOM anchor 统一(CHAPTER_ANCHORS map 仍 working)
- DLAI Jupyter notebook 等价(下载真工件需后端,Phase F scope 外)
- 真账号 + 跨设备进度同步(cross-tab storage event 已是低成本变体)
- light mode toggle(本教程默认 dark theme 是 surface 选择)

### 已知不修的 a11y P3
- 单 dark theme(无 prefers-color-scheme: light)— 设计选择
- cmpr3-h target-size <24px @ 320px(D7 mobile sticky 间接缓解)

---

## Critique 1 待审重点(本 v1 主要 risk 点)

1. **B5 假终端"自由模式" 6h 工作量**——前端 mock 简易 shell parser 可能 underestimate(实际可能 8-12h)。critique-engineer 重点审。
2. **B6 quiz 引擎 8h**——18 题撰写 + UI 设计可能 also underestimate;critique-pedagogist 审 quiz 题目设计是否符合 Bloom 梯度。
3. **A4 onbd 顺序按 beginner 档调整**——是否真的比"显式标注'小白先跳 step 02'"更优?critique-pedagogist 审。
4. **A12 hero surface picker**——cloneNode 6 卡到 hero 上方是否会导致 hero 同屏元素再过载(Phase 8 R8 已修过 hero 同屏过多)?critique-engineer 审 layout regression 风险。
5. **D3 CLS 修(font-display: optional)**——optional 比 swap 更激进,可能导致字体加载完前文字闪一下不显示。critique-engineer 审 readability tradeoff。
6. **E1 capstone 任务**——选什么开源 repo / 半成品形态？critique-pedagogist 审 capstone 设计是否真做到 Bloom Create + 工作量是否 3h 可完。
7. **B6 quiz 题目质量**——pb4 是 rule-based 评分,quiz 也走 rule-based 还是接 grade-prompt.ts 后端?critique-engineer 审。
8. **整体 50 工时是否过载**——R8 是 50 工时但 6 Group 很有经验,本轮含 Group F backend(轻)+ Group E 资产(中等),可能 over-budget。

---

## 与上一轮 Phase 8 R8 对比

| 维度 | Phase 8 R8 | Round 9 |
|---|---|---|
| Lens | UX 体验层 + a11y / perf / SEO | 教学法 + 内容 + i18n + 互动深度 |
| 输入 | 5 personas × claude-in-chrome 真测 + 3 specialist | 4 标杆教程 benchmark + 3 lens audit + 3 难度档 e2e |
| 测评工作量 | ~10 agent × 0.5h ≈ 5h | 4 + 6 = 10 agent × 5-15min report ≈ 8h |
| Group 数 | 6(A markup / B JS / C i18n / D CSS / E zip / F backend) | 6(同) |
| 实施工作量 | ~50h(20 known + 12 NEW = 32 项) | ~50h(40 项) |
| Verification | lighthouse 复测 + Phase 5 last-mile fix | lighthouse 复测 + 17 子维矩阵 + 3 难度档 e2e |
| Deliverable | `../r8-ux-optimization/UX_OPTIMIZATION_ROUND.md` | `./ROUND_9_DELIVERY.md` + `docs/superpowers/specs/2026-05-09-tutorial-quality-design.md` spec |
| 改动量 | mid:HTML +171 行 / JS +~150 行 / CSS +50 行 / 资产 + zip + cheatsheet | mid-large:i18n 大补丁 + quiz 引擎 + capstone + 反例库 + Tips × 27 + breadcrumb + free mode |

**核心区别**:R8 修硬指标(Lighthouse 数字),Round 9 补软指标(教学法 lens + 学习者旅程)。两轮叠加后 cc-tutorial 应可声称行业标杆水平的"实操教程 + 互动 + 反思 + 可量化体验质量"。
