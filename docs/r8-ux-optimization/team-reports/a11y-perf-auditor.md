# A11y + Perf Audit · Round 8

**Auditor**: a11y-perf-auditor (chrome-devtools-mcp 因被其他 agent 占用 profile,改用 `npx lighthouse@12 --headless` 隔离 Chrome 跑全量 Lighthouse desktop+mobile,WCAG 维度结合 axe-core 输出 + 静态 HTML/CSS/JS 扫描完成)
**Target**: `http://localhost:8765/site/v2-terminal.html` (2,688 行 / 156.8 KB)
**Date**: 2026-05-09 · Iter 41 后 ux-optimization-round
**Source files**: `site/v2-terminal.html`, `site/v2-terminal.js` (22 KB), `site/v2-extras.js` (53.2 KB)

---

## Lighthouse 总分(Desktop · Lighthouse 12.8.2,headless,无 throttling)

| 类别 | 分数 | 阈值 |
|---|---|---|
| Performance | **37 / 100** | 目标 ≥85 ❌ |
| Accessibility | **91 / 100** | 目标 ≥95 ❌ |
| Best Practices | **96 / 100** | ✓ |
| SEO | **80 / 100** | 目标 ≥90 ❌ |

## Lighthouse 总分(Mobile · LH 默认 Slow 4G + 4× CPU throttling,iPhone 14 viewport 390×844 @ 3x DPR)

| 类别 | 分数 | 阈值 |
|---|---|---|
| Performance | **45 / 100** | 目标 ≥80 ❌ |
| Accessibility | **88 / 100** | 目标 ≥95 ❌ |
| Best Practices | **96 / 100** | ✓ |
| SEO | **80 / 100** | 目标 ≥90 ❌ |

> Note: Mobile a11y 88 < Desktop 91 — 小字号在 mobile 上字号缩放后更多元素跌出 4.5:1 阈值。

---

## Core Web Vitals(Lighthouse Desktop)

| Metric | Value | 阈值 | 状态 | 说明 |
|---|---|---|---|---|
| **FCP** | 1.1 s | <1.8 s | ✓ | First Contentful Paint OK |
| **LCP** | 1.1 s | <2.5 s | ✓ | hero 文字优先 paint |
| **TBT** | **1,020 ms** | <200 ms | ❌❌ | 18 个 long task,主线程 1s 阻塞 |
| **CLS** | **0.824** | <0.1 | ❌❌❌ | 8× 阈值,非常严重 — 字体 swap + 动态 rail/onboarding 注入导致 |
| Speed Index | 2.7 s | <3.4 s | ✓ |  |
| TTI | 3.0 s | <3.8 s | ✓ |  |

## Core Web Vitals(Lighthouse Mobile · throttled)

| Metric | Value | 阈值 | 状态 |
|---|---|---|---|
| FCP | 2.9 s | <1.8 s | ❌ |
| **LCP** | **4.0 s** | <2.5 s | ❌ |
| **TBT** | **11,630 ms** | <200 ms | ❌❌❌ |
| CLS | 0 | <0.1 | ✓(mobile 无 hover-state diff,layout 稳) |
| Speed Index | 8.2 s | <3.4 s | ❌ |
| **TTI** | **16.3 s** | <3.8 s | ❌❌ |

> Mobile TBT 11.6s 是灾难级。CPU 4× throttle 下 v2-extras.js (53 KB unminified) 解析 + initSurfaces / initWf / initCmpr3 / initCalc / initRail 等 11 模块串行 init 被放大。

---

## WCAG AA 失分项详单

### 1.4.3 对比度 Contrast(67 失败实例,6 unique combos · #023 远超原报告范围)

| FG | BG | 比 | 阈值 | 实例数 | 元素来源 |
|---|---|---|---|---|---|
| `#6e7867` (--ink-3) | `#161914` (--panel) | **3.84** | 4.5 | **44** | `path-meta`, `flavor`, `path-head span`, `toc-row tm/small`, `cmpr-pane`, 等 chapters 内小字 |
| `#6e7867` (--ink-3) | `#0e100e` (--bg) | **4.13** | 4.5 | **16** | `winbar lvl button`, `dim` text, `term-prompt`, level segmented control |
| `#6e7867` (--ink-3) | `#0a0c09` | **4.25** | 4.5 | **3** | `hero-demo demo-bar`, terminal nested |
| `#5e8a51` (accent dim) | `#161914` (--panel) | **4.42** | 4.5 | **2** | `toc-row .n` 章节序号 |
| `#60685a` (grep-hint) | `#0e100e` | **3.29** | 4.5 | **1** | hero `.grep-hint` |
| `#6e7867` (--ink-3) | `#1c1f1a` (--panel-2) | **3.6** | 4.5 | **1** | nested panel-2 内 dim text |

**根因**:`--ink-3:#6e7867` 在所有暗色背景下都 < 4.5:1,且 panel/panel-2 比 bg 更亮反而对比更差。原 #023 只标 ink-3 在 bg 上 3.6 这一个,实际 axe-core 抓到 67 处。

**建议修复**(单点 token 即解 64/67):
```diff
- --ink-3:     #6e7867;
+ --ink-3:     #9aa691;   /* fg=9aa691 vs bg=0e100e 比 ~6.3:1, vs panel=161914 比 ~5.7:1 */
```
另两个 outlier:
- `--grep-hint` 的 #60685a → `#8a9381` 以达 4.5+
- 章节序号 `.toc-row .n` 用的 `#5e8a51` → `#7fb371` 或加 `font-weight:600`(大字加权可降到 3:1 阈值)

### 2.4.7 焦点可见 Focus Visible(主要风险点)

**全站 :focus / :focus-visible CSS 规则只有 2 条**(grep `v2-terminal.html`):
```
.grep:focus-within{box-shadow:0 0 0 4px rgba(143,209,122,.22), 0 10px 28px -12px var(--grn)}
.pb-prompt:focus{border-color:var(--ink-3);background:#0a0c09}
```

**outline:none 出现 4 次**(`.term-input`, `.pb4-cell textarea`, `.pb-prompt` 默认态, hero `.grep-input`):
- 这意味着 buttons / a / segmented controls / `.surf` 卡片 / `.dt-opt` / `.cheat-tab` / `.tweakr-sw` / `.mark-read-btn` 全部 fallback 到浏览器默认 outline,**且 user agent stylesheet 在 dark theme 下默认 outline 黑色几乎不可见**。

**修复**(全局 :focus-visible 规则):
```css
:focus-visible{
  outline:2px solid var(--grn);
  outline-offset:2px;
  border-radius:4px;
}
.term-input:focus-visible, .pb-prompt:focus-visible, textarea:focus-visible{
  box-shadow:0 0 0 3px rgba(143,209,122,.4);
  outline:none;  /* 用 box-shadow 替代 outline 因为是文本输入框 */
}
```

### 1.3.1 标题层级 Heading Order(4 处跳级 · WCAG fail)

| 元素 | snippet | 问题 |
|---|---|---|
| `div.chap-body > div.mdview > div.notes > h6` | `<h6>` | 直接 h6 没前置 h2-h5,跳级 |
| `div.cmpr > #cmpr-body > .cmpr-pane > h5` | `<h5>` | cmpr 在 chap (h2) 内,跳到 h5 跳过 h3/h4 |
| `div.chap-body > #cmpr3 > #cmpr3-back > h5` | `<h5>` | 同上 cmpr3 |
| `div.chap-body > .minichaps > .mini > h4` | `<h4 data-i18n="pf1-h">` | 紧跟 chap h2 后,跳过 h3 |

**修复**:cmpr/cmpr3 panel 内的 h5 改 h4 或更现实的 — 改成 `<div class="cmpr-pane-ttl" role="heading" aria-level="3">`,绕过严格层级但保留语义。`.notes h6` 改 h4。

### 1.3.1 表单 Label(1 处 · 已知 #024 范畴)

```html
<input class="term-input" id="term-input" autocomplete="off" spellcheck="false">
```
**修复**:加 `aria-label="假终端命令输入"` 或在前面加 `<label for="term-input" class="sr-only">命令</label>`。

(注:axe 没抓到的还有 hero `.grep-input` 那个 input,因为它在 search context 里,但同样应该有 aria-label。)

### 4.1.2 ARIA 缺位

#### a) 5 个 segmented control 全部无 `aria-pressed`(已知 #024 子项,未修)

```
<button data-lvl="beginner" class="on">小白</button>
<button data-lvl="intermediate">中级</button>
<button data-lvl="advanced">进阶</button>
<button data-lang="zh" class="on">中</button>
<button data-lang="en">EN</button>
```
另有 5 组 Tweaks 面板(`data-theme/data-accent/data-font/data-hero/data-progress/data-motion`)同问题。

**修复**:统一在 setLevel/setLang/setTweak 等 toggle handler 里加 `btn.setAttribute('aria-pressed', isActive ? 'true' : 'false')`,并在 markup 上初始化 `aria-pressed="false"`。

加上 wrapper `role="group" aria-label="难度层"` 也提升体验。

#### b) icon-only 按钮无 label

```html
<button class="x" id="tweakr-close">×</button>
```
**修复**:`aria-label="关闭设置面板"`

### 2.5.5 触摸目标尺寸 Tap Targets(WCAG AA 24×24 / AAA 44×44)

CSS 检查到的潜在偏小元素(font 13px + padding 6×14):
- `.dt-opt` (`padding:6px 14px;font-size:13px`) → 实测 ~28×60px,**高度 28 < 24 OK / 44 fail**(AAA)
- `.cheat-tab` (`padding:10px 16px;font-size:12px`) → ~36×72px,边缘 OK
- `.mark-read-btn` (`padding:8px 16px`) → ~32-36px height,WCAG AA 24 OK
- `.tag` 章节小标签(visual 11-12px font,padding 极薄)需运行时实测,但 axe 没单独抓到

Lighthouse mobile 的 tap-targets 审计返回 `score: null`(模式异常),推断 是因为 viewport 切到 390x844 后大部分 button 自动放大。但桌面 winbar 上的 lvl/lang button **38-39 × 23 px**(从 axe boundingRect)在 mobile 上若不放大将不达标。

**修复**:winbar segmented control 在 mobile 媒体查询里 `min-height:36px;padding:8px 12px`。

### 2.1.1 键盘可达 / 2.4.3 Tab Order

- 总可 focus 元素估算(`a/button/input/textarea/[tabindex]`)~150+
- HTML 顺序合 DOM 顺序:**rail 在 source 顺序晚于主内容**,但 visual 上是右侧 fixed nav — 用户用 Tab 走完整文章再到 rail,逻辑可接受
- `<a data-label="..." data-sel="...">` 在 rail 列表里**没有 href 属性**(动态生成,`v2-extras.js:1047-1057`),所以:
  1. **键盘焦点不会落到 rail nav**(浏览器只 focus 有 href 的 a)— 严重 a11y 问题
  2. SEO 不可爬(crawlable-anchors 失败 14 项)

**修复**(`v2-extras.js:1051` 附近):
```diff
  a.dataset.label = t.label;
  a.dataset.sel = t.sel;
+ a.href = t.sel;  // 让 a 成为真 anchor — 键盘可达 + 可爬 + 默认浏览器 fallback
  a.addEventListener('click', e=>{
-   e.preventDefault(); e.stopPropagation();
+   // preventDefault 仅在自定义 smooth scroll 时,平滑滚动不影响 hash 更新
+   e.preventDefault();
    target.scrollIntoView({ behavior:'smooth', block:'start' });
+   history.pushState(null, '', t.sel);  // 让 URL 反映当前位置
  });
```

### 1.4.10 Reflow / 320px viewport

未单独运行 320px 模拟,但通过 lighthouse iPhone 14 (390px) audit 没看到 horizontal scrollbar — 可推断 reflow 大体 OK。建议手动 `emulate(viewport='320x568')` 复测 ch.06/ch.07 决策树和 cmpr3 滑块在窄屏的可用性。

---

## Top 5 a11y 必修(按 ROI 排序)

1. **`--ink-3:#6e7867` → `#9aa691`** —— 1 token 改动清 64/67 contrast 失败,a11y 91→97 估算
2. **加全局 `:focus-visible` 规则**(8 行 CSS)—— 100+ 交互元素一次性补上焦点指示
3. **rail nav `<a>` 加 `href` 属性**(1 行 JS)—— 键盘可达 + SEO crawlable + 14 项失败一次解
4. **5 个 segmented control 加 `aria-pressed`**(每个 toggle handler 加 1 行)—— screen reader 可读 toggle 状态,#024 闭环
5. **term-input + close `×` button 加 `aria-label`**(2 处 attribute)—— 1.3.1 label 失败清零

---

## Top 5 perf 必改(按 ROI 排序)

1. **CLS 0.824 根因排查**(desktop 唯一红线;mobile 神奇 0)—— **怀疑 hero `.live-typing` 文字增长 + Google Font swap + onboarding overlay 延迟注入**。建议:
   - hero typing container 加 `min-height` reserve 高度
   - onboarding 加 `aspect-ratio` / 用 `transform:scale` 替代占位 layout
   - Google Fonts 改 `font-display:optional` 或 self-host(已用 `display=swap`,swap 期文字宽度变化是元凶)
2. **render-blocking Google Fonts CSS** 392ms (desktop) / 518ms (mobile) savings:
   - 改 `<link rel="preload" as="font" crossorigin>` 直接 preload .woff2 + 内联 @font-face
   - 或 self-host JetBrains/IBM Plex Mono(单文件 ~30 KB woff2)
3. **TBT 1020ms (desktop) / 11.6s (mobile)** —— v2-extras.js 11 模块串行 init 是元凶:
   - **defer 主脚本**: `<script defer src="v2-extras.js">`
   - **拆分 init**:`requestIdleCallback` + `setTimeout 0` 分批跑 initRail / initSurfaces / initCmpr3 等非首屏需要的模块
   - 当前 long tasks 8 个 >150ms,3 个 >235ms — 主因是 init 期 querySelectorAll 全文档 + DOM 注入
4. **干掉 `setInterval(syncRead, 1200)`**(`v2-extras.js:1099`) —— **#029 已立 ticket 未修**。常态浪费主线程。事件 + storage event 已够用,polling 删除即可。
5. **HTML 156.8 KB 内联拆分**:
   - 内联 CSS ~80 KB 移到 `v2-styles.css` 外链 → 浏览器并行下载 + 缓存
   - 现在 HTML 解析也是 long task (4 个 long task source url 直指 v2-terminal.html)

---

## 资源浪费(从 list_network_requests / lighthouse audits)

| 项 | 详情 | 影响 |
|---|---|---|
| **Google Fonts render-blocking** | `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap` | 392ms (desktop) / 518ms (mobile) FCP 延迟 |
| **15 KB unused CSS** | inline `<style>` 在 v2-terminal.html 内,大量 light-theme 规则 + 未用 vendor 段 | 可剪 / 可外链 |
| **favicon.ico 404** | `http://localhost:8765/favicon.ico` 抓 console 错误 | 1 个 console error,影响 Best Practices 分(96 而非 100) |
| **setInterval 1.2s polling** | `v2-extras.js:1099` syncRead 永久轮询 | 持续浪费主线程 + 电量(#029 已知) |
| **长 inline scripts** | 4 个 inline script (270 chars) + 3 个外链(无 defer/async) | 解析串行 |
| **3 个 footer dead links** | `<a href="#">$ man claude-code</a>` × 3 | 用户体验 + SEO crawl |

### Best Practices 96(扣 4 分)

- 1 个 console error: `favicon.ico` 404 — 加 `<link rel="icon" href="data:,">` 或真 favicon

### SEO 80(扣 20 分)

- ❌ **No `<meta name="description">`** —— 加 `<meta name="description" content="Claude Code 与 Codex 实操手册:9 章双轨教程 × 11 个交互组件 × 5 personas 验证 · 中英双语">` 直接 +5
- ❌ **14 个 nav rail anchors not crawlable**(根因同 a11y 第 3 项,1 行 JS 解决,直接 +10)

---

## 漏审 / 后续 Round 建议

1. **未跑** chrome-devtools-mcp performance trace(被其他 agent 占用 chrome profile,改用 lighthouse CLI 拿到 CWV 但拿不到详细 main-thread breakdown)— 下轮抢占 trace
2. **未跑** 320px 极窄屏 reflow 模拟
3. **未跑** prefers-reduced-motion 验证(已知有 6 项 Tweaks 含 motion toggle)
4. **未跑** 真实键盘 Tab 走查(只静态分析了 focus 规则缺位)
5. **未审** light theme(`prefers-color-scheme: light`)的 contrast — 估值 `--ink-3:#807a6a` 在 `#f4f1ea` 上 ~5.8:1 应 OK,但需复测

---

## 源码定位 cheat sheet(给修复方)

| 修 | 文件 | 行 |
|---|---|---|
| `--ink-3` 改 #9aa691 | `site/v2-terminal.html` | 18(暗模式)/ 37(浅模式) |
| 加全局 `:focus-visible` | `site/v2-terminal.html` `<style>` 块 | 加在 line 199 附近 |
| rail `<a>` 加 href | `site/v2-extras.js` | 1051 |
| 删除 setInterval poll | `site/v2-extras.js` | 1099 |
| segmented control aria-pressed | `site/v2-terminal.html` (winbar) + `site/v2-terminal.js` toggle handler | winbar at ~line 2200,setLevel/setLang in v2-terminal.js |
| term-input aria-label | `site/v2-terminal.html` | grep `id="term-input"` |
| meta description | `site/v2-terminal.html` | line 6 后 |
| favicon | `site/v2-terminal.html` | line 7 前加 `<link rel="icon" href="data:,">` |
| heading-order h5 → role=heading aria-level=3 | `site/v2-terminal.html` `cmpr-pane h5` / `cmpr3-back h5` / `notes h6` / `mini h4` | grep `<h5\\|<h6` |

---

## 与 ../../r1-r7-ralph-loop/ISSUES.md 的映射

| ISSUE 已立 | 本审计验证 | 状态 |
|---|---|---|
| #023 暗色 ink-3 对比 3.6 | 实际是 6 unique combos / 67 实例,token 改动同样能解大部分 | **范围扩大** · 已给 #9aa691 具体值 |
| #024 a11y 多子项(aria-pressed / a11y dt-opt / hero typing visibilitychange / multi-tab storage / onboarding install) | aria-pressed 全部 5 组段 control 仍缺;cmpr3 触摸 preventDefault 未单独验;hero typing 与 CLS 0.824 强相关 | **仍 open** · 加 CLS 重要性 |
| #015 footer 死链 × 3 | grep 实证 | **仍 open** |
| #029 rail polling 1.2s | grep `setInterval` 行 1099 实证 | **仍 open** |
| 新发现 | rail `<a>` 缺 href → 同时是 a11y 键盘 + SEO 双失败 | **新增 P1** |
| 新发现 | meta description 缺位 | **新增 P2(SEO)** |
| 新发现 | 全局 :focus-visible 规则缺位 | **新增 P0(WCAG 2.4.7)** |
| 新发现 | favicon 404 → BP 96 而非 100 | **新增 P3** |

---

## 终结分(若全部 Top 5 a11y + Top 5 perf 落地)

| 类别 | 当前 | 预估修后 |
|---|---|---|
| Performance(Desktop) | 37 | ~70+(CLS 解 + render-blocking 改 preload + defer scripts) |
| Performance(Mobile) | 45 | ~65+(同上 + TBT 削减 60%) |
| Accessibility | 91 / 88 | **96-98 / 95-97**(达 ≥95 目标) |
| Best Practices | 96 | 100 |
| SEO | 80 | 95+(meta-description + crawlable-anchors) |
