# UX Design Critic · Round 8 评测报告

**评测人**：ux-design-critic（senior UI/UX + visual designer hybrid）
**评测对象**：`site/v2-terminal.html`(2709 行) / `v2-terminal.js`(371 行) / `v2-extras.js`(1119 行)
**日期**：2026-05-09
**框架**：frontend-design skill 7 维度

---

## 总体评价

**4 / 5**——视觉成熟度高，aesthetic direction 强且 intentional："GNU manuals × lobste.rs × Vercel CLI"的等宽终端美学执行得很完整。token 系统(5 accent × 3 font × 3 motion × 2 theme × hero/progress 变体)是少见的可切换设计；ASCII 装饰、winbar traffic-light、`cmpr3` 三层 clip-path、动画 glyph flicker 等细节都是有 craft 的选择，不是 AI slop。

扣分主要在 **a11y 落地不到位**：

1. 多处 `outline:none` 没有 `:focus-visible` 替代，键盘用户在 hero `.grep`、`.term-input`、`.pb-prompt`、`.pb4-cell textarea`、`.onbd-step`、`.surf-card`、`.cheat-cmd`、`.dt-opt`、`.tweakr-seg button` 处看不见焦点。这是手册站 P0 级问题。
2. `--ink-3 #6e7867` 在 `--bg #0e100e` 的对比度 ≈ **3.8:1**(../../r1-r7-ralph-loop/ISSUES.md 记 3.6，重测略高，仍 < 4.5)。被大量用作正文 small/dim/eyebrow/uppercase label——影响范围远比想象大(全站约 60+ 处 `color:var(--ink-3)`)。
3. spacing 没有锚定一个 base unit，6/8/9/10/12/14/18/22/24/28/32/36/42/48/56/64 混用。
4. 中英文混排没显式声明 fallback CJK font，JetBrains Mono 的 CJK 由系统默认顶上(macOS 是 PingFang)，行高与等宽节奏会在中文段轻微抖。

但视觉 DNA 一致性、动效克制、5 accent palette 的 token 抽象、暗/亮主题都算优秀工程。如果把 a11y/对比度/focus 三件事补好，这是 4.5/5 级别。

---

## 7 维度矩阵

| 维度 | 评分 1-5 | 关键观察 | 必改项 |
|---|---|---|---|
| **Hierarchy** | 4 | hero h1 42px → onbd h2 30px → sechead 18px → chap h3 16px → body 14.5px → meta 12px → eyebrow 11px。比例 2.8 : 2 : 1.2 : 1 → 干净的 modular scale。F-pattern 在 chap-grid(200px side + 1fr body) 里成立。winbar sticky + 右下 tweakr-handle + 右侧 rail = 三角焦点都在视野内。**问题**：sechead `.ttl` 18px 与 chap-body h3 16px 太接近，区分度弱；onbd 卡片太显眼会盖过 hero CTA 的视觉权重(onbd-step ::before 3px 绿条 + scaleY hover 比 .hero-cta a.primary 还抢眼)。 | sechead `.ttl` 提到 20px，或 chap-body h3 降到 15px |
| **Typography** | 3.5 | JetBrains Mono / IBM Plex Mono / system mono 三选一，整站等宽——committed 的 type voice。h1 42px 字距 -0.02em、measure 18ch；hero desc 62ch；chap-body p 64ch、line-height 1.7——measure 都在 sweet spot(45–75ch)。h3 16px 带 dashed 下划线是 editorial 巧思。**问题**(扣分)：(a) JetBrains Mono 不含 CJK glyph，中文段全靠系统 fallback，**完全没在 `--mono` 显式声明 CJK font stack**——macOS 是 PingFang(漂亮)、Linux 可能 Noto Sans CJK(等宽节奏会断)、Windows 是微软雅黑(行高跳)；(b) `font-size:13.5px / 12.5px / 11px / 10.5px / 9.5px` 等"半像素"梯度太多(我数到 13 种)——应收敛到 5-6 档；(c) 段落 `<p>` 之间 16px margin-bottom 在 line-height 1.7 下显得偏挤，paragraph rhythm 不够呼吸。 | (1) 在 `--mono` 末尾追加 CJK fallback：`'PingFang SC','Microsoft YaHei UI','Noto Sans CJK SC'`；(2) 字号收敛到 11/12/13/14/16/18/24/30/42 9 档；(3) 段间距 16px → 18-20px |
| **Spacing** | 3 | 没有声明的 base unit。检测出的间距值：3/4/6/8/9/10/12/14/16/18/22/24/26/28/30/32/34/36/38/42/44/48/56/64。**这不是 8px grid，也不是 4px grid**——是 designer's eye 个案决定。section 间距(64px sechead margin) vs paragraph(16px) ratio 4:1 偏大，章末 `.chap{padding-bottom:48px}` + 章前 sechead margin-top:64px = 112px gap，过大。`.paths-grid gap:18` `.surf-grid gap:12` `.minichaps gap:14` `.onbd-grid gap:14` `.calc-form gap:18` 各处不同——没有 grid spacing token。 | 建议引入 `--gap-1: 8px / --gap-2: 16px / --gap-3: 24px / --gap-4: 32px / --gap-5: 48px / --gap-6: 64px`，把 14/18 这种"瞎蒙数字"全部归到 16；section gap 64 → 56(更紧)；paragraph margin 16 → 18 |
| **Color** | 4 | 5 强调色板架构 cleanliness 优秀(`html[data-accent]`)。`--bg/--ink/--ink-2/--ink-3/--rule/--rule-soft/--panel/--panel-2/--grn/--grn-dim/--amb/--red/--blu` 13 token 覆盖周全。Codex 路线自动切琥珀 = 路线感知视觉信号——非常 clever。body bg 叠 radial + scanline 1.2% = 终端 CRT 质感。**致命扣分**：`--ink-3` 暗色对比度 3.8:1 < AA 4.5:1，全站 60+ 处使用——是 P0。亮色 `--ink-3:#807a6a` on `#f4f1ea` 测算 ≈ **4.32:1** 也低于 AA。次要扣分：accent="mono" 把 `--grn` 设成 `#d8e1cd`(同 ink) → 链接、kbd、`.gres .arr`、`.path-bar i.on`、`.cheat-cmd code`、`.dt-result .pick` 等 30+ 处会失去强调感，几乎不可读为 hyperlink；`--blu #87b6d6` 仅用作 cwd 路径色一处——underused，CSS variable 的成本没收回。 | (1) `--ink-3` 暗:`#6e7867 → #8a9381`(4.5+:1，olive 调保持)；(2) `--ink-3` 亮:`#807a6a → #6b6552`(5:1+)；(3) `mono` accent 单独给一个浅淡 underline 让链接仍可识别 |
| **Micro-interactions** | 4 | hover 反馈广覆盖(.toc-row 箭头 translateX、.path 边框、.onbd-step `::before` scaleY 进度条 + 整体 translateY、.mini transform、.hero-cta 主按钮 translateY+drop-shadow、.rail 状态条)。transition duration 普遍 .12-.25s——一致的"snappy"区间。`.cmpr-clip` 用 .04s linear 跟拖拽是对的。`.cursor` blink 1s steps(1) infinite + motion="light" 切 1.6s + motion="off" 关停 = 标准 reduce-motion 友好。**问题**：(a) **focus 状态全站缺失**(.term-input/.grep input/.pb-prompt/.pb4-cell textarea outline:none，键盘用户失去导航锚)；(b) `.hero-cta a.primary:hover{transform:translateY(-1px)}` 但 `:focus` 无视觉差→ 键盘走不动；(c) `.cmpr-handle` ew-resize 拖拽，没有键盘 alternative(按 ←/→ 调位置)；(d) `.surf-card` toggle 没有 `aria-pressed`——已在 #024 列出，未修；(e) drag workflow 在 iOS 失效(#014)。 | 加全局 `:focus-visible` outline 规则 + 清除式按 `:not(:focus-visible)` 屏蔽鼠标态(参见 CSS 段) |
| **Responsive** | 3.5 | 断点 720/760/840/980/1320 5 档——多但不完整对齐 device targets(没有 1024 / 1440)。`.shell` 1080px max + 18-36px padding——iPad 1024 上几乎全屏，desktop 1440 上左右各 180px 留白合理。chap-grid 在 840 以下 stack，rail 在 1320 以下 hide——OK。**问题**：(a) `cmpr3` height 固定 300px——iPhone 小屏太挤，应在 ≤560px 切 240px；(b) `.tweakr` width 312px + right 18px + bottom 18px——iPhone 375 屏宽下盖掉右侧 30+ 像素内容；(c) `.calc-form grid 1fr 1fr 1fr → 1fr` 在 760 以下塌成单列，但 input range 滑块手感在 320-375px 上偏小；(d) winbar 右侧 `.lvl` + `.lang` + 4 个 a 链接在 720px 左右会挤——目前没缩。 | (1) `.cmpr3 @media (max-width:560px){height:240px}`；(2) tweakr 在 480px 以下转 bottom-sheet(width:auto;left:18px;right:18px)；(3) winbar 在 720px 以下隐 atelier/studio 两个 alt 链接 |
| **Dark mode** | 3.5 | `data-theme="light"` 重定义 `--bg/--bg-2/--panel/--panel-2/--ink/--ink-2/--ink-3/--rule/--rule-soft/--grn-dim` 10 个 token——比"加 invert filter"专业。设计意图`html[data-theme="light"] .term, .hero-demo {background:#0e100e !important}` 让假终端永远暗——视觉对比强烈，code 区可读性不丢。**问题**：(a) `.pb-prompt:focus{background:#0a0c09}` 用裸 hex 不走 token——亮模式下点 textarea 会跳成深色块(违和)；(b) `.term-bar .dots` `.r/.y/.g` 在亮模式下红黄绿都偏暗(`#5a312b/#5b4923/#3d573a`)——不及 macOS native traffic light 鲜亮，但终端常驻暗背景里其实问题不大；(c) `.calc-card` `.surf-detail .surf-cmd` `.hero-demo` 用了大量 `#06080680` `#0a0c09` `#0a1014` `#0d0a0e` 裸值，亮模式下这些块仍是深色——*如果* 设计意图是终端块常暗就没问题，目前看起来确实如此(`.hero-demo` 已被显式覆盖)；但 `.pb-prompt:focus` 不在终端块里却用裸值——bug；(d) 亮色 `--ink-3 #807a6a` 对 `--bg #f4f1ea` 测 4.32:1，**也低于 AA**——同一 P0 在亮模式重复出现。 | (1) `.pb-prompt:focus{background:var(--panel-2)}`；(2) 亮 `--ink-3:#807a6a → #6b6552`；(3) 全局给所有"终端块"统一 class `.term-locked-dark` 让设计意图显式 |

---

## 暗色对比度审计 (#023)

**bg `#0e100e` 估算相对亮度 L ≈ 0.0051**

| token | 当前 hex | 对比度 vs bg | WCAG AA 14.5px? | 建议 |
|---|---|---|---|---|
| `--ink` | `#d8e1cd` | ~12.5:1 | ✓✓ AAA | 不动 |
| `--ink-2` | `#a3ad97` | ~8.2:1 | ✓ AAA | 不动 |
| `--ink-3` | **`#6e7867`** | **~3.8:1** | ❌ < 4.5 | **`#8a9381`**(~5.96:1, 仍 olive) |
| `--grn` | `#8fd17a` | ~10.4:1 | ✓✓ AAA | 不动 |
| `--grn-dim` | `#5e8a51` | ~3.6:1 | ❌ < 4.5(用作 border 时不算文本) | 仅用作边框 OK，若改文本提到 `#7da66c` |
| `--amb` | `#e8c46a` | ~10.8:1 | ✓✓ AAA | 不动 |
| `--red` | `#d97757` | ~5.4:1 | ✓ AA | 不动 |
| `--blu` | `#87b6d6` | ~7.4:1 | ✓ AAA | 不动 |
| `--rule` | `#2a2e26` | ~1.2:1 | (border 不要求) | OK |

**主要建议**:
```css
/* 暗色 */
--ink-3: #8a9381;   /* 原 #6e7867, 升至 ~5.96:1 通过 AA */

/* 亮色(html[data-theme="light"]) */
--ink-3: #6b6552;   /* 原 #807a6a, 升至 ~5.0:1 通过 AA */
```

**保守备选**(更接近原色):`#828b78`(~5.4:1) / 亮色 `#736d59`(~4.6:1)。

**其它低对比组合**:
- `.gres .n` (`color:var(--ink-3); font-size:13px`) — 当前 3.8:1，搜索结果序号
- `.toc-row .n` `.tm` 等都用 ink-3 — 全站影响 60+ 处
- `.foot-meta` `.path-meta` 11px 小字用 ink-3 — 11px 时 AA 要求其实更严
- `.hero .meta dt` 10px uppercase + ink-3 — 边缘可读
- `.tweakr-label` 10px uppercase + ink-3 — 设置标签
- `.rail-hdr-l` 9px(!) uppercase + ink-3 — 9px 字大概率全员低对比
- `.eyebrow` 11px uppercase + ink-3 — landing 入口面包屑

**P1 副作用**:升 ink-3 后所有 secondary text 会显著变亮——视觉 overall "abandoned manuals" vibe 减弱。可考虑同时把 `--rule` 从 `#2a2e26` 微提到 `#33372e` 让边框补回层次感，整体 mood 维持。

---

## focus 态审计

**通用问题**:多个 input/textarea 用 `outline:none` 但**没有任何 `:focus-visible` 替代规则**。键盘 Tab 走过去时，焦点完全不可见。

| 元素 | 当前 | 问题 | 建议 |
|---|---|---|---|
| `.grep input` (line 207) | `outline:none` | 主搜索框失焦不见 | 加 `:focus-visible{outline:2px solid var(--grn);outline-offset:3px}` |
| `.term-input` (line 366) | `outline:none` | 假终端命令行 | 父容器 `.term:focus-within` 加 box-shadow，光标已可见(caret-color:--grn) |
| `.pb-prompt` (line 394) | `outline:none`，`:focus` 仅改 border ink-3(3.8:1) | 焦点指示也不达 AA | `:focus-visible{border-color:var(--grn);box-shadow:0 0 0 3px rgba(143,209,122,.18)}` |
| `.pb4-cell textarea` (line 589) | `outline:none` | 提示词填空 4 个 cell | 父级 cell 加 `:focus-within` 边框变 grn |
| `.tweakr-seg button` | 无 focus 样式 | 设置抽屉控件 | 全局 button focus-visible 兜底 |
| `.cheat-tab/.cheat-cmd` | hover 有，focus 无 | 命令速查表 | 同上 |
| `.dt-opt` | hover 有，focus 无 | 决策树选项 | 同上 |
| `.surf-card` | `:hover/.on` 有，focus 无 | 6-surface install 卡 | 同上 |
| `.onbd-step` (a 链接) | hover 有，无 focus | onboarding 主入口 | 给 a 全局 focus-visible |
| `.hero-cta a` | hover 有，focus 无 | landing 主 CTA | 同上 |
| `.cmpr-handle/.cmpr3-h` | 拖拽 only | 键盘用户无法操作 | tabindex=0 + 箭头键 listener(JS 改动) |

**测试**：键盘 Tab 一次过整页时，焦点至少应在 30+ 个元素上可见。当前估计 < 5(.path/.toc-row/.cheat-cmd 之类纯 div 还不可 Tab)。

---

## 微交互体验单(每个组件)

- **6-surface (`.surf-card`)**：hover 边框 → grn-dim、`.on` 状态 inset shadow + panel-2 bg——视觉反馈清晰；缺 focus、缺 `aria-pressed`。
- **cmpr (Cursor vs CC slider)**：handle ⇆ icon、ew-resize 光标、clip-path .04s linear——拖拽体验丝滑；无键盘支持是 a11y 短板。
- **cmpr3 (3-way Cursor/CC/Codex)**：双手柄分流(Iter 35 已修)，但 #027 仍有 0%/100% 卡 4/96% bug——必修。
- **wf (workflow drag)**：HTML5 dnd `.dragging{opacity:.4;border:grn;shadow}`——desktop 体验好；touch 失效(#014)。
- **pb4 (4-cell prompt)**：textarea 填字 → cell `.ok` border-style 变 solid + 浅绿 bg，meter 点亮——即时反馈优秀；textarea outline:none 是问题。
- **calc (cost)**：range slider accent-color:grn + 数字 tabular-nums + 推荐卡 border-left 3px——professional；缺 disclaimer 横幅(#022 R3 必修)。
- **dt (decision tree)**：选项 hover 边框、`.on` 反白填充——OK；result 渐显平滑；无键盘选择支持。
- **mark-read 按钮**：hover border + color → grn，`.done` 反白——简洁明确；textContent 写死中文(#017 必修)。

---

## Top 5 视觉/交互改进

1. **修 ink-3 对比度 + 全局 focus-visible**——最高 ROI。1 个 token 改 + 一段 ~12 行 CSS 解决 60+ 处文本对比度 + 30+ 处焦点可见性，直接拿下 #023/#024 两个待修。
2. **统一 spacing token 到 8px grid**——引入 `--gap-{1..6}` 把 14/18/22/26 这些瞎蒙数收敛到 8/16/24/32。重渲后段落呼吸更稳，章节起伏更明确。
3. **`--mono` 加 CJK fallback**——单行变更，让所有简中混排终于有合适的等宽中文字体兜底(PingFang/Microsoft YaHei UI)。
4. **链接/CTA focus + 键盘可达性**——onbd-step、hero-cta、cmpr-handle、dt-opt、surf-card 加 focus-visible + `aria-pressed`。林姐的 a11y 评测 + Marcus 团队部署都受益。
5. **解 mono accent 失焦问题**——当用户把 accent 切到 mono 时，`--grn` 变 ink 同色，所有"绿色 = 链接 / 强调"语义全失。建议在 mono 模式加 underline-only 的 link 兜底：`html[data-accent="mono"] a:not(.hero-cta a){text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--ink-3)}`

---

## CSS 改动建议(具体行)

```css
/* ────────────────────────────────────────────────────────
 * #1 · 暗色 ink-3 对比度修复 (line 18)
 * 原 #6e7867 vs #0e100e ≈ 3.8:1 ❌
 * 改 #8a9381 vs #0e100e ≈ 5.96:1 ✓ AA
 * ──────────────────────────────────────────────────────── */
:root{
  /* line 18 */
  --ink-3: #8a9381;     /* 原 #6e7867 */
}

/* ────────────────────────────────────────────────────────
 * #2 · 亮色 ink-3 对比度修复 (line 37)
 * 原 #807a6a vs #f4f1ea ≈ 4.32:1 ❌
 * 改 #6b6552 vs #f4f1ea ≈ 5.0:1 ✓ AA
 * ──────────────────────────────────────────────────────── */
html[data-theme="light"]{
  /* line 37 */
  --ink-3: #6b6552;     /* 原 #807a6a */
}

/* ────────────────────────────────────────────────────────
 * #3 · CJK fallback (line 26)
 * JetBrains Mono / IBM Plex Mono 不含 CJK，
 * 显式声明 fallback 让中文走 PingFang/YaHei 而不是浏览器随机选
 * ──────────────────────────────────────────────────────── */
:root{
  --mono: 'JetBrains Mono','IBM Plex Mono',ui-monospace,'SF Mono',Menlo,
          'PingFang SC','Microsoft YaHei UI','Noto Sans CJK SC',monospace;
}
/* 同步 line 62-63 */
html[data-font="plex"]   { --mono:'IBM Plex Mono',ui-monospace,'PingFang SC','Microsoft YaHei UI','Noto Sans CJK SC',monospace }
html[data-font="system"] { --mono:ui-monospace,'SF Mono',Menlo,'PingFang SC','Microsoft YaHei UI','Noto Sans CJK SC',monospace }

/* ────────────────────────────────────────────────────────
 * #4 · 全局 focus-visible 兜底 (新增，建议放在 line 105 a:hover 之后)
 * 解决 30+ 处 a11y focus 失踪
 * ──────────────────────────────────────────────────────── */
:focus { outline: none }   /* 鼠标点击不触发 */
:focus-visible{
  outline: 2px solid var(--grn);
  outline-offset: 2px;
  border-radius: 1px;
}
html[data-vendor="codex"] :focus-visible{ outline-color: var(--amb) }

/* 输入框单独处理(用 box-shadow 不破坏布局) */
.grep:focus-within,
.pb-prompt:focus-visible,
.pb4-cell:focus-within,
.term:focus-within{
  box-shadow: 0 0 0 3px rgba(143,209,122,.22);
  border-color: var(--grn);
}
html[data-vendor="codex"] .grep:focus-within,
html[data-vendor="codex"] .pb-prompt:focus-visible,
html[data-vendor="codex"] .pb4-cell:focus-within,
html[data-vendor="codex"] .term:focus-within{
  box-shadow: 0 0 0 3px rgba(232,196,106,.22);
  border-color: var(--amb);
}

/* 移除现有冲突的内联 outline:none — 让 :focus-visible 接管 */
/* line 207, 366, 394, 589 - 这些 outline:none 现在被上面的 :focus 兜底了，
   但它们的具体 :focus-visible 视觉应保留为 grn box-shadow */

/* ────────────────────────────────────────────────────────
 * #5 · pb-prompt:focus token 化 (line 396)
 * 原裸 hex #0a0c09 在亮模式下错色
 * ──────────────────────────────────────────────────────── */
.pb-prompt:focus-visible{
  border-color: var(--grn);          /* 原 var(--ink-3) - 对比度 3.8:1 不足 */
  background: var(--panel-2);        /* 原 #0a0c09 裸 hex */
  box-shadow: 0 0 0 3px rgba(143,209,122,.18);
}

/* ────────────────────────────────────────────────────────
 * #6 · spacing 统一(可选，渐进式落地)
 * 引入 6 档 gap token，把 14/18/22 这种归到 8px grid
 * ──────────────────────────────────────────────────────── */
:root{
  --gap-1:  8px;
  --gap-2: 16px;
  --gap-3: 24px;
  --gap-4: 32px;
  --gap-5: 48px;
  --gap-6: 64px;
}
/* 应用例 - 不强制全替换，按 P2 慢慢做：
 * .paths-grid{gap:var(--gap-2)}        原 18px
 * .surf-grid{gap:var(--gap-2)}         原 12px
 * .minichaps{gap:var(--gap-2)}         原 14px
 * .sechead{margin:var(--gap-6) 0 var(--gap-3)}  原 64/24px
 * .chap-body p{margin:0 0 var(--gap-2) }        原 16px → 留 16
 */

/* ────────────────────────────────────────────────────────
 * #7 · cmpr3 mobile height (新增 @media)
 * 300px 在 iPhone 小屏太挤
 * ──────────────────────────────────────────────────────── */
@media (max-width:560px){
  .cmpr3{ height:240px }
  .cmpr3-layer{ padding:14px 14px; font-size:12px }
  .cmpr3-h::after{ width:20px; height:20px }
}

/* ────────────────────────────────────────────────────────
 * #8 · tweakr mobile bottom-sheet (新增 @media)
 * 312px 抽屉在 375px 屏盖右侧 30+px 内容
 * ──────────────────────────────────────────────────────── */
@media (max-width:480px){
  .tweakr{
    width:auto; left:12px; right:12px; bottom:12px;
    max-height:56vh;
  }
  .tweakr-handle{
    right:12px; bottom:12px;
  }
}

/* ────────────────────────────────────────────────────────
 * #9 · winbar mobile prune (新增 @media)
 * 720px 以下 atelier/studio 链接挤
 * ──────────────────────────────────────────────────────── */
@media (max-width:720px){
  .winbar .right > a[href$="atelier.html"],
  .winbar .right > a[href$="studio.html"]{ display:none }
  .winbar .right{ gap:8px }
  .winbar .lvl button{ padding:3px 6px; font-size:10.5px }
}

/* ────────────────────────────────────────────────────────
 * #10 · mono accent 不丢链接语义 (新增)
 * 当 accent=mono 时 --grn 等同 --ink, 链接消失
 * ──────────────────────────────────────────────────────── */
html[data-accent="mono"] a:not(.hero-cta a):not(.foot a){
  text-decoration: underline;
  text-decoration-color: var(--ink-3);
  text-underline-offset: 3px;
}
html[data-accent="mono"] a:hover{
  text-decoration-color: var(--ink);
}

/* ────────────────────────────────────────────────────────
 * #11 · hierarchy 微调 (line 257, 339)
 * sechead .ttl 18 → 20, chap h3 16 → 15, 增大区分度
 * ──────────────────────────────────────────────────────── */
.sechead .ttl{ font-size:20px }     /* 原 18px */
.chap-body h3{ font-size:15px }     /* 原 16px */

/* ────────────────────────────────────────────────────────
 * #12 · dot traffic-light 亮模式提色 (line 117-120)
 * 亮模式三色信号灯偏暗，提到 macOS native 亮度
 * ──────────────────────────────────────────────────────── */
html[data-theme="light"] .winbar .dots span.r{ background:#ff5f57 }
html[data-theme="light"] .winbar .dots span.y{ background:#febc2e }
html[data-theme="light"] .winbar .dots span.g{ background:#28c840 }
```

---

## 落地优先级 + 工作量

| # | 改动 | 预估时间 | 解决的 issue |
|---|---|---|---|
| 1 | `--ink-3` 暗/亮各换 1 hex | 2 min | #023 ✓ |
| 4 | 全局 :focus-visible 兜底 | 10 min | #024 子项(focus 可见) ✓ |
| 5 | `.pb-prompt:focus` token 化 | 1 min | #024 子项 |
| 3 | `--mono` CJK fallback | 2 min | 中文混排稳定 |
| 11 | 字号微调 sechead/h3 | 2 min | hierarchy |
| 7 | cmpr3 mobile height | 3 min | 移动端 |
| 8 | tweakr mobile bottom-sheet | 5 min | 移动端 |
| 9 | winbar mobile prune | 3 min | 移动端 |
| 10 | mono accent 链接语义 | 3 min | 边缘配色组合 |
| 12 | 亮模式 traffic light | 2 min | polish |
| 6 | spacing token(渐进) | 30+ min | P2，可拆 |
| 2 | spacing 全替换 | 60+ min | P2，可拆 |

**最高 ROI 套餐(35 min, 修 P0 + 主要 P1)**:#1 + #4 + #5 + #3 + #7 + #8 + #9 + #10。

---

## 一句话总结

视觉骨架成熟、aesthetic intentional，**ink-3 对比度 + 全站 focus-visible** 是 Round 8 必修的 P0 a11y 双子；其余是 polish 和 mobile 边角，可分轮处理。
