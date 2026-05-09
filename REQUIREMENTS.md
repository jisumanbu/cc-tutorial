# Requirements · 需求调研产出

**Phase 1 调研轮次**:Round 1 · 2026-05-09
**参与 persona**:5 人(P1 小琳 / P2 阿泽 / P3 Marcus / P4 林姐角色A / P5 Yuki)
**调研形式**:并发 spawn 5 个 general-purpose agent,每人答 5 问

---

## 调研记录(精简版,保留人物口吻)

### P1 · 小琳(纯小白)

- **想学**:① 用 AI 帮整理 Excel(老板天天扔表格)② 怎么装、点哪里(连"打开终端"都不会)③ 不会把电脑搞坏吧
- **吐槽**:官方文档全英文(`npm install -g`、MCP、SDK 全懵);视频博主上来就一个黑窗口噼里啪啦敲字
- **偏好交互**:**假终端**(可以瞎点不怕弄坏)+ **速查表**(贴墙上那种)。Prompt 沙盒前提是中文
- **时长**:单次 ≤20 分钟,再久会跑去刷小红书
- **Killer**:**5 分钟跑通第一个例子的图文路径**,每步配截图说"你现在应该看到这个画面"

### P2 · 阿泽(Cursor 转来)

- **想学**:① CC vs Cursor 同任务对照(inline edit / multi-file refactor / agent mode 各跑一遍带 diff 和耗时)② CLAUDE.md 最佳实践(对比 .cursorrules)③ MCP 生态(Cursor composer 做不到的)
- **吐槽**:官方 docs 一堆教装和登录(废话);缺 decision matrix(啥时候用 CC 啥时候回 Cursor);"10x"营销话术跳过
- **偏好交互**:**对比滑块**("我就想看同一个任务两边怎么做")+ **决策树**("我这场景选哪个")。视频 pass,宁愿读
- **时长**:单次 ≤45 分钟,总 2-3 小时分次;**别强制线性,要能跳着看**
- **Killer**:**Cursor → Claude Code migration guide**,带 muscle memory mapping(Cmd+K 对应啥、Composer 对应 agent 怎么调)

### P3 · Marcus(资深 Staff)

- **想学**:① 真实成本模型(10 人团队跑一个月,token 消耗 / cache hit / 不同 plan 实际开销,带 spreadsheet)② permission/hooks production-grade 配置 + CI 集成 PR review 自动化 ③ 自建 MCP server 对接内部系统(JIRA / 内部 DB / 监控)的完整 example,**不是 hello world**
- **吐槽**:90% 材料在教装 Node 开终端;一堆"哇 Claude 帮我写了个 todo app"跟 legacy codebase 没半毛钱关系;subagent 编排 / context 压缩这种真东西反而没人讲透
- **偏好交互**:**速查表**(存团队 wiki 给 onboarding 用)+ **决策树**(subagent vs 主 agent vs 人肉怎么选)。**假终端没用**(自己有 terminal)
- **时长**:总 2-3 小时分 3-4 次,单次 ≤30 分钟,会被会议切。**必须支持断点续学 + 章节独立**
- **Killer**:**可下载的 settings.json / hooks / MCP 配置模板包**,带注释、带团队版变体

### P4 · 林姐(SDET,角色 A)

- **想学**:① test-prompt 模板库(给 SDET,能让 AI 看懂 page object 和 fixture)② 防 vanity tests(永远 pass 但没真测到的 false-positive 断言)③ test coverage 反思 workflow(让 AI 自查边界)
- **吐槽**:90% 材料给写业务代码的;SDET 真空;没人讲怎么把 Playwright 的 page object / 自定义 fixture / CI 配置喂给 CC;缺 AI 生成测试的 review 标准
- **偏好交互**:**Prompt 沙盒**(把测试 prompt 试出来带回团队)+ **速查表**(贴 Notion 给 8 个 SDET 共享)
- **时长**:单次 ≤25 分钟,总 3-4 小时分次
- **Killer**:**反 vanity-test 检查清单 + AI 自查 prompt**(测试断言假装在测其实在骗 CI 是最大的坑)

### P5 · Yuki(教育设计)

- **想学**(作为教学产品该呈现什么):① **mental model**(context 怎么进、tools 怎么转、输出怎么落)而不是命令清单 ② 学完能独立完成一个端到端小项目 ③ **知道何时不该用**(边界感是高级技能)
- **吐槽**:无 scaffolding 梯度(直接甩 advanced workflow);"成功路径展示癖"(全是顺利案例,没有失败→报错→诊断→重试→成功的真实弧线,学生遇到第一个 error 就弃课);术语堆砌(MCP / subagent / hooks 一起上)
- **偏好交互**:**假终端**(active recall,留存高 3-4 倍,但**必须设计"故意失败"步骤教纠错**)+ **决策树**(承载 mental model)。Prompt 沙盒第三,**要给评分反馈才有教学价值**
- **时长**:单次 15-20 分钟,每章末尾强制 check 练习(2-3 题)+ reflection prompt;次日 spaced repetition 回灌
- **Killer**:**Error Museum**(真实翻车现场 + 修复路径,新手到熟手的唯一桥梁)

---

## 共识需求(≥3 个 persona 共同提到)

| # | 共识点 | 谁提的 | 设计含义 |
|---|---|---|---|
| C1 | **章节独立 / 断点续学 / 非线性** | 阿泽 / Marcus / Yuki | nav 设计成可跳关卡图,localStorage 进度持久化,每章 self-contained |
| C2 | **单次 15-30 分钟封顶** | 小琳 / Marcus / 林姐 / Yuki | 章节粒度按这个上限切;长内容必须可暂停回来 |
| C3 | **速查表(可下载)** | 小琳 / Marcus / 林姐 | 必须做,且支持下载(PDF / Markdown 至少一种) |
| C4 | **决策树** | 阿泽 / Marcus / Yuki | 至少 3-5 个核心决策树:CC vs Cursor、CC vs Codex、subagent vs 主 agent、何时用 plan mode |
| C5 | **错误 / 失败案例的真实弧线** | 小琳(怕坏)/ 林姐(vanity test)/ Yuki(Error Museum) | 假终端必须有"故意失败 → 诊断 → 修复"路径;设立专门的"踩坑"展示模块 |
| C6 | **不要再讲"怎么装 Node、怎么开终端"** | 阿泽 / Marcus | 这部分对中高级用户折叠或链接出去,不占主流程 |
| C7 | **可下载/可复制的资产**(模板/配置/prompt) | Marcus / 林姐 / 小琳(隐含) | 配置模板包、prompt 模板库、速查表 PDF 三件套 |

## 冲突需求(分层级解决)

| 冲突点 | A 方主张 | B 方主张 | 分层级解决 |
|---|---|---|---|
| 假终端是否核心? | 小琳 + Yuki:核心(active recall) | Marcus + 阿泽:无用/可少(自己有终端) | **小白层**主推假终端;**进阶层**降权,改用速查表 + 决策树主导 |
| 信息密度 | Marcus / 阿泽 / 林姐:更深、更脏(legacy / production-grade / SDET 真空) | 小琳 / Yuki:更浅、scaffolding | 这就是**分 3 层级**(小白/中级/进阶)的核心动机 |
| 中英语言 | 小琳:中文刚需 | 阿泽:偏好英文(更新快) | 默认按浏览器语言;允许全站手动切换;**单页支持中英对照模式**(中级以上可开) |
| 强制 reflection 练习 | Yuki:必须有 | Marcus / 阿泽:时间宝贵,跳过 | 小白层强制弹出 check 练习;中级以上默认折叠,可手动展开 |
| 视频 | 无人强烈支持 | 阿泽 pass / 小琳听不懂博主黑窗口 | **v1 不优先做视频**,留 placeholder;先用模拟终端 + 截图序列 |

## 衍生设计决策

> 给 Phase 2/3/4/5 的硬约束。每一条都来源于上面的共识/冲突。

1. **学习路径形态:小白层线性主路径(可跳)+ 中级/进阶完全网状**。来源:C1 + 冲突#1
2. **章节粒度 ≤25 分钟**,默认 15-20。每章必须 self-contained。来源:C2
3. **localStorage 进度持久化**:已读 / 未读 / 进度百分比 / 单设备(明确说明不跨设备)。来源:C1
4. **三件套可下载资产**:① 速查表 PDF ② settings/hooks/MCP 配置模板包 ③ test-prompt 模板库(SDET 专用)。来源:C3 + C7
5. **核心决策树清单**(至少做这 4 个):
   - 我该选 Claude Code 还是 Cursor?
   - 我该选 Claude Code 还是 Codex?
   - 这个任务我用 subagent 还是主 agent?
   - 我该开 plan mode 还是直接跑?

   来源:C4 + 阿泽/Marcus/Yuki 各自的 killer feature
6. **失败案例第一公民**:
   - 假终端组件原生支持"故意失败 → 报错 → 诊断 → 修复"序列
   - "踩坑 & FAQ"主题做成 **Error Museum** 风格(真实截图 + 修复路径)
   - 林姐的 anti-vanity-test 清单作为"调试 & 测试"主题内的子组件

   来源:C5
7. **"5 分钟首次成功"是安装章节的硬约束**。每步配截图 + "你现在应该看到这个画面"提示。来源:小琳 killer feature
8. **对比滑块至少做这两个**:
   - Claude Code vs Cursor:同一 inline-edit / multi-file refactor / agent task
   - Claude Code vs Codex:同一 prompt + 同一仓库,看产出差异

   来源:阿泽 killer feature + 项目原始要求(双轨对比)
9. **Cursor → Claude Code migration guide** 作为独立章节(在"安装与首次使用"主题下,中级层)。来源:阿泽 killer feature
10. **真实成本计算器**作为"成本控制"主题的核心交互(不是静态文字):
    - 输入:团队人数 / 月使用强度 / plan 类型
    - 输出:估算 token 消耗 / 月费用 / cache hit 优化建议

    来源:Marcus killer feature
11. **SDET 专属子章节**:在"调试 & 自动测试"主题下,中级 + 进阶层各一节。包含 page object 上下文喂入、anti-vanity-test 清单、test coverage 反思 prompt。来源:林姐 killer feature
12. **mental model 优先于命令清单**:每个主题第一节必须先给 mental model 图(如 context 流向、agent 调用链),再讲具体命令。来源:Yuki Q1
13. **章节末尾微练习**:小白层强制弹出 2-3 题 check + 1 个 reflection prompt;中级以上默认折叠。来源:Yuki Q4
14. **"何时不该用 Claude Code"**作为独立章节(进阶层,在 FAQ / 踩坑主题下)。来源:Yuki Q1.③
15. **video 留 placeholder 不做**;v1 用假终端 + 截图序列 + CSS 动效替代。来源:冲突#5 + 项目原始要求

## 给 Phase 2(设计分析)的传递

下面这些决策直接影响视觉/交互层的设计选型,Phase 2 抓 v2-terminal.html 时要重点关注:

- **假终端组件**必须支持"故意失败 → 修复"序列(看 v2-terminal.html 是否原生支持,不支持要扩展)
- **速查表组件**必须导出 PDF/MD(看是否有现成模式)
- **对比滑块**是核心,3 个视觉变体里至少 2 个要保留这个组件的强存在感
- **决策树**是新增组件(原设计可能没有),需要从 0 设计

## 给 Phase 4(大纲)的传递

每个主题的 cell 要标注:
- 适用层级(小白/中级/进阶)
- 主交互形式(根据上述 #5/#6/#8/#10/#11)
- 是否需要可下载资产
- 是否需要 mental model 图(根据 #12)
- 是否需要 check 练习(小白层强制,根据 #13)
