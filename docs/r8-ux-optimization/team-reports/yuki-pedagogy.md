# P5 Yuki · Round 8 评测报告

> 视角:在线教育课程设计师 · 不评价代码,只评价"作为教学产品好不好"
> 方法:三难度层各跑一遍 + 横向 9 章扫描 + 11 组件抽测
> 注:浏览器 JS 注入因扩展冲突无法执行,改用源代码直读 + DOM find 验证。结构性评测不受影响。

---

## 总评分

**4.5 / 5**(上轮 4.5,**未退步,也未升 5**)

诚实结论:**最后 0.5 分仍卡在 #018 中级/进阶 reflection 缺位 + #020 可下载资产 0 个**。R1 → R8 这两项没有任何动作,内容侧的 cognitive load 峰值(中级层)反而是 reflection 沙漠。教学结构本身是 ship-grade,但这两项不动就只能停在 "Strong Ship" 不是 "Pedagogically excellent"。

---

## 5 标准矩阵

| # | 维度 | 上轮 | 本轮 | 备注 |
|---|---|---|---|---|
| 1 | scaffolding 梯度 | 5 | **5** | `data-level-only` 三层 CSS 显隐顺畅。小白→中级→进阶递进自然:具体动作 → scope/原理 → 边界与团队级。无明显 cognitive overload 跃迁 |
| 2 | mental model 优先 | 5 | **5** | 每章 `<h2>` 概念先行(`Plan/Edit/Agent 三态机`、`CLAUDE.md = 第一天给同事的备忘录`、`5 机制决策矩阵`)。3 棵决策树承载概念图,reason 文案有教学价值非"答案" |
| 3 | failure-arc + Error Museum | 5 | **5** | `/demo fail-and-fix` 12 行序列 + 20 张 Error Museum 卡(install 13 / auth 4 / runtime 3)+ ch.09 进阶层"两条隐含规律"反思。**唯一保留意见**:卡片是 text-demo 不是真截图(我 R1 spec 想要的"真翻车截图"未实现) |
| 4 | reflection 全难度 | 4 | **4** | **本轮扣分点未动**。详见下表 |
| 5 | 可下载 + spaced repetition | 4 | **4** | 全站 0 个 `<a href=*.pdf/zip/md>`。#020 配置模板包 / 命令速查 PDF / SDET onboarding zip / Prompt 模板包 — **REQUIREMENTS 4 套素材全部口头承诺,无一可下载**。学生明天回灌全靠记忆 |

均分 = 4.6 → 触发 ship 阈值但未达 5/5。

---

## 三难度层 reflection 状态(#018 验证)

| 章 | 小白 | 中级 | 进阶 |
|---|---|---|---|
| ch.01 install | ✅ | ❌ | ❌ |
| ch.02 cli | ✅ | ❌ | ❌ |
| ch.03 prompt | ✅ | ❌ | ❌ |
| ch.04 context | ✅ | ❌ | ❌ |
| ch.05 debug | ✅ | ❌ | ⚠️ SDET pack(takeaway 非 reflection) |
| ch.06 mcp | ❌ | ❌ | ❌ |
| ch.07 git | ✅ | ❌ | ❌ |
| ch.08 cost | ✅ | ❌ | ❌ |
| ch.09 pitfalls | ❌ | ❌ | ✅ "Yuki 反思 · 错误是同行者" |

**结论(教学法严苛口径)**:
- 小白: **7/9**(ch.06 / ch.09 缺)
- 中级: **0/9** ❌(全缺,**这是 cognitive load 峰值反而最该有停顿的层**)
- 进阶: **1/9**(仅 ch.09;ch.05 SDET pack 是 takeaway 不是 reflection)

#018 在 ../../r1-r7-ralph-loop/ISSUES.md 标的是"ch.04/05 中级+进阶缺",**实际比标的更糟 — 中级层 9 章全缺**。R1 我以为只是 ch.04/05 漏修,R8 严苛核查发现是结构性遗漏。

---

## 9 章 × 3 难度 信息密度热力图(1=轻 5=重)

| 章 | 小白 | 中级 | 进阶 |
|---|---|---|---|
| ch.01 install | 2 | 3 | 4 |
| ch.02 cli | 2 | 4 | **5** |
| ch.03 prompt | 2 | 3 | 4 |
| ch.04 context | 2 | 4 | **5** |
| ch.05 debug | 2 | 4 | **5**(SDET 子章节最重 — 模板 + 反 vanity 3 条 + page object 双轨) |
| ch.06 mcp | 2 | 3 | **5**(决策矩阵承载 5 机制) |
| ch.07 git | 2 | 3 | 4 |
| ch.08 cost | 3(计算器 + 横幅) | 3 | 4 |
| ch.09 pitfalls | 4(20 卡一次给完,无小白筛选) | 4 | 3 |

**密度峰值**:ch.02 / ch.04 / ch.05 / ch.06 进阶层四章。**正是这四章最需要 reflection 而四章中级 + 进阶都没有**。

ch.09 小白层异常:Error Museum 20 卡一次性给小白,没按"小白 5 张 / 中级 10 张 / 进阶 20 张"分级。**信息倒灌问题**:小白看到 OAuth/WSL2/dyld 直接劝退。

---

## Error Museum 质量

- **卡数**:20(达到 R1 spec 的"20 张"门槛,low end)
- **真实截图比例**:0 / 20 ❌(全是 ASCII text demo 模拟 stderr,不是 R1 spec 期望的"真翻车截图")
- **修复路径完整度**:**20 / 20** ✅(每张都有"解药" + 可执行命令例)
- **分类**:install 13 / auth 4 / runtime 3 — auth + runtime 偏少
- **进阶反思**:✅ "两条隐含规律"(70% 翻车在安装+认证 / 环境特殊性是隐藏成本)+ Yuki 反思 prompt
- **double 价值**:进阶层"双轨 troubleshoot 入口"(`claude doctor` / `/debug-config`)是亮点 — 教"如何独立排错"而不只是"碰过的错"

**评价**:作为 ship 形态合格,但作为 "Yuki killer" 还差一口气 — 缺真截图 + 缺 30 卡完整体量。**不是 ship blocker**。

---

## Top 3 教学改进建议

### 1. 中级层 9 章补 reflection(#018 升级版)
- **杠杆点**:1 个 reflection block × 9 章 = 9 处 4 行 markup,**预估 40 分钟**
- **教学法**:中级层学生刚理解"原理",reflection 应该是"用一句话**复述刚学的核心 mental model**"(active recall)
- **示例 ch.04 中级**:"用一句话复述 4 级 scope 顺序。如果团队所有人都在 `~/.claude/CLAUDE.md` 写偏好,会发生什么?(**冲突场景预演**)"
- **示例 ch.05 中级**:"explore-plan-implement-commit 4 阶段哪一阶段最容易跳过?跳过它你最近一次返工花了多久?"
- **示例 ch.06 中级**:"JSON vs TOML 配同一 MCP server,你团队会选哪种?为什么?(强迫做一次决策)"

### 2. 进阶层 9 章补 reflection(团队明天能用)
- **教学法**:进阶学生有团队 ROI 视角,reflection 应该是"**挑 1 个团队明天能落地的实践**"
- **示例 ch.04 进阶**:"上面 4 招(auto memory / /compact / /rewind / InstructionsLoaded hook)挑一个,明天先试。哪个对你团队 token 账单最有杠杆?"
- **示例 ch.06 进阶**:"5 机制决策矩阵看完,你团队过去 3 个月哪类问题反复出现?对应哪个机制?(**让 reflection 桥到 backlog**)"
- **示例 ch.08 进阶**:"breakeven 计算结果让你<b>该上订阅还是 API key</b>?如果团队规模翻倍,这个答案变吗?"

### 3. 至少做 1 个可下载资产打破 spaced repetition 死局
- **最小可行**:1 个 markdown 文件 `cheatsheet.md`(命令速查 + 4 元素 prompt 模板 + CLAUDE.md 起手包)放 `/site/assets/`,加 `<a href download>` 按钮
- **杠杆点**:学生离开网站 24h 后回灌只有这一条路。当前 0 资产 = 0 spaced repetition = 当晚学完 3 天后忘 70%
- **不是 #020 完整 zip,是 1 个 md 起步**。1 小时活,**直接把 #5 维度从 4 → 5**

**这 3 条做完,Yuki 评分能从 4.5 推到 4.8-5.0**。reflection 是结构补全不是新内容,可下载是 1 个 md 起步不是工程项目。**比想象的轻**。

---

## 不修也 Ship 的项

- **Error Museum 缺真截图**:text-demo 已传递核心信息(报错 + 修复),真截图是品质升级不是 blocker
- **#013 Cursor migration 缺**:ch.07 三方对比滑块已部分覆盖切换决策点,完整 migration guide 是阿泽 killer 不是 Yuki 关心
- **ch.09 小白层缺分级筛选**(20 卡一次给完):学生可以用搜索框过滤,虽然不优雅但可达

## 必修才 Ship 的项

- **(无 P0)**:从教学法视角,**当前状态可以 ship**。下面是"该修但不 block ship":
- **#018 中级 reflection 9 章全缺**(P1 升 P0.5):严苛口径下,中级层 0/9 reflection 是教学结构遗漏,不是 polish。建议进入 v1.1 必修
- **#020 1 个可下载素材**(P1):没有任何离线资产 = spaced repetition 死局,严苛口径下 v1.1 必须出 1 个 md

---

## 横向组件抽测速记

- **3 棵决策树**(vendor-pick / mode-pick / ext-pick):reason 文案有教学价值 ✅(不止是答案,带"为什么"逻辑)
- **2-way + 3-way 对比滑块**:形成 mental model 可达 ✅(JSON vs TOML / Cursor vs CC vs Codex 同任务执行)
- **Workflow drag**:跑题率反馈 ✅ 有教学性(plan→edit→test 顺序错 → 25% 跑题率提示 → 学生自发调整)
- **Prompt 沙盒 4 元素**:bad/good 对比 ✅(Codex 4 元素框架 + 评分卡兜底学生缺哪个元素)
- **章末微练习**:小白强制 7/9 ✅ / 中级折叠 ❌(目前是中级"完全没有"不是"折叠")/ 进阶 1/9 ⚠️

---

## 上轮 → 本轮 增量诚实归零

R1 → R8 共 7 轮,**Yuki 维度的 #018 + #020 一次都没动**(其它 8 个 P0 修了,2 个 Yuki 关心的 P1 一直 deferred)。这不是退步,但也不是进步。本轮严苛核查发现 #018 比标的更糟 —— 标的"ch.04/05 中级+进阶",**实际中级 9 章全缺**。

**判定**:维持 4.5/5 ship 评级,**诚实指出 v1.1 必须修 reflection 中级层 + 1 个可下载素材**。
