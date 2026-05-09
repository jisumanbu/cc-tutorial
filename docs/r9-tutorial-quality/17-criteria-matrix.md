# 17-Criteria Matrix · cc-tutorial Round 9

**生成时间**: 2026-05-09 (Phase C synthesis)
**输入**: 4 Phase A benchmark + 6 Phase B audit/persona reports
**评分制**: 1-5 per 子维 (NA 项不计入总分)

---

## 17 子维横向评分总表

| 子维 | Anthropic | Codex | FCC Handbook | DLAI | Scrimba | 菜鸟教程 | **标杆均** | **cc-tutorial** | **gap** | 优先级 |
|---|---|---|---|---|---|---|---|---|---|---|
| **L1 · 教学法** | | | | | | | | | | |
| L1.1 Diataxis 四象限 | 4 | 4 | 5 | 4 | 3 | 4 | 4.0 | **3.5** | -0.5 | P1 |
| L1.2 认知负荷管理 | 3 | 3 | 4 | 4 | 4 | 3 | 3.5 | **3.0** | -0.5 | P1 |
| L1.3 渐进披露 ZPD | 3 | 3 | 5 | 5 | 4 | 4 | 4.0 | **4.5** | **+0.5 领先** | — |
| L1.4 Bloom 6 阶 | 3 | 3 | 3 | 4 | 5 | 2 | 3.3 | **4.0** | **+0.7 领先** | P1 (Create 加 capstone 推到 5) |
| L1.5 范例-练习比 | 2 | 2 | 2 | 3 | 5 | 2 | 2.7 | **3.5** | **+0.8 领先** | P1 (加 capstone + quiz 推到 4.5) |
| L1.6 检索+反思闭环 | 2 | 1 | 1 | 3 | 3 | 2 | 2.0 | **3.5** | **+1.5 行业领跑** | P0 (加 quiz 推到 4.5,守住护城河) |
| **L2 · 内容** | | | | | | | | | | |
| L2.7 时效准确性 | 5 | 5 | 5 | 5 | 4 | 4 | 4.7 | **3.5** | **-1.2** | **P0** |
| L2.8 概念-范例-反例 | 5 | 3 | 4 | 3 | 3 | 3 | 3.5 | **3.5** | 0 | P1 (Before/After 显式化推到 4.5) |
| L2.9 心智模型一致 | 5 | 4 | 5 | 4 | 4 | 4 | 4.3 | **4.0** | -0.3 | P1 (跨章心智锚 callback) |
| L2.10 信息密度 | 4 | 3 | 4 | 4 | 4 | 3 | 3.7 | **3.5** | -0.2 | P1 (1 句 Tip 摘要) |
| L2.11 跨章节链接 | 5 | 4 | 4 | 3 | 3 | 4 | 3.8 | **2.5** | **-1.3** | **P0** (inline anchor 升级) |
| **L3 · 体验** | | | | | | | | | | |
| L3.12 入口分流 | 4 | 4 | 4 | 2 | 2 | 2 | 3.0 | **4.0** | **+1.0 领先** | P1 (hero surface picker 提到 5) |
| L3.13 导航+搜索+路径 | 4 | 4 | 3 | 3 | 3 | 4 | 3.5 | **3.0** | -0.5 | P1 (breadcrumb + 正文索引) |
| L3.14 互动深度 | 3 | 2 | 1 | 4 | 5 | 2 | 2.8 | **4.0** | **+1.2 领先** | P1 (加自由模式 + capstone 推到 4.5) |
| L3.15 进度可视化 | NA | 1 | 1 | 4 | 4 | 1 | 2.2 | **4.0** | **+1.8 领先** | P1 (加 resume hint 推到 4.5) |
| L3.16 多语言一致 | NA | 2 | 2 | 3 | 3 | 4 | 2.8 | **2.0** | **-0.8** | **P0** (50 STR + 5 组件重构) |
| L3.17 a11y/mobile/perf | 4 | 4 | 3 | 4 | 3 | 3 | 3.5 | **2.5** (e2e-adv 实测) | **-1.0** | **P0** (键盘 nav + reduced-motion + CLS) |
| **总分(85 分制)** | 56→63 | 54 | 56 | 62 | 70 | 48 | **57** | **60** (审计) / 64.5 (persona avg) | +3 to +7 | — |

---

## 重要观察

### 我们的 5 大护城河(领先标杆均 ≥ 0.5 分,继续坚持)

1. **L1.6 检索+反思闭环 +1.5** — 22 reflection blocks + 9/9 mark-read + cc.read.* localStorage 持久化。**第三方教程几乎全军覆没**(handbook/runoob/Codex/Anthropic 都 1-2 分),这是 cc-tutorial 行业稀有的结构性优势。
2. **L3.15 进度可视化 +1.8** — 双 key 模型 + cross-tab sync + 9/9 mark-read。**没有平台教程能匹配**(DLAI 仅 4 分靠 My Learning 后端账号)。
3. **L1.4 Bloom 6 阶 +0.7** — 8 个 Apply 层互动组件(假终端 + slider × 2 + drag + decision tree × 3 + cost calc + pb4 sandbox)是浏览器内 Apply 密度最高之一。
4. **L1.5 范例-练习比 +0.8** — 我们 3 难度档 + check-yourself 22 处 + pb4 评分,显著超越 Anthropic/Codex/handbook(都是 2 分单方向 worked-example)。
5. **L1.3 渐进披露 +0.5** — `data-level-only` + `<html data-level>` 切换 + 47 处分档标注是行业内最显式的难度分层(Anthropic/Codex 0 分档,FCC/DLAI 是 implicit progression)。

### 我们的 3 大短板(落后标杆均 ≥ 0.8 分,本轮重点)

1. **L2.11 跨章节链接 -1.3** — 9 章正文 0 个 inline `href="#ch..."` anchor,纯 prose mention 11 处。Anthropic L2.11 = 5 满分凭"几乎每段 inline 链接"。**改 30 分钟可见效**。
2. **L3.16 多语言一致 -0.8** — 50 个 STR key 在 HTML 引用但字典完全无定义,5 个 JS 组件数据(CHEATS/NOTES/WF_TRACES/SURFACES/DT_TREES)完全 zh-only,EN 用户看到 70-80% 中文残留。**4 工时大补丁可拉到 4 分**。
3. **L2.7 时效准确性 -1.2** — 2 个 fictional/legacy 错位:`v2-terminal.html:1384` `claude-code v2.4.0`(实际 v2.1.138)+ `data.js:196` `claude-sonnet-4-5`(已 Legacy,现行 4.6/4.7/4.5)+ 缺 2026 Q2 新功能(`/powerup`/`/btw`/`/teleport`/Routines/Channels)。**15 分钟修核心 + 1 小时补新功能段**。

### 我们的 4 个隐性 P0(persona 视角发现的 cross-cutting issue)

1. **cc-team-baseline.zip + 成本计算器 gating 错** — 都是 `data-level-only="advanced"`,但中级"团队接入"画像最需要它们。改 2 行 attribute 即可。
2. **cmpr/cmpr3 键盘 nav 完全缺失 (WCAG 2.1.1 violation)** — handle 仅绑 mousedown/touchstart,键盘/SR 用户根本不能用。
3. **prefers-reduced-motion 全局零支持 (WCAG 2.3.3)** — 教程含 typer 动画 + drag re-arrange + handle 拖动 + segmented control transition,前庭障碍用户头晕。
4. **CLS 0.809 desktop 仍 8× 阈值**(R8 标 P0 但没修)— 字体 swap + 动态注入 layout shift。Mobile CLS 是 0,desktop 字体 swap 仍未优化。

### Persona 评分差异分析

| Persona | 评分 | 关键 friction |
|---|---|---|
| 小白(beginner)| **74/85 (87%)** ⭐ 远超所有标杆 | onbd step 01 "挑工具"反小白直觉(连 CC vs Codex 区别都不懂)、6-surface 卡片视觉同等大小、ch.02 "前置 ch.01" 误导文案 |
| 中级(intermediate)| **54/85 (64%)** ⚠ 严重错配 | cc-team-baseline.zip 锁 advanced(4 行 markup)、成本计算器锁 advanced、8 个 reflection 缺"反思:" label |
| 进阶(advanced)| **65/85 (77%)** | cmpr 键盘 P0、reduced-motion P0、CLS 0.81、SDET-onboarding.zip 缺、Cursor migration 4 行不够全 |

**关键**:小白档体验已是行业标杆水平(护城河巨大),中级档体验因 gating 错误**反而最弱**。修 2 行 attribute 即可让中级从 3.18 → 4.2。

### 与 Phase 8 R8 baseline 对比

| 指标 | R8 终评 | R9 实测/推断 | 状态 |
|---|---|---|---|
| Lighthouse a11y desktop | 97 | **92** | **-5 退步** (Phase 8 修过的没保留?需 verifier 校) |
| Lighthouse a11y mobile | 88 | 97 | +9(R8 mobile fix 见效) |
| SEO desktop+mobile | 80 | **100** | +20(R8 fix 见效) |
| BP desktop+mobile | 96 | 96 | 一致 |
| CLS desktop | 0.0000 | **0.809** | **R8 P0 没修?** |
| CLS mobile | 0.000 | 0.000 | 一致 |
| Mobile perf | 45 | **38** | **-7 退步** |

**关键警示**: R8 终评写 a11y 97 / CLS 0 / SEO 100,但 e2e-advanced 用 lighthouse@12 CLI 实测 desktop CLS 0.809 + a11y 92 + mobile perf 38。可能 R8 baseline 文档化时只截 mobile a11y 数字,desktop CLS 一直没修。Phase E 实施时**必须复测 desktop**,不能只看 mobile。

---

## 优先级树

### P0 必修(本轮闭环,~6 工时)

**时效与事实**(L2.7):
- A1. `v2-terminal.html:1384` `claude-code v2.4.0` → `claude-code v2.1` (5 min)
- A2. `data.js:196` `claude-sonnet-4-5` → `claude-sonnet-4-6` (5 min)

**i18n 大补丁**(L3.16):
- C1. 补齐 50 个 chXX-h-{beg/mid/adv} STR key 中英 (~2h)
- C2. 重构 CHEATS/NOTES/WF_TRACES/SURFACES/DT_TREES 5 个 JS 字典为 `{zh, en}` 结构 (~2h)

**Gating 错配**(L1.3):
- A3. `data-level-only="advanced"` (zip + calc) → `"intermediate advanced"` (line 2097, 2474) (10 min)

**a11y P0**(L3.17):
- B1. cmpr / cmpr3 键盘 nav (ArrowLeft/Right + role="slider" + aria-valuenow/min/max + tabindex) (1.5h)
- D1. `prefers-reduced-motion` 全局 reset (15 min)

**Persona P0**:
- A4. onbd step 01/02/03 顺序按小白档调:beginner 看到 02→03→01,其它档保持 (30 min)
- A5. 8 个中级 reflection 加 `<b>反思:</b>` label (15 min)

### P1 本轮目标(~30 工时,效益最高)

**跨链接 + Tips**(L2.11 + L2.10):
- A6. 11 处 ch.0X prose → `<a href="#ch-...">` anchor (30 min)
- A7. 9 章末 `<aside class="related">` 3 卡片 (3h)
- A8. 27 个 H3 下加 `<p class="tip">` 1 句 takeaway (2h)

**反例库**(L2.8):
- A9. ch.04 加 CLAUDE.md 反模式 5 条 Before/After (2h)
- A10. ch.06 加 MCP/Hook/Skill/Subagent 各 1 反模式 (2h)
- A11. ch.09 顶部新增 "5 大反模式"专题(从现有 20 张抽 5 高频) (1h)

**心智锚 callback**(L2.9):
- C3. ch.02/04/06/08 lead 第 1 句加 "context 是约束 / explore-plan-implement-commit" 锚回扣 (30 min)

**互动深度**(L3.14 + L3.15):
- B2. hero progress card "已读 N/9 · ↳ 继续 ch.NN" (1h)
- B3. sticky breadcrumb 条 + IntersectionObserver (3h)
- B4. resume hint(进站显示上次到哪 + cross-tab storage event)(1h)
- B5. 假终端"自由模式" toggle + 简易 shell parser(高级用户路径)(6h)

**Bloom Create + Quiz**(L1.4 + L1.6):
- B6. 章末 1-2 题 quiz 引擎(true/false 或多选 + 即时评分 + localStorage)(8h, 9 章 × 2 题 = 18 题)
- E1. ch.10 或站点尾添加 capstone 任务页 + 可下载半成品 repo (3h)
- E2. SDET onboarding pack zip(进阶档 ch.05 提供下载)(1h)

**入口分流强化**(L3.12):
- A12. hero `<aside>` 复用 surf-grid 6 卡片(cloneNode + fast)(2h)
- D2. 小白档下 web 卡 1.5x scale + border 高亮,其余 0.6 opacity (30 min)

**新功能 + Source-of-truth**(L2.7):
- A13. ch.02 进阶或 ch.06 加 1 段 "2026 Q2 新增"(`/powerup` `/btw` `/teleport` Routines/Channels)(1h)
- A14. ch.06 加一句"自定义 commands 已并入 Skills"(L2.7 misc)(15 min)
- E3. `/public/llms.txt` + `/public/llms-full.txt` 暴露 9 章双轨 × 3 档全索引 (2h)

**Cursor migration 扩**(L3.13):
- A15. ch.07 Cursor migration table 4 行 → 6-8 行(加 `@`/Composer Agent/Apply All/Composer terminal 4 行)(30 min)

**a11y 收尾**(L3.17):
- D3. CLS desktop 修(font-display: optional + 动态注入 min-height 占位)(2h)
- D4. axe failures 收尾(toc-row .n color-contrast / mdview h4 heading-order / rail link target-size)(1h)
- D5. mobile perf 退步调研(R8 → R9 -7,需 git bisect + script defer / preload 调优)(2h)

**ZPD 修补**(L1.3):
- A16. ch.07 cmpr3 加 `data-level-only="intermediate advanced"`(beginner 默认只看 2-way)(2 min)

### P2 本轮拼命争取(~10 工时,Stretch)

- B7. ch.06 mcp 加小白 5 步 Tutorial(L1.1 ch.06 Tutorial gap)(1h)
- B8. ch.04 加 30 行 CLAUDE.md 模板填空(复用 pb4 骨架)(2h)
- B9. ch.09 顶部加 pitfall 自检 checklist(20 张卡 + "我遇到过" 复选框)(1h)
- B10. ch.06 commands 把每条命令右侧加"在假终端试试"按钮(跨章 cross-link)(30 min)
- C4. AGENTS.md ≈ CLAUDE.md 重复 4 次精简到 1 处 + 后续用统称(15 min)
- D6. TOC 上方加 9-segment progress bar (1h)
- D7. mobile sticky mini-progress(replace rail on <960px)(2h)
- F1. calc-cost.ts 暴露 breakeven_msgs 字段(L4.13 ROI 拐点透明)(1h)

### deferred(本轮不做)

- 320px 极窄屏 reflow 复测
- iPad PointerEvents 真机回归
- Vercel preview deploy 跑 lighthouse 看实际 LCP
- 配置模板包真用户 onboarding 验证
- ch.06 拆 ch-cmds + ch06-mcp 命名(low impact,high churn)
- 章际 chapter id ↔ DOM anchor 统一(CHAPTER_ANCHORS map 仍 working,low ROI)
- DLAI Jupyter notebook 等价物(下载真工件需后端,Phase F scope 外)

---

## 总工作量估

| Tier | 项数 | 估时 |
|---|---|---|
| P0 必修 | 9 | ~7 工时 |
| P1 本轮目标 | 23 | ~30-35 工时 |
| P2 stretch | 8 | ~10 工时 |
| **总** | **40** | **~50 工时** |

参考:Phase 8 R8 总工作量约 50-60 工时,本轮规模相当。

---

## 与 Phase 8 R8 对比

Phase 8 R8 修了 24 个 known issues + 12 NEW(20+12=32 项),工作量 ~50 工时。本轮 40 项 ~50 工时**与 Phase 8 量级相当**,但聚焦点不同:

- Phase 8 = **UX 体验层硬指标修复**(Lighthouse 跑分 + a11y / CLS / SEO + 6-Group 建造结构)
- Round 9 = **教学法 lens 评估 + 内容/教学法补完**(Diataxis + Bloom + ZPD + 反思闭环 + 跨链接 + 反例库 + capstone + i18n 大补丁)

教学法 lens 是 Phase 8 完全没看的视角,本轮**不修 Phase 8 已落地代码**(除非 critique-engineer 论证必要),只**填教学法/内容/i18n/互动深度的缺**。
