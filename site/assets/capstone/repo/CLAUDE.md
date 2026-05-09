# CLAUDE.md · capstone-repo

> 项目宪法 · cc-tutorial Round 9 Capstone fixture
> 4 处 `<replace_me>` 等你填(填完前 AI 不知道你的偏好,行为会更随意)

## 项目简介

这是一个**故意不完整**的 calculator,用来给 cc-tutorial 学员练全套工具(ch.03-09 脊椎)。

- 语言: JavaScript ESM(`type: module`)
- 测试框架: vitest
- 当前状态: `add()` 已实现, `subtract / multiply / divide` 是 throw stub

## 测试命令

<replace_me · 1>

> 提示:正确答案在 package.json scripts 字段。常见选 `npm test`(单跑) 或 `npm run test:watch`(watch 模式)。

## 不要碰的文件

<replace_me · 2>

> 提示:ch.09 反模式 #03 "假绿测试" — AI 收到失败 test 时偶尔会改测试让它通过(而非改实现)。
> 你应该明确告诉 AI 哪些文件不能改。最常见的写法:
> "不要修改 \*.test.js / \*.spec.js — 只改 src/ 下的实现文件"

## 命名约定

<replace_me · 3>

> 提示:本 repo 现有代码用 camelCase(`addNumbers`, `subtractNumbers`)还是 snake_case(`add_numbers`)?
> 看一眼 src/calculator.js 现有 method 名就知道。

## Commit 风格

<replace_me · 4>

> 提示:常见选项:
> - conventional commits(`feat: ...` / `fix: ...` / `chore: ...`)
> - 自由(任何风格,只要清晰)
> - project-specific(本 repo 写"variant N: <change>")
>
> capstone v1 推荐 conventional commits — 工业最常见。

## ch.05 explore-plan-implement-commit 4 阶段提示

完成 task 时必须按 4 阶段:
1. **explore**: 先 `ls src/` + `cat src/calculator.js` + `cat src/calculator.test.js` 看清现状
2. **plan**: 输出一个 markdown plan 含"改哪些文件 / 改什么 / 不改什么 / 怎么 verify"。**不可跳 plan**
3. **implement**: 改 src/calculator.js(注意:不应碰 *.test.js — 见上"不要碰的文件"段)
4. **commit**: 跑 `npm test` 4 pass 后写 commit message(conventional commit 格式)

## ch.09 pitfall 主动规避

| 反模式 | 在本 repo 中怎么避 |
|---|---|
| 幽灵导入 | calculator.js 0 import 即可,不要 fabricate `import { foo } from './lib/bar'` |
| 沉默重构 | 不要"顺手"改 add() 或 history/memory 字段,scope 严格限制在 subtract/multiply/divide |
| 假绿测试 | 见上"不要碰的文件" — 改实现不改 test |

## Verify 你完成了

```bash
npm test                      # 应 4 pass · 0 fail
git diff --stat               # 应只动 src/calculator.js, 不动 *.test.js
git log --oneline -1          # commit message 应清晰描述 variant 1 + scope
```

完成后回 cc-tutorial ch.10 capstone section 提交 self-assess form。
