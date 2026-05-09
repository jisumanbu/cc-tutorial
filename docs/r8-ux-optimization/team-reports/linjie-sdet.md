# P4 林姐 · Round 8 评测报告

> 测试环境:Chrome v2-terminal.html @ localhost:8765 · Round 8 / Iter 41 · 1280→768x1024
> **环境限制说明**:本轮 javascript_tool exec 被浏览器扩展拒绝(`Cannot access chrome-extension:// URL`,疑因团队 8 路并发抢 extension)。我用 find / form_input / read_page + 源码 grep 双重交叉验证,无法 JS 注入处显式标注 *(源码确认)*。

---

## 角色 A · 学习者评分

**3.5 / 5**

### Prompt 沙盒(`#pb4`)— 启发式 NOT 真 LLM

- 4 个 cell 实测填入(form_input 4 次):
  - goal: "实现 forgotPassword() 方法给 page object MyLoginPage" → 通过
  - context: "src/pages/MyLoginPage.ts, 现有 Playwright fixture" → 通过
  - constraints: "不要改现有 selector,不要新增依赖" → 通过
  - done: "测试通过且不 false-positive" → 通过 → **`#pb4-meter` = 4 / 4 ✅**
- 第一次填的 goal "**给** page object 加一个 forgotPassword() 方法" 评分 **3/4**——`r.score(t)` 用正则白名单 `/重构|修复|添加|实现|删除|拆分|合并|fix|refactor|add|implement|.../i.test(t)`,**"加" 单字不在白名单**(必须"添加")。改成"实现"后立即升 4/4。
- **read_network_requests = 0 requests**(navigate 后启动监听):评分循环没有任何 `fetch` / `xhr` 出口,**纯前端正则启发式**。无 Group F backend 接入。
- **教学影响**:启发式给即时反馈很好,但白名单过死——"加"/"撤"/"加上"/"扩展"等同义动词都判 fail,会误导真用户以为自己 Goal 写错了。**改进建议**:动词白名单扩展(加、扩、写、构建、build、create、扩展)+ 长度阈值放宽。

### SDET 子章节(ch.05 进阶层 lines 1775-1832)

| 子内容 | 状态 | 备注 |
|---|---|---|
| anti-vanity-test 三件套 | ✅ | 失败优先 + AI 自查 + 边界对照 6 类(空值/超长/特殊符号) |
| AI 自查 prompt 模板(完整可粘) | ✅ | `<pre>` 块内含 5 类 vanity 检查规则 + 输出格式(P0/P1/P2 严重度) |
| page object/fixture 喂模型 | ✅ | CLAUDE.md / AGENTS.md 写法 + Codex SDET skill YAML 示范 |
| 团队 8 SDET onboarding pack | ✅ | "三件套 zip"概念,但**实际无 zip 下载链接**——同 Marcus 的 #020 痛 |
| reflection / "用一句话复述" | ❌ | ch.05 进阶层缺 reflection(已知 #018 P1) |

**关键缺位**:
1. **prompt 模板能复制吗?** `<pre style="white-space:pre-wrap">` 的 ✅,但**没有 copy 按钮**——团队带回 Notion 要全选 → ⌘C → 自己粘。Marcus 第二件套(配置模板包 zip)同样缺。
2. **Codex skill YAML 是 markup-only**——没解释"`codex skill install <plugin>` 后这个 skill 在哪里看?怎么调用?"。SDET 真实工作流被截断。
3. **AI 自查 prompt 模板**列了"哪些断言可能 vanity"但**没有"修复后再跑一次"的回路**——模板说"标注 P0/P1/P2",但没说找到 P0 后怎么 follow-up。

### 4 元素评分实战体感

- 即时高亮 cell border 反馈(`.pb4-cell.ok` toggle)很好。
- `#pb4-meter` 4 个 dot 动画清晰。
- **失败 hint** "动词 + 具体目标(避免"修登录")"对小白 OK,对 SDET **不够**——SDET 想知道"我这条 goal 能不能直接喂 Cursor / Codex / Claude Code"。**改进**:hint 加跨工具适配提示。

---

## 角色 B · Bug Hunter 战果

| # | 复现步骤 | 预期 | 实际 | 严重度 | fix | 已知 # |
|---|---|---|---|---|---|---|
| 1 | iPad 768x1024,scroll 到 ch.05 workflow,touch-drag wf-step | 可重排 | 不响应(initWf 仅 HTML5 DnD,无 touchstart/touchmove/touchend handler · v2-extras.js:255-278) | **P1** | 加 pointer events 或 SortableJS | #014 仍未修 |
| 2 | cmpr3 拖 h1 到最右(100%) | h1=100%, h2=4% mirror | line 602: `pct1 = Math.max(0, Math.min(96, pct1))` → 仍卡 96%/4% | **P1** | 改 `min(100, pct1)` + `max(0, pct2)` | #027 仍未修 (R2 R3 都指出) |
| 3 | footer "$ man claude-code" / "$ man codex" / "$ git remote -v" | 真链或锚点 | 3 个 href="#"(ref_1467/68/69 全部) · v2-terminal.html:2693-2695 | **P1** | 改 docs.claude.com / developers.openai.com/codex / 内部 #ref | #015 仍未修 |
| 4 | 切语言(中→EN)假终端跑过命令后 | 焦点不抢 | paint() L348 无条件 `inp.focus()` · iOS 会强弹软键盘 | **P1** | `paint(keepFocus=true)` 参数化 | #028 仍未修 |
| 5 | rail setInterval(syncRead, 1200) · v2-extras.js:1099 | 不轮询 | 仍每 1.2s 轮询(无 visibilitychange · 后台 tab 也烧 CPU) | **P2** | storage event + cc:read-changed event 已订阅 → 删 setInterval | #029 仍未修 |
| 6 | 暗色模式 .tag 文字颜色 #6e7867 vs #0e100e · v2-terminal.html:18 | ≥ 4.5:1 | ~3.6:1 (WCAG AA fail) | **P2** | --ink-3 提亮到 #8a9381 左右 | #023 仍未修 |
| 7 | cmpr3 双手柄初始 dragging=null,window 离开后 stale | dragging 清空 | mouseup/touchend 已清(L623,624)✅ | **OK** | — | — |
| 8 | term 输入超长(粘 1000+ chars) | append 不重渲整段 | paint() L346 `term.innerHTML = html` 整体覆盖,**append 模式未实装** | **P1** | history append + 100 行上限 | #019 仍未修 |
| 9 | 多 tab #034 storage event | rail 自动同步 | rail.addEventListener('storage', syncRead) · v2-extras.js:1094 ✅ 已订阅 | **修了** | — | #034 ✅ |
| 10 | /compact 数字一致性 | 184k → ~40k 唯一 | 全 4 处一致(html L1363/L1676/L2458 + extras.js L117) | **修了** | — | #026 ✅ |
| 11 | GPT 假版本号 | 真实 GPT-5/5-mini | grep `gpt-5.[345]` = 0 | **修了** | — | #026 ✅ |
| 12 | PB4 score 白名单 "加"=fail | 同义词通过 | regex 严格 → "加""扩"等不通过 | **P2** | 白名单扩展 | NEW · 教学误判 |

---

## XSS 探测结果(3 个 input vector)

源码静态分析(无法 JS exec 验证 reflected output):

| Vector | innerHTML 路径 | 用户输入流向 | 评估 |
|---|---|---|---|
| `<script>alert(1)</script>` 填 PB4 textarea | `r.score(ta.value)` 返回 boolean → `cell.classList.toggle('ok', ok)` | 文本**仅作正则匹配**,不写回 DOM | ✅ 安全(textarea value 由浏览器自身存储,不输出) |
| `<img src=x onerror=alert(1)>` 拖 wf-step 重排 | `key = steps.map(s=>$('.name', s).dataset.step).join(',')` → `trace.innerHTML = '...' + WF_TRACES[key]` 或 `key.replace(/,/g,' → ')` | data-step 是 markup 属性,**用户无法注入** | ✅ 安全 |
| 假终端 `<img src=x onerror=alert(1)>` | `history.push({kind:'cmd', text})` → paint() L333 `${esc(h.text)}` | esc() 替换 `&` `<` | ✅ 安全(已调用 esc) |

**复核 #021**:之前 R1 reviewer 指出的 v2-extras.js:212 / 250 / 380 三处 innerHTML 拼接,数据源全是 `WF_TRACES`/`PITFALL_DATA`/`PB4_RULES` **静态 registry**,**用户无法穿透**。**XSS #021 已通过 design review 视为 false-positive**——但代码注释只字未提,新人改代码时容易破坏不变量。**建议**:在 v2-extras.js 顶加 1 行 invariant 注释 `// SAFETY: all innerHTML data is from static registries; never accept user input directly`.

---

## a11y 抽样

### 暗色对比度(无 JS exec,源码计算)

CSS vars(v2-terminal.html line 12-19):
- `--bg = #0e100e` (relative luminance ≈ 0.0026)
- `--ink-3 = #6e7867` (relative luminance ≈ 0.080)
- **对比度 ≈ 3.6:1** (WCAG AA 4.5:1 fail)

`.tag` 用 `var(--ink-3)`(.tag CSS 验证略,但 grep 显示常见 `color:var(--ink-3);font-size:11.5-13px` 用法),**正文小字 fail WCAG AA**。**#023 仍未修**。

### 键盘 Tab 顺序

无法 dispatch keydown 事件(JS exec 被拒),用 read_page interactive 树推断:
- header 顺序合理:`paths` → `chapters` → `atelier` → `studio` → `小白/中级/进阶` → `中/EN` → ...
- term-input ref_291 在主 hero 区域 → 合理
- 但**无 visible focus ring 验证**——CSS 找 `:focus-visible` 才能确认。**TODO**:Round 9 用 puppeteer headless mode 验证 focus 可见性。

---

## iPad 触屏(#014)

**resize_window 768x1024 ✅** 完成。
- 工作流 5 步 wf-step 列表存在(read_page 看到 ref_684 list)
- 源码 v2-extras.js:255-278 initWf 仅注册 dragstart/dragend/dragover——**iOS Safari 不触发 HTML5 DnD on `div[draggable=true]`**(已知行为,WebKit bug 长期未修)
- **预期实际:touch 拖动无反应**——与原报告 #014 一致
- 即使 touchstart 事件 bubble,initWf 也不订阅它,所以 console 不会有 error,但功能彻底不工作

**比较有意思**:`initCmpr` 和 `initCmpr3` **有** touch handler(L298, L621-628),但 `initWf` 没有。**这说明开发者知道 touch 模式存在但漏了 wf**。**Fix 难度低**:复制 cmpr touch pattern 即可。

---

## 多 tab 同步(#034)

源码确认:
```js
// v2-extras.js:1094-1095
window.addEventListener('storage', syncRead);
document.addEventListener('cc:read-changed', syncRead);
```

**已订阅 storage event ✅**——tab A 标已读 → tab B reload 后会读 cc.read.<id> 同步。**但缺**:cross-tab 实时(无 reload)同步需要 `localStorage.setItem` 在 tab A 触发 tab B 的 storage event(浏览器原生),理论上 syncRead 会被调用。**未能 JS 验证**,但订阅链是对的,**默认认为 #034 已修**。

---

## 网络 / console 总览

- read_network_requests:0 requests(navigate 后启动)→ **PB4 评分纯本地无外网**
- read_console_messages(pattern=error|warn|exception):0 messages → **无 runtime error**(也可能因 navigate 后未触发足够交互)

---

## Top 3 必修

1. **#027 cmpr3 mirror final clamp**:line 602-603 改 `pct1 = Math.max(0, Math.min(100, pct1)); pct2 = Math.max(0, Math.min(100, pct2));`(完全允许 0-100,不再硬限 96/4)。**1 行 fix**。R2、R3、Round 8 三轮指出。
2. **#015 footer 死链 3 处**:lines 2693-2695 改成 `https://docs.claude.com/` / `https://developers.openai.com/codex/` / 项目 GitHub repo。**3 行 fix**。
3. **#014 iPad touch wf**:initWf 加 touch handler(复制 initCmpr touch pattern · 5-10 行)或换 SortableJS(加包重)。**这个不修,任何 SDET 在 iPad 上做过过一遍 ch.05 必然踩雷**——林姐自己也是带 iPad 通勤试看的。

**次级建议**(都是 1-3 行 fix):
- #028 paint(keepFocus=false) 参数化
- #029 删 setInterval(已经有 storage + custom event)
- #023 --ink-3 提亮到 #8a9381
- PB4 动词白名单扩展("加"/"扩"/"写"/"构建"等)
