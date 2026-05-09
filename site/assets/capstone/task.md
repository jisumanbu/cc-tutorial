# Capstone · 用 cc-tutorial 全套给开源 repo 加 PR

> Round 9 Group E1 路线 A 真做 · Bloom Create 出口 4.5
> 时长: 60-90 分钟(中级 / 默认), 30 分钟(进阶 fast track)
> 形态: 下载真半成品 repo → 用 Claude Code 或 Codex 完成 → 自评 + 反思

---

## 目标

在 60-90 分钟内,用 Claude Code(或 Codex CLI),给一个真实(简化)开源 repo 加一个**有意义的 feature PR** —
不是"写一个 hello world",而是**让 3 个 failing test 变绿**,顺便把这次"加 feature"的全过程过一遍 cc-tutorial 的 5 章脊椎。

跑 `npm test` 应从 `1 pass + 3 fail` → `4 pass`。完成后用本任务页内嵌的 self-assess form 评分自己的 5 维度表现。

---

## 你将运用的 5 章脊椎

| 章 | 用法 | 为什么 |
|---|---|---|
| **ch.03 prompt** | 给 AI 写 4 元素 task brief(role / context / task / verifier) | "vague prompt → 70% 概率翻车", capstone 第 1 步是把任务讲清 |
| **ch.04 CLAUDE.md** | 给 repo 加项目宪法,告诉 AI 你的 repo 风格 / 测试框架 / 命名约定 | 半成品 repo 已有 `CLAUDE.md` 起步模板,留 4 个 `<replace_me>` 等你填 |
| **ch.05 explore-plan-implement-commit** | 4 阶段循环:explore → plan → implement → commit,**不可跳 plan** | 这是 Bloom Apply 的核心练习 — 你能否在 implement 之前主动 plan? |
| **ch.08 cost** | 选 model(sonnet vs haiku)+ 用 prompt cache + 控 token 预算 | capstone 全程 token 预算 ≤ $0.30 — 你能压到几毛钱? |
| **ch.09 pitfall** | 主动避开 3 种已知反模式: 幽灵导入 · 沉默重构 · 假绿测试 | 见下方"避坑清单",AI 会在哪里翻车你心里有数 |

---

## 步骤(60-90 min)

### Step 1 · 解压 + 看 repo (5 min)

```bash
unzip capstone-repo.zip
cd capstone-repo
npm install        # 装 vitest
npm test           # 应看到 1 pass · 3 fail (subtract / multiply / divide)
cat README.md      # 看 repo 介绍 + 选 task variant
```

### Step 2 · 写 4 元素 prompt(ch.03)(5 min)

挑一个 task variant(README 里 3 选 1):
- **variant 1 · 初**: 实现 `subtract / multiply / divide` 让 3 个失败 test 变绿(默认推荐)
- **variant 2 · 中**: 加 `history undo` + `memory recall` 两个新 method + 配套 test
- **variant 3 · 高**: 把 `calculator` 重构成支持 expression parser(`"2 + 3 * (4 - 1)"`)+ 新加 6 个 test

打开 Claude Code 或 Codex,用 ch.03 的 4 元素结构写 prompt:

```
[role]    你是 capstone-repo 的维护者, 测试框架 vitest, 风格 ESM
[context] CLAUDE.md 已说明 repo 风格 + 命名约定, src/calculator.js 是半成品
[task]    实现 variant 1: subtract / multiply / divide, 让 npm test 4 pass 0 fail
[verifier]跑 npm test 必须 4 pass, 不要碰 test 文件, 不要新增依赖
```

### Step 3 · 把 CLAUDE.md 4 空填掉(ch.04)(10 min)

打开 `CLAUDE.md`,4 处 `<replace_me>` 你要填:
1. 测试命令(`npm test` / `npm run test:watch` / 都允许?)
2. 不要碰的文件(`src/*.test.js` 是 test 文件,不要让 AI 改 — ch.09 假绿测试规避)
3. 命名约定(method 用 camelCase 还是 snake_case?)
4. commit 风格(conventional commits / 自由 / project-specific?)

填完后让 Claude Code / Codex 在 explore 阶段先 `cat CLAUDE.md` 一次,确认它读懂了。

### Step 4 · explore → plan → implement → commit(ch.05)(30-60 min)

按 ch.05 的 4 阶段循环跑:

1. **explore**: 让 AI `ls src/`、`cat src/calculator.js`、`cat src/calculator.test.js` 先理解 repo
2. **plan**: 让 AI 输出一个 plan,含"我要改哪些文件 / 改什么 / 不改什么 / 怎么验证"。**这一步不可跳** — 直接让它 implement 是 Bloom Apply 的反例
3. **implement**: AI 改 `src/calculator.js`(注意:不应碰 `*.test.js` — 假绿测试反模式)
4. **commit**: 跑 `npm test` 看 4 pass,然后让 AI 写 commit message(conventional commit 格式)

### Step 5 · 跑 test + 自评(ch.08 cost + 反思)(10 min)

```bash
npm test           # 应看到 4 pass · 0 fail
git diff --stat    # 看 AI 改了哪些文件,有没有沉默重构
```

回到 cc-tutorial ch.10(本页 capstone section)填 self-assess form:
- 5 维度 1-3 分(Prompt 质量 / CLAUDE.md / 4 阶段 / Cost 节流 / 反例规避)
- 5 个反思问题(哪步最 surprise / 哪章用最多 / 撞到什么坑 / 再做改什么 / token 是否预期)

总分 ≥ 12/15 → 你已掌握 cc-tutorial 全套工具 · Bloom Create 落地。

---

## 避坑清单(ch.09 反模式预警)

| 反模式 | 你怎么避 | 你怎么判定它发生了 |
|---|---|---|
| **幽灵导入** | prompt 里强调"先 cat src/calculator.js 看现有 import 模式" | grep import 看 AI 是否 fabricate 了不存在的 module |
| **沉默重构** | prompt 加"do not refactor unrelated code", 用 plan mode | `git diff --stat` 看是否动了 task scope 外的文件 |
| **假绿测试** | CLAUDE.md 第 2 空填"不要碰 *.test.js" | `git diff src/*.test.js` 应是 0 行(test 文件不应被改) |

---

## 验收 rubric (5 维度 × 1-3 分 = 满分 15)

完整 rubric 见 `rubric.json`(双语),self-assess form 自动加载。简版:

| 维度 | 1 分(差) | 2 分(OK) | 3 分(扎实) |
|---|---|---|---|
| Prompt 质量(ch.03) | 没 4 元素中 ≥ 2 个 | 3 元素齐 | 4 元素 + verifier |
| CLAUDE.md(ch.04) | 4 空填 0-1 | 填 2-3 | 4 空 + 让 AI explore 时读了 |
| 4 阶段(ch.05) | 跳 plan 直接 implement | 4 阶段都跑了 | 每阶段都让 AI 自述 |
| Cost(ch.08) | 没注意 token 用量 | 跑完 < $0.50 | 跑完 < $0.30 + 用了 cache |
| 反例(ch.09) | 撞了 ≥ 1 个反模式 | 撞 0 个但没主动检查 | 0 撞 + 主动 grep 了 3 反模式 |

---

## v1.1 deferred

本 capstone v1 用 calculator 半成品作为练习 fixture(zip 内 7 文件)。后续 v1.1 计划:
- 多 fixture(messy notebook / Figma → app / 真开源 repo PR)
- 在线 sandbox 跑 vitest(不需本地 npm)
- 自评 form 评分自动 + 错答释义反馈
- capstone 跨设备进度同步
