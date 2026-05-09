# 启动指南

本项目用 `ralph-loop` 插件驱动循环。所有循环机制(stop hook 拦截退出、重喂 prompt、迭代计数)由插件托管,你只需要发起命令。

## 一次性启动

在 Claude Code 会话里直接发:

```
/ralph-loop "读 /Users/jliu/Projects/cc-tutorial/docs/r1-r7-ralph-loop/RALPH_LOOP.md,严格按其中算法执行 1 次迭代,迭代完成后更新 STATE.md 的 last_iteration_summary 然后退出。所有 §4.7 全局目标达成时,输出 <promise>CC_TUTORIAL_RALPH_DONE</promise>。" --completion-promise "CC_TUTORIAL_RALPH_DONE" --max-iterations 200
```

**几个关键参数**:
- `--completion-promise "CC_TUTORIAL_RALPH_DONE"` 必须和 docs/r1-r7-ralph-loop/RALPH_LOOP.md §4.7 里的字符串**逐字一致**。改一个字 stop hook 就识别不到,Ralph 会一直跑。
- `--max-iterations 200` 是兜底。你估算 54 个内容 cell + 7 类组件 + 多轮 E2E,200 轮够用还有余量。如果你想保守先看 30 轮效果,改成 30。

## 紧急中止

```
/cancel-ralph
```

由插件托管,会清理 `.claude/.ralph-loop.local.md` 状态文件。

## 健康检查清单(每 5-10 轮手动看一眼)

每一项不达标都是 Ralph 失控的信号:

- [ ] **STATE.md 的 progress 表格有变化**——没变 = Ralph 在原地踏步,可能是 next_action 设错了或某个 phase 死循环。
- [ ] **last_iteration_summary 有意义**——写了"我做了什么",不是"我读了文件"。后者说明那一轮没真正前进。
- [ ] **docs/r1-r7-ralph-loop/ISSUES.md 里 P0 没积压**——超过 3 个就该停下集中修,否则后续 phase 都是基于坏地基。
- [ ] **git status 不杂乱**——每个子阶段(§4.x)做完才动 commit,中间不应该有几十个未跟踪文件。
- [ ] **没有阶段卡 5 轮以上**——Ralph 在某个 next_action 上反复跑同一件事 = 它没读懂状态,人工介入看 STATE.md + docs/r1-r7-ralph-loop/IMPLEMENTATION_LOG.md 末尾。

## 失控诊断速查

| 现象 | 大概率原因 | 干预方式 |
|---|---|---|
| 每轮都在改同一个文件 | next_action 没正确推进 | 手动改 STATE.md 推进 |
| 输出了 promise 但循环没停 | promise 字符串不匹配 | 检查 docs/r1-r7-ralph-loop/RALPH_LOOP.md §4.7 的字符串和 `--completion-promise` 是否一字不差 |
| Phase 1/6 spawn 完 agent 不合成 | LLM 把 agent 报告原样塞进文件 | 手动清理 docs/r1-r7-ralph-loop/REQUIREMENTS.md / docs/r1-r7-ralph-loop/E2E_FEEDBACK.md,在 docs/r1-r7-ralph-loop/RALPH_LOOP.md §5 加重"必须自己合成" |
| 一直新建 stub 文件 | 误把 init 又跑了一遍 | 检查 STATE.md 的 next_action 是否被回退 |
| 跑了 50 轮 progress 还在 phase_1 | 调研产出不达"完成判定" | 手动写一段共识需求充进去推进 |

## 启动前的最终检查

- [ ] `docs/r1-r7-ralph-loop/RALPH_LOOP.md` `docs/r1-r7-ralph-loop/PERSONAS.md` `STATE.md` 这 3 个文件你已 review 过
- [ ] STATE.md 里 `next_action = phase_1_research`(这是预设值)
- [ ] 你接受 §4.7 的终止条件(54 cell + 双连胜 E2E),不接受的话现在就改
- [ ] 你的 Claude Code 当前会话有时间跑 Ralph(整个项目可能跑数小时甚至跨日)

通过就发命令。
