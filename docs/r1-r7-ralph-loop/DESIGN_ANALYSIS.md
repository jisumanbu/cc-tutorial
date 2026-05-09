# Design Analysis · v2-terminal.html 拆解

**抓取轮次**:Round 1 · 2026-05-09
**来源**:Anthropic Claude Design 导出的 tar 包(整 cc-tutorial 项目)
**本地位置**:`/Users/jliu/Projects/cc-tutorial/design/cc-tutorial/`

---

## ⚠️ 关键上下文(改变 Phase 5 计划)

**Claude Design 提供的不是"草稿"——是接近 production 的可工作原型**。

来自 README:
> "Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase. Match the visual output; don't copy the prototype's internal structure unless it happens to fit."

来自 chat1.md(用户和 Claude Design 的完整对话):用户 brief 后 Claude Design 给了**3 个视觉方向**,用户选了 **v2 Terminal**,然后让 Claude Design "做完所有事情"——结果整套都基本做完了,包括:
- 9 章实质内容(不只是骨架)
- 6 项 Tweaks 切换面板(theme / accent / font / hero / progress / motion)
- 中英双语 i18n
- 双轨内容(Claude Code vs Codex)
- 完整核心交互(假终端、搜索、CLAUDE.md 查看器、可拖 workflow、命令速查表、Cursor 对比滑块、决策树、Pitfalls 卡片)
- Hero 重做 + Quick Start 引导 + 右侧目录卡

**含义**:Phase 5 不是 "from scratch",而是 **adapt + extend + repackage**:
- 保留 v2 Terminal 的视觉 DNA、token、交互机制、i18n 架构
- **更新内容**:9 章按 ./SYLLABUS.md 重写,目前 v2 里的内容是 Claude Design 的占位级写作
- **加 SDET / 成本计算器 / Error Museum 等 ./REQUIREMENTS.md 衍生需求里的新组件**
- 选合适技术栈实现(static HTML+vanilla JS 风险最低,与原型最接近)

---

## 文件结构

```
design/cc-tutorial/
├── README.md                      ← 25 行,handoff 说明
├── chats/chat1.md                 ← 用户 ↔ Claude Design 完整对话(关键!)
└── project/
    ├── site/
    │   ├── index.html             ← 三方向并排比较入口
    │   ├── data.js                ← 跨变体共享的内容数据(双语、章节列表、faux terminal 命令)
    │   ├── design-canvas.jsx      ← Figma-ish 画板包装器(Claude Design 的 UI,**我们不需要**)
    │   ├── v1-atelier.html/.js    ← 编辑感方向(参考,但用户没选)
    │   ├── v2-terminal.html/.js   ← ✦ 主目标 ✦
    │   ├── v2-extras.js           ← v2 的 Tweaks 面板 + 速查表 + 对比滑块 + 决策树 + Pitfalls(已扫描)
    │   └── v3-studio.html/.js     ← Studio 现代风(参考)
    └── uploads/                   ← 用户传的截图(无关)
```

**v2-terminal.html 大小**:1490 行,73KB。本轮读了 1-400 行(完整 `<style>` 的 token 部分)。
**v2-terminal.js**:257 行,**已完整读完**——核心交互逻辑全在这。
**v2-extras.js**:726 行(35KB),**已完成结构性扫描 + 关键段精读**——9 大子模块,详见下方"v2-extras.js 9 大子模块"节。

---

## Design Tokens(从 v2-terminal.html `:root` 抽出)

### 配色 · 暗色(默认)

| Token | 值 | 用途 |
|---|---|---|
| `--bg` | `#0e100e` | 主背景(近黑带绿调) |
| `--bg-2` | `#14171394` | 次背景 |
| `--panel` | `#161914` | 卡片/面板底 |
| `--panel-2` | `#1c1f1a` | hover 态 |
| `--ink` | `#d8e1cd` | 主文字(浅绿白) |
| `--ink-2` | `#a3ad97` | 次文字 |
| `--ink-3` | `#6e7867` | 三级文字、提示 |
| `--rule` | `#2a2e26` | 边框 |
| `--rule-soft` | `#1f231d` | 软分隔 |
| `--grn` | `#8fd17a` | **主强调色 · 终端绿** |
| `--grn-dim` | `#5e8a51` | 弱化绿 |
| `--amb` | `#e8c46a` | 警示色 / **Codex 路线色** |
| `--red` | `#d97757` | 错误 |
| `--blu` | `#87b6d6` | cwd 路径色 |

**body 背景特别处理**:不是纯色,叠了两层:
1. `radial-gradient(circle at 50% 0%, #1d211c 0%, #0e100e 70%)` — 顶部微亮的晕
2. `repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0 1px, transparent 1px 3px)` — 极细的扫描线(CRT 质感)

### 配色 · 浅色(`html[data-theme="light"]`)

切换到 cream 米色基底,保留同一套 token 名,只改值。终端块本身永远暗(`html[data-theme="light"] .term { background:#0e100e !important }`)——**这是 design intent**:亮色 UI 里假终端永远是终端样,保持代码区可读性。

### 强调色板(`html[data-accent="..."]`)

| 值 | `--grn` | 用途 |
|---|---|---|
| (默认) | `#8fd17a` 终端绿 | |
| `amber` | `#e8c46a` 琥珀 | |
| `magenta` | `#d68bc8` 品红 | |
| `blue` | `#7bb6e8` 天蓝 | |
| `mono` | `#d8e1cd` 单色(无强调) | |

5 色板。**Codex 路线**会自动覆盖为琥珀(`html[data-vendor="codex"]`),这是路线感知的视觉信号。

### 字体栈(`html[data-font="..."]`)

| 值 | `--mono` |
|---|---|
| (默认) | JetBrains Mono 400/500/700 |
| `plex` | IBM Plex Mono |
| `system` | ui-monospace · SF Mono · Menlo |

外部加载:`<link href="fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;600">`。**v1 大概率切到衬线,v3 切到 sans**——但 v2 整站等宽。

### 动效层级(`html[data-motion="..."]`)

```css
[data-motion="off"]  → animation-duration:0s !important; transition:none !important
[data-motion="light"] → 慢速光标(1.6s)
(默认)               → 完整动效
```

**a11y 友好**——已对 motion-reduced 用户做妥协。

### Hero 布局变体(`html[data-hero="..."]`)

- (默认):有 ASCII banner,h1 42px
- `grid`:无 banner,h1 32px
- `compact`:无 banner、无 meta dl,padding 减半

### 进度卡显隐(`html[data-progress="hide"]`)

隐藏 path bar 进度条 / path-meta / TOC 已读 ✓ 标记。但**已读状态本身仍存** localStorage,不丢。

---

## Tweaks 系统架构(关键:这个机制要原样保留)

整套 Tweaks 都靠 **`<html data-*>`** 属性切换。CSS 全用属性选择器响应。**没有 JS 状态机**——只有 attr 写入 + localStorage 持久化。

```html
<html data-theme="dark" data-accent="amber" data-font="plex"
      data-motion="light" data-hero="grid" data-progress="hide"
      data-vendor="codex">
```

**为什么这种设计很优秀**:
1. 服务端可以预渲染任意组合,SEO 友好
2. 切换瞬时(无 React re-render)
3. 用户偏好 = 6 个 string,localStorage 序列化简单
4. 我们只需要 fork CSS 变量值,行为代码可重用

**这是 Phase 5.4 Settings 抽屉的现成蓝图**——直接把 `<html data-*>` 切换 + localStorage 包装一下即可。

---

## 组件清单(已在 v2-terminal.html `<style>` 中定义)

| 类名 | 用途 | 我们要不要保留 |
|---|---|---|
| `.shell` | 1080px 容器 | ✅ 直接保留 |
| `.winbar` | 顶部 sticky 终端窗口栏(traffic lights + 标题 + 语言切换) | ✅ |
| `.hero` | landing,man-page 风格,h1 42px,desc 16px,meta dl 4 列 | ✅ |
| `.grep` | 搜索框(1.5px 绿框 + 外发光 + 🔍 + ⌘K kbd) | ✅ |
| `.grep-results` `.gres` | 搜索下拉,4 列网格 | ✅ |
| `.sechead` | 章节标题(num + ttl + ASCII 虚线 rule) | ✅ |
| `.paths-grid` `.path` | 路径选择器(2 列卡片,带激活态) | ✅ |
| `.path-bar` `i.on` | 20 段 ASCII 进度条 | ✅(REQUIREMENTS C3) |
| `.toc` `.toc-row` | 目录,5 列网格,已读 ✓ | ✅ |
| `.chap-grid` `.chap-side` `.chap-body` | 章节,200px 侧栏 + 内容 | ✅ |
| `.term` `.term-body` `.term-line` `.term-input` `.cursor` | **假终端核心** | ✅✅ |
| `.term-suggest` | 终端下方建议命令按钮 | ✅ |
| `.pb` `.pb-bad` `.pb-good` `.pb-prompt` `.pb-meter` | Prompt 沙盒(bad/good 对比) | ✅ |
| `.ascii-rule` | ASCII 章节分隔线 | ✅ |
| `.foot` | 三列 footer | ✅ |
| `.tweakr` | 右下 fixed 抽屉 | ✅ |

---

## 假终端机制(v2-terminal.js)

**架构**(从已读完的 257 行 v2-terminal.js):

```
window.TUTORIAL_DATA  ← data.js 暴露的章节/路径数据
window.TERM_COMMANDS  ← data.js 暴露的命令处理表
└─ /help · /init · /clear · /model · /cost · /agents · /diff
   __natural(text)    ← 自然语言(伪 agent 推理)
   __unknown(text)    ← 未知命令兜底
```

**核心循环**:
1. `intro()` 返回欢迎行
2. `paint()` 重渲染 `#term-body`,在末尾追加 `<input class="term-input">` + 闪烁光标 + 建议按钮
3. 用户敲 Enter → `run(text)` → 查 `TERM_COMMANDS` → push 输出行 → repaint
4. 输出行 4 种 kind:`out`(默认)/`ok`(绿)/`warn`(琥珀)/`err`(红)
5. 命令支持中英双语(每个命令函数接收 `lang` 参数)

**这就是 REQUIREMENTS C5(失败案例真实弧线)的实现基础**:`__natural` 现在是单条成功路径,我们要扩成"故意失败 → 报错 → 诊断 → 修复"的 sequence。**机制完全支持**——只要写多步 output 数组即可。

---

## i18n 架构(关键洞察)

**模式**:`data-i18n` 属性 + 中央 `STR` 字典(在 v2-terminal.js)

```html
<h1 data-i18n="hero-h1">回退文案</h1>
```

```js
const STR = {
  'hero-h1': { zh: '...实操<span class="blk">教程</span>。', en: 'a working <span class="blk">manual</span>.' },
  ...
};
function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (STR[k] && STR[k][lang]) el.innerHTML = STR[k][lang];
  });
}
```

**支持嵌入 HTML**(用 `innerHTML` 而非 `textContent`),这就是为什么文案里能塞 `<span class="hl">`、`<code>` 等内联标签。

**完美对应 REQUIREMENTS 冲突#3**(中文刚需 vs 英文偏好):
- 已支持双语切换(顶 winbar `<button data-lang="zh"><button data-lang="en">`)
- 默认中文(`<html lang="zh">`),`applyLang` 切换刷新所有 `data-i18n` 节点
- localStorage 化是下一步(目前看可能只是 session 级)

---

## 路径感知(Claude Code vs Codex)

**机制**:`<html data-vendor="claude|codex">` 属性切换

CSS 响应:
- `html[data-vendor="codex"] .grep { border-color:var(--amb); ... }` — 切琥珀色
- `html[data-vendor="codex"] .path-head .glyph { color:var(--amb) }` — 强调色变更
- chat1.md 提到:Codex 路线时 `CLAUDE.md → AGENTS.md`,命令带 `cc/codex` 标签

**这就是双轨学习路线的视觉实现**——不是切两套页面,是切一个属性、CSS + JS 联合响应。**REQUIREMENTS 衍生#10、#11 都依赖这个机制**(对比滑块、SDET 子章节也按 vendor 切)。

---

## 内容数据结构(data.js)

```js
window.TUTORIAL_DATA = {
  paths: [
    { id, vendor, name:{zh,en}, flavor:{zh,en}, desc:{zh,en}, progress, lessons, vibe },
    ...  // 2 条:claude-code 和 codex
  ],
  chapters: [
    { id, num, title:{zh,en}, sub:{zh,en}, difficulty:{zh,en}, time, tags:[...], done },
    ...  // 9 章:install / cli / prompt / context / debug / mcp / git / cost / pitfalls
  ]
};
```

**9 章 id 完全对齐 REQUIREMENTS 9 大主题**——直接用即可。

**注意**:`difficulty` 字段已存在(`入门/基础/进阶/专家/全员`)但**只有 1 个值不是 3 层**。我们衍生设计决策#1 要求小白/中级/进阶 3 层。**实现时要扩**:`difficulty: { zh, en, level: 'beginner'|'intermediate'|'advanced' }`。

---

## 已实现 vs 我们要新增

### v2-terminal.html 已经有的(直接保留 / 微调)

- ✅ 完整 9 章脚手架
- ✅ 假终端(基础版)
- ✅ Prompt 沙盒(bad/good 对比)
- ✅ 命令速查表(在 v2-extras.js 里,下轮验证)
- ✅ Cursor vs Claude Code 对比滑块(在 v2-extras.js 里)
- ✅ 决策树(2 题给推荐,在 v2-extras.js 里)
- ✅ 可拖 workflow + 跑题率(在 v2-extras.js 里)
- ✅ Pitfalls 6 张卡(在 v2-extras.js 里)
- ✅ CLAUDE.md 查看器(点击下划线字段)
- ✅ Tweaks 面板(6 项)
- ✅ 中英双语 + i18n
- ✅ 双轨路径切换 + 视觉响应
- ✅ 搜索(⌘K)
- ✅ TOC + localStorage 已读
- ✅ ASCII 装饰

### ./REQUIREMENTS.md 要求但 v2 没有,需要我们加

| 需求 | 来源 | 落点 |
|---|---|---|
| **3 难度层** | 衍生#1 | 扩 data.js `chapters[].levels[]`,UI 加层切换 |
| **失败 → 诊断 → 修复 序列** | C5(共识) | 假终端 `__natural` 改成多步 + 章节内置失败演练 |
| **可下载速查表 PDF** | C3 | 命令速查表组件加"导出 PDF"按钮 |
| **可下载配置模板包** | Marcus killer | 新增 ch.06 / ch.08 子组件 |
| **真实成本计算器** | Marcus killer | ch.08 cost 章节核心交互(替换静态文字) |
| **SDET 专属子章节** | 林姐 killer | ch.05 debug 主题下加分支 |
| **Error Museum 风格** | Yuki killer | 重做 ch.09 pitfalls,从 6 mini-cards 升级到画廊 |
| **mental model 图** | Yuki Q1 | 每章首加 SVG/CSS 图(context 流向、agent 调用链) |
| **章末 check 练习** | Yuki Q4 | 小白层强制弹出,中级以上折叠 |
| **5 分钟首次成功** | 小琳 killer | 重做 ch.01 install,每步配截图 |
| **Cursor → CC migration** | 阿泽 killer | 加独立子章节,挂 ch.01 中级层 |

### v2 prototype 中容易出戏的 prototype 痕迹(实现时要去掉)

- `<title>cc-tutorial(1) — Claude Code & Codex manual</title>` — `(1)` 是 man-page 第 1 节的传统记法,**保留**(就是这个 vibe)
- 终端内 cwd 写死 `~/web-app` — 改成多场景切换或 `~/your-project`
- `progress: 0.42` 这种假数据 — 接 localStorage 真实数据
- 章节内文案是占位级,**Phase 4 大纲 + Phase 5.5 实施时全部重写**

---

## v2-extras.js 9 大子模块(关键!)

| # | 模块 | 行 | 实装手法 |
|---|---|---|---|
| 1 | **Tweaks Panel** | 11-99 | 中央 `TWEAKS` 对象 → `applyTweaks()` 写 `<html data-*>` → CSS 响应。segment 按钮 + 5 色 swatches。**和宿主 iframe 协议**(postMessage `__edit_mode_*`)允许 Claude Design IDE 远程激活面板 |
| 2 | **Cheat Sheet** | 101-170 | 静态 `CHEATS` 对象,分 5 段:`session / prompt / file / shell / git`。每条 `{c, d, ex}`(命令 / 描述 / 示例输出多行字符串) |
| 3 | **CLAUDE.md Annotations** | 173-213 | `ANNOTS` 字典 key → `{h, p}`,点击带 `data-annot` 的下划线词,弹出小卡 |
| 4 | **Workflow Drag-reorder** | 214-270 | 原生 HTML5 dnd(`dragstart/dragover/dragend`),`WF_TRACES` 字典硬编码 6 种合理/翻车顺序的"跑题率"分析,custom 顺序回退到 generic message |
| 5 | **Compare Slider** | 272-300 | `clip-path: inset(0 X% 0 0)` + handle drag。鼠标 + touch 双支持。点击非 handle 处跳到该位置 |
| 6 | **Decision Tree** | 302-364 | 2D state `{size, kind}`,6 条规则映射 → `claude code / codex / either` + 推理文字 |
| 7 | **Section Dividers** | 366-387 | `SXN_LABELS` 字典 → 在每个章节前注入 `<div class="sxn-rule">`(ASCII 视觉) |
| 8 | **Scroll Reveal** | 389-406 | IntersectionObserver,章节滚入时 `.in` class 加上 → CSS 触发淡入 |
| 9 | **Path-aware Content** | 408-720 | `VENDOR_SWAPS` 数组,每条 `{sel, cc, codex}` → 监听 `path:change` event 替换 innerHTML + 短暂 pulse 动画 |

**Tweaks 系统的关键设计** :`window.parent.postMessage({type:'__edit_mode_set_keys', edits:{[k]:v}}, '*')`——这是 Claude Design 的"远程编辑"协议,设计稿 IDE 可以推 Tweak 给嵌入的预览。**我们 Phase 5.4 实现 Settings 抽屉时不需要这个**(只用 localStorage 持久化即可),postMessage 协议直接删掉。

**Compare Slider 是 P2 阿泽 killer feature 的现成实现**——只需新增内容(Cursor vs CC 同任务的双面 HTML)。

**Workflow Drag 已经有"翻车率"分析**——这正好对应 REQUIREMENTS C5(失败案例真实弧线)。我们只需扩展 `WF_TRACES` 字典覆盖更多情况,机制完全到位。

---

## v1 Atelier · v3 Studio 的 token(对照)

3 个变体共享部分变量名(`--bg / --ink / --rule / --mono`),但语义、字号、字体栈完全不同。**变量名同 = 切换皮肤可行**(REQUIREMENTS variations 衍生需求);**值差异大 = 视觉感觉强烈不同**。

| 维度 | v1 Atelier | v2 Terminal | v3 Studio |
|---|---|---|---|
| **vibe** | NYT/Stripe Press 编辑长文 | GNU manuals/lobste.rs/Vercel CLI | Linear/Vercel/Geist UI |
| **基底色** | `#f3eee5` 米色 cream | `#0e100e` 近黑(默认暗) | `#fafaf9` off-white |
| **主文字** | `#1a1612` 深棕黑 | `#d8e1cd` 浅绿白 | `#111110` 近黑 |
| **强调色** | `#5b6f4a` sage green | `#8fd17a` terminal green | `#2a2a28`(几乎单色)+ `#0a66c2` bolt accent |
| **Codex 路线色** | `#b54e26` terracotta | `#e8c46a` amber | `#d04a26` warm |
| **字体栈** | `Newsreader` (serif body) + `Inter` (sans) + `JetBrains Mono` (mono) | `JetBrains Mono / IBM Plex Mono` (整站等宽) | `Geist` (sans) + `Geist Mono` |
| **shell 宽度** | 1180px,padding 56px | 1080px,padding 36px | 1280px,padding 28px,12 列网格 |
| **hero h1 字号** | `clamp(54px, 8.5vw, 112px)` italic 衬线斜体强调 | 42px 等宽,`hero pre.banner` ASCII 装饰 | `clamp(42px, 5.6vw, 72px)` sans 紧凑 |
| **正文字号** | 18px 衬线,line-height 1.55 | 14.5px 等宽,line-height 1.55 | 15px sans,line-height 1.55 |
| **圆角** | 0(纯刚性,纸感) | 0(终端无圆角) | 8-14px 大量圆角 |
| **装饰** | 1px 衬线分隔,留白巨多 | ASCII 虚线 / 等宽点 / 终端 traffic light | 1px 软网格 / pill 标签 / 软阴影 |

---

## 3 个视觉变体方向(最终确定)

**采用解读 A**:**直接用 Claude Design 的 v1/v2/v3 三个原型作为 3 个视觉方向**,而不是在 v2 内做调色板微调。理由:

1. **同内容跨方向已验证可行**:`data.js` 已经被 v1/v2/v3 共用,3 套都在 import 同一份 `TUTORIAL_DATA` 和 `TERM_COMMANDS`。说明跨变体共享内容是 design intent。
2. **3 个变体各自对应不同 persona 的偏好**:
   - **v1 Atelier**:小琳(Yuki 也喜欢)——衬线长文 + 米色低对比 + 大量留白,降低 cognitive load 适合慢慢读
   - **v2 Terminal**:阿泽 + Marcus + 林姐——技术人审美舒适区,等宽 + 暗底 + 终端 vibe
   - **v3 Studio**:Marcus(进阶层) + 阿泽——产品级文档密度,12 列网格 + 圆角 + 大量信息
3. **REQUIREMENTS variations 需求达成**:用户在浅色/暗色 + 强调色 + 字体之外,还能切换"整体风格",这才是真正的 3 方向。
4. **实现成本**:三个 HTML 已存在,我们 Phase 5 只需要给 v2 做满 9 章新内容,然后让 v1/v3 通过 `data.js` 共享内容自动同步。**不要给 v1/v3 实装新章节内容**——它们是"切换皮肤的备选",不是平等三选一(不然工作量 ×3)。

### 三方向定位(Phase 5.2 实现时按此区分)

#### A · Atelier(v1)— "为读者"

```
默认:cream/sage,Newsreader serif,1180px,大量留白
适合:小白层(轻量学习)、Yuki 教学法关注者、想"读完一篇好文"的用户
默认开:check 练习强制弹出、reflection prompt、scaffolding hints
默认关:进阶配置、Tweaks 面板(让阅读纯粹)
URL:/?vibe=atelier
```

#### B · Terminal(v2)— "为操作"

```
默认:near-black/green,JetBrains Mono,1080px,ASCII 装饰
适合:中级层(手感熟练)、阿泽 + 林姐(技术审美)、想"边读边敲终端"的用户
默认开:假终端、prompt 沙盒、命令速查表、6 项 Tweaks
默认关:无(它是 default)
URL:/  或  /?vibe=terminal
```

#### C · Studio(v3)— "为索引"

```
默认:off-white/monochrome,Geist sans,1280px,12 列网格,大量圆角
适合:进阶层(产品级)、Marcus(团队 leader)、想"快速 skim 找配置模板"的用户
默认开:对比滑块、决策树、可下载资产高亮、密度模式
默认关:check 练习(对资深用户冗余)、scaffolding hints
URL:/?vibe=studio
```

**切换机制**:每个 vibe 一个 HTML(沿用 v1/v2/v3 文件名),共享同一个 `data.js`。顶部加一个细微的 vibe 切换器(可以放在 winbar 右侧或 footer)。**不做 SPA 切换**——直接 `<a href="/?vibe=atelier">` 链接跳转,简单可靠。

**默认 vibe 选择**:进站时按浏览器语言 + cookie 推荐(中文用户默认 v2 Terminal,英文用户默认 v1 Atelier 给"读"的氛围),允许手动切换并记忆。

---

## 给 Phase 3(内容)的传递

- 9 章 id 已确定:`install / cli / prompt / context / debug / mcp / git / cost / pitfalls`
- `data.js` 的 `tags[]` 字段是搜索关键词来源,Phase 4 大纲要补全 SDET / Cursor / 成本等新词
- 双语必须 `{zh, en}` pair,Phase 4 输出大纲时用同样结构

## 给 Phase 5(实现)的传递

**强烈建议技术栈**:**static HTML + vanilla JS**(与原型同栈,迁移成本最低)
- 不要 Astro / Next.js / SSG framework,会让"data-* 属性 + CSS 变量"模式失去优势
- localStorage + `data-*` 切换是核心模式,框架反而是负担
- 只有当我们要做 SSR / RSC / 编译时国际化时,框架才有意义——而我们不需要

## 给 Phase 6(E2E)的提醒

林姐在 Round 1 验收时要重点关注的:
- 假终端"故意失败"序列在不同浏览器(尤其 Safari 的 mono 字体回退)是否一致
- Tweaks 6 项 × 5 强调色 × 3 字体 × 2 主题 × 3 motion = 笛卡尔积下是否有冲突态(如 mono accent + light theme 的对比度)
- ⌘K 在 Mac/Windows 下的快捷键提示是否正确
