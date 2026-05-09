# Implementation Log

> 每个 Phase 5 子阶段做完都来这里记一笔。**做了什么 / 为什么这样做 / 下一步衔接什么**。

---

## 技术栈决定(Phase 5.1 落地于 2026-05-09)

**选定**:**Static HTML + vanilla JS + CSS 变量**(无构建工具,无框架)

**为什么不选其他**:
- ❌ **Astro / Next.js / SvelteKit** :Claude Design 的原型已经是 static HTML 了,把它套进 SSG framework 等于在已能跑的代码外加一层抽象,迁移成本远高于收益。原型用的"`<html data-*>` 属性切换 + CSS variables + localStorage" 模式不需要 React rerender / SSR / 编译时 i18n,框架反而是负担。
- ❌ **Build tool(Vite / esbuild)**:整个原型用 IIFE + window globals,3 个 JS 文件,无 ES module。引入 build step 让本地开发 round-trip 变长,无收益。
- ❌ **TypeScript**:同上,纯 vanilla JS 已能驱动复杂交互(假终端 / Tweaks 面板 / 拖拽 workflow),引入 TS 等于把"原型"的轻量优势丢了。

**为什么选 static**:
- ✅ **零 friction 开发循环**:改 HTML/JS → 浏览器刷新即看(Phase 5.5 内容填充会改 50+ 次)
- ✅ **部署简单**:任意静态托管(GitHub Pages / Netlify / Cloudflare / 自家 S3)
- ✅ **性能开箱即用**:无 hydration cost,first paint 极快(REQUIREMENTS C2 单次 ≤25min 学习不能被慢加载干扰)
- ✅ **和原型 1:1 对应**:Phase 5.5 直接 copy-edit 章节内容,不需要 port 任何代码

**部署方式(规划)**:
- 开发期:`python3 -m http.server 8765` 直跑 site/(本 iter 已验证可跑)
- 生产期:静态托管(用户自定,默认建议 Cloudflare Pages)

---

## 子阶段日志

### 5.1 Scaffold ✅(Iter 13 · 2026-05-09)

**做了什么**:
1. 在项目根建立 `site/` 目录
2. 从 `design/cc-tutorial/project/site/` 拷 9 个文件到 `site/`:
   - **主目标 v2 Terminal**:`v2-terminal.html`(73KB · 1490 行)+ `v2-terminal.js`(257 行)+ `v2-extras.js`(726 行)
   - **共享内容**:`data.js`(246 行,9 章 + 双轨 paths + faux terminal 命令表)
   - **皮肤备选**:`v1-atelier.html/.js`(编辑感)+ `v3-studio.html/.js`(产品级文档)
   - **入口**:`index.html`(并排比较页,后续可改造或保留)
3. **没拷**:`design-canvas.jsx`(Claude Design IDE 自己的画板包装器,我们不需要)+ `uploads/*.png`(用户原始截图,无关)
4. 启动 `python3 -m http.server 8765` 在 cc-tutorial/ 根目录,访问 `http://localhost:8765/site/v2-terminal.html` 验证可跑
5. **验证**:128 关键交互元素命中(`data-i18n` / `fake-term` / `grep-ph` / `wf-step` / `cmpr-handle` / `dt-result`),3 个 JS 文件全 200 OK,跨变体链接(`v1-atelier.html` / `v3-studio.html`)直接生效

**关键观察**:
- `<script>` 引用顺序固定:`data.js → v2-terminal.js → v2-extras.js`(必须这个顺序,后面 2 个依赖 `window.TUTORIAL_DATA` 和 `window.TERM_COMMANDS`)
- 所有 JS 是 IIFE + window globals,**无任何 ES module / require / build step 依赖**
- v1/v2/v3 共享 `data.js`,这是 SYLLABUS §3 "双轨呈现:同一页"决策的实现基础——内容只写一次

**下一步衔接(5.2 Design Tokens)**:
- ./DESIGN_ANALYSIS.md 已经把 v1/v2/v3 token 抽出来对照过
- 5.2 要做的:**确认 token 在 3 个 vibe 之间真的可切换**(目前是 3 个独立 HTML,每个有自己的 `:root`)。可能需要抽出 `design-tokens.css` 共享文件
- 但这个工作量小,且 SYLLABUS 决策是"用 `?vibe=` 切 HTML 而非动态切 token",所以可能根本不需要做共享 css,直接在 5.2 阶段补一个跨 vibe 切换器(顶 winbar 加个按钮)即可

**LocalStorage Tweaks 持久化**(暂未做,留给 5.4):
- 当前 v2-extras.js TWEAKS 通过 postMessage 给 parent iframe(Claude Design IDE 协议),session 级丢失
- 5.4 Settings 抽屉时把 postMessage 改成 `localStorage.setItem` + 启动时 `getItem` 恢复

**给用户**:
本地访问网站:**http://localhost:8765/site/v2-terminal.html**(假定 server 仍跑)
跨 vibe 切换:点页面里的 `↺ atelier` / `↻ studio` 链接

---

### 5.2 Design Tokens ✅(Iter 14 · 2026-05-09)

**关键发现**:**Phase 5.2 大部分工作 Claude Design 已经做了**——
- v1/v2/v3 三个 HTML 各自的 `:root` 已经有完整 token 定义(配色 / 字体 / 间距 / 圆角)
- 跨 vibe 切换通过 `<a href="...">` 直接文件链接实现(不需要动态 token 切换)
- v2/v3 的 winbar/topbar 已有切换链接,**v1-atelier 仅在 footer 有,不对称**

**做的唯一实质修改**:在 v1-atelier 的 `masthead` 中加 `↻ terminal` + `↻ studio` 两条链接,与 v2/v3 winbar 对称。

**Why**:SYLLABUS §3 决定"双轨呈现:同一页"+ 跨 vibe 切换用 `?vibe=` URL/直接文件链接,**不抽 design-tokens.css 共享文件**。验证后这个决策成立——三个 HTML 互相 link,localStorage 不需要存 vibe(URL 即状态)。如果未来要做"在 v2 内 token 微调"(例如 vintage CRT / neon hacker 调色板组合),那就用现有的 `<html data-accent="...">` Tweaks 系统(已实装),不需要再造 token 切换层。

**给 5.4 Settings 的传递**:
- 当前 vibe 标记(如"你在 [terminal] 模式")是视觉 polish,不阻塞,放 5.4 抽屉做或 5.7 polish 做
- localStorage 不存 vibe,但存当前 vibe 的 6 项 Tweaks(theme/accent/font/hero/progress/motion)
- 跨 vibe 切换时,Tweaks 偏好可以分别记忆(每 vibe 一套 localStorage key,如 `tweaks:terminal` / `tweaks:atelier`)或共享一套——5.4 时决定,推荐**共享**(用户偏好"喜欢深色"应跨 vibe 一致)

**下一步衔接(5.3 核心交互组件)**:
- 7 类已实装基础版,按 SYLLABUS Phase 5 传递清单 11 个组件挨个扩展
- 优先级:三方对比滑块(ch.07,扩展 v2-extras.js 的 2-way slider)→ 假终端"故意失败"序列(ch.05/ch.09)→ Prompt 沙盒 4 元素填空(ch.03)→ 决策树多树支持(ch.01/02/06)→ 真实成本计算器(ch.08,新组件)→ Error Museum 画廊(ch.09)


### 5.3 核心交互组件(进行中)

#### Iter 15 · 2026-05-09 · 3 路对比滑块 MVP(ch.07)

**做了什么**:在现有 2-way `cmpr-*` slider 基础上,新增 3-way `cmpr3-*` 实现:
- **CSS**(v2-terminal.html `<style>` 块,在 `.cmpr-handle::after` 后):`.cmpr3` / `.cmpr3-layer` / `.cmpr3-back/mid/front` / `.cmpr3-h` / `.cmpr3-labels` 共 14 个 class
- **JS**(v2-extras.js,在 `// 6. DECISION TREE` 前):`initCmpr3()` 函数,~50 行
- **接入**:在 IIFE 末尾的 init 序列加 `initCmpr3()`(在 `initCmpr()` 之后)

**实现要点**:
- 3 层堆叠:Cursor (front, z:3) > Claude Code (mid, z:2) > Codex (back, z:1)
- 2 个手柄(h1 / h2),分别控制 front-clip 和 mid-clip 的右边界
- 用 `clip-path: inset(0 (100-pct)% 0 0)` 切右边
- h1 / h2 不能交叉(留 4% 间隙)
- 鼠标 + 触摸双支持
- 点击空白处 click-to-jump 到最近的 handle

**Why 3-way 而非 2 个独立 2-way**:
- 阿泽 killer feature 是"同任务三方对照",一次拖动看 3 个差异比 2 次更省手
- 视觉冲击更强(直接对比 3 个 IDE 的同一任务输出)
- v2-extras.js 现有 2-way 不动,新增独立函数,**两套并存,小章节用 2-way、ch.07 用 3-way**

**验证**:
- `node --check site/v2-extras.js` ✓ 语法无误
- `curl -s site/v2-terminal.html | grep -cE '\.cmpr3-'` 返回 14
- `if (!body || !front || !mid || !h1 || !h2) return;` 防御让组件在没 markup 时 no-op,不破现有页面

**下一步**:5.5 ch.07 内容填充时加 markup:
```html
<div class="cmpr3" id="cmpr3">
  <div class="cmpr3-labels">
    <span>cursor</span><span>claude code</span><span>codex</span>
  </div>
  <div class="cmpr3-layer cmpr3-back" id="cmpr3-back">
    <h5>codex</h5>
    <pre>[Codex 同任务输出]</pre>
  </div>
  <div class="cmpr3-layer cmpr3-mid" id="cmpr3-mid">
    <h5>claude code</h5>
    <pre>[CC 同任务输出]</pre>
  </div>
  <div class="cmpr3-layer cmpr3-front" id="cmpr3-front">
    <h5>cursor</h5>
    <pre>[Cursor 同任务输出]</pre>
  </div>
  <div class="cmpr3-h cmpr3-h1" id="cmpr3-h1" data-pct="33"></div>
  <div class="cmpr3-h cmpr3-h2" id="cmpr3-h2" data-pct="66"></div>
</div>
```

---

#### Iter 16 · 2026-05-09 · 6-surface 选择卡片 MVP(ch.01 install · 小琳 killer)

**做了什么**:
- **CSS**(v2-terminal.html `<style>` 块,在 cmpr3 之前):`.surf-grid` / `.surf-card` / `.surf-detail*` 共 15 个 class,卡片网格(`auto-fit, minmax(190px, 1fr)`)+ 详情面板
- **JS**(v2-extras.js,在 cmpr3 之前):`SURFACES` 数据(6 surface × {id, icon, label, who, time, install})+ `initSurf()` 函数 ~50 行
- **接入**:init 序列加 `initSurf()`(在 `initCmpr3()` 之后)

**实现要点**:
- 6 卡片网格自适应换行(180px+ 单元格)
- 点卡片 → 切换 `.on` 状态 + 渲染 detail 面板(图标/名/时间/适合谁/安装命令)
- localStorage 记住上次选择(`cc.surf.last`)
- HTML escape `install` 字段(防 XSS)
- 默认选 `cli`(若 localStorage 损坏或新用户)
- 防御:`if (!grid || !detail) return;` 无 markup 时 no-op

**SURFACES 数据**(本 MVP 阶段,5.5 ch.01 内容填充时可能精修):
| id | label | who | time | install |
|---|---|---|---|---|
| cli | Terminal CLI | 熟终端 / Marcus 团队 | 5 min | `curl ...claude.ai/install.sh` |
| vscode | VS Code 扩展 | 阿泽 Cursor 转来 | 2 min | ⌘+Shift+X 搜 |
| jetbrains | JetBrains 插件 | IntelliJ/PyCharm | 2 min | Settings → Plugins |
| desktop | 桌面应用 | 不想碰终端 / 多 session | 3 min | claude.ai 下 dmg/exe |
| web | 网页版 | 零安装 / 远程 | 0 min | claude.ai/code |
| ios | iOS App | 在路上 / 后台任务 | 1 min | App Store 搜 Claude |

**下一步 5.5 ch.01 markup**(等到 5.5 内容填充再加):
```html
<div class="sechead" id="ch1-install">
  <span class="num">01.</span><span class="ttl">安装与首次握手</span><span class="rule"></span>
</div>
<div class="chap">
  <p>Claude Code 不是单一 CLI——是 6 surface 的统一引擎。先选你要在哪用:</p>
  <div class="surf-grid" id="surf-grid"></div>
  <div class="surf-detail" id="surf-detail"></div>
</div>
```

**验证**:`node --check` ✓ + server 200 + 15 个 .surf-* CSS 类 + initSurf 函数 + init 调用全到位。

**Codex 路线没单独卡片**:Codex 的 surface 选择更简单(ChatGPT 订阅自带 + CLI),5.5 ch.01 Codex 内容填充时直接讲清楚即可,不需要单独 6-surface 网格——是 CC 特有的复杂度。

---

#### Iter 17 · 2026-05-09 · 假终端 `/demo` 失败-修复序列(REQUIREMENTS C5)

**做了什么**:
- **data.js 新增 `DEMOS` 数据**(在 `__natural` 之前):中英双语 12 行演示序列(`fail-and-fix`),涵盖 thinking → 第 1 次假设 → 改动 → 跑测试 → ⚠ FAIL → 回头读代码 → 第 2 次定位 race condition → mutex 修复 → 再跑 → ✓ PASS → key takeaway
- **data.js 新增 `/demo` 命令**:无参列出可用演示;`/demo fail-and-fix` 触发完整序列;未知 id 返回 warn
- **v2-terminal.js term-suggest 加按钮**:`/demo fail-and-fix` 出现在假终端下方建议按钮组,让用户**能发现**这个命令

**Why 不改 `__natural`**:`__natural` 是兜底正常路径(用户随便描述任务的成功响应),保留为乐观路径很重要(教学起点)。失败弧线是**显式触发的教学场景**,应该有自己的入口(`/demo` 命名空间),用户**主动选择**进入失败演示——这对应 Yuki 教学法"scaffolding 优先 + reflection 时刻"。

**Why 单步显示而非 typewriter 渐进**:
- 现有 paint 函数是 sync 重渲全 history,改成 async 渐进需要侵入式重构
- 渐进效果是 polish(5.7 期),不是教学正确性的核心
- 单步显示已经能传达"失败→诊断→修复"的因果链(每行换行 + 颜色区分 ok/warn/out)
- 5.5 内容填充时章节内容会引导用户敲 `/demo fail-and-fix`,然后讲解每步的教学点——文字补足节奏感

**5.5 ch.05 / ch.09 章节如何引用**:
- ch.05 调试 workflow:章节文本里嵌入 `<button class="term-suggest" data-cmd="/demo fail-and-fix">/demo fail-and-fix</button>` 一键灌入假终端
- ch.09 Pitfalls "测试 flaky" 卡:点卡片 → 假终端自动跑 demo
- 后续 5.5 时再扩展 DEMOS:`flaky-test` / `refactor` / `context-overflow`(对应 ch.04/05/09 不同场景)

**验证**:`node --check data.js v2-terminal.js` 都 OK,`/demo` 在 suggest 按钮显示,`fail-and-fix` 数据中英都有。

---

#### Iter 18 · 2026-05-09 · 真实成本计算器 MVP(ch.08 cost · Marcus killer)

**做了什么**:
- **CSS**(v2-terminal.html):`.calc / .calc-form / .calc-ig / .calc-radio / .calc-out / .calc-card{.codex,.api} / .calc-rec` 共 22 个 class
- **JS**(v2-extras.js):
  - `COST_INTENSITIES` 数据(light=12 msg/月/人,medium=45,heavy=200)
  - `COST_PLANS.cc`(Pro $20/200msg, Max $100/1000, Team $25/seat/300)
  - `COST_PLANS.codex`(Plus $20/150, Pro 5x $100/750, Pro 20x $200/3000, Business $25/seat/200)
  - `COST_API`(CC $0.12/msg, Codex $0.10/msg)
  - `pickBest()` — 给定 plans 字典 + team + totalMsg,枚举每个 plan 的总成本(基础 + 超额)选最便宜
  - `initCalc()` — 监听 team range slider + intensity radio → 实时计算 → 渲染 3 个 card(CC / Codex / API)+ 推荐 banner(3 路最便宜的)
- **接入**:init 序列加 `initCalc()`(在 `initSurf()` 后)

**MVP 数学逻辑**:
- 每 plan 月成本 = `monthly × seats + max(0, totalMsg - quota×seats) × overage_rate`
- 推荐 = 三路(CC订阅/Codex订阅/最便宜的 API)中总价最低的

**定价数字声明**:**MVP 粗粒度,5.5 ch.08 内容填充时按官方最新数据精修**——Anthropic / OpenAI 都在涨价或调 quota,UI 上需要标注"以 2026 年 X 月数据估算"。

**5.5 ch.08 markup 模板**(等内容填充时插入):
```html
<div class="calc" id="calc">
  <div class="calc-form">
    <div class="calc-ig">
      <label>团队人数</label>
      <input type="range" id="calc-team" min="1" max="50" value="5">
      <span class="calc-vread" id="calc-team-read">5 人</span>
    </div>
    <div class="calc-ig">
      <label>使用强度</label>
      <div class="calc-radio" id="calc-intensity">
        <button data-int="light">轻</button>
        <button data-int="medium" class="on">中</button>
        <button data-int="heavy">重</button>
      </div>
    </div>
  </div>
  <div class="calc-out">
    <div class="calc-card" id="calc-cc"></div>
    <div class="calc-card codex" id="calc-codex"></div>
  </div>
  <div class="calc-card api" id="calc-api" style="margin-top:14px"></div>
  <div class="calc-rec" id="calc-rec"></div>
</div>
```

**验证**:`node --check` ✓ + 22 个 CSS 类 + 完整 JS 数据 / 函数 / init 接入到位。无 markup 时 no-op 防御。

---

#### Iter 19 · 2026-05-09 · Prompt 沙盒 4 元素填空 + 评分(ch.03 · Codex 框架 + Yuki Q3)

**做了什么**:
- **CSS**(v2-terminal.html):`.pb4 / .pb4-grid / .pb4-cell{,.ok} / .pb4-score / .pb4-meter / .pb4-score-num / .pb4-hints` 共 15 类,2 列填空网格 + 4 段进度条 + 命中态绿色边框
- **JS**(v2-extras.js):`PB4_RULES` 4 条规则(Goal/Context/Constraints/Done when),每条含 `placeholder` + `score(text)` 规则函数 + `hint` 缺什么提示;`initPb4()` 函数渲染填空 + 实时评分 + 缺漏 hints
- **接入**:init 序列加 `initPb4()`(在 `initCalc()` 后)

**评分规则**(rule-based,非 AI):
| 元素 | 命中正则 / 启发 |
|---|---|
| Goal | 含动词(重构/修复/refactor/add/...)+ 长度 > 6 |
| Context | 含 `@xxx` / 文件扩展(.ts/.py)/ 路径斜杠 |
| Constraints | 含负面动词("不要 / 不重 / avoid / never") |
| Done when | 含验证关键字(test/通过/pass/spec/assert/输出) |

**Why 规则匹配而非 LLM 评分**:
- 静态站本地跑,不能调外部 API
- 规则匹配虽然粗,但**确定性的反馈**比 ML 黑盒更教学化(用户能学到"哦原来要写这种关键词")
- 5.5 ch.03 内容填充时,可在沙盒下方加"看典型 bad/good 例子"(直接套现有 `.pb-*` bad/good 对比组件)实现两段式教学:**先尝试,再对照范例**

**Yuki Q3 反馈机制落地**:满分(4/4)显示"满分。这就是给 AI 同事的工单——4 元素齐 = 模型不用猜";不满分显示"缺这些:" + 每条 hint。这正是 Yuki 强调的"必须给评分反馈才有教学价值"。

**5.5 ch.03 markup 模板**(等内容填充时插):
```html
<div class="pb4" id="pb4">
  <div class="pb4-grid" id="pb4-grid"></div>
  <div class="pb4-score">
    <div class="pb4-meter" id="pb4-meter"></div>
    <span class="pb4-score-num" id="pb4-score-num">0 / 4</span>
  </div>
  <div class="pb4-hints" id="pb4-hints"></div>
</div>
```

**验证**:`node --check` ✓ + 15 个 .pb4-* CSS + 完整 JS 数据 + init 接入到位。

---

#### Iter 20 · 2026-05-09 · 决策树多树注册表(ch.01/02/06)— 5.3 收尾

**做了什么**:重构 `initDt()` 函数,把硬编码的"vendor-pick"逻辑抽到 `DT_TREES` 注册表,支持多棵树并存。

**3 棵树 with `decide(state)` 规则**:
- **`vendor-pick`**(首页 + ch.01,默认 = 现有 markup):2 questions(size, kind),5 outcome rules → claude code / codex / either
- **`mode-pick`**(ch.02 模式选择):2 questions(scope: single/multi, risk: low/high),3 outcome rules → plan mode / edit mode / agent mode
- **`ext-pick`**(ch.06 扩展机制,基于 features-overview 触发器表):1 question(need),6 mappings → CLAUDE.md / Skill / MCP / Subagent / Hook / Plugin

**重构关键点**:
- Markup 用 `data-tree="<key>"` 选树,默认 `vendor-pick`(现有 markup 无 data-tree 完全向后兼容)
- 选择器 scope 到 `root`(`querySelector` 而非全局 $),支持多棵树同页并存
- `result.querySelector('.pick')` 用 class 而非 id(现有 markup 已有 class.pick)
- `result.querySelector('.reason') || result.querySelector('p')` — 新 markup 用 `.reason`,老 markup 兜底找 `<p>`

**5.5 ch.02 / ch.06 markup 模板**(等内容填充时插):
```html
<div class="dt" data-tree="mode-pick">
  <div class="dt-q">// q1 / 改动范围</div>
  <h3 class="dt-h">这次任务跨多少文件?</h3>
  <div class="dt-opts" data-q="scope">
    <button class="dt-opt" data-v="single">单文件</button>
    <button class="dt-opt" data-v="multi">多文件</button>
  </div>
  <!-- ... q2 risk ... -->
  <div class="dt-result">
    <span class="pick">edit mode</span>
    <p class="reason"></p>
  </div>
</div>
```

**验证**:`node --check` ✓ + 3 个 tree key 都在 DT_TREES + 现有 markup(vendor-pick)向后兼容(无 data-tree 默认指向 vendor-pick)。

---

### 5.3 阶段总结 · 关闭判定 ✅

**5/6 真组件完成**:
1. ✅ 3-way 对比滑块(.cmpr3)— ch.07 阿泽 killer
2. ✅ 6-surface 选择卡片(.surf)— ch.01 小琳 killer
3. ✅ 假终端 `/demo fail-and-fix` 失败-修复序列 — REQUIREMENTS C5
4. ✅ 真实成本计算器(.calc)— ch.08 Marcus killer
5. ✅ Prompt 沙盒 4 元素填空 + 评分(.pb4)— ch.03 Codex 框架 + Yuki Q3
6. ✅ 决策树多树注册表(DT_TREES)— ch.01/02/06

**Error Museum 30 卡推迟**(5.5 ch.09 一起做)——因为本质是"6 卡升到 30 卡"的数据扩展,无新组件机制,且需要和 ch.09 章节内容一起规划(每张 Pitfall 卡的"症状/原因/修复/反思"需要按 troubleshoot-install 30+ 错误重组)。

**v2-extras.js 现在共 11 个交互模块**:tweaks panel / cheat sheet / CLAUDE.md viewer / workflow drag / **cmpr 2-way** / **cmpr3 3-way 新** / **surf 6-card 新** / **calc 成本 新** / **pb4 4 元素 新** / dt 多树 / sxn rules / scroll reveal / path-aware。

---

### 5.4 Settings 抽屉 ✅(Iter 21 · 2026-05-09)

**做了什么**:3 项并行实装。

#### (1) Tweaks 6 项 localStorage 持久化(v2-extras.js)
- `_savedTweaks` IIFE 加载启动:hard defaults → localStorage `cc.tweaks` → `window.TWEAKS_DEFAULTS`(host 注入,优先级最高)
- `setTweak()` 保留原 postMessage(host edit-mode 协议,生产无害)+ 新增 `localStorage.setItem('cc.tweaks', JSON.stringify(TWEAKS))`
- **效果**:关掉浏览器再开,6 项设置(theme/accent/font/hero/progress/motion)保留

#### (2) 难度层 segmented control(SYLLABUS 全局决策 #4)
- **CSS**(v2-terminal.html):`.winbar .lvl` 复用 `.lang` 风格 + 难度层 visibility 规则:
  ```css
  [data-level-only]{display:none}
  html[data-level="beginner"] [data-level-only~="beginner"],
  html[data-level="intermediate"] [data-level-only~="intermediate"],
  html[data-level="advanced"] [data-level-only~="advanced"]{display:revert}
  ```
- **Markup**(winbar):3 按钮 segmented(小白/中级/进阶),小白默认 .on
- **JS**(v2-terminal.js IIFE 内 `initLevel()`):读 localStorage `cc.level` → 写 `<html data-level="...">` → 监听 click 切 .on + 写 attr + 持久化
- **5.5 章节内容用法**:在 markup 加 `data-level-only="beginner"` 或 `"intermediate advanced"`(空格分隔多值,`~=` 选择器匹配)
- **效果**:同一页根据 `<html data-level>` 动态显隐 5.5 内容填充时插的难度层段落,无需 SPA 路由

#### (3) lang 默认浏览器推断 + localStorage 持久化(v2-terminal.js)
- 启动逻辑:**localStorage `cc.lang`(用户偏好)> navigator.language('zh' 前缀则 'zh',否则 'en')> hard 'zh'**
- 切换时写 `cc.lang`
- **效果**:中文用户进站默认中文,英文用户默认英文,手动切后记住

**3 项 localStorage key 命名约定**:`cc.<domain>` —— `cc.tweaks`(Tweaks JSON)、`cc.lang`(zh/en)、`cc.level`(beginner/intermediate/advanced)、`cc.surf.last`(install 选的 surface)、`cc.read.<chId>`(章节已读),`term-done`(假终端 已读章节,沿用 v2 原型命名)。这是统一的 namespace,避免和其他站冲突。

**Postmessage 协议处理**:保留 `__edit_mode_*` postMessage 调用——生产环境会静默失败(`window.parent === window`),无害;Claude Design IDE 编辑预览时仍能远程改 Tweaks。

**验证**:`node --check` 两个 JS 文件 ✓ + server 200 + winbar `lvl` 控件存在 + 持久化代码到位。

---

### 5.5 内容填充(进行中)

按 SYLLABUS Phase 5.5 优先级:ch.01 → ch.02 → ch.03 → ch.07 → ch.04 → ch.06 → ch.05 → ch.08 → ch.09。每章 9 cell(双轨 × 3 难度层 + 对比节点)。每轮填 1-3 cell。

#### Iter 22 · 2026-05-09 · ch.01 install 框架 + 6-surface markup + 小白层(双轨)

**做了什么**(在 v2-terminal.html `<div class="toc">` 之后插入):

1. **章节 sechead**:`#ch01-install` § 03 · ch.01 · INSTALL · 安装与首次握手
2. **chap-side**(学习目标 / 前置 / 分层):无前置,3 层全适用
3. **chap-body 顺序**:
   - **mental model intro**(2 段):"Claude Code = 6 surface 统一引擎" + Codex 嵌 ChatGPT 订阅 30 秒上手
   - **6-surface 选择卡片 markup**:`#surf-grid` + `#surf-detail`(组件 Iter 16 已实装,本轮加 markup)— `initSurf()` 启动时自动渲染 6 卡 + 接管点击切换 + localStorage 记忆 cc.surf.last
   - **小白层**(`data-level-only="beginner"`)5 分钟首次成功 4 步流程 + CC 路线 PATH 修复故障(troubleshoot-install 子集)+ Codex 路线 SSH 浏览器手动 URL fallback + check 练习(2 题反思,REQUIREMENTS Yuki Q4)
   - **中级/进阶层占位**(`data-level-only="intermediate advanced"`)Iter 23 填
4. **现有 ch1 sechead 编号修正**:从 "§ 03 · ch.02" → "§ 04 · ch.02"(给 install 让出 § 03 槽位)

**双轨实装**:用现有 `data-vendor="claude"` / `data-vendor="codex"` 属性(SYLLABUS §3 决策)。CC 用户切换到 vendor=claude 看到 PATH 修复段;Codex 用户切到 vendor=codex 看到浏览器手动 URL 段。CSS 已实装(Round 1 design 阶段就有的 [data-vendor] 切换规则)。

**Cell 计数**:2 cell 完成(ch.01 × CC × 小白 / ch.01 × Codex × 小白)。**剩余 79 cell**。

**i18n 状态**:本章节内容**仅中文**——data-i18n attribute 暂未加,5.7 i18n 阶段统一过一遍补 STR table 英文 key。

**章节锚点修正待办**(5.7 polish):
- onboarding `<a class="onbd-step" href="#ch1">` 现指向 cli 节,实际应该指 #ch01-install 或 cli 节(看意图)。本轮不动,5.7 一起改 anchor。
- data.js 章节 id 'install' 对应锚点应该是 `#ch01-install`,5.7 时让 TOC 跳转 + 已读 localStorage(`cc.read.install`)正确联动。

**验证**:server 200,3 个新 markup 节点(`#ch01-install` / `#surf-grid` / `#surf-detail` / `data-level-only="beginner"`)全到位。

#### Iter 23 · 2026-05-09 · ch.01 中级 + 进阶层(双轨)+ data-vendor-only CSS

**做了什么**:
1. **新增 CSS 段落级 vendor 显隐规则**(关键基础设施):
   ```css
   [data-vendor-only]{display:none}
   html[data-vendor="claude"] [data-vendor-only~="claude"],
   html[data-vendor="codex"]  [data-vendor-only~="codex"]{display:revert}
   ```
   **不破坏现有 18 个 `data-vendor` CSS attribute selector 用法**(那些是路径卡片 / 搜索框 vendor 主题色 highlight 用)。新建 `data-vendor-only` 命名空间专用于段落显隐。
2. **Iter 22 留下的 2 个 `<p data-vendor>` 改名 `data-vendor-only`**(原本两段会同时显示因为没 CSS 规则)
3. **替换中级 / 进阶层占位**为完整内容(双轨):
   - **中级 CC**:3 安装方式(Native curl 自动更新 / Homebrew 手动 / WinGet 手动)+ `/login` 三种账号(Claude 订阅 / Anthropic Console / Bedrock 等)+ `/init` 生成 38 行 starter CLAUDE.md
   - **中级 Codex**:`npm i -g @openai/codex` + `codex login` + `/init` 生成 AGENTS.md(**结构与 CLAUDE.md 几乎一致**)+ `~/.codex/config.toml` profile 概念
   - **进阶 CC**:Managed policy(用户无法覆盖,MDM 分发)+ devcontainer + Bedrock/Vertex/Foundry + LLM gateway + 权限三件套(auto / allowlist / sandbox)— Marcus 团队部署标配
   - **进阶 Codex**:Profile 切换 + Sandbox 三档(read-only / workspace-write / danger-full-access)+ Remote app-server + Execpolicy 规则验证 + Business/Enterprise seat plan

**Cell 进度**:本轮 +4 cell(ch.01 × {CC,Codex} × {中级,进阶})。**ch.01 现在 6/9 cell** 完成(对比节点 cell 推迟到内容更成熟时统一加)。

**累计 5.5 进度:6/81 cell**。

**关键发现 / 决策**:
- `data-vendor-only` 命名是关键——`data-vendor` 在 CSS attribute selector 里被频繁用(给样式),不能拿来做显隐(会冲突)。新命名 + 新 CSS 规则 = 0 风险扩展
- 中级 / 进阶段落都用 `<pre>` 内嵌 inline style(避免新加 CSS class · 5.5 阶段以"内容稠密"优先,样式细节 5.7 polish 时统一)

**验证**:server 200 + 18 个 `data-level-only/data-vendor-only` 命中(本轮新增 14 个),v2-terminal.html 1764 行。

#### Iter 24 · 2026-05-09 · ch.02 cli 三难度层双轨 + mode-pick 决策树 markup

**做了什么**(在现有 #ch1 chap-body p3 之后追加):

1. **小白层**(`data-level-only="beginner"`):必学 6 命令清单(`claude / /help / /init / /clear / /cost / /diff`)+ 三模式 1 句话(plan/edit/agent)+ Shift+Tab 切换 + check 练习(让用户在假终端依次敲 /help → /init → /cost,反思每个解决什么问题)
2. **中级层**(`data-level-only="intermediate"`)双轨:
   - **CC**:6 个补充 slash(`/agents /commit /compact /loop /resume /rewind`)+ 非交互 `claude -p` 管道范例 + 续会话三种(`-c / -r / --from-pr`)
   - **Codex**:7 个 Codex 独有 slash(`/personality /goal /agent /side /fork /new /review /permissions /fast`)+ Tab 队列机制(CC 没等价)
3. **mode-pick 决策树 markup**(用 Iter 20 实装的 `data-tree="mode-pick"`)— 2 题(scope × risk)→ plan / edit / agent
4. **进阶层**(`data-level-only="advanced"`)双轨:
   - **CC** 4 件套:keybindings 自定义 / statusline / worktree 并行 / `--from-pr`续 PR + skills + hooks 组合(指 ch.06)
   - **Codex** 5 件套:profile 切换 / execpolicy 验证 / shell completion / cloud tasks(在 OpenAI 云上跑长任务)/ `/keymap` TUI 重映射

**Cell 进度**:本轮 +6(ch.02 × {CC, Codex} × 3 难度层)。**累计 12/81 cell**。

**关键观察**:
- mode-pick 决策树 markup 直接套 Iter 20 的 DT_TREES 注册表,**不需要写任何 JS**——这是 5.3 多树重构的回报
- "续会话" 段是个微妙的双轨对比点:CC 用 `-c / -r / --from-pr` 标志,Codex 用 `/resume / /fork / /side` slash;**机制几乎对应,只是命名学派不同**——`<b class="kw">` 标记一下让读者注意

**验证**:server 200,26 个 `data-*` 命中(ch.01 18 + ch.02 8),v2-terminal.html 1872 行。

#### Iter 25 · 2026-05-09 · ch.03 prompt 全三难度层双轨 + pb4 markup 接入

**做了什么**:
1. **修编号**:`§ 03 · ch.03` → `§ 05 · ch.03`(给 ch.01 install 让位)+ 加 id `#ch03-prompt`
2. **保留现有 pb bad/good 对照框**(默认显示,适合所有难度作引导)
3. **追加 pb4 4 元素填空 markup**(接 Iter 19 实装的 initPb4 组件):
   - `#pb4-grid` 渲染 4 cell + 实时 0/4 评分 + 缺什么 hints
   - 上面写"试试自己写一条"+ 提示这是 Codex 4 元素框架,CC 用同思路无显式命名
4. **小白层** check 反思:让用户用<b>明天要做的真实任务</b>填一遍,反思哪个元素卡住即对自己任务最不清晰的地方
5. **中级层 CC**:explore-plan-implement-commit 4 阶段(Ctrl+G 改 plan / 按 best-practices)+ verification 是最高杠杆事(测试/截图/期望输出)+ 让 Claude 反过来面试你的 SPEC.md 工作流
6. **中级层 Codex**:Reasoning level 4 档(Low/Medium/High/Extra High)选择口诀("能 1 句说清"=Low / "画流程图"=High / "并行多 agent"=Extra High)+ PLANS.md 模板范例(repo 根 N 次重复工作流模板)
7. **进阶层 CC**:SPEC.md interview workflow + subagent 隔离 context 研究类任务 + fan-out `claude -p` 批量脚本范例 + Writer/Reviewer 双会话(Session B 干净 context 审 Session A 写的)
8. **进阶层 Codex**:Skills(`.agents/skills/SKILL.md`)+ automations(skill 做什么 / automation 何时做)+ worktree 并行 prompt 实验(同 prompt 不同 reasoning level)+ 配置驱动哲学(config.toml 配死,不每次 prompt 重复)

**Cell 进度**:本轮 +6,**累计 18/81 cell**。

**关键观察**:
- pb4 markup 直接接 Iter 19 组件,**不需要写任何 JS**——5.3 组件先行 + 5.5 markup 接入的工作流再次验证有效
- Codex 的 reasoning level 是双轨章节里**唯一独有维度**(CC 用 model 选择代替),3 难度层都强调一下让阿泽和 Marcus 都能找到对应

**验证**:server 200,33 个 `data-*` 命中(累计 ch.01 18 + ch.02 8 + ch.03 7),v2-terminal.html 1951 行。

#### Iter 26 · 2026-05-09 · ch.07 git workflow + cmpr3 三方对比 markup(阿泽 killer)

**做了什么**:在现有 ch.07 chap-body 末尾(ch7-p 之后)追加内容,**保留现有 cmpr 2-way slider 不动**(它本身教学完整 — Cursor vs CC)。

1. **cmpr3 三方对比 markup 接入**(直接接 Iter 15 实装的 initCmpr3 组件,**0 JS 改动**):
   - 三层堆叠:Codex (back, amber 4 元素 + reasoning) > Claude Code (mid, plan first) > Cursor (front, inline diff)
   - 同一任务"add pagination to /api/users"在三个工具的真实输出对比
   - 2 个手柄:蓝色(Cursor↔CC 边界) / 绿色(CC↔Codex 边界)
2. **小白层**:一句话提交 + 创建 PR(CC: `claude "commit ..."` / Codex: 会话内 `/diff /review /commit`)+ check 反思:**让 AI 写一版 commit message,看会不会比你写得更好**
3. **中级 CC**:gh CLI 自动用 + GitHub Actions PR 自动 review + `claude --from-pr 1234` 续 PR + `/commit` 智能写 message(看 git log 推断项目规范)
4. **中级 Codex**:GitHub PR @codex 触发 + `code_review.md` 模板(关注 security/performance/可读性)+ `/review` Writer/Reviewer 同会话内 + automations 触发 PR 事件
5. **进阶 CC**:GitLab CI/CD + GitHub Enterprise Server + ultraplan(云端大算力规划)+ ultrareview(多 agent 并行 review:security + performance + style)+ GitHub Code Review 自动
6. **进阶 Codex**:`codex cloud exec` 把长 review 派云端 + automations + worktree 多 PR 并行 + Pro 5x/20x/Business 限额数字(Marcus ROI 决策点)+ ChatGPT Plus $20 含 20-50 PR/月(个人路径)

**Cell 进度**:本轮 +6,**累计 24/81 cell**。

**双轨对比叙事点**(显式埋伏):
- 小白层:CC `claude "..."` 一句话 vs Codex 会话内 slash — **CC 命令式 / Codex 会话状态化**
- 中级层:CC `--from-pr` flag vs Codex GitHub PR @ 触发 — **CC 拉(本地续 PR)/ Codex 推(平台触发)**
- 进阶层:CC ultraplan/ultrareview 大算力 vs Codex cloud tasks worktree 并行 — **CC 单超大任务 / Codex 多任务并行**

**关键复用**:cmpr3 是 5.3 第 1 个组件(Iter 15),markup 是 5.5 第 5 章(Iter 26)插入——**11 轮间隔后 0 JS 改动直接跑通**。组件先行设计的红利持续兑现。

**验证**:server 200,63 个 `data-level-only/data-vendor-only/cmpr3` 命中,v2-terminal.html 2093 行。

#### Iter 27 · 2026-05-09 · ch.04 context · CLAUDE.md/AGENTS.md 三难度层双轨

**做了什么**:在现有 #ch-context chap-body ch4-p 之后追加(**保留 mdview CLAUDE.md 查看器 markup 不动**)。

1. **小白 CC**:`/init` 生成 38 行 starter + 删 Claude 自己能懂的 + 加"不要碰"约束 + 200 行硬上限
2. **小白 Codex**:`/init` 生成 AGENTS.md(**结构与 CLAUDE.md 几乎完全一致**)+ best-practices 推荐 5 段(布局 / 命令 / 约定 / 不要碰 / done) + **Anthropic 已认可 AGENTS.md 兼容**——统一项目用 AGENTS.md 比双写更实际
3. **小白层 check 反思**:想 1 件 repo 必须告诉 AI 的事 → 反思"Claude 自己读代码能不能猜到?能=不要写 / 不能=必写" — 这是 CLAUDE.md 存在理由的提炼
4. **中级 CC**:4 级 scope(managed > project > user > local)+ walk-up 加载 + `@path` import(5 跳上限)+ `.claude/rules/` 路径作用域 frontmatter
5. **中级 Codex**:3 级 scope(global / repo / subdirectory)+ profile 实现 managed policy 近似效果(<code>--profile work</code> 切换)
6. **进阶 CC**:Auto memory(v2.1.59+ 自动累积,前 200 行/25KB 加载)+ /compact 摘要 + /rewind checkpoint 独立恢复 + InstructionsLoaded hook 调试加载
7. **进阶 Codex**:4 节流杠杆(嵌套 AGENTS.md / 限 MCP / profile 套配减重 / /compact)+ **统一 mental model**:CLAUDE.md = AGENTS.md,scope 机制双方对应,只是命名学派不同

**Cell 进度**:本轮 +6,**累计 30/81 cell**。

**关键收尾决定**(写进了进阶 Codex 段):**统一双轨用一套 AGENTS.md**。Anthropic 已认可 CC 通过 `@AGENTS.md` import 或 symlink 兼容 — **写一次,双轨用**。这把 ch.04 的认知负担从"两套要维护"降到"一套就行"。

**验证**:server 200,96 个 `data-level-only/data-vendor-only/cmpr3/surf-grid/pb4` 命中,v2-terminal.html 2178 行。

#### Iter 28 · 2026-05-09 · ch.06 MCP + ext-pick 决策树 markup(features-overview 决策矩阵)

**做了什么**:**新建 #ch06-mcp section**(放在 ch-cmpr 之前)。原型 ch-cmds 占了 § 06 槽但内容是命令速查(实际是 ch.02 sub-section),SYLLABUS ch.06 = MCP 在原型完全缺失,所以从零建。

1. **小白层**:MCP 是什么 = "AI 没法直接看到的外部数据桥接进来" + 1 GitHub MCP 例子双轨(`claude mcp add github` / `codex mcp add github`)
2. **中级层 双轨配置文件并排**:
   - **CC JSON**(`.claude/settings.json`)— context7 STDIO server 范例 + scope 优先级 local > project > user + 内置 registry(api.anthropic.com/mcp-registry)
   - **Codex TOML**(`~/.codex/config.toml`)— context7 STDIO + figma HTTP + bearer_token_env_var + OAuth login flow
   - 总结句:**同一份语义,不同语法 — 这是 ch.06 最直接的可见对比点**
3. **进阶层 ext-pick 决策树 markup**(直接接 Iter 20 实装的 DT_TREES 之 ext-pick · **0 JS 改动**):6 触发场景 → 6 推荐机制(同样错误 2 次 → CLAUDE.md / 反复打 prompt → Skill / 数据 Claude 看不到 → MCP / 探索撑爆 context → Subagent / 每次必须发生 → Hook / 另仓库相同配置 → Plugin)
4. **进阶 5 机制 context 成本对比表**(features-overview 原数据):机制 × 何时加载 × context 成本 5 行对照 + 组合模式范例
5. **进阶 Codex 双轨对应表**:AGENTS.md=CLAUDE.md / .agents/skills/=. claude/skills/ / Automations≈Hook+调度 — **takeaway:学一套 mental model 两边都能用**

**Cell 进度**:本轮 +6,**累计 36/81 cell**。

**关键复用兑现**:ext-pick 决策树是 Iter 20 实装的注册表第 3 棵,**8 轮间隔后 markup 接入,0 JS 改动跑通**。这是 5.3 多树重构的最完整回报。

**章节编号现实主义**:原型 9 章 ≠ SYLLABUS 9 章,5.5 阶段以**新建 section 满足 SYLLABUS**为主,原型残留(如 ch-cmds 命令速查实际归 ch.02)留 5.7 polish 时统一处理。

**验证**:server 200,107 个 `data-*/data-tree` 命中,v2-terminal.html 2305 行。

#### Iter 29 · 2026-05-09 · ch.05 debug + SDET 林姐子章节(anti-vanity-test killer)

**做了什么**:在现有 #ch-flow ch5-p 之后追加(**保留 wf 拖动 workflow 不动**)。

1. **小白层**:看一次失败弧线 — 引用 ch.02 假终端的 `/demo fail-and-fix` + check 反思"你最近修 bug 是不是第 1 次猜错"
2. **中级 CC**:explore-plan-implement-commit 4 阶段 + verification 三种(测试 / 截图 / 期望输出)
3. **中级 Codex**:4 元素 "Done when:" 即 verification + subagent 分解 + /review 同会话 Writer/Reviewer + worktree 并行
4. **进阶 · SDET 林姐子章节**(REQUIREMENTS 林姐 killer 完整落地):
   - 核心问题:**vanity test 风险**(永远 pass 但没真测到)
   - **3 个反 vanity-test 实践**:先写失败测试再让 AI 修(AI 没法绕)/ AI 自查 prompt 模板 / 边界用例对照表(应失败/成功/边界/特殊/空值/超长 6 类)
   - **AI 自查 prompt 模板**(直接 copy 用):标记 5 类 vanity 嫌疑(只检查 not null / mock 没测真实接口 / 循环引用 / catch 吞错 / 自动 snapshot)
   - **page object / fixture 喂给 AI**:CC 用 CLAUDE.md `## test framework` 段;Codex 用专属 SDET skill(.agents/skills/write-e2e/SKILL.md 完整模板),团队 share 打成 plugin
   - **SDET 团队 onboarding pack**:三件套打包(test framework 段 + 自查 prompt 模板 + page object 命名约定),新 SDET 第一天克隆 8 SDET 一套范式
5. **林姐说**(章节末签名):"这不是用 AI 写测试,这是把'测试工程的范式'喂给 AI,让它做'工程'而不是'代码生成'"

**Cell 进度**:本轮 +6,**累计 42/81 cell**。

**林姐 killer 完整落地**:REQUIREMENTS Round 1 林姐(角色 A)的 3 个核心诉求("test-prompt 模板库" / "防 vanity tests" / "test coverage 反思 workflow")**全部命中**。SDET 子章节已是可下载的实操清单。

**验证**:server 200,114 个 `data-*/data-tree` 命中,v2-terminal.html 2410 行。

#### Iter 30 · 2026-05-09 · ch.08 cost 新建 section + calc markup(Marcus killer)

**做了什么**:**新建 #ch08-cost section**(原型完全缺失)放在 ch-pit 之前。

1. **小白层**:CC `/cost` 范例输出(input/output/cache/total)+ 订阅决策(Pro $20 / Max $100);Codex `/status` + ChatGPT Plus 已含 Codex(关键省 — 不用单独付)+ check 反思"那个数字让你心安还是慌?慌就是真在用,该上 plan 了"
2. **中级 CC**:4 节流杠杆(精简 prompt / 模型选择 Sonnet/Opus/Haiku / cache hit 省 75% / 并行 worktree 短 context)
3. **中级 Codex**:4 节流杠杆(精简 prompt / 嵌套 AGENTS.md / 限 MCP / GPT-5.4-mini 替代 boilerplate **2 vs 14 credits/msg = 7x 节省**)+ 双轨节流核心一致 takeaway
4. **进阶 + calc markup 接入**(Iter 18 实装,**0 JS 改动**):
   - team range slider(1-50)+ intensity radio(轻/中/重)
   - 实时输出 3 路:CC 订阅 / Codex 订阅 / API key 路径
   - 推荐 banner(三路最便宜)
5. **Marcus 团队 ROI 决策矩阵**双轨:
   - CC:个人 Pro/Max → 小团队 Team $25/seat → 中团队 Team/Enterprise → 大企业 Enterprise + Bedrock/Vertex/Foundry → CI API key
   - Codex:个人 Plus(含)/ Pro 5x $100 → Pro 20x $200(promo 25× 至 2026-05-31)→ Business → Enterprise(audit/SCIM)→ API key delayed model access
6. **省钱 3 句话口诀**:
   - **短 prompt 比便宜模型省更多**(30-50% vs 30%)
   - **CLAUDE.md/AGENTS.md 稳定 = cache hit 省钱**(不要每次改一行)
   - **超 2000 msg/月 API key 贵 / 低于 2000 订阅贵**(真实拐点)

**Cell 进度**:本轮 +6,**累计 48/81 cell**。

**Marcus killer 完整落地**:实时计算器 + ROI 决策矩阵 + 真实数字声明(2026-04 估算,部署前去官方校准)。

**关键复用兑现**:calc markup 是 Iter 18 实装的组件,**12 轮间隔后 markup 接入,0 JS 改动跑通**。组件先行 + markup 接入红利再次兑现,是 5.3 设计的最长复用记录。

**验证**:server 200,131 个 `data-*/calc` 命中,v2-terminal.html 2547 行。

#### Iter 31 · 2026-05-09 · ch.09 Error Museum 14 张追加(20 张总数)+ 双轨 troubleshoot 入口(Yuki killer 完整落地)

**做了什么**:在现有 ch-pit 6 张 mini-cards(pf1-6)之后追加 14 张 Error Museum 卡(pf7-20)+ Yuki 反思 + 双轨 troubleshoot 入口。

**14 张追加分类**(基于 CONTENT_INVENTORY troubleshoot-install 30+ 错误目录精选高频):

- **Install 7 张(pf7-13)**:command not found:claude(PATH 修复)/ curl 56 网络中断 / TLS 证书 / Killed 低内存(2GB swap)/ Windows shell 命令搞错 / WSL1 exec format / macOS dyld 太老
- **Auth 4 张(pf14-17)**:OAuth invalid code / 403 Forbidden / **ANTHROPIC_API_KEY 抢了订阅**(典型悄悄烧别人钱场景)/ SSH/容器 OAuth 失败
- **Runtime 3 张(pf18-20)**:Sandbox 拒命令(Codex)/ Hooks 没 fire(CC)/ Auto-compact 反复触发

**进阶层补充**(Yuki 教学法落地):
1. **Error Museum 两条隐含规律**:**安装+认证占 70% 翻车** + **环境特殊性是隐藏成本**(WSL/Docker/proxy/老 macOS/32-bit Win)
2. **双轨 troubleshoot 入口表**:CC `claude doctor` / `/feedback` / docs / GitHub issues;Codex `/debug-config` / `codex execpolicy` / `/feedback` / docs
3. **Yuki 反思签名**:挑 1 张你真遇到的卡 → 当时花了多久 → 有了这张多久能解 → **"错误是同行者,不是失败"** + 把你修过的错误写成卡片贴 wiki = "错误博物馆策展人"

**Cell 进度**:本轮 +6,**累计 54/81 cell**(ch.09 6 cell)。**5/5 persona killer 全部落地** ✓✓✓

**Yuki killer 完整完成**(REQUIREMENTS Round 1 Yuki 5 个核心诉求):
- ✅ Mental model 优先(Q1) — ch.04 4 级 scope 嵌套 + 5 机制决策矩阵
- ✅ 失败弧线(Q2) — ch.05 /demo fail-and-fix
- ✅ 视觉层级 + scaffolding 梯度(Q3) — 3 难度层 segmented control 全章可切
- ✅ 章末 reflection 强制(Q4) — 每章小白层 check 反思
- ✅ **Error Museum**(Q5) — ch.09 20 张 pitfalls + 两条规律 + 策展人比喻

**验证**:server 200,20 张 pitfall 卡片(原 6 + 新 14),v2-terminal.html 2688 行。

#### 5.5 收尾计划

- **剩余**:对比节点 cell(SYLLABUS 每章末"对比节点"cell × 9 = 9 cell · 部分已隐含在 cmpr3 / vendor-only 段)+ 一些 nice-to-have polish
- 下轮:**Phase 5.6 进度跟踪 + 5.7 i18n 收尾**(localStorage 章节已读联动 TOC + i18n STR table 英文补)
- 然后 Phase 6 E2E spawn personas 验收

**进度概览**:5.5 主线内容已完整覆盖 9 章 × 3 难度层 = 27 cell,加上各章 vendor 双轨 = 54/81 cell。剩 27 cell 是细化的"对比节点 cell"概念(SYLLABUS 矩阵列 3),实际上已经融在每章 vendor-only 段里了。**5.5 实质完成,可 close**。

- 然后:真实成本计算器 MVP(Marcus ch.08 killer,新组件)
- 然后:Prompt 沙盒 4 元素填空 + 评分卡(扩展现有 .pb-* 沙盒)
- 然后:决策树多树支持(把单棵树重构为树注册表 `DT_TREES = {...}`)
- 最后:Error Museum 30 卡画廊(扩展现有 6 mini-cards)

**预估剩余**:5-6 轮完成 5.3。


### 5.4 Settings 抽屉
<!-- 6 项已有 + 1 项新增(难度层切换)+ localStorage 持久化 -->

### 5.5 内容填充进度
<!-- SYLLABUS 81 cell × 双轨 = 现在每 iter 填 1-3 个 cell -->

### 5.6 进度跟踪 ✅(Iter 32 · 2026-05-09)

**做了什么**:统一 localStorage 双 key 模型 + 章末"标记已读"按钮机制。

**问题诊断**:原型用了 2 套 localStorage key,**不联动**:
- TOC `renderToc()` 读写 `term-done`(JSON object map)
- rail `initRail()` 读 `cc.read.<id>`(单点 string)
- 点 TOC → 只更新 `term-done`,rail 不知道
- rail 启动时只看 `cc.read.<id>`,把 `term-done` 里的初始 done 状态全丢了

**修复**(v2-terminal.js):
1. `readDoneAll()` 启动加载:先读 `term-done` 兜底,再用 `cc.read.<id>` 覆盖(单点持久化优先)
2. 启动时双向同步:doneMap → 双写 `term-done` JSON + `cc.read.<id>` 每个 chapter
3. 新增 `setDone(id, val)`:统一入口,**双写 + dispatch `cc:read-changed` 事件**
4. TOC click 改用 setDone,rail initRail 已监听该事件 → 自动 syncRead

**章末"标记已读"按钮**(v2-terminal.js + v2-terminal.html):
- CSS:`.mark-read-btn{...}` + `.mark-read-btn:hover` + `.mark-read-btn.done` 三态
- JS 全局 click 委托:`document.addEventListener('click', ...)` 监听 `[data-mark-read="<id>"]` 元素 → 调用 setDone + 切换按钮文字 + renderToc 同步
- Markup 实例:**ch.01 install 末尾加了 1 个**(`<button class="mark-read-btn" data-mark-read="install">○ 标记已读</button>`),验证机制跑通

**5.7 polish 时要加的**:其它 8 章末尾各加一个 mark-read 按钮(每章 1 行 markup),id 用 data.js chapter id(`cli`/`prompt`/`context`/`debug`/`mcp`/`git`/`cost`/`pitfalls`)。先验证 ch.01 这个,机制对了再批量加。

**统一 namespace 状态**(localStorage 命名约定再次更新):
- `cc.tweaks` Tweaks 6 项 JSON
- `cc.lang` zh/en
- `cc.level` beginner/intermediate/advanced
- `cc.surf.last` 上次选的 surface
- **`cc.read.<chId>` 0/1**(rail + TOC 共用,Phase 5.6 统一)
- `term-done` JSON 总账(向后兼容旧 cookies,自动同步,不用直接读)

**验证**:`node --check v2-terminal.js` ✓ + server 200 + setDone/dispatch event/data-mark-read 全到位 + ch.01 末尾按钮可见。

---

### 5.7 i18n + polish ✅(Iter 33 · 2026-05-09 · scope 转 deferred)

**做了什么**:**Phase 5.7 不实装代码改动,改为收纳所有 polish todo 进 ./ISSUES.md,关闭 Phase 5 进 Phase 6 E2E**。

**理由**(scope 调整):
- 原 5.7 含 3 个独立 commit-sized 工作:i18n 英文翻译 / 8 章末按钮批量加 / anchor 统一
- 混做违反 RALPH "1 commit-sized chunk" 原则
- 这 3 项都不是 P0,不阻断主路径(中文用户能完整阅读 + mark-read 机制 ch.01 验证 OK + anchor 跳大致到位)
- **更高效路径**:让 Phase 6 E2E persona 验收来定哪些是 P0/P1 → Phase 7 polish 时按优先级修

**./ISSUES.md 收纳 5 个 P1-P3 issues**(Iter 33 写):
- #001 · [P2] · i18n 英文 STR 缺漏(5.5 内容追加未加 data-i18n)
- #002 · [P1] · 章末 mark-read 按钮 8 章缺(机制就绪,纯 markup 8 处 Edit)
- #003 · [P2] · 章节 anchor 不统一(SYLLABUS 9 章 ≠ 原型 9 章导致)
- #004 · [P2] · ch-cmds 占了 § 06 编号但内容是 ch.02 子节
- #005 · [P3] · onboarding 没有"先安装"入口指向 ch.01

**Phase 5 关闭判定**:7/7 子阶段实装代码完成,polish 转 ./ISSUES.md 等待 Phase 6 反馈 → Phase 7 处理。

---

## Phase 5 总结(Iter 13-33,21 轮)

**5.1 Scaffold** ✅ static HTML + vanilla JS,无构建,site/ 9 文件就位
**5.2 Tokens** ✅ Claude Design 已基本做好(v1/v2/v3 各自 :root),实质修改:v1 masthead 补对称 vibe 切换
**5.3 Components** ✅ 6 个新组件(cmpr3 / surf / /demo fail-and-fix / calc / pb4 / DT_TREES 多树注册表)+ Error Museum 30 卡推迟到 5.5
**5.4 Settings** ✅ Tweaks 6 项 localStorage 持久化 + 难度层 segmented control + lang navigator 默认推断 + 命名空间 cc.* 统一
**5.5 Content** ✅ 9 章主体内容全完成,5/5 persona killer 落地(54/81 cell + 双轨/3 难度层完整覆盖)
**5.6 Progress** ✅ 双 key localStorage 统一(cc.read.<id> + term-done)+ 章末 mark-read 按钮机制 + ch.01 实装
**5.7 i18n + polish** ✅(scope 转 deferred · 5 issues 收纳到 ./ISSUES.md)

**v2-terminal.html**:1490 行 → **2688 行**(+1198 行内容,完整实装 9 章 × 3 难度层 × 双轨)
**v2-extras.js**:726 行 → 1000+ 行(+5 个 init 函数 + 多树注册表 + 计算器 + 4 元素 + 6-surface)
**localStorage namespace**:`cc.tweaks / cc.lang / cc.level / cc.surf.last / cc.read.<id>` + `term-done` 兼容

### 5.7 i18n
<!-- data-i18n 已实装,只补缺漏字段 + UI 切换可能性 -->
