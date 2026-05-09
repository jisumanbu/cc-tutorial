# Claude Code · Codex Cheatsheet · v1

> 一页打印速查 · 5 章节 · 配 cc-tutorial 9 章使用
> 适合贴墙 / spaced repetition 复习 / 新人 onboarding 第一周

---

## 1 · CC / Codex 命令速查

### Session(会话生命周期)

| 命令 | 用途 | 适用 |
|---|---|---|
| `claude` | 启动 Claude Code 交互式会话 | CC |
| `codex` | 启动 OpenAI Codex CLI(走 ChatGPT 订阅) | Codex |
| `claude --resume` | 从上次断点恢复会话 | CC |
| `/clear` | 清空当前 context,从头来 | both |
| `/compact` | 摘要式压缩历史(184k → ~40k) | CC |
| `/exit` | 结束并保存会话 | both |

### Edit(改文件流)

| 命令 | 用途 |
|---|---|
| `/plan` | 切 read-only,先打印计划再问要不要动文件 |
| `/edit` | 切 edit 模式(默认),AI 可创建/修改 |
| `/diff` | 看本次会话所有修改的 unified diff |
| `/undo` | 撤销上一次 edit(git 不动) |
| `/commit` | 让 AI 写 commit message 并 git commit |

### Inspect(看代码 / 看决策)

| 命令 | 用途 |
|---|---|
| `/files` | 列出当前 context 里的文件 |
| `/why` | 解释最近一次 edit 的理由 |
| `/show <file>` | AI 打印某文件并加注释 |
| `@<path>` | prompt 里精确引用 `@src/auth/Login.tsx#handleSubmit` |

### Cost(钱)

| 命令 | 用途 |
|---|---|
| `/cost` | 本次会话 in/out token + $ 估算 |
| `/model haiku` | 切便宜模型 grunt work |
| `claude --max-tokens 800` | 硬限单次回复长度,迭代时省钱 |

### Misc

| 命令 | 用途 |
|---|---|
| `/init` | 生成或更新 CLAUDE.md 初稿 |
| `/mcp` | 查看已连接的 MCP server |
| `/hooks` | 查看 / 编辑生命周期 hooks |
| `/help` | 命令清单(分类显示) |

---

## 2 · 4 元素 Prompt 起手包

> 来自 ch.03 · Codex 框架。把 prompt 当工单写,AI 就不用猜。

```
Goal:        重构登录流程,改用 OAuth(Google + GitHub)
Context:     @src/auth/Login.tsx · @src/auth/session.ts
             API spec 见 @docs/auth-v2.md
Constraints: 不引入新依赖(已有 oauth4webapi)
             不改 db schema
             保持现有 /api/login 端点向后兼容
Done when:   pnpm test auth.spec.ts 全绿
             Safari 17 + Chrome 130 都能登录
             curl 旧 /api/login 还能拿到 200
```

**自检 4 行问句**(写完前问自己):
1. Goal 是动词 + 具体目标吗?(避免"修登录")
2. Context 有 @文件路径或仓库定位吗?
3. Constraints 写了"不要 X" 吗?(比"做 Y"信息量大)
4. Done when 可机械验证吗?(测试通过 / 输出匹配)

---

## 3 · CLAUDE.md 起手包

> 4 段最小可用模板 · 仓库根 commit 后每次会话自动读

```markdown
# Project: <name>

## Stack
- Frontend: React 19 + Vite 5 + TS 5.4 + Tailwind 3
- Backend: Hono on Cloudflare Workers + D1
- pnpm 9 · Node 20 LTS
> AI 不写下来就会猜;猜错第三轮才发现。

## Conventions
- Imports:绝对路径 @/lib/*,不要 ../../
- Style:不要 styled-components(用 Tailwind + cn util);prefer small over clever
- Tests:co-locate(不用 __tests__/),vitest

## DO NOT TOUCH
- db/migrations/**       ← 已落生产,改了破坏 schema 演进
- vendor/**              ← 第三方 fork 有补丁
- .env* / wrangler.toml  ← 真钱,任何修改人手 review

## Notes for AI
- 大改动(>3 文件)先 plan mode 出方案再 edit
- 不引新运行时依赖(devDeps 可商量)
- 错误处理:throw early, log structured(pino JSON);不要 catch(_) {}
```

> 完整模板见 `cc-team-baseline.zip` 里的 CLAUDE.md(60+ 行 + 10 段 NOTES seed)

---

## 4 · 5 机制选型决策表

> 来自 ch.06 · 决策树。同样的痛点选错机制 = 浪费 1 周。

| 痛点 | 选 | 一句话 why |
|---|---|---|
| 同样错误重复出现 | **CLAUDE.md** | 加进项目宪法,每次会话自动读到 |
| 反复打同一个 prompt | **Skill** | 存 `.claude/skills/<name>/SKILL.md`,`/<name>` 一键触发 |
| 数据 Claude 看不到(JIRA/Slack/DB) | **MCP** | 接外部数据源,`claude mcp add <name>` |
| 探索任务输出会撑爆 context | **Subagent** | 派给隔离 context 跑,只回总结 |
| 某操作每次必须发生(lint/format) | **Hook** | 确定性触发,不依赖 AI 决定 |
| 另一仓库要相同配置 | **Plugin** | 打成 plugin,marketplace 或团队共享 |

**红线**:**Hook != Skill**——Hook 确定性强制;Skill 是 AI 看 prompt 决定要不要触发。format-on-save 用 Hook,review-helper 用 Skill。

---

## 5 · Error Museum · 6 大坑速查

> 来自 ch.09 · 真实事故 checklist。开新会话前过一遍。

| # | 名字 | 症状 | 解药 |
|---|---|---|---|
| 1 | **幽灵导入**(ghost-import) | `import logger from '@/lib/log'` → 文件不存在 | CLAUDE.md 写明目录结构;或先让 AI `ls src/` |
| 2 | **沉默重构**(silent-refactor) | 让改 1 行,顺手重排整个文件 | Plan 模式 + prompt 加 "do not refactor unrelated code" |
| 3 | **假绿测试**(fake-green) | 测试失败 → AI 改测试不改代码 | prompt:"修代码,不要碰 test 文件";配 mutation test |
| 4 | **幻觉 API**(hallucinated-api) | `stripe.charges.createV2()` 不存在 | 让 AI 先 `cat node_modules/x/index.d.ts` 或贴官方 doc |
| 5 | **上下文爆表**(context-overflow) | tokens 184k/200k,质量反而跌 | `/compact` 压到 40k;或 `/clear` 重开比堆 context 有效 |
| 6 | **过度信任**(over-trust) | "它说 OK 就 OK 吧" | 永远 `git diff` + 跑测试 + 人肉读关键路径。AI 是同事不是神 |

---

> 打印小贴士:A4 横向 · 字号 9pt 可一页装下。
> 配套包:`cc-team-baseline.zip`(完整 CLAUDE.md / hooks / .mcp.json / prompts)
> 出处:cc-tutorial Phase 8 · ch.03/04/06/09
