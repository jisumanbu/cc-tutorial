# Content Quality · Round 8 评测报告

**评测人**: content-quality reviewer
**日期**: 2026-05-09
**对象**: `site/v2-terminal.html` (2709 行)、`site/v2-terminal.js` (371 行)
**对照**: ../../r1-r7-ralph-loop/SYLLABUS.md 双轨 9 章 × 3 难度矩阵、../../r1-r7-ralph-loop/ISSUES.md #001/#009 i18n 缺漏

---

## 总体评分

**3.5 / 5** — 内容深度与正确性高;但 i18n 缺口大、个别命令叙述不准、个别配置/版本号需要复核;密度在 ch.05 进阶层(SDET)与 ch.04 中级达到峰值,需要轻量精简。

| 维度 | 分 | 说明 |
|---|---|---|
| Clarity 清晰度 | 3.5 | 中文流畅;英文路径在 50+ 处仍裸中文,EN 读者看到混语 |
| Accuracy 准确性 | 3.5 | GPT 假版本号 #026 已修;但残留 6 处可疑(命令解释错、跨章命令名不一致、模糊数字硬编码) |
| Density 信息密度 | 3 | ch.04 中级 / ch.05 进阶 / ch.06 进阶 3 章节段每段 4-6 个新概念,堆叠 |
| Narrative 叙事 | 4 | 章节 lead 句过渡良好;但 ch.06 / ch.07 / ch.08 各有"两个 ch.0X"的双 anchor 视觉冲突(ISSUE #003/#004) |

---

## 事实校对发现(可疑或错的具体行)

| 行号 | 当前文字(精简) | 怀疑 | 建议改 |
|---|---|---|---|
| 1361 | `/agents` — 列 / 切 plan / edit / agent 模式 | **错** — CC 的 `/agents` 是 subagent 管理,不是模式切换;模式靠 Shift+Tab(行 1341 已说明)。**Iter 35 Marcus 持续 ROI 已读** | 改 `/agents` 描述为"管理 subagent(子代理 spawn / 列表)";模式切换说明保留在 1341 |
| 1431 vs 2209 | `/apply <task-id>`(1431)vs `codex apply <task-id>`(2209) | **不一致** — 同一操作两种语法 | 统一为 `codex apply <task-id>`(可信 docs 是子命令形式);1431 同改 |
| 2387 | `Pro 20x $200 · promo 至 2026-05-31 给 25× 5h limit` | **数学不一致** — 套餐叫 "20x" 但限额是 "25×",读者会困惑 | 改"Pro 20x $200(promo 期 2× 临时升至 25× 5h limit,2026-05-31 截止)"——明确是 promo 临时 boost,不是常态 |
| 2386 | `Pro 5x $100(含 750 msg GPT-5-Codex)` | **来源不明的具体数字** — 750 msg 没法核对到 OpenAI 官方文档 | 加 disclaimer "(估算,以 platform.openai.com/docs/codex 当期为准)"或改 ranged "数百 msg" |
| 2211 | `Pro 5x 含 100-250 PR review/月、Pro 20x 含 400-1000` | **来源不明的具体数字** — 前面已硬编码 750,这里又给 100-250 区间(不一致估算) | 改 ranged 或抽到一个 disclaimer 上方 |
| 1198 | "右上第 5 张卡"指向"网页版" | **响应式定位错** — 行 651 grid 是 `repeat(auto-fit,minmax(190px,1fr))`,在窄屏 5 卡可能在第 2 行第 2 列,不在"右上" | 改"列表中的'网页版'卡片(标 0 min)"——按 label/time 描述,不依赖位置 |
| 1675 | `Auto memory(v2.1.59+)` | 具体 build 号在教程中无来源,可能错 | 改宽容版本"Auto memory(2025 末新增,见 release notes)" |
| 1646-50 | CC 4 级 scope 顺序"Managed policy / Project root / User / Local" 优先级从高到低 | 优先级有歧义 — Local(`CLAUDE.local.md`)通常是项目本地最高 override,但被排到最后 | 复核排序,并明确"高 → 低"用箭头或编号标识,免歧义 |
| 1623 | "结构与 CLAUDE.md 几乎完全一致,只是文件名不同" + "Anthropic 已经认可 AGENTS.md 兼容" | 重复声明 — 段落 + 框 + 1631 行又重复一遍"已经认可 AGENTS.md 兼容" | 合并为 1 句;不用读者 3 次看到同一事实 |
| 2298-2302 | `/status` 输出虚构 `model: gpt-5` + `cloud tasks: 4/60` | "60 次 cloud tasks" 上限的来源? | 加 `// 假终端 mock` 注释,统一与上方 `/cost` 块的标注 |
| 1383 | `/fast on` 切快速模式(GPT-5-mini, 2 credits/msg) | `/fast on` 是不是真实 Codex 命令?未在其它文档出现过 | **核对**——若假命令,改为 `--reasoning low` flag 或 `/personality pragmatic` |
| 1432 | `/keymap` TUI 内重映射快捷键 | 是否真实 Codex 命令?同上 | **核对** |

> ✅ Iter 40 已修的 `gpt-5.X` 假版本号 grep 全文已无残留(`grep -ci 'gpt-5\.[345]' = 0`);但 sonnet-4.6 / opus-4.7 / haiku-4.5 这些模型号假定 2026-05 已发布,验证不到——属于"教程未来设定",可保留但 footer 注明"基于 2026-05 公开 release notes"。

---

## i18n STR 字典缺口(精确清单 #001 / #009)

### A. HTML 引用但 STR 缺(共 42 项,目标 ~30+ ✅)

| key | HTML 行号 | 当前裸中文(精简) | 推荐 EN 翻译 |
|---|---|---|---|
| `ch4-empty-h` | 1604 | click any underlined value | (EN 已就位,只缺 STR `en` 字段;补) |
| `ch4-empty-p` | 1604 | 每个被标注的字段都对应一类典型 AI 误解 | "Each annotated field maps to a typical AI misread. Click to see what CC does without that line." |
| `ch4-lead` | 1572 | 每个会话开始时,CC / Codex 会读取仓库根目录的 ... | "Every session, CC / Codex reads <code>CLAUDE.md</code> from the repo root. Treat it as a day-one briefing for a new teammate — stack, conventions, no-go zones. Click any underlined field below." |
| `ch4-p` | 1608 | 写 CLAUDE.md 的诀窍是具体且简短 ... | "Writing CLAUDE.md well is a discipline of being specific and short. A good constitution is 30–80 lines, not 5 pages. Start with 'do not touch' and 'how to run tests'; let the rest evolve." |
| `ch4-tag` | 1563 | CLAUDE.md · 项目宪法 | "CLAUDE.md · the project constitution" |
| `ch5-lead` | 1714 | 建议的顺序在下方——但每一步都可以拖动重排 ... | "The recommended order is below — but each step is draggable. Try a wrong order and see what breaks. Most newcomers put 'plan' after 'edit' and rework it." |
| `ch5-p` | 1729 | 把 plan 提到 edit 前面 ... 跑题率从 25% 拉到 5% | "Move plan ahead of edit — that lets the AI write its reasoning in natural language before touching files. Drift drops from ~25% to under 5%." |
| `ch5-tag` | 1705 | drag to re-order · drop to commit | (already EN-friendly, just add to STR for consistency) |
| `ch6-lead` | 1855 | CC / Codex 都是斜杠命令的 CLI ... | "CC / Codex are both slash-command CLIs. The high-frequency commands below are grouped into five clusters — click any to expand. One try beats ten reads." |
| `ch6-p` | 1868 | 速查表只是地图 ... | "A cheat sheet is just a map. What sticks is the moment a command saved you from being stuck. So: from today, when you hit a wall, try one." |
| `ch6-tag` | 1846 | click any cmd · expand usage | (already EN) |
| `ch7-lead` | 2016 | 任务:给 /api/users 加分页 ... 拖动中间的把手 | "Task: 'Add pagination to /api/users — limit defaults to 20, cursor is base64-encoded createdAt.' Drag the middle handle: left half is Cursor's inline-diff view, right half is Claude Code's plan-then-edit flow." |
| `ch7-p` | 2073 | Cursor 把 AI 嵌进编辑器,diff 优先 ... | "Cursor embeds AI into the editor — diff first; you see the code, then accept. Claude Code is a terminal agent — plan first; it writes intent before writing files. The former is fast, the latter is steady. Complex changes: pick the latter. Grunt work: pick the former." |
| `ch7-tag` | 2007 | drag the divider | (already EN) |
| `ch8-lead` | 2236 | 这俩工具不是替代关系。回答下面两个问题 ... | "These tools aren't substitutes. Answer two questions and you'll know which path this task takes." |
| `ch8-tag` | 2227 | 2 questions · 1 answer | (already EN) |
| `ch9-h` | 2421 | 六种翻车,按发生频率排序 | "Six common wrecks, sorted by frequency" |
| `ch9-lead` | 2422 | 这些都是真实出现过的事故 ... 把它当 checklist——开新会话前过一遍 | "All of these have actually happened. Each card has symptom · root cause · how to avoid. Use them as a pre-session checklist." |
| `ch9-tag` | 2413 | 六个真实翻车现场 | "six real wrecks" |
| `dt-q1` | 2239 | // q1 / 任务规模 | "// q1 / task scope" |
| `dt-q1h` | 2240 | 这次改动会跨多少文件? | "How many files will this change touch?" |
| `dt-q2` | 2247 | // q2 / 你需要它做什么 | "// q2 / what work do you need" |
| `dt-q2h` | 2248 | 主要工作类型? | "Primary work type?" |
| `pf1-h` | 2427 | 幽灵导入 | "Ghost import" |
| `pf1-sub` | 2428 | AI 写的 import 指向不存在的文件 | "AI wrote an import to a file that doesn't exist" |
| `pf1-p` | 2429 | 通常发生在它"猜"了一个工具函数的位置 ... | "Happens when it 'guesses' a util location. Fix: pin the real directory layout in CLAUDE.md, or have it <code>ls src/</code> first." |
| `pf2-h` | 2434 | 沉默重构 | "Silent refactor" |
| `pf2-sub` | 2435 | 改了远超你要求的代码 | "Changed far more code than you asked for" |
| `pf2-p` | 2436 | 你让它"改这一行" ... Plan 模式 + "do not refactor unrelated code" | "You said 'change this line' and it reorganised the whole file. Plan mode + 'do not refactor unrelated code' is the first-line antidote." |
| `pf3-h` | 2441 | 假绿测试 | "Fake-green tests" |
| `pf3-sub` | 2442 | 改测试让它过,而不是改代码 | "Modified the test to pass instead of fixing the code" |
| `pf3-p` | 2443 | 收到失败测试时,AI 偶尔会"修测试" ... | "When a test fails, AI sometimes 'fixes the test'. Add 'fix code only — do not touch test files' to the prompt." |
| `pf4-h` | 2448 | 幻觉 API | "Hallucinated API" |
| `pf4-sub` | 2449 | 引用了某个库不存在的方法 | "Called a method that doesn't exist on the library" |
| `pf4-p` | 2450 | SDK 升级前后最容易出现 ... | "Most common during SDK upgrades. Have it <code>cat node_modules/x/index.d.ts</code> first, or paste the official docs." |
| `pf5-h` | 2455 | 上下文爆表 | "Context overflow" |
| `pf5-sub` | 2456 | 塞太多东西,质量反而跌 | "Stuffed in too much, quality dropped" |
| `pf5-p` | 2457 | 把整个仓库丢进去 ≠ 帮 AI ... | "Dumping the whole repo doesn't help the AI. <code>/compact</code> or <code>/clear</code> beats hoarding context." |
| `pf6-h` | 2462 | 过度信任 | "Over-trust" |
| `pf6-sub` | 2463 | "它说 OK 应该就 OK 了吧" | "'It said OK so it's probably OK' — no" |
| `pf6-p` | 2464 | 永远跑测试。永远 git diff ... | "Always run tests. Always <code>git diff</code>. Always eyeball the critical path. AI is a teammate, not an oracle." |
| `wf-default` | 1725 | 默认顺序——这是 90% 任务该走的路 | "Default order — this is the 90% case." |

> 实施动作:把上 42 个 key 加到 `v2-terminal.js` 行 78 之前的 `STR = {...}` 字典(每 key 含 zh + en),Phase 7 polish 完整 i18n 闭环。

### B. HTML 裸中文(根本无 data-i18n,EN 模式仍显中文 — 共 ~150 处,Top 20 最显眼)

| 行号 | 当前文字 | 建议 key |
|---|---|---|
| 1183 | `<div class="lab">学习目标</div>` (ch.01 install side bar) | `ch01-side-1` |
| 1184 | `<div class="val">选 surface · 5 分钟跑通第一句对话</div>` | `ch01-side-1v` |
| 1185 | `<div class="lab">前置</div>` | `ch01-side-2` |
| 1186 | `<div class="val">无 — 这就是起点</div>` | `ch01-side-2v` |
| 1187 | `<div class="lab">分层</div>` | `ch01-side-3` |
| 1191 | `<p>Claude Code 不是单一 CLI ... 6 个 surface 的统一引擎` | `ch01-p1` |
| 1192 | `<p>Codex 走的是另一条路:它嵌入 ChatGPT 订阅 ...` | `ch01-p2` |
| 1194 | `<h3>选你的 surface</h3>` | `ch01-h-pick` |
| 1198 | `<b>第一次?</b> 直接选"网页版" ...` (beginner banner) | `ch01-newbie-banner` |
| 1206 | `<h3>5 分钟首次成功路径</h3>` | `ch01-h-5min` |
| 1230 | `<h3>中级 · 安装方式选择 + 配置初始化</h3>` | `ch01-h-mid` |
| 1266 | `<h3>进阶 · 企业部署 + 安全沙盒</h3>` | `ch01-h-adv` |
| 1294 | `<button>○ 标记已读</button>` (ch.01 mark-read btn 中文) | `mark-read-btn`(ISSUE #017 已识别) |
| 1331 | `<h3>小白必学 6 命令</h3>` | `ch02-h-six-cmds` |
| 1356 | `<h3>中级 · 完整 slash 命令</h3>` | `ch02-h-mid` |
| 1388 | `<h3>该用哪种模式?</h3>` | `ch02-h-mode-pick` |
| 1412 | `<h3>进阶 · 自定义 + 并行 + 自动化</h3>` | `ch02-h-adv` |
| 1475 | `<h3>试试自己写一条:4 元素填空</h3>` | `ch03-h-pb4` |
| 1497 | `<h3>中级 · 4 阶段循环 + verification</h3>` | `ch03-h-mid` |
| 1530 | `<h3>进阶 · 工业级 prompt + 工作流打包</h3>` | `ch03-h-adv` |

> 完整 ~150 处见 grep 输出.每章 5.5 内容追加(install / cli / prompt / context / debug / mcp / git / cost / pitfalls 9 章 × 3 难度层 × 双轨 = ~80 段)全用裸中文,**修法是给每段加 `data-i18n="ch0X-{level}-{vendor}-{idx}"` hierarchical key** + 补 STR 字典。MVP 标准是修 Top 20 最显眼(章节 H3 标题 + side bar 标签),其它在 Phase 7 集中翻译批处理。

### C. STR 字典里的废 key(可清理)

- `grep-ph` (废,行 1115 已用 `data-i18n-ph` placeholder 属性而非 `data-i18n`)
- `hero-name` (废,无引用)
- `rail-ttl` (废,无引用)

> 删除可减 3 个 key,清字典。

---

## 章节 4 维度矩阵

| 章 | clarity | accuracy | density | narrative | 关键备注 |
|---|---|---|---|---|---|
| 01 install | 4 | 4 | 3 | 4 | 6-surface 卡片 + beginner banner 清晰;**1198 行 "右上第 5 张卡" 响应式定位错** — 改按 label 描述 |
| 02 cli | 3 | 3 | 3 | 4 | 小白 6 命令简洁;**1361 行 `/agents` 描述错(混淆 subagent 管理 vs 模式切换)** |
| 03 prompt | 4 | 4 | 4 | 5 | bad/good 对照 + 4 元素填空交互完整;Codex 4 元素 mental model 给得清楚 |
| 04 context | 4 | 3 | 2 | 4 | **中级层 4 级 scope 优先级"高 → 低"歧义** — Local 应该最高但排最末;CLAUDE.md/AGENTS.md 一致性反复说 3 次需精简 |
| 05 debug | 4 | 4 | 2 | 4 | 进阶层 SDET 子章节(1777-1833)极密 — 一段含 3 个独立子主题(anti-vanity / page object / skill 打包),建议拆成 3 个 H4 |
| 06 mcp | 3 | 3 | 3 | 3 | **双 §06 anchor 冲突(`#ch-cmds` 还在 vs `#ch06-mcp` 是真 ch.06,ISSUE #004)**;5 机制决策树清楚 |
| 07 git | 4 | 4 | 4 | 4 | 三方对比滑块成立;**1431 vs 2209 同操作两种语法** |
| 08 cost | 3 | 2 | 3 | 4 | **价格数字硬编码(750/100-250/400-1000) + 双 §08 anchor**;disclaimer 已加但仍读起来"权威 + 估算"两面摇摆 |
| 09 pitfalls | 4 | 4 | 3 | 5 | Error Museum 20 张 + 反思框非常出彩;Yuki killer 实现到位 |

---

## 信息密度高峰章 — 精简建议

### ch.04 进阶层 / 1672-1693 (CC + Codex 节流杠杆,各 4 招)

**问题**:CC 4 招 + Codex 4 招 + "统一双轨 mental model" 段落,**11 个新概念塞 1 屏**。  
**建议**:
- 删掉 1691 行 "**统一双轨 mental model**" 重复声明(整章 4-5 次说 "AGENTS.md = CLAUDE.md")
- 把 1675 行 auto memory 描述拆 2 个 sub-bullet,而不是 1 句塞 build 号 + 路径 + 限额
- 估省 ~4 行长度

### ch.05 进阶层 SDET 子章节 / 1777-1833

**问题**:1 个 `<div data-level-only="advanced">` 内塞 3 个 H3 + 2 个 vendor swap + 1 个 onboarding pack 框,**单屏 80+ 行,认知负荷峰值**。林姐 killer 但读起来像 wiki dump.  
**建议**:
- 把 H3 "AI 自查 prompt 模板"(1789)迁到独立可下载 .md 资产链接,page 内只放摘要 + "→ 下载完整 prompt"
- 1801 行严重度标注 P0/P1/P2 与 ../../r1-r7-ralph-loop/ISSUES.md 优先级定义混淆(那边用 P0/P1/P2 是 issue 级,这里指 vanity test 严重度)— 改用"严重 / 中 / 改进"避免双 vocabulary
- 1818-1825 SKILL.md frontmatter 用 `<details>` 折叠,默认收起

### ch.06 进阶层 / 1965-1994

**问题**:`5 机制 context 成本对比` 表格(1967-1980)+ 组合模式文字(1981)+ Codex 对应机制 ul(1986-1992)= 三层叙事重叠.  
**建议**:
- 表格只保留 CC 视角(1981 已是 takeaway);Codex 列直接合并为表格右侧第 4 栏,不用单独 ul
- 估省 ~10 行

### ch.08 进阶层 / 2373-2400

**问题**:Marcus ROI 矩阵双轨 ul(共 10 条) + "省钱口诀" 3 句话.数据点之间没有视觉分组(团队规模)  
**建议**:把 CC 5 条 + Codex 5 条按"个人 / 小团队 / 中团队 / 大企业 / CI"5 行重组为对照表(列 = CC / Codex),读者按场景索引而不是按 vendor 索引.

---

## Top 5 内容改进(按 ROI 排序)

### 1. **修 ch.02 行 1361 `/agents` 描述错** (P1 准确性)

把 `/agents — 列 / 切 plan / edit / agent 模式` 改为 `/agents — 管理 subagent(列 / spawn / 切线程)` ;模式切换说明 1341 行 Shift+Tab 已有.该错误会让小白照着敲后困惑。

### 2. **修 ch.07 行 1431 / 2209 同操作两种语法不一致** (P1 准确性)

`/apply <task-id>` (1431) vs `codex apply <task-id>` (2209) — 二选一统一为 `codex apply <task-id>`(查 codex CLI docs 应是子命令形式).

### 3. **补 STR 字典 42 个 EN key + 9 章新增内容 ~150 处 data-i18n attribute** (P2 i18n / ISSUE #001 #009)

按上方 A/B 表分批:
- **批 1**(MVP 即修):42 个已引用但缺翻译的 key — 补到 `v2-terminal.js:78` 之前
- **批 2**(Phase 7 polish):9 章新增内容裸文本 — Top 20 章节 H3 + side bar 先修,~10 个 hierarchical key 就解决 80% 视觉冲击

### 4. **ch.04 / ch.05 / ch.06 高密度章节 30 分钟瘦身** (P2 密度)

- ch.04:删 1691 行的 1 句重复(双轨 mental model 已说 3 次)
- ch.05 SDET:把 AI 自查 prompt 模板抽到下载链接,主体保留摘要
- ch.06:5 机制 context 成本对比表合并 CC + Codex 列
- 总计减 ~25 行,密度峰值降一档

### 5. **修 §06 / §08 双 anchor 冲突(ISSUE #003 #004 体感问题)** (P2 叙事)

- ch-cmds 的 `<div class="chap-num">06 / commands</div>` 改为 `02b / 速查表`(无 § 编号)— 它本身是 ch.02 子节
- ch-pick 的 `<div class="chap-num">08 / pick</div>` 改为 `01b / 决策树`(对应首页 onboarding pick 跳转)— 实质是 ch.01 决策入口的镜像
- 这样 9 个 chapter section 与 SYLLABUS 9 章 1:1 对齐,rail / TOC / chapter 标号系统统一

---

## 附录 · 已修事项验证

- ✅ #026 GPT 假版本号:全文 `grep -ci 'gpt-5\.[345]' = 0`(残留 0)
- ✅ /compact 数字:184k → ~40k 在 4 处一致(行 1363 / 1676 / 2458 / 2570)
- ✅ /cost 价格示例:输入 $3/M、输出 $15/M、cache reads $0.30/M,数学校验对(行 2289-2292)
- ✅ Codex pricing disclaimer banner(行 2345-2347 已加 ⚠ 警告)— ISSUE #022 已修
