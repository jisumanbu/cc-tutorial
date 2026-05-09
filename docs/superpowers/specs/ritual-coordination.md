# Ritual Coordination Protocol

> **Round 9 Phase E · V3a 文档**
> **生成时间**: 2026-05-09
> **上下文**: critique-pedagogist 盲点 5 警示——cc-tutorial 加 quiz / capstone / 相关阅读后,**总反思机制 = 4 + 24 = 28 类,共 60+ 处**;每章末 6 ritual 重叠 = ritual fatigue 风险(用户最终一个都不做)。本文档定义 ritual 协调表 + budget + 分档显隐策略,作为 V3b 实施 sub-tasks 的契约。

---

## 1. 28 类反思机制 / 6 章末 ritual / 3 难度档

### 1.1 现状盘点(R8 已有)

| # | Ritual 类 | 处数 | Bloom 层 | 出现位置 |
|---|---|---|---|---|
| 1 | `check yourself · beginner` | ≤9 | Apply / Reflect | 各章末分档 block |
| 2 | `check yourself · intermediate` | ≤9 | Apply / Evaluate | 各章末分档 block |
| 3 | `check yourself · advanced` | ≤9 | Evaluate / Analyze | 各章末分档 block |
| 4 | `<b>反思:</b>` prompt | 9 | Metacognition | 散布章中或章末 |
| 5 | `mark-read` button | 9 | Commitment | 各章末 |
| 6 | decision tree | 3 | Analyze | ch.06 ext-pick / ch.08 cost / ch.09 pitfall |

**现状合计**: 22 个 `check yourself` + 9 反思 + 9 mark-read + 3 decision tree = **43 处反思机制**。

### 1.2 Round 9 加项(critique 5 大盲点 #5 警告)

| # | 新 Ritual | 处数 | 来自 | Bloom 层 |
|---|---|---|---|---|
| 7 | `chap-quiz`(B6 新)| 9-18 题 | fixer-B6b | Apply / Evaluate |
| 8 | 章末"相关阅读"(A7 新)| 9 | fixer-A-p1 | Reference |
| 9 | capstone 入口(E1 新)| 1 全站 | fixer-E1 | Create |
| 10 | 反思 prompt 章末聚集(可选)| 9 | V3b-1 | Metacognition (recap) |

**R9 加项后总计**: 43 + 4 类 ≈ **28 类反思机制**(类型计数,实际处数 60+)。

### 1.3 章末 ritual 集中度(每章可达 6)

```
[chap-end]
  ├─ check yourself(分档显示 1 个)
  ├─ <b>反思:</b> prompt(可被聚集 details 折叠)
  ├─ mark-read button
  ├─ chap-quiz(B6 新)
  ├─ 相关阅读 aside(A7 新)
  └─ capstone CTA(E1 新,仅末章 / 跨章固定位)
```

---

## 2. Ritual Budget(Risk 1 修复)

> senior critique-2 risk register 第 1 条:Mayer 警戒线——quiz / capstone / 相关阅读新增 ritual 必须分档显隐 + mobile 折叠。

### 2.1 三档 budget

| 难度档 | 章末默认显示数 | 折叠默认 | mobile 默认 |
|---|---|---|---|
| beginner | **≤ 3 ritual** | check / mark-read / 1 卡 related | 全 `<details>` collapsed |
| intermediate | **≤ 4 ritual** | check / mark-read / quiz / 2-3 卡 related + capstone 折叠 | 全 `<details>` collapsed |
| advanced | **≤ 5 ritual** | 全显(quiz Evaluate / 3 卡 related / capstone 完整 / 反思 recap)| 全 `<details>` collapsed |

### 2.2 自动折叠规则
- 章末 ≤ 4 ritual 默认显示(平铺,不 `<details>`)
- > 4 ritual 自动 `<details>` 折叠 advanced 档外的项
- mobile 默认全部 `<details>` 折叠(`@media (max-width:720px)` 下 `display:none` 或 `details[open]` 强制 false)

---

## 3. 章末 Ritual 优先级表(分档显隐契约)

| Ritual | beginner | intermediate | advanced |
|---|---|---|---|
| `check yourself` | 1(retrieval / Apply) | 1(Apply / Evaluate) | 1(Evaluate / Analyze) |
| `mark-read` | ✓ | ✓ | ✓ |
| **quiz**(B6 新) | 1 题 retrieval | 1-2 题 Apply / Analyze | 1-2 题 Evaluate / Create |
| 章末"相关阅读"(A7 新) | 1 卡 | 2-3 卡 | 3 卡 |
| **capstone 入口**(E1 新) | — | 折叠提示(`<details>`) | 完整 CTA |
| 反思 prompt 章末聚集 | — | 折叠 `<details>` | 折叠 `<details>` |

**符号说明**:
- `—` = 该档不显示(整块 `display:none` 通过 `data-level-only`)
- 折叠 = 显示但默认 `<details>` closed
- ✓ / 数量 = 默认平铺显示

---

## 4. 设计原则

1. **mobile 默认折叠**:`@media (max-width:720px)` 下,所有 `data-tier="quiz" / "related" / "reflection-recap"` 整体 `display:none`(用户主动展开 tweaks panel 才看)
2. **ritual 视觉间距 + 不同色阶分组**:
   - check yellow(`--amb`,已有)
   - mark green(`--grn`,已有)
   - quiz blue(`--quiz: #5a9eff`,新增)
   - related neutral(`--ink-2`,已有)
   每 ritual 之间 `margin-top:24px` 视觉断点。
3. **progress 开关三态化**:原 `progress: on / off` → `progress: show / minimal / off`,minimal 模式只显 mark-read,隐 quiz / capstone / 相关阅读(见 §5)。
4. **ZPD 不增成本**:每加一处 `data-level-only` = 47 + N(critique 盲点 4),新加项必须能用 `data-tier` 复用通用 selector,而非 N+1 个 gating attribute。

---

## 5. Tweaks 面板 progress 开关三态合并

**原**(R8 / 当前): `progress: show / hide` —— 仅控制 path-bar / path-meta / toc done indicators。

**新**(R9): `progress: show / minimal / off` —— 控制全部 ritual 显隐:

| 值 | 行为 | localStorage `cc.tweaks.progress` |
|---|---|---|
| `show`(默认) | 全部 ritual 显示(按难度档 + Ritual Budget) | `"show"` |
| `minimal`(新) | 只显 mark-read 和 check yourself,**隐 quiz / capstone / 相关阅读 / 反思聚集** | `"minimal"` |
| `off` | 隐全部 progress UI(path-bar / toc done / mark-read / 全 ritual) | `"off"` |

### 5.1 向后兼容

- 旧值 `on` → 当 `show` 处理(applyTweaks 启动时迁移)
- 旧值 `hide` → 当 `off` 处理(语义对齐)
- 不删除 `on / hide` 字面量出现(保 import 兼容),仅在 setTweak 接收时归一化

### 5.2 segmented 控件 UI 变更

```html
<!-- 原(2 选)-->
<div class="tweakr-seg" data-key="progress">
  <button data-v="show">show</button>
  <button data-v="hide">hide</button>
</div>

<!-- 新(3 选)-->
<div class="tweakr-seg" data-key="progress">
  <button data-v="show">show</button>
  <button data-v="minimal">minimal</button>
  <button data-v="off">off</button>
</div>
```

---

## 6. 实施清单(V3b sub-tasks)

| sub-task | 描述 | 工作量 | 依赖 |
|---|---|---|---|
| **V3b-1** | quiz / capstone / 相关阅读 / 反思聚集 加 `data-level-only` / `data-tier` | 2h | fixer-A-p1 (related) + fixer-B6b (chap-quiz) + fixer-E1 (capstone) commit 后 |
| **V3b-2** | mobile 折叠 + 色阶 CSS(进 `<style>` 块) | 1.5h | 可与 V3b-1 并行;由 fixer-A-style 收尾 |
| **V3b-3** | tweaks `progress` 三态切换(applyTweaks + segmented UI) | 1.5h | 不依赖 V3b-1(可单独实施) |

**总**: 5h(V3a 文档 1h + V3b 实施 5h = R9 V Group V3 协议总 6h,与 ../../r9-tutorial-quality/OPTIMIZATION_PROPOSAL_final.md S2.5 重估一致)。

---

## 7. Ritual fatigue 防护(总闸)

1. 用户在 tweaks 选 `minimal` 时,所有非 mark-read / 非 check yourself ritual 隐藏(via `html[data-progress="minimal"]` CSS scope)
2. 章末 ritual ≤ 4 时不折叠;> 4 时自动 `<details>` 折叠 advanced 档外的项
3. mobile 默认 `<details>` 全 closed
4. `localStorage` `cc.tweaks.progress` 持久化(R9 保留 6-key 协议,不新增 `cc.ritual-mode` 单独 key,避双数据源)
5. 反例 / 边界情况:
   - 用户切 lang 不丢 progress 模式(applyLang 不触 setTweak)
   - 用户切 vendor 不丢 progress 模式(setVendor 不触 setTweak)
   - localStorage corrupt 时 fallback 到 `show`(applyTweaks 已有 try/catch 保护)

---

## 8. 测试矩阵(V3b 完成后)

| 用户操作 | 预期 |
|---|---|
| 切 `progress: minimal` | 9 章 chap-quiz / related / capstone CTA / reflection-recap **全隐**;mark-read + check yourself 保留 |
| 切 `progress: off` | path-bar / toc done indicator + 上述全隐;mark-read **也隐** |
| 切 `progress: show` + level=advanced | 全 ritual 平铺 |
| 切 `progress: show` + level=beginner | 仅 1 卡 related + check beginner + mark-read(quiz / capstone 整体 `display:none`) |
| mobile (≤720px) + show | 章末 ritual 在 `<details>` 内,默认 closed |
| reload 后 | localStorage 恢复 `cc.tweaks.progress` |

---

## 9. critique 盲点对应

| 盲点 | 修复 |
|---|---|
| #5 ritual fatigue (28 类反思机制 / 60+ 处) | Ritual Budget §2 + 优先级表 §3 + minimal mode §5 |
| #4 47 处 `data-level-only` 是高维护成本 | `data-tier` 通用 selector §3 + ZPD 决策门槛(§4 原则 #4) |
| critique-2 R1 (Mayer 警戒) | mobile 折叠 §2.2 + `<details>` advanced 档外强制折叠 |

---

## 10. 引用

- `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/OPTIMIZATION_PROPOSAL_final.md` § "章末 Ritual 协调表 + Ritual Budget"
- `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/team-reports/critique-1-pedagogist.md` § 盲点 5
- `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/team-reports/critique-2-senior.md` Risk 1
- `/Users/jliu/Projects/cc-tutorial/site/v2-extras.js` line 19-67 (applyTweaks)
- `/Users/jliu/Projects/cc-tutorial/site/v2-terminal.html` line 213-216 (现有 `data-progress` CSS)
- `/Users/jliu/Projects/cc-tutorial/site/v2-terminal.html` line 2929-2932 (现有 progress segmented control)
