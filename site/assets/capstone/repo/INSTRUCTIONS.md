# INSTRUCTIONS · 5 步引导

> 完整任务说明见 capstone task.md。这里是 30-second cheat sheet。

## Step 1 · 看 repo (5 min)

```bash
unzip capstone-repo.zip && cd capstone-repo
npm install
npm test           # 应 1 pass · 3 fail (这是 expected, 不是 bug)
cat README.md      # 看 task variant 选择(默认 variant 1)
cat CLAUDE.md      # 看 4 个 <replace_me> 等你填
```

## Step 2 · 写 prompt (5 min, ch.03)

打开 Claude Code 或 Codex CLI,贴入:

```
[role]    capstone-repo 维护者 · 测试 vitest · ESM
[context] CLAUDE.md 是项目宪法 · src/calculator.js 半成品 · npm test 1 pass + 3 fail
[task]    实现 variant 1: subtract / multiply / divide → npm test 4 pass 0 fail
[verifier]npm test 必须 4 pass · 不碰 *.test.js · 不增加依赖
```

## Step 3 · 填 CLAUDE.md (10 min, ch.04)

打开 CLAUDE.md,4 处 `<replace_me>` 都填:
1. 测试命令 → `npm test`(or `npm run test:watch`)
2. 不要碰的文件 → `不要修改 *.test.js / *.spec.js`
3. 命名约定 → camelCase(看现有 add() 命名就知道)
4. Commit 风格 → conventional commits(`feat: implement subtract/multiply/divide`)

## Step 4 · 4 阶段循环 (30-60 min, ch.05)

让 AI 按 4 阶段跑:

```
explore: ls src/ && cat src/calculator.js && cat src/calculator.test.js
plan:    给我一个 plan: 改哪 1 个文件? 加哪 3 个 method? 怎么处理 b=0 case?
implement: 按 plan 改 src/calculator.js
commit:  npm test 4 pass 后, 写 conventional commit message
```

**不可跳 plan!** 直接让 AI implement 是 capstone 反例(Bloom Apply 拒绝)。

## Step 5 · Verify + 自评 (10 min, ch.08 + 反思)

```bash
npm test                     # 4 pass · 0 fail
git diff --stat              # 只动 src/calculator.js, 不动 *.test.js
git log --oneline            # commit message OK 吗?
```

回 cc-tutorial ch.10 capstone section 填 self-assess form 5 维度 + 5 反思问题。
