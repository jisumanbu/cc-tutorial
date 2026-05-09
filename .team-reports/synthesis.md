# Phase 2 · Synthesis · Round 8

> 8 路反馈综合 + 与 24 known issues 交叉对照 + Phase 3 修复打包
> 综合时间: 2026-05-09
> 综合人: team-lead

---

## TL;DR

**8 路评分**:
| Persona | 上轮 | R8 | Δ |
|---|---|---|---|
| 小琳 (P1) | 4.5 | **4.6** | +0.1 ⬆ |
| 阿泽 (P2) | 3.5 | **3.5** | ±0(#013 仍缺) |
| Marcus (P3) | 3.0 | **3.0** | ±0(killer 1/3,**新发现 ToS bug**) |
| 林姐 (P4) | — | **A 3.5 / B 12 bugs** | — |
| Yuki (P5) | 4.5 | **4.5** | ±0(#018 升级版) |

**Specialist**:
- ux-design-critic: 4/5(整体视觉成熟,a11y 落地是扣分主因)
- content-quality: 3.5/5(6 处事实错 + 42 个 i18n 缺)
- a11y-perf: Lighthouse Desktop perf 37 / a11y 91, Mobile perf 45 / a11y 88

**核心结论**:
- ✅ 上轮所有 P0 fix 都站住了(#006/#007/#008/#010/#011/#012/#022/#025/#026)
- 🚨 **3 个 R8 NEW P0**:calc ToS 违规 / CLS 0.824 灾难 / 全局 :focus-visible 缺位
- 🚨 **#018 / #023 / #001 都比 plan 标的 scope 更广**——细节见下
- ✅ #034 / #021 经核查应 close(已修 / false-positive)
- ❌ **3 个 P1 已 4-5 轮原地踏步**:#013 / #016 / #020(Marcus killer 全栈)

---

## NEW P0(本轮新发现 · 必修)

### NP0-1 · `calc pickBest` ToS 违规推荐(Marcus 新发现)
- **来源**: marcus-senior B1/B2(源码静态审计)
- **位置**: `site/v2-extras.js:417-427`
- **现象**: team=10/medium 推荐 CC Pro $40(单人 plan),团队部署直接违 Anthropic ToS。**6.25× 误差**(真实 Team plan ≈ $250)
- **修复**: pickBest 加约束 `if (team > 1 && !p.perSeat) continue;`
- **副作用**: 推荐数字会大幅上调,需同步更新 disclaimer 文案
- **scope**: P0 升级,法律风险 + ROI 误导,disclaimer 救不了

### NP0-2 · CLS 0.824 灾难(8× 阈值)
- **来源**: a11y-perf-auditor (Lighthouse 12.8.2)
- **现象**: Desktop CLS 0.824 (阈值 0.1) — 主因 hero typing + Google Font swap + onboarding overlay 注入
- **修复多招**:
  - hero typing container 加 `min-height` reserve 高度
  - Google Fonts: `display=swap` → `display=optional` 或 self-host
  - onboarding 占位:用 transform:scale 替代 reflow
- **scope**: 所有访问者首屏体验,P0 ship-blocker(若 publish 到正式 Vercel domain 影响 Core Web Vitals SEO)

### NP0-3 · 全站 `:focus-visible` 规则缺位(WCAG 2.4.7 fail)
- **来源**: ux-design-critic + a11y-perf-auditor 双源确认
- **现象**: 全站只 2 条 :focus 规则 + 4 处 outline:none,**100+ 交互元素键盘操作时焦点完全不可见**
- **修复**: 加 8 行全局 `:focus-visible` 规则 + 输入框 `:focus-within` box-shadow
- **scope**: P0,WCAG AA 级 a11y 失败,影响所有键盘+辅助技术用户

---

## 24 known issues 重新审定

| # | 描述 | 上轮 status | R8 验证 | 新 disposition |
|---|---|---|---|---|
| #001 | i18n 缺(估 ~30) | open | **42 keys 实际**(content + az 双源)+ ~150 裸文本 | P1 修 Top 25 keys |
| #002 | mark-read 8 章缺 | open | confirmed(grep 1 处) | P1 修(8 处 1-line Edit) |
| #003 | anchor 不统一 | open | confirmed(小琳 onboarding 跳错) | P2 修 |
| #004 | ch-cmds 占 §06 编号 | open | confirmed(content-quality) | P2 修(改 02b) |
| #005 | onboarding 不指 install | open | partial(顶部"无需安装"对冲) | P3 顺手 |
| #009 | i18n STR R37 部分 | open | 同 #001(实际 42 缺) | 合并 #001 |
| #013 | **Cursor migration guide 缺** | open | **3 轮 0 进展**(az 红线) | **P1 必修**(ch.07 4-row 表) |
| #014 | iPad 触屏 wf | open | confirmed(initWf 无 touch) | **P1 必修**(复制 cmpr touch pattern) |
| #015 | footer 3 个死链 | open | confirmed line 2693-2695 | **P1 必修**(3 行 Edit) |
| #016 | 计算器精度粗 | open | confirmed + **NP0-1 升级** | **P0 升级**(走 Group F 后端) |
| #017 | mark-read 硬编码中文 | open | confirmed line 253 | **P1 修** |
| #018 | ch.04/05 中级+进阶缺 reflection | open | **scope 升级:中级 9 章全缺(0/9)+ 进阶 8/9 缺**(Yuki) | **P1 修**(18 处 reflection 块) |
| #019 | 终端 history 无上限 | open | confirmed line 346 innerHTML | **P1 修**(append + 100 上限) |
| #020 | 配置模板包不存在 | open | confirmed `/site/assets/` 不存在 | **P1 必修**(Group E) |
| #021 | XSS escape 不统一 | open | **核查 false-positive**(数据流走 static registry) | ✅ **CLOSE** |
| #022 | calc disclaimer | done R39 | 仍在 line 2345 | ✅ confirmed done |
| #023 | 暗色 ink-3 对比度 3.6 | open | **scope 升级:67 实例 / 6 unique combos**(a11y-perf) | **P1 修**(ink-3 → #9aa691) |
| #024 | 批量 a11y / 边界子项 | open | aria-pressed 5 组缺 / hero typing → CLS / 触摸 preventDefault | **P1 修(批量)** |
| #027 | cmpr3 mirror 残留 | open | **4 路 confirmed line 602-603 96/4 仍在** | **P1 必修**(1 行 Edit) |
| #028 | paint() inp.focus() | open | confirmed line 348 | **P1 修**(keepFocus 参数) |
| #029 | rail polling 1.2s | open | confirmed line 1099 | **P1 修**(移除) |
| #030 | Marcus killer 三件事 | open | NP0-1 + #020 + #016 闭环 | 由 Group F + E 解 |
| #031 | chapterId='git' 与 #ch-cmpr | open | mapping decision | ❌ 跳过(同上轮) |
| #032 | paint() focus 抢(dup #028) | open | dup | ❌ 跳过(并入 #028) |
| #033 | chapterItems.length SSOT | open | refinement | 🟡 顺手改 |
| #034 | 多 tab storage | open | **核查已修 line 1094**(linjie + a11y 双源) | ✅ **CLOSE** |

**变化**:
- ✅ Close: #021 / #034(实际已 done)
- ❌ Skip: #031 / #032(non-bug / dup)
- ⬆ Scope expand: #001 / #018 / #023 / #016
- 🆕 New P0: NP0-1/NP0-2/NP0-3
- 🟡 顺手: #033 / #005

---

## 其它 NEW P1(本轮 8 路新发现)

| # | 描述 | 来源 | 修复点 | 工作量 |
|---|---|---|---|---|
| NP1-1 | rail nav `<a>` 缺 href(键盘 + SEO 双失败 14 项) | a11y-perf | v2-extras.js:1051 加 `a.href = t.sel` | 1 行 |
| NP1-2 | 6 处事实错 | content-quality | L1361 /agents · L1431/L2209 codex apply 不一致 · L2387 20x/25× · L2386 750 msg · L1198 "右上第 5 张" · L1646 scope 优先级 | 6 处 1-line Edit |
| NP1-3 | Mobile TBT 11.6s + LCP 4s | a11y-perf | v2-extras.js 11 模块串行 init → defer + requestIdleCallback | 中(JS 重构) |
| NP1-4 | Heading order 4 跳级(cmpr/cmpr3 h5/notes h6/mini h4) | a11y-perf | role="heading" aria-level 改 | 4 处 |
| NP1-5 | 5 segmented control 0 aria-pressed | a11y-perf | toggle handler 加 setAttribute | 5 处 |
| NP1-6 | term-input + close × 缺 aria-label | a11y-perf | 2 处 attribute | 2 处 |
| NP1-7 | Google Fonts render-blocking 392-518ms | a11y-perf | preload + self-host | 中 |
| NP1-8 | favicon 404(BP -4) | a11y-perf | 加 `<link rel="icon" href="data:,">` | 1 行 |
| NP1-9 | meta description 缺位(SEO -5) | a11y-perf | line 6 后加 meta | 1 行 |

---

## NEW P2/P3(选择性修)

| # | 描述 | 来源 | 处置 |
|---|---|---|---|
| NP2-1 | --mono 缺 CJK fallback | ux-design | 顺手加(1 行) |
| NP2-2 | spacing 8px grid token | ux-design | 引入 token,渐进迁移(本轮不强推) |
| NP2-3 | sechead .ttl 18→20 | ux-design | 顺手 |
| NP2-4 | mono accent 链接消失 | ux-design | 顺手 underline 兜底 |
| NP2-5 | cmpr3 ≤560px height 240 | ux-design | 顺手 |
| NP2-6 | tweakr ≤480px bottom-sheet | ux-design | 顺手 |
| NP2-7 | winbar ≤720px prune alt 链接 | ux-design | 顺手 |
| NP2-8 | pb-prompt:focus token化 | ux-design | 1 行 |
| NP2-9 | PB4 动词白名单过严 | linjie | 1 行 |
| NP2-10 | ACCENT G/A/M/B 缺 title | 小琳 | 4 处 |
| NP3-1 | 320px reflow 未审 | a11y-perf | defer Round 9 |
| NP3-2 | reduced-motion 验证 | a11y-perf | defer Round 9 |

---

## Phase 3 修复打包(Group A-F)

按文件分组、顺序实施(避免冲突)。

### Group A · HTML markup(主战场 v2-terminal.html)
**预估工作量**: ~120 min

- mark-read 按钮 8 处(#002)— ch.02 cli / ch.03 prompt / ch.04 context / ch.05 debug / ch.06 mcp / ch.07 git / ch.08 cost / ch.09 pitfalls
- **Cursor migration guide section**(#013)— ch.07 之后加 4 行映射表
- footer 死链改外链(#015)— line 2693-2695
- 18 处 reflection 块(#018 升级)— 9 章中级 + 9 章进阶(进阶 ch.09 已有保留),每处 ~3 行 markup
- 章节 anchor 全 9 章统一 `#ch{NN}-{slug}`(#003)
- ch-cmds 编号改 02b(#004)
- Onboarding step 0 + hero install link(#005)
- 配置模板包 markup(#020 part 1)— ch.06 进阶层加下载链接
- meta description(NP1-9)
- favicon link(NP1-8)
- 6 处事实错修(NP1-2)— L1361 / L1431 / L2209 / L2387 / L2386 / L1198 / L1646-50
- ACCENT G/A/M/B 加 title(NP2-10)
- term-input + close × aria-label(NP1-6)
- Heading order 4 处(NP1-4)

### Group B · JS interaction(v2-terminal.js + v2-extras.js)
**预估工作量**: ~90 min

- iPad PointerEvents/Touch handler 加(#014)— v2-extras.js:255-278 复制 initCmpr touch pattern
- 假终端 history append + 100 上限(#019)— v2-terminal.js:346 paint()
- cmpr3 final clamp 0-100(#027)— v2-extras.js:602-603 改 2 行
- paint(keepFocus) 参数化(#028)— v2-terminal.js
- rail polling 移除(#029)— v2-extras.js:1099 删 setInterval
- rail `<a>` 加 href(NP1-1)— v2-extras.js:1051
- 5 segmented controls aria-pressed toggle(NP1-5)— setLevel/setLang/setTweak handlers
- mark-read i18n 双语(#017)— v2-terminal.js:253 改 STR
- PB4 动词白名单扩展(NP2-9)— v2-extras.js
- chapterItems SSOT(#033)— 顺手

### Group C · 内容/i18n(STR 字典 + data-i18n attribute)
**预估工作量**: ~60 min(Top 25 keys MVP)

- 补 STR 字典 25 个最显眼的 EN key(优先 ch.07/ch.08/ch.09 lead + chap-tag + pf1-6 卡片)
- 9 章 5.5 内容 Top 20 H3 加 data-i18n hierarchical key
- STR 废 key 清理(grep-ph / hero-name / rail-ttl)
- 信息密度精简(ch.04 L1691 / ch.05 L1777-1833 / ch.06 L1965-1994 / ch.08 L2373-2400)

### Group D · 视觉/CSS(v2-terminal.html style block)
**预估工作量**: ~45 min

- 暗色 --ink-3:#6e7867 → #9aa691(67 实例一次解,#023)
- 亮色 --ink-3:#807a6a → #6b6552
- 全局 `:focus-visible` 兜底(NP0-3)— 12 行 CSS
- pb-prompt:focus token化(NP2-8)
- --mono CJK fallback(NP2-1)
- mono accent 链接 underline(NP2-4)
- cmpr3 ≤560px(NP2-5)
- tweakr ≤480px bottom-sheet(NP2-6)
- winbar ≤720px(NP2-7)
- sechead .ttl 18→20(NP2-3)
- CLS 修复 — hero typing min-height + onboarding 占位 transform(NP0-2 part 1)

### Group E · 资产(新文件)
**预估工作量**: ~60 min

- `site/assets/cc-team-baseline.zip` — Marcus killer #020
  - `settings.json`(完整 hooks PostToolUse/PreToolUse/InstructionsLoaded 段)
  - `.mcp.json`(JIRA/内部 DB/监控 占位 server,带注释)
  - `CLAUDE.md` template(用 NOTES dict 那 10 段做 production seed)
  - `hooks/pre-commit-lint.sh`
  - `hooks/block-prod-write.sh`
  - `README.md`(怎么用)
- `site/assets/cheatsheet.md` — Yuki spaced repetition #5 维度
- ch.06 进阶层 `<a download>` 链接(由 Group A 接入)

### Group F · 后端 Vercel Functions(新文件)
**预估工作量**: ~90 min

- `api/calc-cost.ts` — Anthropic 实时定价 + 模型区分 + cache hit 折扣 + perSeat 强制约束(NP0-1 + #016)
  - 替换前端硬编码 COST_PLANS / COST_INTENSITIES
  - 前端 fetch 这个 endpoint 拿数字
  - 修 NP0-1 ToS 违规根因
- `api/grade-prompt.ts` — Anthropic API 真实评 4 元素 prompt 沙盒(升级林姐 killer)
  - 替换 v2-extras.js 启发式正则评分
  - 输出每元素 1-5 分 + 修改建议
- `vercel.ts` — 从 vercel.json 迁移到新规范
- `package.json` — 新建,装 `@anthropic-ai/sdk`

---

## 估总时间

- Group A: 120 min
- Group B: 90 min
- Group C: 60 min
- Group D: 45 min
- Group E: 60 min
- Group F: 90 min
- **总计: ~7.5 小时纯 fix**(加 verify ~9 小时)

---

## Phase 4 验证 checklist(给 verifier 用)

1. ✅ NP0-1: calc team=10/medium 推 Team plan ≥ $200(不再是 Pro $40)
2. ✅ NP0-2: Lighthouse Desktop CLS < 0.1
3. ✅ NP0-3: Tab 键过整页 30+ 元素全有 focus ring
4. ✅ #023: --ink-3 暗色 5.96:1, 亮色 5:1+ 通过 axe-core
5. ✅ #027: cmpr3 拖 h1 到 100% 真到 100% / h2 到 0% 真到 0%
6. ✅ #013: ch.07 之后有 Cursor migration 4-row 表
7. ✅ #015: footer 3 链接跳真 docs(non-#)
8. ✅ #014: iPad 模拟器(390×844)拖 wf-step 可重排
9. ✅ #018: 9 章中级 + 8 章进阶各 reflection 块
10. ✅ #002: 9 章 mark-read 按钮齐
11. ✅ NP1-1: rail nav 14 个 `<a>` 都有 href
12. ✅ Group F: api/calc-cost 返回真实定价 / api/grade-prompt 返回 LLM 评分
13. ✅ Lighthouse 全分 ≥ a11y 95 / perf 70 / BP 100 / SEO 95
14. ✅ 5 persona 重测全员 ≥4.0,Marcus 必须 ≥4.0

---

## Process learning(给后续 Round 9+)

1. **claude-in-chrome 在 8 路并发下不稳**:Marcus / az / 林姐 / 小琳 全部撞 chrome-extension 权限错。下次 personas 限 1-2 路 + 其余走 chrome-devtools-mcp 或 source-code static
2. **lin-beginner fallback 到 chrome-devtools-mcp 成功**:这个组合(claude-in-chrome 失败 → 自动降级)值得记下,但容易和 a11y-perf 抢资源
3. **source-code 静态审计精度高**:az-cursor / Marcus / 林姐 都用静态 audit 拿到精确数据(行号 / clamp 数值 / hex 值),比"我看到 handle 停在哪"更可靠
4. **scope 估计要保守**:#018 / #023 / #001 都比 plan 估计的 scope 大 3-5×
