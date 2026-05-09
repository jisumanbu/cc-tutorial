# Optimization Proposal · final · cc-tutorial Round 9

**生成时间**: 2026-05-09 (Phase D synthesis,集成 critique-2 senior reviewer 9 issues)
**输入**: v2 (45 项 / 75h) + critique-2-senior (9 issues, ⚠ Yes-with-revisions verdict)
**版本**: **final**(待 user 终审决定 [A] 全部 / [B] 圈选 / [C] 暂不实施)

---

## final vs v2 Changelog

集成 senior critique 9 个 substantive issues(5 P0 + 4 P1):

### 工作量重估 75h → **85-94h**(senior 实测)
- S2.2 B6 quiz 8h → 12-20h(题型 trade-off 决定)
- S2.3 E1 capstone 8h → 8-14h(placeholder 路线 trade-off 决定)
- S2.4 A.S1 reduced-motion 30min → 2h(需先加 .fn-tx 类)
- S2.5 V3 ritual 协调表 1h → 6h(V3a 文档 1h + V3b 实施 5h)
- S2.6 A12 hero pill 1h → 3h(i18n + a11y 补全)
- S2.7 A3.5 sweep 1.5h → 2.5h(中位估算)
- S2.8 V1 加 single-persona e2e fallback 1h → 2.5h
- S2.9 A3.5 加 cross-persona ZPD 对应表 +1.5h(总 4h)

### Trade-off 决策(user 终审必选)
- **B6 quiz**: 路线 A "12h Evaluate 真做" 拿 L1.6 = 4.5(护城河承诺)/ 路线 B "8h retrieval placeholder" 拿 4.0(诚实降级)
- **E1 capstone**: 路线 A "14h 五件套真做" 拿 L1.4 = 4.5 / 路线 B "8h placeholder + zip stub" 拿 4.0

### 新加协议(senior risk register 5 项)
- **Single-fixer 协议**(S2.1):Group A 全程 only 1 个 long-running fixer agent,跨 markup → style 串行 commit,禁 spawn 多个 A 的 fixer
- **R8 baseline 不可信 disclaimer**(Risk 2):baseline 表用 R9 实测起点,verifier-final 用 R9 起点判过/不过
- **Ritual budget**(Risk 1):章末 ≤ 4 ritual 默认,>4 自动折叠 / 默认隐藏
- **Mayer 警戒线**(Risk 1):quiz / capstone / 相关阅读新增 ritual 必须分档显隐 + mobile 折叠
- **边际 ROI 递减声明**(Risk 5):R8 每 5h 提 1 子维 vs R9 每 8.5-9.5h,user 知边际效益

### 新 6 个 issues 修复(v2 自己引入的)
- 新问题 1:A3.5 47 处注释集中到 1 个 `<!-- ZPD-MAP -->` 块(避散落维护)
- 新问题 2:V3 ritual 显隐合并进既有 `progress` 开关(progress: show / minimal / off,minimal 隐 ritual)— 不加 tweakr 第 7 项
- 新问题 3:Group A 17h critical path 接受,Day 4 单 fixer + Day 1-3 cascade
- 新问题 4:B6a 9 章题目可拆 9 sub-task spawn 3 fixer 并发(rubric 先 1h 全局定义)
- 新问题 5:spec 加 changelog 字段说明 Group 结构 R8 6 → R9 5+V 演变
- 新问题 6:baseline 表加 L1.4 Bloom Evaluate 单独子项 + placeholder vs 真做 标注

---

## Executive Summary (给 user 决策的 1 页)

Round 9 用三层 17 子维教学法 lens 评估 cc-tutorial,产 **45 项可执行优化**(P0×14 + P1×24 + P2×7),**~85-94 工时**(含 ~13h 元工作量 + B6/E1 trade-off 决策)。

**3 件 user 必看的事**(senior 推荐):

### 1. 诚实总投入 85-94h
- 1.5-2 周全职 1 人 / 3-5 工作日 2-4 人并发
- R8 已 50h(STATE.md)+ R9 final 85-94h = 累计 **135-144h**
- 边际 ROI 递减:R8 每 5h 提 1 子维 / R9 每 8.5-9.5h 提 1 子维(降 33%)

### 2. L1.4 / L1.6 出口承诺 trade-off
两个护城河项 user 必选(team-lead 不擅自决定):

| 项 | 路线 A · 真做 | 路线 B · 诚实 placeholder |
|---|---|---|
| **B6 quiz**(L1.6 反思闭环) | 12h(每章 1 题 Evaluate 级:双 prompt 评分对比 / 输出 rubric / 反例识别)→ 出口 **4.5**(护城河承诺) | 8h(18 题 retrieval / true-false 为主)→ 出口 **4.0**(诚实降级) |
| **E1 capstone**(L1.4 Bloom Create) | 14h 五件套真做(任务 + 真半成品 zip + 双语 rubric + 反思 + 交互式自评 form)→ 出口 **4.5** | 8h placeholder(任务 + zip stub + paper rubric)→ 出口 **4.0** + 标"v1.1 完整 capstone" |

**user 决策影响 R9 总工时**:
- 双 A 真做:**~94h**,出口总分预估 **70-72**(标杆均 57,行业第一梯队边缘)
- 双 B placeholder:**~85h**,出口总分预估 **68**(超标杆均 11 分,但护城河出口数字诚实降级到 4.0)
- 混合(A+B):~89h,出口 ~70

### 3. R8 baseline 不可信 + 5 systemic risk
- R8 文档写"a11y 97 / CLS 0",R9 实测 desktop a11y 92 + CLS **0.809**(R8 标 P0 没修)
- 5 systemic risk:R8 baseline / single-fixer 文件锁 / capstone placeholder 信任 / Mayer 警戒 / 边际 ROI 递减
- final 已加 disclaimer,verifier-final 用 R9 实测起点判过/不过

**user 决策选项**:
- `[A]` 全部 implement(双 A 真做或混合,~89-94h)
- `[B]` 圈选 implement(选 P0 必修 + 部分 P1)
- `[C]` 暂不实施(R9 deliverable 仅 proposal + spec,留 v1.1 实施)

---

## Group 结构(R9 final = 5 Groups + V Group)

| Group | 主战场 | 工作量 | Single-fixer? |
|---|---|---|---|
| **A · HTML/CSS markup** | `site/v2-terminal.html` (含 `<style>`) | ~17h | **是**(全程 1 fixer 串行,跨 A.markup → A.style commit by commit) |
| **B · JS interaction** | `v2-terminal.js / v2-extras.js` | ~30-34h | 否(B1/B2-B7 可并发,B6 内部 B6a→B6b 串行) |
| **C · 内容/i18n 字典** | STR + 5 数据字典 + 22 heading | ~8h | 否(C1/C2/C2.5/C3 可并发) |
| **E · 资产** | capstone + sdet-pack + llms.txt | ~11-17h | 否(E1/E2/E3 可并发) |
| **F · 后端** | calc-cost.ts breakeven | ~1h | 否(P2) |
| **V · 验证** | 工具栈 + baseline + ritual + e2e fallback | ~8h | 否 |

### Single-fixer 协议(S2.1 致命 risk 修复)

**Group A 强制 single-fixer**(整个 17h critical path):
1. team-lead spawn 1 个 long-running fixer agent for Group A
2. fixer 串行:A1 → A1b → A2 → A3 → A3.5 → A4 → A5 → ... → A.S1 → A.S2 → A.S3 → A.S4
3. 每 sub-task 完成 fixer 立即 commit(不批量)
4. team-lead 等 commit 落定再发下一个 sub-task description
5. **禁 spawn 多个 A 的 fixer**(memory feedback_team_checkpoints.md 实证 file-lock 风险)

**Group B/C/E 允许并发**(不同文件):
- B 改 v2-extras.js / v2-terminal.js(2 文件,B1 / B6 可并发)
- C 改 STR 字典 + 5 数据字典(单个 v2-terminal.js + v2-extras.js,但区段不交叉,可 batch edit)
- E 全是新文件,完全独立

---

## Group A · HTML/CSS markup (~17h, single-fixer 串行)

### A.markup(HTML body,~12h)

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| **A1** | L2.7 | `v2-terminal.html:1384` `claude-code v2.4.0` → `v2.1` | 2 min | **P0** |
| **A1b** | L2.7 | `v2-terminal.js:373-374` 同步改 + 全站 grep `claude-code v\d` 验证 | 5 min | **P0** |
| **A2** | L2.7 | `data.js:196` `claude-sonnet-4-5` → `claude-sonnet-4-6` | 3 min | **P0** |
| **A3** | L1.3 | `v2-terminal.html:2097/2474` `data-level-only="advanced"` → `"intermediate advanced"` | 5 min | **P0** |
| **A3.5** | L1.3 | e2e sweep 47 处 ZPD + 集中 1 个 `<!-- ZPD-MAP -->` 块说明 + 错锁追加修 + cross-persona 27-cell 对应表 | 4h | **P0** |
| **A4** | persona | step 01 卡片加 `<small>`"小白先跳 step 02" 文案 | 5 min | **P0** |
| **A5** | L1.6 | 8 个 `check yourself · 中级` 加 `<b>反思:</b>` label | 15 min | **P0** |
| A6 | L2.11 | 11 处 `ch.0X` prose → `<a href="#ch-...">` anchor | 30 min | P1 |
| A7 | L2.11 | 9 章末 `<aside class="related">` 2-3 卡片 | 3h | P1 |
| A8 | L2.10 | 27 个 H3 加 `<p class="tip">` 1 句 takeaway + STR 字典双语 | 3h | P1 |
| A9 | L2.8 | ch.04 加 1 段 `.b-vs-a` 5 条 CLAUDE.md 反模式 | 2h | P1 |
| A10 | L2.8 | ch.06 ext-pick decision tree 节点挂 `⚠ 反模式` inline tag(不加新段) | 1h | P1 |
| A11 | L2.8 | ch.09 既有 20 张分类视觉强化(install/auth/runtime 三色 + 每类前置 1 句规律) | 1h | P1 |
| **A12** | L3.12 | hero 加 1 行 `<div class="hero-pills">CLI · VSCode · …</div>` + i18n 双语 + a11y `role="navigation"` + 跨浏览器测 | 3h | P1 |
| A13 | L2.7 | ch.06 末加 1 段 "2026 Q2 新增"(`/powerup`/`/btw`/`/teleport`/Routines/Channels) | 1h | P1 |
| A14 | L2.7 | ch.06 加一句"自定义 commands 已并入 Skills"脚注 | 15 min | P1 |
| A15 | L3.13 | ch.07 Cursor migration table +4 行(`@`/Composer Agent/Apply All/Composer terminal) | 30 min | P1 |
| A16 | L1.3 | ch.07 cmpr3 加 `data-level-only="advanced"`(中级 + 小白只看 2-way) | 2 min | P1 |

### A.style(CSS 块,~5h)— A.markup 完成后串行执行

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| **A.S1** | L3.17 | reduced-motion JS hook(matchMedia → dataset.motion='off')+ 给 mark-read-btn / tweakr-sw / .toc-row .arr 等 ~10 处加 `class="fn-tx"` 豁免 + 跨浏览器测 | 2h | **P0** |
| A.S2 | persona | `html[data-level="beginner"] .surf-card[data-id="web"]{transform:scale(1.5)}` + 其余 opacity 0.6 | 30 min | P1 |
| **A.S3** | L3.17 | CLS desktop 0.809 修(font-display: optional + preload + size-adjust + min-height) + 跨浏览器测 | 4h | **P0** |
| A.S4 | L3.17 | toc-row .n × 2 contrast / mdview h4 → h3 / rail link target-size × 14 padding | 1h | P1 |

---

## Group B · JS interaction (~30-34h, 视 B6/E1 trade-off)

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| **B1** | L3.17 | cmpr/cmpr3 键盘 nav(ArrowLeft/Right + role="slider" + aria-valuenow/min/max + tabindex) | 1.5h | **P0** |
| **B6a** | L1.6 | **trade-off**:路线 A 12h(9 章 × 1 题 Evaluate / Analyze 级,1.5h/题)+ 1h global rubric;路线 B 8h(18 题 retrieval / true-false) | 8h or 12h | **P0** |
| **B6b** | L1.6 | quiz 引擎 + UI + a11y + i18n + localStorage `cc.quiz.<id>.score` + a11y(`role="radiogroup"` / `aria-describedby` / 键盘可达) | 8h | **P0** |
| B2 | L3.15 | hero progress card "已读 N/9 · ↳ 继续 ch.NN" | 1h | P1 |
| B3 | L3.13 | sticky breadcrumb + IntersectionObserver | 3h | P1 |
| B4 | L1.6+L3.15 | cross-tab `storage` event + 进站 timestamp resume hint | 1h | P1 |
| B7 | L1.1 | ch.06 mcp 小白 5 步 Tutorial(命令 → 重启 → ask → 看响应 → 删除/禁用) | 1h | P1 |
| B8 | L1.1 | ch.04 加 30 行 CLAUDE.md 填空(复用 pb4 sandbox 骨架) | 2h | P1 |
| **B5** | L3.14 | 假终端扩 7 命令到 12-15 命令 + 多命令组合(`/init && /cost`)pre-recorded 反应链 | 4h | **P2** |
| B9 | L1.5 | ch.09 20 张卡 + "我遇到过"复选框 + 盲区分析 | 1h | P2 |
| B10 | L2.11 | ch.06 commands 每命令右"试试"按钮跳到假终端 | 30 min | P2 |

---

## Group C · 内容/i18n 字典 (~8h)

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| **C1** | L3.16 | 50 个 `chXX-h-{beg/mid/adv}` STR key zh+en 补 | 2h | **P0** |
| **C2** | L3.16 | 5 个 JS 字典 zh-only → `{zh, en}`(SURFACES 48 / DT_TREES ~100 / CHEATS+NOTES+WF_TRACES ~60 = 200 字符串)| 5h | **P0** |
| **C2.5** | L3.16+L3.17 | 22 hard-coded zh heading + 5-10 aria-label 双语化 | 1h | **P0** |
| C3 | L2.9 | ch.02/04/06/08 lead 第 1 句加 "context 是约束 / 4 阶段循环"心智锚回扣 | 30 min | P1 |
| C4 | L2.10 | "AGENTS.md ≈ CLAUDE.md" 4 处重复 → ch.01 一次说清,其他统称"项目宪法" | 15 min | P2 |

---

## Group E · 资产 (~11-17h, 视 E1 trade-off)

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| **E1** | L1.4 | **trade-off**:路线 A 14h 五件套真做(任务 + 真半成品 repo 5h + 交互式 rubric 3h + 反思 1h + self-assess form 5h)/ 路线 B 8h placeholder(任务 + zip stub + paper rubric + checklist) | 8h or 14h | **P1** |
| E2 | L1.4 | `assets/sdet-pack.zip`(anti-vanity-test prompt + page-object 命名 + CLAUDE.md `## test framework` + write-e2e SKILL.md) | 1h | P1 |
| E3 | L2.7+L3.13 | `public/llms.txt` 列 9 章双轨 × 3 档全索引 | 2h | P1 |

---

## Group F · 后端 (~1h)

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| F1 | L1.4 Evaluate | calc-cost.ts 输出加 `breakeven_msgs` 字段 | 1h | P2 |

---

## Group V · 验证 (~8h)

| # | 子维 | 修改 | 工作量 | 优先级 |
|---|---|---|---|---|
| **V1** | 工具栈 | 文档化 verifier-final 工具栈:**强制 lighthouse@12 CLI + axe-core CLI + pa11y CLI**;**禁 chrome-devtools-mcp 并发**;single-persona e2e fallback(claude-in-chrome 1 instance,3 persona × 30min = 1.5h)做主观子维 | 2.5h | **P0** |
| **V2** | baseline | 入口/出口 baseline 表(R9 实测起点 + R8 不可信 disclaimer)+ 客观/主观子维验证手段分流 | 30 min | **P0** |
| **V3a** | ritual | 章末 ritual 协调表(28 类 / 6 章末 ritual / 分档显隐策略,文档) | 1h | P1 |
| **V3b** | ritual | ritual 分档实施(quiz / capstone / 相关阅读 / 反思聚集 加 data-level-only / data-tier + mobile 折叠 + 色阶 + progress 开关合并 minimal mode) | 5h | P1 |
| **V4** | a11y | esc() 全面 audit + 加 `>` `"` `'` 三字符 → escapeHtml(B5 前置) | 15 min | **P0** |
| V5 | gate | 每 P0 后 grep 自检 + axe-core CLI + lang=en smoke test;每 Group 完成 spawn 1 verifier 跑 lighthouse@12 | 30 min | **P0** |

---

## 入口/出口 Baseline 表(R9 实测起点 + R8 不可信 disclaimer)

> **Disclaimer**: R8 文档写"a11y 97 / CLS 0",R9 实测 desktop a11y 92 + CLS 0.809。**verifier-final 用 R9 实测起点判过/不过**,不再信 R8 文档。
> **客观子维**(L3.17 a11y/perf):lighthouse@12 CLI + axe-core CLI 跑分。
> **主观子维**(L1.x / L2.x / L3.12-16):static audit 复跑 + single-persona e2e(claude-in-chrome 1 instance × 3 persona × 30min)。

| 指标 | R9 实测起点 | 出口目标 | 验证手段 |
|---|---|---|---|
| desktop a11y | 92 | ≥ 95 | lighthouse@12 + axe-core |
| desktop CLS | **0.809** | **< 0.1** | lighthouse@12 |
| mobile a11y | 97 | ≥ 95 | lighthouse@12 + axe-core |
| mobile perf | 38 | ≥ 50(回 R8 45 + buffer)| lighthouse@12 |
| mobile CLS | 0 | 0 | lighthouse@12 |
| SEO | 100 | 100 | lighthouse@12 |
| BP | 96 | ≥ 95 | lighthouse@12 |
| EN-mode i18n 残留 | ~70-80% | < 5% | static grep + single-persona e2e |
| L1.6 检索反思 (护城河) | 3.5 | **路线 A 4.5 / 路线 B 4.0** | static audit 复跑 |
| L1.4 Bloom Evaluate (新单独) | — | **路线 A 4.0 / 路线 B 3.5(占位)** | static audit |
| L1.4 Bloom Create (capstone) | 4.0 | **路线 A 4.5 / 路线 B 4.0** | static audit + e2e |
| L2.7 时效 | 3.5 | ≥ 4.5 | static audit + WebFetch 复核 |
| L2.11 跨链接 | 2.5 | ≥ 4.0 | static grep |
| L3.16 多语言 | 2.0 | ≥ 4.0 | static grep + lang=en e2e |

---

## 章末 Ritual 协调表 + Ritual Budget

### Ritual Budget(Risk 1 修复)
- **章末 ≤ 4 ritual** 默认显示
- > 4 ritual 自动折叠 / 默认隐藏
- mobile 默认 `<details>` 折叠

### 分档显示策略

| Ritual | beginner | intermediate | advanced |
|---|---|---|---|
| `check yourself` | 1 个 | 1 个 | 1 个 |
| `mark-read` | ✓ | ✓ | ✓ |
| **quiz**(B6 新)| 1 题 retrieval | 1-2 题 Apply/Analyze | 1-2 题 Evaluate/Create |
| 章末"相关阅读"(A7 新)| 1 卡 | 2-3 卡 | 3 卡 |
| 反思 prompt 章末聚集 | — | 折叠 | 折叠 |
| **capstone 入口**(E1 新)| — | 折叠提示 | 完整 |

### Tweaks 面板 progress 开关合并(避新认知)
原 `progress: on / off` → `progress: show / **minimal** / off`
- `show`(默认):全部 ritual 显示
- `minimal`(新):只显 mark-read,隐 check / quiz / capstone / 相关阅读
- `off`:隐 progress UI

---

## Risk Register(senior 5 systemic risk)

| # | Risk | 修复 |
|---|---|---|
| **R1** | 整体战略只解决 hero / ch.06 / ch.09 三组件 Mayer 警戒线,但 quiz / capstone / 相关阅读 / ritual 协调表反加 ritual 数量 | Ritual Budget(章末 ≤ 4) + 分档显隐 + mobile 折叠 + progress: minimal mode |
| **R2** | R8 baseline 不可信 disclaimer 缺位 | baseline 表加 R9 实测起点 + R8 不可信 disclaimer + verifier 用 R9 起点 |
| **R3** | single-fixer 文件锁协议没文档化 | Group A 强制 single-fixer 协议(本文档) + commit-by-commit |
| **R4** | capstone / quiz 出口分数虚高 user 信任风险 | trade-off table(user 决策)+ baseline 表 placeholder vs 真做标注 |
| **R5** | R8 + R9 累计 135-144h 边际 ROI 递减(R8 每 5h 提 1 子维 vs R9 每 8.5-9.5h) | Executive Summary 标注 + user 知 vs 不知决策 |

---

## 实施顺序(Phase E,user 选 [A] / [B] 后启动)

```
Day 1 (~12h, P0 必修 + V Group P0):
  Track 1 (Group A.markup, single-fixer 串行):
    A1 → A1b → A2 → A3 → A3.5 → A4 → A5 (~5h P0,A3.5 4h 是大头)
  Track 2 (Group B, 并发):
    B1 (cmpr/cmpr3 键盘 nav, 1.5h)
    B6a 题目撰写(8h or 12h, 单独 task,Day 1 启动 Day 2 完)
  Track 3 (Group C, 并发):
    C1 + C2 + C2.5 (~8h)
  Track 4 (Group V):
    V1 + V2 + V4 + V5 (~3.5h)
  
  Day 1 P0 完成 gate(verifier-final 抽样):
  - grep 全站 `claude-code v\d` = 0 hit (除 changelog)
  - grep `claude-sonnet-4-5` = 0 hit
  - lang=en smoke test:每张卡 console.warn < 5
  - axe-core CLI desktop:critical = 0
  - lighthouse@12 mobile + desktop:a11y ≥ 95 / CLS desktop < 0.5(目标 < 0.1)

Day 2-3 (~30-40h, P1 主力):
  Track 1 (Group A.markup 续 + A.style, single-fixer 串行):
    A6 → A7 → A8 → A9 → A10 → A11 → A12 → A13 → A14 → A15 → A16 (~13h)
    A.S1 → A.S2 → A.S3 → A.S4 (~7.5h)
  Track 2 (Group B, 并发):
    B6b (8h)
    B2 + B3 + B4 + B7 + B8 (~8h)
  Track 3 (Group C, 并发):
    C3 + C4 (~45 min)
  Track 4 (Group E, 并发):
    E1 capstone(8h or 14h)
    E2 SDET pack(1h)
    E3 llms.txt(2h)
  Track 5 (Group V):
    V3a + V3b(6h)
    
  Day 2-3 P1 完成 gate:
  - lighthouse desktop CLS < 0.1 ✓
  - lighthouse mobile perf ≥ 50 ✓
  - 17-criteria baseline 表入口/出口都达标
  - single-persona e2e 跑 3 persona × 30min(beginner/intermediate/advanced)主观子维 ≥ 入口

Day 4 (~10-15h, P2 stretch + verifier-final):
  Track 1 (P2 stretch):
    B5 命令组合扩(4h, 仅当 Day 1-3 没超时)
    B9 + B10 + F1(~2.5h)
  Track 2 (verifier-final):
    spawn verifier 用 lighthouse@12 CLI + axe-core CLI + pa11y CLI 跑 17 子维 + 3 难度档 e2e 复测(~3h)
    产 ./ROUND_9_DELIVERY.md(1h)
  
  Day 4 完成 gate:
  - 17 子维矩阵 R9 出口分数齐全 + 每维 ≥ 入口
  - 5 大护城河项分数 ≥ 入口(L1.6 / L3.15 / L1.4 / L3.14 / L3.12)
  - 三难度档 e2e 复测都 ≥ 入口分数
  - ./ROUND_9_DELIVERY.md 写完含每改的 before/after diff 摘要
```

总:
- 双 A 真做:~94h ≈ **5 工作日 1 人 / 2.5 工作日 2 人 / 1.25 工作日 4 人**
- 双 B placeholder:~85h ≈ **4.5 工作日 1 人 / 2.25 工作日 2 人**

---

## v1.1 Deferred List

- 真完整 Bloom Create capstone(交互式自评 + 评分 logic + 多 surface 反馈)
- B6 quiz Evaluate 真做(若本轮 placeholder 路线)
- cross-persona ZPD 27-cell 对应表(若 A3.5 sweep 出 > 6 错锁)
- B5 假终端真"任意输入解析"(无 ground truth 问题待解)
- Vercel preview deploy 跑 lighthouse 看实际 LCP
- iPad PointerEvents 真机回归(B1 加键盘 nav 后)
- 320px 极窄屏 reflow 复测
- 配置模板包真用户 onboarding 验证
- ch.06 拆 ch-cmds + ch06-mcp 命名
- chapter id ↔ DOM anchor 统一
- light mode toggle
- ritual 真账号跨设备进度同步

---

## final 总结

R9 final 总投入 **85-94h**(B6/E1 trade-off 决定),**累计 R8+R9 = 135-144h**。集成 19 critique-1 + 9 critique-2 = 28 个 substantive issues。

**user 终审 3 选项**:
- `[A]` 全部 implement(双 A 真做,~94h,出口总分 70-72,行业第一梯队边缘)
- `[B]` 圈选 implement(选 P0 必修 + 部分 P1,~50-70h)
- `[C]` 暂不实施(R9 deliverable 只 proposal + spec,留 v1.1)

**B6/E1 sub-trade-off**(若 user 选 [A] 或 [B]):
- B6 路线 A(真做 12h 拿 4.5)/ 路线 B(placeholder 8h 拿 4.0)
- E1 路线 A(真做 14h 拿 4.5)/ 路线 B(placeholder 8h 拿 4.0)

team-lead 不擅自决定 trade-off,等 user 在 executive summary 后明示。
