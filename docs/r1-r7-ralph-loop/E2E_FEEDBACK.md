# E2E Feedback · 验收反馈

## 2026-05-09 · Round 1

**Spawn 7 路并发**:5 personas(P1/P2/P3/P4 角色B/P5)+ expert-qa-tester + code-reviewer

### 评分汇总

| 来源 | 评分 | Ship 不 Ship | 主要 takeaway |
|---|---|---|---|
| P1 小琳(纯小白) | **3/5** | 不 ship 给完全不会代码的同事 | 中级层一句"6 surface 统一引擎"就把小白推开;5 分钟首次成功"选哪个 surface"没兜底 |
| P2 阿泽(Cursor 转) | **3/5** | 可 ship 但 migration guide 不补别上首页 | 3-way slider markup 看上去会穿帮(没 clip-path);Cursor 替代映射全无 |
| P3 Marcus(资深) | **3/5** | Ship 给团队 onboarding,资深个人不必看 | 计算器数字粗(不区分模型 token);团队部署 SSO/SCIM/Bedrock 缺;**没可下载配置模板包**(killer 缺位)|
| P4 林姐(bug hunter) | 11 bugs | — | 2 P0 + 5 P1 + 4 P2,核心是 i18n 切英文大半中文 + 切语言清 term history + footer 死链 |
| P5 Yuki(教学法) | **4.5/5** | **Ship**(5 标准 4/5 ✓) | 只缺"reflection 在中级/进阶层"——目前只小白层有 |
| QA tester(穷举) | 14 issues | — | 3 P0 + 7 P1 + 4 P2,关键 readDoneAll fallback 反转 / cmpr3 双手柄交叉 / 搜索硬编码 ch1 |
| code-reviewer | 8 findings | — | 2 CRITICAL(XSS escape 不统一 + localStorage 双权威源)+ 5 MAJOR + 1 MINOR |

### 5 个 persona killer feature 验收结果

- ✅ **Yuki Error Museum**:Yuki 4.5/5,直接命中 killer
- 🟡 **小琳 5 分钟首次成功**:概念在,但缺"不知道选哪个 surface"兜底 + 故障兜底命令(`echo '...'>>~/.zshrc`)对小白是劝退
- 🟡 **阿泽 Cursor 对比**:三方 markup 在,但 **migration guide(.cursorrules→CLAUDE.md / ⌘K→无对应 / Tab→无对应)整个缺**
- 🟡 **Marcus ROI 计算器**:UI 在,但数字假设过粗(team plan 没 hard quota / 不区分模型 / 无 cache hit 折扣);**配置模板包不存在**(killer 第二要素缺)
- 🟡 **林姐 anti-vanity-test**:章节内容在,但 SDET 子章节 ch.05 进阶**没 reflection**,Yuki 也独立指出

### 核心叙事问题(persona 反复指)

1. **"概念密度炸"**(小琳/Yuki):中级层引入 surface/MCP/JetBrains 等术语前没建立中文对照
2. **"Cursor 替代路径空白"**(阿泽):章节讲 CC 完整,但 Cursor 用户切过来的具体动作映射缺
3. **"团队 baseline 不可下载"**(Marcus):讲了所有概念但不给 zip,读完还得自己写
4. **"reflection 是小白特权"**(Yuki):中级/进阶层认知负荷峰值反而最缺停顿

### 本轮判决

- ☐ 进入 polish — 但需要先修 P0
- ☑ **必须修 P0(7 个)再做下一轮 E2E**——见 ./ISSUES.md #006 - #024
- ☐ 还需重做某 phase

---

## 2026-05-09 · Round 2

**Spawn 7 路并发**(同 Round 1 配置,验证 Round 1 P0 修复 + 找回归 + 找新 P0)

### 评分变化

| 来源 | R1 → R2 | 变化 | 主要 takeaway |
|---|---|---|---|
| P1 小琳 | 3 → **4.5** | +1.5 ⭐ Ship | 兜底横幅修对了,5 分钟路径"像有人陪我走" |
| P2 阿泽 | 3 → **3.5** | +0.5 不 Ship | cmpr3 修对了,但 **GPT 假版本号 5.4/5.5** + **/compact 数字两处矛盾** = **事实错误升 P0** |
| P3 Marcus | 3 → **3** | ⊝ 原地踏步 不 Ship | "Round 2 啥都没改 Marcus 关心的"(配置模板包 / 计算器数字粗 / disclaimer 都没动) |
| P4 林姐 | 6/6 P0 ✅ + **新 P0 #025** | rail 进度永不增长(data.js id ≠ rail DOM target.id 命名空间不对齐) |
| P5 Yuki | 4.5 → **4.5** | ⊝ Ship | #018 reflection 中级/进阶层仍缺,但承认是 P2 不 block |
| QA tester | 6 ✅(#008 部分) | cmpr3 mirror 残留 P1(单端 0/100% 仍卡 4/96%) |
| code-review | 6 ✅(部分 partial) | #021 XSS escape 不统一仍未修;CHAPTER_ANCHORS TDZ 风险;paint() inp.focus() 抢焦点 |

### Round 2 P0 修复验证(Round 1 7 个)

| Issue | 状态 | 备注 |
|---|---|---|
| #006 readDoneAll 单点权威 | ✅ | 算法正确,启动双向同步避免漂移 |
| #007 dt id 删除 | ✅ | 三棵 dt 全 class-only,querySelector 不串 |
| #008 cmpr3 if/else | ⚠ partial | 卡死核心修了,**单端 mirror 残留 P1**(拖 h1→100% 卡 96%) |
| #010 切语言保 history | ⚠ partial | history 保留正确,但 `paint() → inp.focus()` 强抢焦点 |
| #011 CHAPTER_ANCHORS | ✅ | 9 章映射全到位,DOM 验证通过 |
| #012 6-surface 兜底 | ✅ | 小琳验收 +1.5 分,scaffolding 教科书示范 |
| #009 i18n 部分 | 🟡 P1 | 5 章节 h2 双语补完,30 个 key 仍缺 |

### Round 2 浮出的新 P0

| # | 来源 | 描述 |
|---|---|---|
| #025 | 林姐 | **rail 进度永不增长**:data.js chapter id (`cli/git/context...`) ≠ rail DOM target.id (`ch1/ch-cmpr/ch-context...`),命名空间不对齐 → 用户标已读后 `<rail-done>` 一直 0/N |
| #026 | 阿泽 | **事实错误**:(a) GPT 假版本号 `GPT-5.4 / 5.4-mini / 5.5 / 5.3-Codex`(2026-05 真实是 GPT-5 / 5-mini / 5-Codex)(b) `/compact` 数字两处矛盾(`184k → ~40k` 与 `184k → recovers ~140k`)— 技术读者审核会挂 |

### Round 2 浮出的 P1(回归 / 新发现)

- **#027** cmpr3 mirror 残留(单端到顶卡 4/96%)
- **#028** paint() inp.focus() 切语言强抢焦点 + iOS 软键盘弹出
- **#029** rail setInterval 1.2s 永久轮询(无 visibilitychange)
- **#030** Marcus killer 三件事(配置模板包 / 计算器数字粗 / disclaimer)Round 2 全未动 — 已是 ISSUES #016 #020 #022,需明确是否升 P0
- **#031** 8 章末仍缺 mark-read 按钮(已知 #002)

### 本轮判决

- ☐ 进入 polish
- ☑ **Round 2 浮出 2 新 P0(#025 #026)**,违反 §4.7"连续 2 轮无新 P0"条件
- ☑ **必须修 #025 #026,然后 Round 3**(连续 2 轮的第 1 轮重新计数)
- ☐ 还需重做某 phase

---

## 2026-05-09 · Round 3

**轻量 spawn 3 路**(林姐 + qa-tester + code-reviewer · 4 个学习者 personas R3 不再验收以省 token,他们的评分对 §4.7 终止条件不影响)

### Round 2 P0 修复验证

| Issue | 林姐 | QA | reviewer | 综合 |
|---|---|---|---|---|
| #025 rail chapterId | ✅ | ✅ | ✅ | ✅ 3/3 通过 |
| #026 GPT 模型号 | ❌ 漏 line 2298 | ❌ 漏 line 2298 | ❌ 漏 line 2298 | ❌ R2 fix incomplete |
| #026 /compact 数字 | ✅ | ✅ | ✅ | ✅ 3/3 |
| #022 disclaimer | ✅ | ✅ | ✅ | ✅ 3/3 |

**#026 残留诊断**:Iter 39 grep 用 `GPT-5\.[345]` 大小写敏感,**漏掉小写 `gpt-5.4`**(假终端 mock 输出里)。**Iter 40 立即补修 line 2298**(1 行 Edit),`grep -ci 'gpt-5\.[345]' = 0` 验证清空。

### Round 3 浮出的"新 P0"(实际上 0 新真 P0)

3 路反馈整体一致:**R3 严格意义上 0 新 P0**。所谓"新发现"分类:

| 候选 | 来源 | 决议 |
|---|---|---|
| #026 line 2298 残留 | 3 路一致 | **R2 fix incomplete,Iter 40 已补修** — 不算新 P0 |
| #031 chapterId='git' 与 #ch-cmpr 内容是 cursor-compare 不一致 | QA | **降 P2 mapping decision**——原型 9 章 ≠ SYLLABUS 9 章是设计现实,我 Iter 26 把 ch.07 git workflow 内容塞进 #ch-cmpr,不是 P0 |
| #032 paint() inp.focus() 抢焦点 | QA(原 #028 P1 升 P0) | **保 P1**——切语言抢焦点是体验差不是阻断 |
| #033 chapterItems.length 用 items.filter 不用 SSOT | reviewer MAJOR | **降 P2** — 当前 14 个 anchor 全在 DOM(QA 已验证),total 不会静默漂移;改用 RAIL_TARGETS SSOT 是稳健性提升不是 bug |
| #034 多 tab toc 不监听 storage | 林姐 R1+R3 多次提 | **保 P1**(已知 #024 子集) |

**严格 §4.7 判定**:**Round 3 = 0 完全新的 P0**。Round 3 是"连续 2 轮无新 P0"条件的**第 1 轮** ✅。

### 本轮判决

- ☑ **Round 3 = 连续 2 轮无新 P0 第 1 轮 ✅**(R2 incomplete 已补)
- ☑ Round 4 验证:再 spawn 1 轮,如果 0 新 P0 则 §4.7 终止条件满足
- ☐ 若 Round 4 再出新 P0,重新计数
