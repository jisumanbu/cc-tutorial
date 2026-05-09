# Critique 1 · Engineer

**审议对象**: ../OPTIMIZATION_PROPOSAL_v1.md
**critic**: 工程 lens 反方(staff 工程师 / tech-lead 视角)
**时间**: 2026-05-09
**判定**: v1 不通过——存在 1 个致命并发设计错误 + 多处工作量低估 + 1 处事实漏改 + a11y/i18n 副作用未评估。**11 个 substantive issues** 见下。

---

## Substantive Issues

### Issue E1.1 · Day 1 并发计划自相矛盾(致命)
**位置**: v1 第 121-128 行 "Day 1 (P0,~7 工时,顺序)"
**问题**: v1 说 `A1→A5 串行 || B1 || C1→C2 || D1 (reduced-motion)` 四路并发,但 **Group A 和 Group D 都改同一文件 `site/v2-terminal.html`**——A1-A5/A6-A12 修 markup(行 1384/2097/2474/1500-2756),D1 reduced-motion 写 `@media(prefers-reduced-motion:reduce){...}` 进 `<style>` 块。
**证据**:
- `site/v2-terminal.html` 第 13 行 `<style>` 起、第 1089 行 `</style>` 结(`grep -n "<style>" /Users/jliu/Projects/cc-tutorial/site/v2-terminal.html` 返回 13 行;1089 行结)
- v1 Group 表第 27 行明确写 "**D · CSS 视觉**:`v2-terminal.html <style>`"
- v1 第 27 行已经写 "C 后 D(D 改 style 块在 HTML 内,需等 A 完)" 自相矛盾——又在第 128 行说 `|| D1` 与 A 并发
- Phase 8 R8 baseline 6-Group 结构 v1 第 20 行声明继承,但 R8 实际是 Group A 与 Group D 不同文件(`v2-extras.js / v2-terminal.html`),v1 没区别开
**严重度**: **P0**(直接破坏并发计划,Phase 5 last-mile fixer 会因合并冲突反复回滚)
**建议**:
1. v1 Day 1 改为 `A1-A5 串行 → A 完成后 D1 || (B1 || C1→C2 一直可并发)`
2. 或把 D1(全局 `@media` 1 行)作为 A5 同 commit 的"附加 markup",不开新 Group
3. 重画 Group D 章节,**显式说"D Group 本质是 v2-terminal.html 内 CSS 块,与 A 互斥不能并发"**

---

### Issue E1.2 · A1 漏修 v2-terminal.js 的 fictional `claude-code v2.4.0`(事实漏)
**位置**: v1 行 37 "A1. `v2-terminal.html:1384` 假终端 banner `claude-code v2.4.0` → `claude-code v2.1`"
**问题**: v1 只 grep 了 HTML 一处,但 `v2-terminal.js:373-374` `intro()` 函数也写 `claude-code v2.4.0`(双语两个分支都是)。修了 HTML 假终端 banner,但 `intro()` 是假终端**首次 paint** 时输出的 welcome 行,用户进 ch.02 第一眼就看到"v2.4.0"。**A1 修完仍残留 fictional version**,L2.7 时效分不会真到 +1.0。
**证据**:
```
site/v2-terminal.js:373:        ? '✻ welcome to claude-code v2.4.0  (faux session — read-only sandbox)'
site/v2-terminal.js:374:        : '✻ 欢迎来到 claude-code v2.4.0  （假会话 · 只读沙盒）' },
site/v2-terminal.html:1384:          <span style="margin-left:auto">claude-code v2.4.0 · sandbox</span>
```
audit-content.md 行 19 和 38 都标了 1384 但确实没扫 v2-terminal.js,v1 跟着漏。
**严重度**: **P0**(v1 自己定级 P0 必须修干净)
**建议**: A1 加子项 A1b — `v2-terminal.js:373-374` 同步改 `v2.1`,2 min 工作量;**实施前先 grep 全站 `claude-code v\d`**

---

### Issue E1.3 · B5 假终端"自由模式" 6h 严重低估(实际 ≥ 10h)
**位置**: v1 行 64,Group B B5 "假终端 free mode toggle + 简易 shell parser"
**问题**: v1 估 6h,但要做"输入解析放宽 + 正则匹配多个命令 + fuzzy 匹配 + 反馈未识别但记录"完整路径是:
- 词法分析(管道 `|` / 重定向 `>` / 引号 / 转义)2-3h
- 命令路由(已有 `T['/help']` 7 命令注册表,新加路径要兼容旧表)1h
- history 集成(已有 `MAX_HISTORY` + `lastPaintedLen` 增量 paint 协议——见 v2-terminal.js:381-432,自由模式如果输出多行 echo 必须沿用增量协议否则 paint glitch)1.5h
- 错误反馈 i18n(zh + en 各一套兜底文案)1h
- XSS / esc 边界(见下条 E1.6)1h
- a11y(键盘 tab 顺序、screen reader 友好、`role`/`aria-live` for 异步输出)1h
- 边界 case(空输入、超长输入、连续 Enter、回退到 `__natural` 兜底分支的协调)2h
- toggle 状态持久化(localStorage `cc.term.freemode` + cross-tab sync 与 cc.read.* 一致)0.5h
**证据**:
- v2-terminal.js:380-432 paint logic 增量协议 + history shift 时 `lastPaintedLen=-1` 强制 full re-render——任何新解析路径必须不破坏这个不变量
- v2-terminal.js:447-456 `run()` 路径 `text.startsWith('/')` 走 `T[c]` 表 + 否则走 `__natural` 兜底,自由模式必须替换 OR 包装这个 dispatcher
- audit-ux 行 79 已警告假终端是"NP1-2 painting 修过的脆弱组件"
**严重度**: **P1 → P1(降优先级)**(工作量翻倍后 ROI 重算)
**建议**: 
1. 把 B5 拆成 B5a "free mode toggle (UI 开关 + persist)" 1.5h + B5b "解析增强(只加管道和重定向 echo,不做完整 shell)" 4h + B5c "未识别 fuzzy 反馈" 1.5h **总计 7-10h**,移到 P2 stretch
2. 或干脆**裁掉 B5**,改为 P2 "扩 7 命令到 12-15 命令" — 同样满足 L3.14 互动深度,工作量 1.5h

---

### Issue E1.4 · B6 quiz 8h 严重低估(题目撰写最大头未估算)
**位置**: v1 行 65,B6 "9 章 × 2 题 = 18 题 quiz 引擎"
**问题**: v1 把 8h 摊给"引擎 + UI + localStorage",**忽略了题目撰写本身**。专业 quiz 题目(干扰项要合理、对应 Bloom 层级)行业标准 30 min/题:
- 题目撰写 18 题 × 30 min = 9h(纯 content,不含 UI)
- JS 评分引擎(支持 single-choice / multi-choice / true-false 3 题型)2h
- UI(展开 / 单选样式 / 提交反馈 / 错题解析)2h
- localStorage `cc.quiz.<id>.score` + 与 mark-read 协调 1h
- i18n 双语 18 × 2 = 36 套文案 2h
- a11y(`role="radiogroup"` / `aria-describedby` 评分反馈 / 键盘可达)1.5h
- **真实总计 17-18h**(v1 估 8h 是 ~50% 缺口)
**证据**:
- v2-terminal.js:286-296 mark-read 是单状态 toggle,quiz 要"先答对再 mark-read"逻辑改造非平凡
- audit-pedagogy.md 第 19 行 L1.6 +1.5 是因 22 reflection 全是开放题,加 quiz 是核心护城河延伸——题目质量必须高
- v1 自己第 179 行已经识别"pb4 是 rule-based,quiz 走 rule-based 还是 grade-prompt.ts 后端"——这个决策本身要 1h discovery
**严重度**: **P1 → P0**(护城河项,见 Issue E1.11)+ **重估 17h 工作量**
**建议**:
1. v1 第 65 行工作量改 17h(细分见上)
2. 题目撰写另起 task `B6a content`,与 `B6b engine` 分流——可让 critique-pedagogist 单独审 B6a 题目质量
3. 后端走 fallback heuristic(同 pb4 模式),不依赖 grade-prompt.ts(避免 ANTHROPIC_API_KEY 强依赖)

---

### Issue E1.5 · C2 i18n 重构 2h 严重低估(实际 4-6h)
**位置**: v1 行 78,C2 "重构 5 个 JS 字典为 `{zh, en}`"
**问题**: v1 估 2h,但 audit-ux 标的 5 个 JS 字典(CHEATS / NOTES / WF_TRACES / SURFACES / DT_TREES)**每个组件 user-facing 字段 5-15 个**:
- SURFACES 已抽样:6 项 × 4 字段 (label/who/time/install) × 2 lang = 48 字符串(v2-extras.js:645-670)
- DT_TREES 3 棵决策树,每个分支文本 + why 解释 = ~30-50 字符串/树 × 3 = 100 字符串
- CHEATS / NOTES / WF_TRACES 各 ~30 字符串
- **5 组件 ≈ 200-300 字符串需翻译 + 渲染层(每个 init 函数加 `lang` 取 `s.label[lang]` 而非 `s.label`)**
- 翻译 + 重构 + 测试 ≥ 4-6h
**证据**:
- v2-extras.js:645-670 SURFACES 抽样确认 zh-only(install 字段是 `'⌘+Shift+X 搜 "Claude Code" 安装'` 这种长 string)
- v2-extras.js:677-679 `initSurf` 渲染:`SURFACES.map(s => ...${s.icon}...)` 直接吃顶层字符串,改 `{zh,en}` 后所有 `s.label` 要改 `s.label[lang]`,init 函数都要拿 lang
- audit-ux 行 50 标 "EN 用户看到 70-80% 中文残留" — 量级是 200+ 字符串
**严重度**: **P0**(v1 自己定级)+ **重估 4-6h**
**建议**:
1. v1 行 78 工作量 2h → 5h
2. C2 拆成 C2a "SURFACES + DT_TREES 数据双语化" 3h + C2b "CHEATS/NOTES/WF_TRACES 双语化" 2h
3. C2 完成后必须跑 `lang=en` smoke test 看每张卡都没残留中文 — 加进 verifier-final 17 子维 e2e

---

### Issue E1.6 · B5 自由模式 XSS 风险未评估
**位置**: v1 行 64,B5 "free mode 输入解析放宽"
**问题**: 现有假终端 esc() 在 `lineHtml` 函数(v2-terminal.js:380, 390-392)对所有 user 输入做 `&` 和 `<` 替换,**但只 esc 这两个字符**。Phase 8 R8 NP1-3 修过这个,自由模式如果引入 echo / 拼接 / 模板回显,任何路径绕过 `lineHtml` 走 `innerHTML`(v2-terminal.js 第 326/425 行 `tailWrap.innerHTML = tailHtml()` 已经有先例)就 XSS。v1 行 64 完全没提"esc 一致性 audit"。
**证据**:
- v2-terminal.js:380 `function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }` — 只 escape `&` 和 `<`,**不 escape `"`/`'`/`>`**(对 HTML attribute 上下文不安全)
- v2-terminal.js:390 `<span class="cmd">${esc(h.text)}</span>` 在 text content 上下文 OK,但 v2-terminal.js:402 `<button data-cmd="${s.replace(/"/g,'&quot;')}">` 是另一处 ad hoc escape
- 自由模式如果让用户 echo / 写入 history,新增的渲染路径必须沿用 esc
**严重度**: **P1**(v1 没列入 risk,加 P1 review item)
**建议**:
1. v1 B5 任务列表加前置 task "esc() 全面 audit + 加 `>` `"` `'` 三字符,统一到 escapeHtml"
2. 任何走 `pushHistory({kind:'out', text})` 的新路径都必须经过 lineHtml — 不允许直接 innerHTML 拼接

---

### Issue E1.7 · A12 hero surface picker 与 Phase 8 已修的"hero 同屏过载"冲突
**位置**: v1 行 48,A12 "hero `<aside>` cloneNode 6 卡(2h)"
**问题**: audit-pedagogy.md 第 70-72 行明确指出 "**Hero 同屏元素过多**(L.1124-1184):h1 + desc + 2 CTA + 4 metric tiles + 6-surface live demo + grep search + winbar = **接近 Mayer redundancy 警戒线**"。Phase 8 R8 优化时已经知道 hero 过载,v1 又在 hero 加 6-card surface picker(再加 6 个元素)= **直接放回审计警戒线之上**。这是逆向操作。
**证据**:
- audit-pedagogy.md:72 直引 "Mayer redundancy 警戒线"
- audit-pedagogy.md:55 "Hero 同屏元素 8-10,接近 Miller 7±2 上限"
- audit-pedagogy.md:74 "6 surface picker 每张卡 4 段文本 = 6×4=24 段同屏,对 mobile 是负担"
- v1 第 48 行只说"复用 surf-grid 6 卡片(cloneNode 一份,直跳 ch.01 anchor)"——没 mention hero 已经满载
**严重度**: **P1 → 改为 P2 或重设计**
**建议**:
1. **不要 cloneNode 6 卡**,改为 hero 加 1 行 horizontal pill list("Pick: CLI / VSCode / JetBrains / Desktop / Web / iOS")每个 pill 一句话 jump to ch.01 anchor — 视觉负担 6 元素 → 1 行 6 pill
2. 或在 `<html data-level="beginner">` 时不展示 surface picker,只在 intermediate/advanced 展示(小白不缺工具选择,中级才需要)
3. v1 必须更新 A12 描述并附 mobile mockup 证明同屏元素 ≤ 7

---

### Issue E1.8 · D1 reduced-motion 全局 reset 过激,会破坏功能性 transition
**位置**: v1 行 88,D1 "全局 `@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`"
**问题**: 这个 CSS 太激进:
- mark-read 按钮 `○` → `✓` 的 transition(audit-pedagogy 提到"反思闭环"是护城河)— 失去视觉反馈
- tweakr 面板的 swatches 选中状态切换(`.on` class transition)— 用户切 theme 看不到切换发生
- TOC 的 done dot 渐变(R8 修过的 visible affordance)— 失去 affordance
**前庭障碍用户需要的是**禁用 typer 重复扫描 / drag scroll 抖动 / handle 拖动惯性等**装饰性长 animation**,不是禁所有 transition(WCAG 2.3.3 原意是 vestibular trigger,即重复 / 闪烁 / 视差,小幅 transition 不是)。
**证据**:
- v2-extras.js:24-31 `applyTweaks()` 通过 `dataset.motion` 已经分级 `full / light / off`——D1 应该走"`prefers-reduced-motion: reduce` 时 force `motion=light`",而非全局 reset
- v2-extras.js:1070 `const motion = document.documentElement.dataset.motion || 'full';` HERO_LINES typer 已经 respect `motion=off`
- **既有 motion 协议已经存在,D1 应该 hook 进去而非粗暴 reset**
**严重度**: **P0 → P0(同优先级,但实施方案改)**
**建议**:
1. D1 改为 JS 路径:`window.matchMedia('(prefers-reduced-motion: reduce)').matches` 时强制 `dataset.motion='off'` + 给 `dataset.motion='off'` 加更激进的 CSS rule
2. 全局 `*` 禁 transition 只在 `dataset.motion='off'` 内生效,**不要在 `@media` 直接全选**
3. mark-read transition 是功能性,豁免 — 加 class `.fn-tx` 在 reset 内排除

---

### Issue E1.9 · Phase E 测试 gate 没规划 chrome-devtools-mcp fallback
**位置**: v1 行 141-144 "verification gate"
**问题**: v1 写 "spawn 1 verifier(轻量级)做 smoke test" + "verifier-final 17 子维 e2e" — 但 audit-ux.md:177 已实证 `chrome-devtools-mcp` 在并发场景**全部失败** ("The selected page has been closed",前序 agent chrome session 关闭后 lighthouse_audit / list_pages / new_page 全 fail)。memory `feedback_browser_tools.md` 记录"4+ persona 并发用 claude-in-chrome 会撞 chrome-extension cross-block,需 fallback"。
v1 Day 2-3 部署后 verifier 跑 lighthouse,Group B 5 项并发 + Group D 4 项并发 + Group E 3 项并发 = 12 个 fixer agent 同时刷,如果其中任何一个用 chrome-devtools-mcp 真机验证,全部 verifier-final 都会撞 page-closed。
**证据**:
- audit-ux.md:177 "chrome-devtools-mcp 工具初次调用就返回 page closed"
- audit-ux.md:288 "lighthouse_audit / list_pages / new_page 全部失败"
- persona-advanced.md:4 "Lighthouse 12 (CLI 隔离 Chrome,因 chrome-devtools-mcp 与并发 persona agent 撞 cross-block 立刻 fallback)"
- v1 全文未 mention `npx lighthouse@12` 隔离 Chrome 路径
**严重度**: **P0**
**建议**:
1. v1 第 142 行加注 "**verifier-final 必须用 `npx lighthouse@12 --headless` CLI 跑,不依赖 chrome-devtools-mcp**"(前序 R8 / R9 已两次踩坑)
2. fixer agent 之间禁止用浏览器 MCP 真测——只用静态源 + axe-core CLI
3. 验证 gate 文档化:每 Group 完成后 spawn verifier 用以下工具优先级 `lighthouse@12 CLI > axe-core CLI > pa11y CLI > 静态 grep`,**不允许 chrome-devtools-mcp**

---

### Issue E1.10 · A3 calc API 解锁中级档没验证 Vercel routing
**位置**: v1 行 39,A3 "`v2-terminal.html:2474` calc `data-level-only="advanced"` → `intermediate advanced`"
**问题**: A3 只是 attribute 改 1 行,但中级档**真正使用** calc 时会 `fetch('/api/calc-cost')`(persona-advanced.md:107 "v2-extras.js:513-655 异步调 /api/calc-cost"),api/calc-cost.ts 的 ToS-compliant breakeven 逻辑在 Vercel preview deploy 才能 routable。本地 fallback 路径 OK(persona-advanced.md:106 "第 605-606 行同步用本地 pickBest 立即渲染"),但**用户部署后真 fetch 链路是否能从中级档新解锁的入口稳定 200 OK 没人验证**。
**证据**:
- api/calc-cost.ts:1-16 "Vercel Function (Node.js / Fluid Compute)"
- audit-ux.md:214 "fetch /api/grade-prompt & /api/calc-cost 在静态站可能 404 → BP 扣分风险"
- v1 全文 0 处 mention "Vercel preview deploy"——但 v1 行 159 deferred 列表说"Vercel preview deploy 跑 lighthouse 看实际 LCP" 已 deferred
**严重度**: **P1**(部署侧 risk,不会破当前码)
**建议**:
1. A3 任务说明加注 "解锁后 fallback heuristic 路径仍 working,生产 /api/calc-cost 是 enhancement 非必须"
2. v1 加 task A3b "在 calc 卡片下加一行小字 disclaimer:'估算粗粒度,详细请用 docs.claude.com 校准',cover fallback 失败也不误导用户" — 实际 calc-cost.ts:2479-2482 已有 disclaimer,A3b = 0 工作量,只是文档化

---

### Issue E1.11 · v1 P0/P1 优先级与护城河逻辑矛盾
**位置**: v1 优先级树 — B6 quiz 划 P1
**问题**: ../17-criteria-matrix.md 第 19 行写 "**L1.6 检索+反思闭环 +1.5 行业领跑** **P0** (加 quiz 推到 4.5,守住护城河)"——matrix 自己定 P0,但 v1 行 65 把 B6 quiz 划到 P1。**护城河维持 ROI > 短板修补 ROI**(护城河丢了重建难,短板差几分不影响"行业标杆"宣称)。v1 优先级与 matrix 反向。
**证据**:
- ../17-criteria-matrix.md:19 "L1.6 ... **P0** (加 quiz 推到 4.5,守住护城河)"
- ../17-criteria-matrix.md:131 P1 段开头 "Bloom Create + Quiz" — matrix 内部已经矛盾(行 19 标 P0,行 131 又落到 P1)
- v1 行 65 "B6 ... 8h, **P1**"
- Phase 8 R8 经验:护城河项(L1.6 / L3.15)是 cc-tutorial 区别于 Anthropic / DLAI 的核心竞争力
**严重度**: **P0**(优先级编排错误)
**建议**:
1. v1 把 B6 quiz 从 P1 升 P0,17 工时(见 E1.4 重估)
2. 如果 P0 总 budget 紧,把 A12 hero surface picker(2h, P1, 见 E1.7 已经建议改 P2)+ B5 自由模式(6h, P1, 见 E1.3 建议改 P2)挤掉,腾 8h 给 B6 quiz 升级
3. v1 ExecSum 第 14 行明确说"L1.6 / L3.15 / L1.4 / L3.14 / L3.12 5 项领先所有标杆教程",护城河项要 P0 守住

---

## 整体结构 critique

### 1. Group 文件冲突 / 并发设计是否合理?
**不合理**(已展开 E1.1):Group A 和 Group D 锁同一文件 v2-terminal.html;v1 第 27 行自己说 "C 后 D" 但行 128 又说 "|| D1" 与 A 并发。**Phase 8 R8 baseline 是 6 Group 不同文件**(`v2-extras.js / v2-terminal.html / v2-terminal.js / api/calc-cost.ts / data.js / public/`),v1 继承 6 Group 名字但 D 实际位置是 v2-terminal.html 内 `<style>` 块——**这是分类错误**。建议:把 D 合并进 A 或显式标注 "D 与 A 串行"。

另外 B1 cmpr 键盘 nav 修 v2-extras.js:335-356 + 717-770,B5 自由模式可能也改 v2-extras.js term-bar(grep `term-bar` 0 hits — 实际 term-bar 不在 v2-extras.js)— 但 B5 改 v2-terminal.js paint logic,与 B1 不冲突。**B1 / B5 / B6 并发 OK**,但**A / D 并发禁用**。

### 2. Phase E 实施顺序中浏览器并发是否会重蹈 R8 ext-block?
**会**(已展开 E1.9)。R8 + R9 已两次实证 chrome-devtools-mcp 并发死亡,v1 第 142 行 "spawn 1 verifier(轻量级)" 没说工具栈。建议:**verifier 默认 `npx lighthouse@12 CLI` + axe-core CLI + pa11y CLI**,**不允许 chrome-devtools-mcp / claude-in-chrome 并发**。

### 3. 50 工时估算是否真实?
**严重低估,真实 75-90 工时**。重估表:

| 项 | v1 估 | 重估 | 缺口 |
|---|---|---|---|
| B5 自由模式 | 6h | 7-10h | +2-4h |
| B6 quiz(含题目撰写)| 8h | 17h | +9h |
| C2 i18n 5 组件重构 | 2h | 4-6h | +2-4h |
| A8 27 H3 + i18n 双语 | 2h | 3-4h(STR 双写)| +1-2h |
| D3 CLS desktop 修(font-display + min-height + 测试)| 2h | 4-6h | +2-4h |
| E1 capstone(repo 准备 + 半成品)| 3h | 4-5h | +1-2h |
| 漏估 verification gate(每 Group + final)| 0h | 4-6h | +4-6h |
| 漏估 chrome-fallback 工具切换(R8 实证 1-2h 摸索)| 0h | 1-2h | +1-2h |
| **小计缺口** | | | **+22-34h** |
| **真实总工时** | **50** | **72-84** | |

### 4. Phase 8 R8 baseline 不回归如何 enforce?
v1 第 142 行"立即 lighthouse 跑确认 a11y ≥95 / SEO ≥95 / CLS desktop < 0.1"——**但 baseline 数字是 R8 文档的 a11y 97 / mobile a11y 88, R9 实测 desktop a11y 92(-5)+ desktop CLS 0.81(R8 标 0)+ mobile perf 38(-7)** (../17-criteria-matrix.md:73-80)。v1 的 gate 阈值用了"R8 文档"还是"R9 实测"?如果用"R8 文档"会失败,如果用"R9 实测"等于把退步合法化。

**建议**:v1 加表格 "Phase E 入口 / 出口 baseline":
| 指标 | 入口实测(R9 起点) | 出口目标 | 来源 |
|---|---|---|---|
| desktop a11y | 92 | ≥ 95 | matrix:74 |
| desktop CLS | 0.809 | < 0.1 | matrix:78 |
| mobile perf | 38 | ≥ 50(回到 R8 45 + buffer)| matrix:80 |
| EN-mode i18n 残留 | ~70-80% 中文 | < 5% | audit-ux:50 |
**verifier-final 用这个表过 / 不过,而非 R8 文档数字**。

### 5. 测试 / verification gate 是否完整?
**不完整**:
- 没单独的 Group A markup grep 自检(每个 fictional version / model 名是否扫干净 — 见 E1.2)
- 没 EN-mode i18n smoke test(C1 / C2 完成后必须 lang=en 跑一遍看每张卡)
- 没 a11y CLI 工具明确(axe-core 还是 pa11y? D4 axe failures 怎么 enforce 0 hit?)
- 没 reduced-motion 真测(D1 写完后用 chrome devtools `Emulate CSS prefers-reduced-motion: reduce` 真测,但 v1 第 9 项 issue 说不让用 chrome-devtools — **冲突**)→ 建议:`prefers-reduced-motion` 真测可以用 lighthouse@12 CLI 的 `--screen-emulation` 或纯 axe-core "media-feature" 检查

---

## 5 大工程盲点(v1 完全没想到的)

1. **`claude-code v2.4.0` 在 v2-terminal.js:373-374 也存在,A1 漏修**(grep 全站再修,见 E1.2)
2. **D1 reduced-motion 全局 `*` reset 会破坏 mark-read affordance**(护城河组件失去视觉反馈,见 E1.8)
3. **B5 自由模式 esc() 一致性 audit 没列入,XSS risk**(见 E1.6)
4. **A12 hero surface picker 6 卡 cloneNode 与 Phase 8 已识别的 hero 过载冲突**(逆向操作,见 E1.7)
5. **chrome-devtools-mcp 并发死亡是 R8 + R9 已两次实证的 systemic risk,v1 verification gate 没规划 fallback**(见 E1.9)

## 推荐 v2 调整 (top 5)

| # | 调整 | 优先级 | 重估工作量 |
|---|---|---|---|
| 1 | Day 1 改 `A→D 串行,B/C 并发`(打破 A/D 同文件并发死锁) | P0 | 0h(只调度) |
| 2 | A1 加 A1b: `v2-terminal.js:373-374` 同步修 `v2.4.0` → `v2.1` + 全站 grep `claude-code v\d`(避免漏改) | P0 | +5 min |
| 3 | B6 quiz 升 P0 守护城河(L1.6),工作量 8h → 17h,题目撰写 B6a 与引擎 B6b 拆任务 | **P0** | 8h → 17h |
| 4 | D1 reduced-motion 改 JS 路径 `dataset.motion='off'` 复用既有协议,豁免功能性 transition(mark-read / tweakr swatch) | P0 | 同 15 min |
| 5 | verification gate 文档化:**强制 `npx lighthouse@12 CLI` + axe-core CLI**,禁 chrome-devtools-mcp 并发;入口/出口 baseline 用 R9 实测数字而非 R8 文档 | P0 | +1h(写 gate doc) |

---

**总结**: v1 设计 lens 偏教学法/内容,工程实施细节(Group 并发死锁、工作量估算、a11y 副作用、护城河优先级、验证工具栈)严重欠考虑。**11 个 substantive issues,1 个致命(E1.1 Group A/D 锁同一文件),3 个 P0(E1.2/E1.4/E1.8/E1.9/E1.11),实际工时缺口 22-34h(应为 72-84h 而非 50h)。** 不推荐直接执行 v1,需 critique-pedagogist 一并产出后,team-lead 合并产 v2。
