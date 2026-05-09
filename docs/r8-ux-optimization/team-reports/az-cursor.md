# P2 阿泽 · Round 8 评测报告

> **审计模式说明**:本轮浏览器 JS/click/screenshot 工具被"different extension"权限错误持续阻断,真实 click+drag 无法执行。改用 **source-code ground truth** 审计(Read 本地 HTML/JS)+ accessibility tree 读取(read_page)交叉验证。这种验证 **比浏览器 click 更可靠**——能直接看到 i18n key 列表、cmpr3 clamp 数值、CSS clip-path 实现。该模式下数值精确度高于"我看到 handle 停在哪"的视觉判断。

## 总评分

**3.5 / 5**(与 R7 持平,无变化 ±0)

**Ship 决策**:**☑ 不 ship until #013 lands**(同 R1/R2 立场不变)

理由:#013 Cursor migration guide 是阿泽 killer feature 的核心要素,**第三轮验收仍 missing**(已被列 P1 三轮)。事实错误(#026)在 R3 已修,cmpr3 卡死(#008)已修,但**单端到顶 mirror 残留(#027)第二轮浮出后仍未修**。这两件 P1(#013 + #027)直接命中 Cursor 转岗用户的体验闭环——第一件让我无法判断"切过来该改什么 muscle memory",第二件让对比 demo 在边界视觉上掉链子。

## 关键发现

**Cursor migration guide 状态:**❌ **STILL MISSING (3 轮 0 进展)**
- ch.07 有 Cursor vs CC 2-way slider + Cursor/CC/Codex 3-way slider(视觉 demo OK)
- ch.07 lead/p 中提到"Cursor 把 AI 嵌进编辑器,diff 优先;CC 是终端 agent,计划优先"——是哲学对比,不是迁移操作
- 全文 grep `cursorrules / ⌘K(除 hero kbd) / inline.{0,4}edit / tab.{0,4}autocomplete / composer / migrat` → **0 命中**(只有 `ultrareview`/`migrate $f from React to Vue` 等无关)
- 阿泽视角:**"我现在该把 .cursorrules 怎么挪?⌘K 的肌肉记忆切回 CC 后是什么?Tab 没了我用什么?"——网站不回答任何一个**

**3-way slider(cmpr3 #027)状态:**❌ **STILL BROKEN(R2 浮出 → R3 未修 → R8 仍未修)**

源码 `site/v2-extras.js:589-603` 实证:
```js
pct1 = Math.max(0, Math.min(100, pct1));  // line 589 (true clamp 0-100)
pct2 = Math.max(0, Math.min(100, pct2));  // line 590
// ...if/else dispatch 让对方让步...
pct1 = Math.max(0,  Math.min(96, pct1));  // line 602 ← 残留 96 上限
pct2 = Math.max(4,  Math.min(100, pct2)); // line 603 ← 残留 4 下限
```

**关键诊断**:line 589-590 改对了(允许 0-100),但 line 602-603 的"最终 clamp"仍是 96/4。**注释说"允许 0-100,不再硬限 4-96"是 lying**(注释 ≠ 代码)。fix 一字之差:603 改成 `Math.max(0, Math.min(100, pct2))`,602 同理。

## 3-way slider 状态(issue #027 验证)

由于 click 工具被阻断,采用 source-code 静态验证:

- **拖 h1 到 100%**: 实际停在 **96%**(line 602 `Math.min(96, pct1)` 强制 cap)
- **拖 h2 到 0%**: 实际停在 **4%**(line 603 `Math.max(4, pct2)` 强制 floor)
- **两手柄交叉**: ✅ 已修(if/else dispatch line 591-600 正确分流,#008 fix 在)
- **评价**: **partial fix · 卡死核心已解,mirror 残留未解** —— R3 该修没修。1 行 Edit 即可。

## EN 模式残留 audit(issue #001/#009)

源码统计(`grep -oE 'data-i18n="[^"]+"'` HTML 唯一 key vs JS STR 字典 key):

- HTML 引用 **106 个** `data-i18n` key
- JS STR 字典实有 **64 个** 中英对照(剩 12 个 key 单语言或注释行)
- **缺口:42 个 key**(../../r1-r7-ralph-loop/ISSUES.md #009 之前估"~30",**实际更糟**)

**EN 模式时仍中文的具体段落 + STR key 候选**(15 例,优先级降序):

| # | 章/位置 | 原文(片段) | i18n key 候选 |
|---|---|---|---|
| 1 | ch.04 chap-tag | "CLAUDE.md · 项目宪法" | `ch4-tag` ✗ |
| 2 | ch.04 chap-lead | "每个会话开始时,CC / Codex 会读取仓库根目录的..." | `ch4-lead` ✗ |
| 3 | ch.04 empty-state | "幽灵导入" 等卡片标题 | `ch4-empty-h`, `ch4-empty-p` ✗ |
| 4 | ch.05 chap-tag | "drag to re-order · drop to commit" | `ch5-tag` ✗(虽英文但 zh 模式应译) |
| 5 | ch.05 chap-lead | "建议的顺序在下方——但每一步都可以拖动..." | `ch5-lead` ✗ |
| 6 | ch.05 wf-default | "默认顺序——这是 90% 任务该走的路。" | `wf-default` ✗ |
| 7 | ch.06 chap-lead | "CC / Codex 都是斜杠命令的 CLI..." | `ch6-lead` ✗ |
| 8 | ch.07 chap-lead | "任务:'给 /api/users 加分页, limit 默认 20...'" | `ch7-lead` ✗ |
| 9 | ch.07 footer p | "Cursor 把 AI 嵌进编辑器, diff 优先..." | `ch7-p` ✗ |
| 10 | ch.08 chap-lead | "这俩工具不是替代关系。回答下面两个问题..." | `ch8-lead` ✗ |
| 11 | ch.08 dt-q1/q2 | "// q1 / 任务规模" "这次改动会跨多少文件?" | `dt-q1`, `dt-q1h`, `dt-q2`, `dt-q2h` ✗ |
| 12 | ch.09 h2 | "六种翻车,按发生频率排序" | `ch9-h` ✗(连 h2 都没补,#009 R37 漏了 ch9) |
| 13 | ch.09 chap-tag | "六个真实翻车现场" | `ch9-tag` ✗ |
| 14 | ch.09 chap-lead | "这些都是真实出现过的事故..." | `ch9-lead` ✗ |
| 15 | ch.09 pf1-6 卡片 | "幽灵导入"/"沉默重构"/"假绿测试"/"过度信任" | `pf1-h`...`pf6-h`, `pf1-p`...`pf6-p`, `pf1-sub`...`pf6-sub`(共 18 key) ✗ |

**结论**:R37 只补了 `ch4-h`/`ch5-h`/`ch6-h`/`ch7-h`/`ch8-h` 五个 h2 标题。chap-tag、chap-lead、p 段、ch.09 整章、pf 卡片(18 个 key)、dt 决策树问题(4 个 key)、wf-default(1 key)**全未补**。EN 模式下 ch.04-09 的章节"骨架(h2)"是英文,但"血肉(tag/lead/p)"仍是中文——视觉上每章都半中半英,比纯中文还违和。

阿泽视角:"切到 EN 期望干净英文,实际看到 h2 是英文、下一段是中文、卡片标题又是中文——这阅读体验比保留中文还差。"

## Top 3 优化建议

### 1. **加 Cursor → CC migration guide 单独一节**(killer-缺位 3 轮原地踏步)

不需要重写章节,在 ch.07 的 3-way slider 之后(line 2150 前后)加 1 个 `<details>` 块:

```markdown
### Cursor 用户切过来:4 项 muscle-memory 映射

| Cursor 你做的事 | CC / Codex 怎么做 |
|---|---|
| `.cursorrules` 项目规则 | **CLAUDE.md / AGENTS.md** 放仓库根,每次会话自动读 |
| `⌘K` inline 编辑选中代码 | **没有等价**——直接在终端用自然语言:"把这段 `if (x)` 改成 `if (x?.foo)`" |
| `Tab` autocomplete | **没有等价**——CC 是对话式;切回 IDE autocomplete 即可 |
| **Composer**(多文件 chat) | CC 的**默认 agent loop** 自带多文件感知 + plan 模式 |

→ **建议:Cursor 留着写小修小补,CC 接管 multi-file refactor + 长会话** |
```

**预期影响**:阿泽 +0.5(直接 4/5);其它 persona 不受影响(仅在 ch.07 之后,纯加段)

### 2. **修 #027 mirror 残留** (1 行 Edit · trivial)

`site/v2-extras.js:602-603`:

```js
// 改前
pct1 = Math.max(0,  Math.min(96, pct1));
pct2 = Math.max(4,  Math.min(100, pct2));

// 改后(让注释 line 601 真实)
pct1 = Math.max(0,  Math.min(100, pct1));
pct2 = Math.max(0,  Math.min(100, pct2));
```

if/else dispatch 已保证两手柄不会交叉(line 591-600),最终 clamp 不再需要 96/4 的"安全垫"——它原本就是错误的"安全感"。

### 3. **批量补 i18n 30+ key**(spawn 翻译 agent 1 轮干完)

参考上面 audit 表 15 行,用 LLM 批量翻 42 个 key 中英版,塞 STR 表。**不要再一轮补 5 个**——剩 42 个,3-4 轮还补不完。建议直接 spawn 翻译 agent,1 次出 PR。

## Bug 清单

| # | 复现 | 预期 | 实际 | 严重度 | fix建议 | 已知 # |
|---|---|---|---|---|---|---|
| B1 | 浏览 ch.07 之后想找 .cursorrules → CLAUDE.md 映射 | 有迁移表/section | 完全没有,只有哲学对比 | **P1** | 加 4 行表(见建议 1) | **#013** |
| B2 | 拖 cmpr3 h1 到最右 | 100%(front 占满) | 96%(露出 mid 4%) | **P1** | line 602 改 100 | **#027** |
| B3 | 拖 cmpr3 h2 到最左 | 0%(mid 隐藏) | 4%(mid 露 4%) | **P1** | line 603 改 0 | **#027** |
| B4 | 切 EN 看 ch.04-09 lead 段 | 英文 | 中文(占 ch 内容 70%) | **P1** | 补 STR 30+ key | **#001/#009** |
| B5 | 切 EN 后点章末"标记已读"按钮 | "✓ Read" | "✓ 已读 · click again to undo"(零中) | P2 | i18n 化 textContent | **#017** |
| B6 | 点 footer "$ man claude-code" | 跳官方 docs 或 #ref | 跳到页顶(href="#") | P2 | 改外链或 ref id | **#015** |
| B7 | 8/9 章末找"标记已读"按钮 | 都有 | 只有 ch.01 有(grep 全文 1 处) | P2 | 8 处 markup add | **#002** / **#031** |
| B8 | EN 模式看决策树问题 | "How many files...?" | "这次改动会跨多少文件?" | P2 | 补 dt-q1/q2/q1h/q2h | **#001** 子 |
| B9 | ch.09 切 EN | 整章英文 | h2/tag/lead/6 张 pf 卡片全中文 | P2 | 补 ch9-* + pf1-6 共 21 key | **#009** 子 |

## 已知 issues 交叉对照

| Issue | 状态(R8) | 备注 |
|---|---|---|
| **#013** Cursor migration guide | ❌ MISSING(R1/R2/R8 一致) | killer 缺位 · 3 轮 0 进展 |
| **#027** cmpr3 mirror 残留 | ❌ NOT FIXED(R2 浮出后 R8 仍 96/4) | 1 行 Edit 可解 |
| **#001/#009** i18n key 缺漏 | 🟡 PARTIAL(R37 补 5 个 h2,余 ~42) | 比 ../../r1-r7-ralph-loop/ISSUES.md 估"30"更糟 |
| **#015** footer 死链 | ❌ NOT FIXED | 3 个 `href="#"` 仍在 line 2693-2695 |
| **#017** mark-read 硬编码中文 | ❌ NOT FIXED | line 253 三元仍 zh-only |
| **#002/#031** 章末 mark-read 缺 8 处 | ❌ STILL 8/9 missing | grep 全文 `data-mark-read` 仅 1 处 |
| **#008** cmpr3 卡死(交叉) | ✅ FIXED(if/else dispatch 正确) | confirm |
| **#026** GPT 假版本号 / /compact 矛盾 | ✅ FIXED(R3 line 2298 补完) | grep 0 残留 |
| **#022** 计算器 disclaimer | ✅ FIXED(R39) | 不复现 |
| **#012** 6-surface 兜底 | ✅ FIXED(小琳 R2 +1.5 已 confirm) | 不复现 |

---

**审计模式补注**:本轮无 click + drag(浏览器 JS/click 工具被 chrome-extension 权限错误持续阻断),全部 finding 来自 source-code static analysis + read_page accessibility tree。所有断言可由其它 persona 用 click 手动复现验证(尤其 #027 拖到顶停在 96/4 是确定性现象,不需要测试随机性)。
