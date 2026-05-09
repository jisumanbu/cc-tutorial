# Capstone Repo · cc-tutorial

> 这是一个**故意不完整**的小 calculator,用来给你练 cc-tutorial 全套(ch.03 prompt + ch.04 CLAUDE.md + ch.05 explore-plan-implement-commit + ch.08 cost + ch.09 pitfall)。
>
> 你的任务:让 `npm test` 从 **1 pass + 3 fail** → **4 pass + 0 fail**(variant 1 · 默认), 或选 variant 2 / 3 增加难度。

## 30 秒上手

```bash
npm install        # 装 vitest
npm test           # 应看到 1 pass · 3 fail (subtract / multiply / divide failing as expected)
cat CLAUDE.md      # 项目宪法 — 4 处 <replace_me> 等你填
```

## 当前状态

- `src/calculator.js` — 只实现了 `add()`, `subtract / multiply / divide` 是 throw stub
- `src/calculator.test.js` — 4 个 test, 1 个 pass(add 1+2=3), 3 个 fail(subtract / multiply / divide stub 抛错)
- `CLAUDE.md` — 起步 template, 4 处 `<replace_me>` 等你填(测试命令 / 不要碰的文件 / 命名约定 / commit 风格)

## Task variant(3 选 1)

| Variant | 难度 | 时长 | 你要做的事 |
|---|---|---|---|
| **1 · subtract/multiply/divide** | 初 | 30-45 min | 实现 3 个 method,让 4 个 test 全过。**默认推荐** — 这是 capstone 第一次跑,先把流程走通 |
| **2 · history undo + memory recall** | 中 | 60-90 min | 加 2 新 method:`undo()` 撤销上一步, `recall()` 取出 memory.推 5 个新 test 让 AI 顺手写 |
| **3 · expression parser** | 高 | 90-120 min | 重构 `Calculator` 类支持 `"2 + 3 * (4 - 1)"` 字符串解析(优先级 + 括号), 加 6 个 parser test |

变种 1 的好处:故事简单, 你可以专注**怎么用 cc-tutorial 工具**而不是 calculator 本身的逻辑。变种 2 / 3 给 already-fluent 的中级 + 进阶用户。

## 验收

- `npm test` → 4(or 4+5 / 4+6) pass · 0 fail
- `git diff --stat` → 只动 `src/calculator.js`(+ variant 2/3 也动 `*.test.js` 添加新 test, **不能改现有 test**)
- 在 capstone self-assess form 提交 5 维度评分 + 5 个反思问题(总分 ≥ 12/15 = 通过)

## Where this came from

生成自 cc-tutorial Round 9 Phase E · Group E1 路线 A 真做。延伸阅读:

- ch.03 prompt 4 元素 → `v2-terminal.html#ch-flow`
- ch.04 CLAUDE.md → `v2-terminal.html#ch-context`
- ch.05 explore-plan-implement-commit → `v2-terminal.html#ch-flow`
- ch.08 cost calculator → `v2-terminal.html#ch08-cost`
- ch.09 pitfalls(幽灵导入 · 沉默重构 · 假绿测试...) → `v2-terminal.html#ch-pit`

## Version

`capstone-repo v1` · 2026-05-09
