# Audit · L3 体验 6 子维

**审计范围**: cc-tutorial 体验层 (lighthouse 实测失败 → 静态源码替代评估)
**时间**: 2026-05-09
**目标**: http://localhost:8765/site/v2-terminal.html
**核心读源**: `site/v2-terminal.html` (2,859 lines) · `site/v2-terminal.js` (465 lines) · `site/v2-extras.js` (1,264 lines) · `site/data.js` (303 lines)

---

## L3.12 入口分流

**分数: 4 / 5**

### 证据
- **3 层并联分流**(同时存在,可叠加):
  1. **难度档** `<span class="lvl">` (winbar L1112-1116, JS L150-173): 小白 / 中级 / 进阶 三档,localStorage `cc.level` 持久化,通过 `[data-level-only="…"]` CSS 切换显隐 (HTML 命中 96 处标注)
  2. **双轨** `<span class="lang">` 旁的 path-card grid (L1227 + JS `renderPaths` L179-216): claude-code / codex 两条 path,vendor swap 通过 `data-vendor` + `data-vendor-only` (54 个内容标注 + 18 处 CSS attribute selector)
  3. **6-surface 卡片** (HTML L1264 / JS `initSurf` L672-711): Terminal CLI / VS Code / JetBrains / Desktop / Web / iOS,localStorage `cc.surf.last` 记忆上次选择
- **3-step onboarding** (HTML L1187-1219 `<section class="onbd">`): 60 秒 / 60 秒 / 90 秒 三步 → ch.08 → ch.02 sandbox → ch.04 CLAUDE.md,有 "skip · 我已经熟练 →" 跳过键
- **小白第一次提示**(HTML L1260-1262): 高亮提示选 "0 min 网页版" 卡片直达,显式建议入口

### 问题
1. **6-surface 在 ch.01 章节内**,首页/hero 区只露 onboarding 3-step + paths(双轨)+ TOC,**没有把 surface 卡片提前到 hero**(Anthropic 官方 overview 顶部就直接 6-tab 分流)
2. **没有"我的目标"分流**(快速上手 / 做插件 / 团队 / 评估)— Phase A benchmark 明确 Top 5 actionable #4 提到这个空缺
3. **难度档默认 `beginner` 但 winbar 控件视觉权重较低**(11px 字号 · 第二排控件),首次访客难发现可切换;3-30s 内能上手第一个动作的链路仍依赖滚动到 onboarding section
4. **path-card 默认 active=`claude-code`** — Codex 用户必须主动点切换,初次进站不感知"双轨可选"

### 改进建议
- **P0**: 把 `<surf-grid>` 6 卡片复用一份,放在 hero `aside` 或 onbd-grid 上方一行,首屏就让用户按 surface 分流(成本低 — surf-grid 是组件化的,直接 `cloneNode`)
- **P1**: hero 加一组 "我的目标" 4 卡(借鉴 Anthropic surface-tab 形态),路由到对应章节锚点
- **P1**: 难度档 + lang 控件视觉提级 — 加一个 "TIP: 选你的难度" 微动画或第一次访问 toast

---

## L3.13 导航 + 搜索 + 路径感知

**分数: 3 / 5**

### 证据
- **Rail (右侧 dot 导航)** (`<nav class="rail" id="rail">` L2766 + JS `initRail` L1142-1245):
  - `RAIL_TARGETS` 数组定义 N 个章节锚 → 滚动 30% 视口位置 active 项加 `.on` class
  - 渐进披露 collapse toggle(`–` / `+`),localStorage `cc.rail.collapsed` 持久
  - `data-i18n="rail-ttl"` 但 STR 字典里 **没有 `rail-ttl` 定义**(comment "废 key 已清:hero-name / rail-ttl 无 HTML 引用" 实际 HTML 仍引用 — JS L9-10 与 extras.js L1150 不同步)
  - 进度计数 `<b id="rail-done">N</b>/<span id="rail-tot">9</span>` — 显示 N/9 已读
- **Search** (`<div class="grep">` L1172-1182, JS L308-362):
  - `<input id="qs">` + `⌘K` shortcut → `D.chapters` 模糊匹配(章节 title/sub/tags 的 zh+en)
  - `qsr` (#qs-results) 显示 hits,点击 scrollIntoView 到对应锚点
  - **CHAPTER_ANCHORS map** (JS L346-356) — 9 章 chapter-id → DOM anchor 映射(注释 "原型 9 章 ≠ SYLLABUS 9 章,5.7 polish 时考虑统一" 仍未统一)
- **TOC** (`<div class="toc" id="toc">` L1236, JS `renderToc` L263-283): 9 章节列表,点击 toggle done 状态
- **mark-read 按钮** 9 个(每章末)— 双写 `cc.read.<id>` + `term-done` JSON

### 问题
1. **没有 breadcrumb** — 用户深入 ch.05 进阶层时,顶部没有 "ch.05 · WORKFLOW > 进阶 · …" 路径感(只有 sechead `§ NN · ch.NN` 静态标签)
2. **Search 局限**: 只匹配 chapter title/sub/tags 4 个字段(JS L314-320),不索引正文 — 用户搜 "permission" / "skill" / "hook" 等正文术语会 miss 大量内容
3. **Search 不按 difficulty filter** — 与 Phase A benchmark 注意到 Anthropic 也没此功能但 Anthropic 用 sidebar silo 兜底,我们用 rail 兜底但 rail 不带 search hint
4. **Rail 默认隐藏在右边**且 mobile <960px 可能不可见 — current-location indicator 移动端弱
5. **`rail-ttl` i18n key 字典里缺失** — 切到 EN 显示原文 "contents"(刚好可读但暴露 i18n 漏洞)

### 改进建议
- **P0**: 加 sticky breadcrumb 条 — `winbar` 下加一行 `ch.NN · 标题 > 当前 H3` 同步 IntersectionObserver
- **P1**: search 索引扩到正文(可用 `D.chapters[i].body_excerpt` 添加字段 + 简单 includes 匹配)
- **P2**: 统一 chapter id ↔ DOM anchor(目前 9 章一半用 `ch01-install` / 一半用 `ch1` `ch-context`)— 减少 CHAPTER_ANCHORS map 维护成本

---

## L3.14 互动深度

**分数: 4 / 5**

### 11 组件逐个评

| # | 组件 | 位置 | 类型 | 分 | 备注 |
|---|---|---|---|---|---|
| 1 | **假终端 (term)** | ch.02 #ch1 / hero-demo | 输入式沙盒 | 4 | TERM_COMMANDS 命令集预设(/help /init /cost /diff …),自由文本走 `__natural` 兜底,history 100 行上限 + append-only diff paint |
| 2 | **3-way slider (cmpr3)** | ch.07 #ch-cmpr | 拖动比较 | 5 | Cursor / CC / Codex 三层 clip-path 叠加 + 双手柄 pointer-events 双轨(touch + mouse),iOS 修复完整(L294 注释) |
| 3 | **2-way slider (cmpr)** | ch.07 同上 | 拖动比较 | 4 | Cursor diff 视图 vs CC plan 视图,左右半屏 |
| 4 | **workflow drag (wf)** | ch.05 #ch-flow | 拖排序 | 4 | 5 步 prompt/plan/edit/test/commit 拖动重排,`WF_TRACES` 6 种顺序的 trace 反馈 + 自定义顺序 fallback message |
| 5 | **decision tree (dt)** | ch.02 / ch.06 / ch.08 | 选项树 | 4 | 3 种树:vendor-pick / mode-pick / ext-pick,每棵 5-6 个分支条件输出 pick + why |
| 6 | **cost calc (calc)** | ch.08 #ch08-cost | 滑块计算 | 4 | team size 1-50 + 强度 light/medium/heavy → 3 卡片(CC订阅/Codex/API)+ 推荐;async fetch `/api/calc-cost` 兜底 heuristic |
| 7 | **prompt builder (pb4)** | ch.03 #ch03-prompt | 4 元素填空 + 评分 | 5 | 4 textarea (Goal/Context/Constraints/Done),正则 score 启发式 + async `/api/grade-prompt` 后端覆盖,即时 0-4 评分进度条 + missing hints |
| 8 | **cheatsheet (cheat)** | ch.06 #ch-cmds | 5 tab 分组卡片 | 3 | 5 类 (session/edit/inspect/cost/misc) 共 19 命令,点击展开 example;**path-aware**(cc-only / codex-only / both 灰度标记) |
| 9 | **tweakr 设置面板** | global float btn | 6 维 toggle | 4 | theme / accent / font / motion / hero / progress 6 维,localStorage 持久,reduced-motion 媒体查询联动 |
| 10 | **CLAUDE.md notes (md)** | ch.04 #ch-context | 点击注解 | 3 | 10 个 `.annot` 标记字段,点击在右侧显示 h+p 解释 — 但都是 zh 硬编码(L197-208) |
| 11 | **6-surface 卡片 (surf)** | ch.01 #ch01-install | 点击切换 | 4 | 6 卡片 + detail panel,localStorage `cc.surf.last` 记忆 |
| (+) | **rail (导航)** | global aside | 滚动同步 | 3 | 见 L3.13 |
| (+) | **search (grep)** | hero | 模糊匹配 | 3 | 见 L3.13 |

### 问题
1. **假终端的"自由模式"缺失** — Phase A benchmark Top 1 actionable 已点出。命令集预设 + `__natural` 兜底是引导式互动,**没有让用户输入任意 shell-like 命令并解析的"开放编辑"模式**(Scrimba scrim 的天花板)
2. **没有 in-page 真实代码 capstone** — DLAI Jupyter notebook 模式缺失,所有互动止步于"参数化输入",最终用户在 Bloom Apply/Create 层仍需切回真终端
3. **md notes 互动只读** — 字段写死,不能让用户编辑或新增
4. **wf 的 6 个 trace + 自定义反馈是 zh 硬编码**(L238-251)— 切 EN 时反馈仍中文,中断学习节奏

### 改进建议
- **P0**: 假终端加 "自由模式" toggle — 高级用户可输入任意命令,前端 mock 一个轻量 shell parser(借鉴 Scrimba 的开放性,保留默认引导)
- **P1**: 每章末加 "Mini Capstone" 链接 — 提供可下载半成品 repo / messy notebook,引导用户切到本地 CC/Codex 真跑(借鉴 DLAI)
- **P1**: 把 WF_TRACES / NOTES / SURFACES who 字段 / DT_TREES 的 why 字段全部 i18n 化(L3.16 一并处理)

---

## L3.15 进度可视化 + 持久化

**分数: 4 / 5**

### 证据
- **双 key 模型** (JS L218-261, 注释明确 ISSUE #006):
  - `cc.read.<chapter-id>`: 单点权威源(rail / mark-read 用)
  - `term-done` JSON 总账:legacy 兼容 + first-run migration 兜底
  - 双写 + 优先读单点,fallback 读 legacy
- **9 章 mark-read 按钮**(每章末 `<button class="mark-read-btn" data-mark-read="<id>">`),点击 toggle 状态 + 同步 TOC 重渲染
- **rail 显示进度计数** N/9
- **TOC 行 done 状态**(`row.dataset.done` + CSS 钩子)
- **cross-tab 同步** (`window.addEventListener('storage', syncRead)` L1240) — 切 tab/窗口实时刷新
- **自定义事件** `cc:read-changed` (L248) 解耦 UI 同步
- **localStorage 多 key 持久化**: cc.lang / cc.level / cc.rail.collapsed / cc.surf.last / cc.tweak.* / term-done / cc.read.\* — 全套用户偏好都持久

### 问题
1. **hero / onbd 不显示"上次到哪里"** — 用户回访只能看 rail N/9 数字,**没有 "↳ 继续 ch.05" 这类显式恢复链接**(DLAI "My Learning" 模式的低成本变体)
2. **TOC 没有顺序进度条**(只有每行 done dot)— 缺一个 9 段 segmented bar 让用户一眼看完成度
3. **rail 默认 desktop-only 显示**,移动端用户的进度可视化空缺
4. **mark-read 状态切换的 micro-feedback 弱**(只 toggle textContent + class),没有 optimistic checkmark 动画

### 改进建议
- **P0**: hero 顶部加一个 progress card "你已读 N/9 · ↳ 继续到 ch.NN"(用 cc.read.\* 计算最近 false→true→max(num) 锚点)— 5 行代码搞定,UX 大幅提升
- **P1**: TOC 上方加 9-segment progress bar 同步 done 状态
- **P2**: mobile 加底部 sticky mini-progress(N/9 + 当前章 → 下一章 dots)替代 rail

---

## L3.16 多语言一致

**分数: 2 / 5** ← 严重回归

### 证据
- **STR 字典**: v2-terminal.js L7-106,共 **91 个 zh + en key**(awk count)
- **HTML data-i18n 引用**: **140 个 unique key**(grep -oE 排重)
- **Diff: 50 keys 在 HTML 引用但 STR 字典缺失**(comm -23 验证)
- 缺失样例:
  ```
  ch01-h-5min · ch01-h-adv · ch01-h-mid · ch01-h-pick
  ch01-p1 · ch01-p2 · ch01-side-1 · ch01-side-1v · …
  ch02-h-adv · ch02-h-mid · ch02-h-mode-pick · ch02-h-six-cmds
  ch03-h-adv · ch03-h-mid · ch03-h-pb4
  ch04-h-adv · ch04-h-beg · ch04-h-mid
  ch05-h-adv · ch05-h-beg · ch05-h-mid
  ch06-h-adv · ch06-h-beg · ch06-h-mid
  ch07-h-adv · ch07-h-mid · …
  ```
  → 切 EN 时这些 key 走 `applyLang` 短路(STR[k] 不存在)→ 显示 HTML 内嵌的 zh 原文(全部章节 H3 + side-bar 都是中文)
- **JS 内 hard-coded zh 字符串**(extras.js L173 行,全是组件数据):
  - `CHEATS` 19 命令的 `d` 字段(L120-150)— 全 zh,无 en
  - `NOTES` 10 个 CLAUDE.md 注解 h+p(L197-208)— 全 zh
  - `WF_TRACES` 6 种顺序 trace(L238-251)— 全 zh(含 HTML)
  - `SURFACES[].who` 字段(L645-670)— 全 zh
  - `DT_TREES.*.decide()` 返回的 `why` 字段(L789-846)— 全 zh
  - `PB4_RULES[].label/placeholder/hint` 中文(L364-389)
  - `pb4` `paintScore` 的 hints 文案 "<b>满分。</b>这就是给 AI 同事的'工单'…"(L435-438)硬编码 zh
- **HTML 体内大量长段中文**(grep `<p>` zh: 126 行 · `<li>` zh: 13 行 · `<h*>` zh 无 i18n: 22 行)— 主要是 ch.01-09 章节正文 + 中级/进阶层段落
- **Phase 8 R8 已修过的"STR 字典 +26 keys"** 仅覆盖一半 deferred — 注释 L70 自承认 "Phase 7 polish 单独 1-2 轮处理 留 35 缺 key 的剩余 30 个 tag/lead/p" 状态延续到 R9

### 问题
1. **EN 用户实际看到 ~70-80% 中文残留** — 所有 lvl=intermediate/advanced 内容、所有交互组件提示文案、所有章节 H3 + side、所有 9 个 mark-read 按钮文字 "○ 标记已读"(虽然 JS L296-300 切 EN 时会更新,初次渲染是中文)
2. **JS data structure 全部 zh-only** — 即使 STR 字典补齐,组件渲染层仍漏
3. **EN 切换无 STR fallback warning** — debug 困难
4. **lang+level 没有联动** — EN 用户会同时看到 Beginner level 默认中文标签 "小白"

### 改进建议
- **P0**: 补齐 50 个 missing STR key(预计工作量 1-2 工时,主要章节 H3 + side label + 章节 p1/p2 段落)
- **P0**: 把 CHEATS / NOTES / WF_TRACES / SURFACES / DT_TREES 的所有 user-facing 字段重构为 `{zh, en}` 结构,渲染时按 lang 选(预计 2-3 工时)
- **P1**: lang 切换后扫描 untranslated DOM(查 `[data-i18n]` 但 textContent 仍含 CJK 字符的元素)— 控制台 warn,build-time check
- **P1**: lvl 控件文案双语("Beginner / Intermediate / Advanced" vs "小白/中级/进阶")

---

## L3.17 a11y / mobile / perf 量化

**Lighthouse 实测**: chrome-devtools-mcp 工具初次调用就返回 "The selected page has been closed" 错误,推断为前序 agent (Phase B audit-cog 或 audit-content) 的 chrome session 已关闭,本 thread 无法重启 (`new_page` / `list_pages` / `navigate_page` / `lighthouse_audit` 全失败)。

按任务说明 fallback 静态源码评估,基于 Phase 8 R8 baseline (a11y 97 / CLS 0 / SEO 100 / BP 96) 检查关键 lighthouse-related signals 是否回归。

### 实测 Lighthouse(失败)
| 类目 | desktop | mobile | Phase 8 baseline | 回归? |
|---|---|---|---|---|
| Performance | (chrome session dead) | — | 37 deferred | 未测 |
| Accessibility | (chrome session dead) | — | 97 | 静态源未见回归 |
| Best Practices | (chrome session dead) | — | 96 | 未测 |
| SEO | (chrome session dead) | — | 100 | 静态源未见回归 |
| CLS | (chrome session dead) | — | 0.0000 | 静态源仍有 3 个 min-height guard,未回归 |

### 静态源码核(基于 Phase 8 R8 baseline 检查回归点)
- **a11y**:
  - `aria-label` / `aria-pressed` / `aria-hidden` / `role=` 共 16 处(grep)— Phase 5.4 NP1-5 加的 `aria-pressed` 与 lang/lvl/cheat-tab 同步逻辑保留
  - `:focus-visible` 全局 ring(L194)+ Codex amber 变体 + box-shadow 强化(L200-212)— Phase 8 NP0-3 修复保留
  - `--ink-3` WCAG AA 修复(`#9aa691` / `#6b6552`)L21+L40 — Phase 8 修复保留
  - `<h1>` 1 + `<h2>` 多 + `<h3>/<h4>` 共 79 个 heading,跳级风险存在但 Phase 8 R8 已 97 分认证
  - **新风险**: 22 个 `<h*>` 无 data-i18n 标注且含 zh 文本(grep)— EN 切换时 a11y screen reader 仍读中文,影响国际用户
  - `aria-label="搜索手册内容"` (L1178) 未 i18n,EN 模式 SR 读到中文
  - SVG icon 都加了 `aria-hidden="true"`(L1173)
- **CLS**:
  - 3 个 min-height guard 保留:`.hero-demo{min-height:340px}` / `.hero-grid{min-height:480px}` / `.onbd-grid{min-height:200px}` (L95-97)— 防 hero/onbd 动态注入抖动
  - 字体 preconnect + display=swap(L11-12)— 字体闪烁可控
- **Mobile**:
  - viewport meta 正常(L6)
  - 3 个 mobile media query: `<560px` cmpr3 / `<480px` tweakr / `<720px` winbar 控件简化(L75-92)
  - Phase 8 NP2-5/6/7 修复保留
- **SEO**:
  - meta description 122 char zh(L7)— EN 用户 SEO 不友好,无 alt-locale meta
  - `<title>` 双语混合 "cc-tutorial(1) — Claude Code & Codex manual"(L5)— 中性
  - **没有 `/llms.txt` / `/llms-full.txt`** — Phase A Anthropic benchmark Top 2 actionable 未实施
  - **没有 `<link rel="alternate" hreflang="en">`** — Google 不会区分 zh/en 索引
- **Best Practices**:
  - 无 console error 静态推断(JS 单文件 IIFE 包裹,window.STR 不污染全局)
  - localStorage 用 try/catch 包裹(防 Safari private mode 失败)
  - **fetch `/api/grade-prompt` & `/api/calc-cost`** 在静态站可能 404 → BP 扣分风险(static page 调 API 无 backend)

### 推断分数
基于源码无显著回归,Phase 8 baseline 假设保留:**a11y ~95-97 / SEO 95(扣 hreflang 缺) / BP 92-96(扣可能 API 404) / CLS 0**。  
但 **EN 模式下 a11y 实际下滑** — SR 读到大量未翻译中文内容,实测可能比 zh 模式低 3-5 分。

### 改进建议
- **P1**: 加 `<link rel="alternate" hreflang="en" href="?lang=en">` + `<link rel="alternate" hreflang="zh" href="?lang=zh">`
- **P1**: 把 22 个 zh-hard-coded heading + aria-label 加 data-i18n / 双语
- **P2**: 失败 fetch 加 try/catch + offline-friendly fallback,避免 BP 扣分
- **P2**: 实施 `/llms.txt` 索引(Phase A Anthropic actionable)

---

## 综合

| L3 子维 | 分 | 备注 |
|---|---|---|
| L3.12 入口分流 | 4/5 | 3 层并联齐全,缺 hero 上的 surface 提级 |
| L3.13 导航+搜索+路径感知 | 3/5 | rail+search+TOC 完整,缺 breadcrumb + 正文索引 |
| L3.14 互动深度 | 4/5 | 11 组件多样性强,缺自由模式 + 真工件 capstone |
| L3.15 进度可视化+持久化 | 4/5 | 双 key 模型扎实,缺"继续上次"提示 |
| L3.16 多语言一致 | 2/5 | **50 STR key 缺失 + 5 个组件数据 zh-only,严重回归** |
| L3.17 a11y/mobile/perf | (不可量化) | Lighthouse 跑不了,静态推断无回归;**EN 模式 a11y 实际下滑** |
| **总分** | **17/25**(L3.17 因失测算 PHASE 8 baseline 等价 4/5 → 21/30) | |

---

## Top 5 体验层 actionable

1. **[P0 · 4 工时] L3.16 i18n 大补丁** — 补 50 个 missing STR key + 重构 5 个组件 (CHEATS/NOTES/WF_TRACES/SURFACES/DT_TREES) 为 `{zh,en}`,EN 用户体验从 "70% 中文残留" 拉到 "<10% 残留";同时连带提升 L3.17 EN-mode a11y。**这是本次 R9 体验层最大单点 ROI**
2. **[P0 · 1 工时] L3.15 hero progress card** — hero 顶部加 "已读 N/9 · ↳ 继续 ch.NN" 卡片,localStorage `cc.read.*` 计算,5 行 JS。回访 UX 大幅提升
3. **[P0 · 3 工时] L3.13 sticky breadcrumb** — winbar 下加一行 IntersectionObserver 同步的 ch.NN > 当前 H3 路径条,深入进阶层用户路径感救命
4. **[P1 · 6 工时] L3.14 假终端自由模式** — Scrimba 灵感的 "open mode" toggle,前端 mock 简易 shell parser,允许任意命令输入,保留默认引导。借鉴 Phase A benchmark Top 1 actionable
5. **[P1 · 2 工时] L3.12 hero surface-tab** — 把 ch.01 的 surf-grid 6 卡片 cloneNode 一份提到 hero/onbd-grid 上方,3-30s 入口分流压到 3-5s

---

## 与 Phase A benchmark 对照

### 我们 vs DLAI/Scrimba 互动深度差距
- **我们 L3.14 = 4/5**,Scrimba = 5/5,DLAI = 4/5
- **gap 1**: Scrimba scrim "暂停即编辑讲师 IDE" 的开放编辑性 — 我们假终端是封闭式预设命令集,虽然 11 组件多样性远超 Scrimba 单 IDE,但每个都是 narrowly-scoped。**我们的护城河是组件多样性,他们的是单一开放性。两条路线**。
- **gap 2**: DLAI Jupyter notebook 真工件下载 + 真跑 — 我们止步于 in-browser 模拟,没有 "boot to local CC/Codex" 桥梁
- **gap 3**: DLAI "My Learning" 跨设备进度同步(我们 cross-tab 已有 storage event 但无后端账号)— 短期不必追

### 我们 vs Anthropic 官方 surface-based 入口差距
- **我们 L3.12 = 4/5**,Anthropic = 4/5(同分但路径不同)
- Anthropic: overview 顶部 6-tab Tabs 组件,3-30s 内按 surface 分流 → 安装命令
- 我们: surf-grid 6 卡片 **藏在 ch.01 章节内**,首屏不可见;3-step onboarding 首屏可见但只引导 3 个章节,不直接安装
- **gap**: hero 上没有 surface 卡片,新手必须先点 "60 秒开始" → 滚到 onbd → 跳到 ch.08 决策树 → 再滚回 ch.01 才看到 surface 卡 — 路径 4-5 跳跃,Anthropic 1 跳

### 我们独占优势(应坚持)
1. **3 档难度档 × 双轨** — Anthropic / DLAI / Scrimba / 菜鸟教程 都没有显式难度档(菜鸟教程 sidebar 隐式,但无 toggle)
2. **11 互动组件多样性** — 三家 benchmark 单家最多 2-3 类(DLAI 视频+notebook;Scrimba scrim;菜鸟纯静态)
3. **a11y/CLS 量化数据** — Phase 8 R8 跑分明确 97/0,benchmark 三家无人公开

---

## 研究过程

- **Read**: v2-terminal.html (head 1-300 + sections 1100-1340 关键区) · v2-terminal.js (full 465 行) · v2-extras.js (sections 115-330 cheat/notes/wf · 359-720 pb4/calc/surf · 783-1245 dt/sxn/path-aware/hero/rail) · benchmark-anthropic.md · benchmark-interactive.md
- **Grep ≤10**:
  1. data-i18n key 数(140 unique vs STR 91 defined → 50 missing)
  2. data-i18n="rail-ttl" 是否定义(否)
  3. 难度/双轨标注数(96 处)
  4. mark-read 按钮(9 个)
  5. heading 总数(79)+ 无 i18n 标注的 heading 含 zh 数(22)
  6. extras.js 硬编码 zh 行数(173)+ component 字典(CHEATS/NOTES/WF_TRACES/SURFACES/DT_TREES 全 zh-only)
  7. min-height guard 数(3 处保留 — Phase 8 CLS fix 未回归)
  8. aria-* attributes(16 处)
  9. surf-grid / cmpr3 / pb4 / calc / dt / wf 组件初始化函数确认存在
  10. 统计 STR keys vs HTML data-i18n diff
- **Bash ≤10**: 用 `wc -l` / `grep -c` 量化,`comm -23` 算 i18n key 缺口
- **chrome-devtools-mcp**: lighthouse_audit / list_pages / new_page / navigate_page **全部失败**("The selected page has been closed"),推断为前序 Phase B agent chrome session 关闭后无法 recover。预算 0/5(失败)。按任务说明 fallback 静态源码评估
- **关键发现**:
  1. **L3.16 严重回归**: 50 个 STR key 缺失 + 5 个组件数据 zh-only — Phase 8 R8 注释自承 "留 Phase 7 polish 处理" 状态延续到 R9
  2. **L3.13 缺 breadcrumb**: 用户深入进阶层无路径感
  3. **L3.15 缺 "继续上次"**: hero 不显示用户上次到哪里,只看 rail N/9
  4. **L3.17 不可量化**: chrome-devtools session 死亡,静态推断 baseline 未回归但 EN-mode a11y 实际下滑
- **未做**:
  - mobile lighthouse 单独跑分
  - chrome-devtools take_screenshot 截图(session 死)
  - 验证 search 是否真的不索引正文(只读 JS 逻辑确认 chapter title/sub/tags 4 字段)
- **预算用量**: ToolSearch 1/N · chrome-devtools 0/5(全失败)· Read 6/20 · Grep 10/10 · Bash 计 ~8 次
