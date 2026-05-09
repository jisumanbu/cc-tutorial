# Quiz Rubric · R9 Phase E B6a Global Design

**作者**: fixer-B6a
**时间**: 2026-05-09
**目的**: 18 题 quiz(9 章 × 2)的统一出题标准 + 评分逻辑;critique-pedagogist Issue P1.1 的硬要求落地。
**约束**: ≥ 9 题(每章 1 题)必须 Bloom Evaluate / Analyze / Metacognitive 级,不能再退到 retrieval 层。

---

## 1. Bloom 阶位与题型分类

| 题型 | Bloom 阶位 | 用法 | 本轮例数 |
|---|---|---|---|
| `single-choice`(retrieval) | **Remember / Understand** | 巩固术语 / 命名 / 定义 / 命令记忆 | 9 题(每章 1)|
| `evaluate-pair`(双 prompt 评分对比) | **Evaluate** | 给 2 份 artifact(prompt / commit msg / 输出),用 rubric 比较 | 5 题(ch.01/02/03/07/08)|
| `analyze-rubric`(分类 / 找反模式 / 选最匹配机制) | **Analyze** | 给 1 份 artifact 找冗余 / 反模式 / 最匹配机制 / 反例 | 3 题(ch.04/06/09)|
| `metacognitive`(失败弧线判断) | **Evaluate / Reflect** | 给 1 段 AI 失败弧线,判断"AI 应该回头读什么 / 哪步犯错" | 1 题(ch.05)|

**为什么不用 true/false**: critique-pedagogist Issue P1.1 实证 — true/false 是 Remember 级,反而拉低 22 个 check yourself 的 Bloom 平均阶位 + Dunning-Kruger 风险。本 rubric **禁用 true/false 题型**。

**为什么不用 multi-choice**: multi-choice 复合多个 Remember 也是 Remember 级,边际收益低。本 rubric **禁用 multi-choice 题型**(改用 evaluate-pair / analyze-rubric 把"多选"语义升到"找最强反例 / 最匹配机制")。

---

## 2. 干扰项设计原则(critique-pedagogist 警告 Dunning-Kruger 风险)

### Anti-pattern: 显然错误的干扰项 = 没价值
干扰项必须**看似合理、似是而非**,与正确答案的差距是"细节理解",不是"完全不知道"。具体 4 类:

1. **半对干扰项**(half-truth):部分正确,但漏一个关键约束。**例**:ch.04 CLAUDE.md scope 优先级题,干扰项写 "user > project" 是部分对(在某些场景成立),但漏了 managed policy 这一层最高优先级。
2. **常见误解干扰项**(common misconception):用户最容易 first-instinct 选的错答案。**例**:ch.06 "MCP / Skills / Hooks 哪个对应'同样错误重复犯 2 次'",干扰项用 "Skills" 因为 Skills 听起来像"工作流",但其实 CLAUDE.md 才对应"规则"层。
3. **过度泛化干扰项**(overgeneralization):正确机制但 scope 错。**例**:ch.07 "选符合 conv-commit 的 message",干扰项写 "feat: fix bug" — 是 conv-commit 格式但 type=feat 错(应是 fix)。
4. **反例外推干扰项**(false-analogy):从 surface 外推到不适用的场景。**例**:ch.08 "team=5 人选 plan",干扰项写 "5 人都用 Pro $20" — Pro 是单人 plan,违反 ToS。

### Tier 1 retrieval 题(`single-choice`):**3-4 选项,1 正确 + 2-3 干扰**
- 至少 1 个 half-truth 干扰
- 至少 1 个 common misconception 干扰

### Tier 2 evaluate-pair 题(`evaluate-pair`):**2 选项 A vs B,选符合 rubric 的那一份**
- A / B 两份内容 1 份**符合** rubric / 1 份**不符合**(干扰项是"不符合但乍看好像更全面"那种)
- 需附 rubric 4-5 元素让用户对比(每元素都说为什么符 / 不符)

### Tier 3 analyze-rubric 题(`analyze-rubric`):**3-4 选项,1 正确**
- 用户必须**先做分析**(找反模式 / 找冗余 / 找最匹配机制),再选答案
- 干扰项是"分析步骤错或机制选错"

### Tier 4 metacognitive 题(`metacognitive`):**3-4 选项,1 正确**
- 给 1 段失败弧线 + AI 决策序列
- 用户判断"哪一步是 AI 该回头读 / 该停下"
- 干扰项是"也合理但不是最关键的元认知 step"

---

## 3. 评分逻辑(每题 0/1/2 分)

### 评分 schema(quiz 引擎 B6b 实现参考)

```
score per question:
  - 0 分:选了"完全错误"干扰项(common misconception / overgeneralization)
  - 1 分:选了"部分正确"干扰项(half-truth)— 给 partial credit + explain 强解释
  - 2 分:选了正确答案
```

### 总分门槛(quiz 引擎 UI 显示)

- **18 题总分 36 分**
- ≥ 30 分(83%)= "你已经掌握"(green tick)
- 22-29 分(61-83%)= "再回头复习哪几章"(指出错答的章节 + fallback_hint 链接)
- < 22 分(<61%)= "建议重新读这几章"(强建议 + 反思 prompt)

### 错答时的 fallback hint(L1.6 反思闭环 last mile)

每题 `fallback_hint.zh` / `.en` 指向**回顾该章 X 段**(具体段落锚 / 概念名),不是"再读一遍全章"。这样错答 → 30 秒回顾 → 再答 = **真闭环**。

---

## 4. 题目 zh + en 双语标准(L3.16)

### 翻译原则

- **技术术语**保留英文(不翻):CLAUDE.md / AGENTS.md / MCP / Skill / Hook / Subagent / sandbox / worktree / scope / token / commit / verification
- **教学法术语**保留英文 + 括号中文:rubric(评分表)/ Bloom Create / metacognitive(元认知)
- **commands** 保留 slash 前缀:`/init` / `/cost` / `/help` / `/clear` / `/diff` / `/commit` / `/review` / `/compact` / `/rewind`
- **比喻 / idiom** 译意不译字面:"项目宪法" → "project constitution" or "project bible";"加 mutex" → "add mutex"

### 一致性保证

- zh 题目用"你 / 你的"(personal address)
- en 题目用 "you / your"(personal address)
- 长度差异 ≤ 30%(en 通常更短),避免 zh 过冗 / en 过简
- 选项 zh / en 顺序对齐(option[0] zh ↔ option[0] en)

---

## 5. JSON 数据 schema(B6b 引擎契约)

```json
{
  "id": "ch01-q1",
  "chapter": "install",
  "tier": "retrieval | evaluate | analyze | metacognitive",
  "bloom": "Remember | Understand | Apply | Analyze | Evaluate | Create",
  "type": "single-choice | evaluate-pair | analyze-rubric | metacognitive",
  "question": { "zh": "...", "en": "..." },
  "context": { "zh": "...(可选,长 prompt / 长输出)", "en": "..." },
  "options": [
    {
      "zh": "...",
      "en": "...",
      "correct": false,
      "score": 0,                  // 0 / 1 / 2,partial credit
      "explain": { "zh": "...", "en": "..." }
    }
  ],
  "rubric_inline": [               // 仅 evaluate-pair / analyze-rubric 题用
    { "zh": "符合规范要素 1", "en": "..." }
  ],
  "fallback_hint": { "zh": "回顾 ch01 6-surface 选择段...", "en": "..." }
}
```

---

## 6. 出题约束(B6a 自我门槛)

- ✅ 每题必须**基于 v2-terminal.html 9 章实际教学内容**,不能编造概念
- ✅ 每题 zh + en 必须双语完整(option / explain / fallback_hint 都双语)
- ✅ 9 题 retrieval(每章 1)+ 9 题 evaluate / analyze / metacognitive(每章 1)
- ✅ 干扰项**必须**有 explain.zh / explain.en 解释为什么错(不是简单 "wrong",而是"错在哪")
- ✅ fallback_hint 指向**该章具体段落 / 概念**,不是"再读全章"
- ✅ Bloom 阶位与 type 对齐:
  - retrieval ↔ single-choice ↔ Remember / Understand
  - evaluate-pair ↔ Evaluate
  - analyze-rubric ↔ Analyze
  - metacognitive ↔ Evaluate / Reflect

---

## 7. 章末 ritual budget(对齐 V3 协调表)

quiz 显示策略:
- **beginner 档**:每章只显 retrieval 题(1 题 / 章 = 9 题)
- **intermediate 档**:retrieval + 1 evaluate / analyze 题(2 题 / 章 = 18 题)
- **advanced 档**:全 18 题 + 章末聚合 review

这样章末 ritual ≤ 4 不破:check yourself + mark-read + quiz + (相关阅读 if A7) = 4。

---

## 8. 入口 / 出口对照

| 指标 | 入口(R8 状态)| 出口(B6 完成)|
|---|---|---|
| L1.6 反思闭环子维 | 3.5(只有 22 check yourself + mark-read,无 retrieval gate)| **4.5**(加 18 题 evaluate / analyze 含 fallback_hint = 真闭环)|
| L1.4 Bloom Evaluate 子维 | 0(quiz 没 Evaluate 题)| **4.0**(9 题 evaluate-pair + 3 analyze-rubric + 1 metacognitive)|
| 题型 Bloom 平均阶位 | 2.5(check yourself 平均 Apply / Evaluate 各半)| **3.7**(18 题加权平均:9 retrieval × 1.5 + 9 evaluate / analyze × 5)|

---

完。
