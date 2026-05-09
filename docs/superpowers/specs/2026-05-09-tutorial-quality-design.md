# Spec: Tutorial Quality Design · cc-tutorial Round 9

**Status**: Final design (user 终审 pending)
**Date**: 2026-05-09
**Author**: team-lead (Round 9, tutorial-quality-round-9)
**Supersedes**: STATE.md Phase 8 R8 (only for L1.x/L2.x/L3.x criteria; UX layer Phase 8 baseline preserved)

---

## 1. Decision Summary(5 行结论)

1. **Framework**: 三层 17 子维 = Diataxis + Bloom + Mayer/Sweller + ZPD + Worked Example Effect(user 已对齐)
2. **Quiz vs Capstone trade-off**: B6 quiz / E1 capstone 各 2 路线(真做拿 4.5 / placeholder 拿 4.0),user 必选
3. **Group**: R8 6-Group → R9 5-Group + V Group(D 合并 A,新增 V 验证 Group),Group A 强制 single-fixer 协议
4. **Verifier 工具栈**: 强制 `npx lighthouse@12 CLI` + axe-core CLI + pa11y CLI + single-persona e2e(claude-in-chrome 1 instance × 3 persona),禁 chrome-devtools-mcp 并发(R8/R9 两次实证 page-closed)
5. **Baseline**: R9 实测起点优先于 R8 文档(R8 文档"a11y 97 / CLS 0"vs R9 实测 desktop a11y 92 / CLS 0.809)

---

## 2. Group 结构 Changelog

| 轮次 | Group 结构 | 备注 |
|---|---|---|
| Phase 8 R8 | A(HTML markup)/ B(JS)/ C(i18n)/ **D(CSS)** / E(资产)/ F(后端) | 6 Group,A 与 D 在不同文件 |
| **Round 9 final** | **A(HTML+CSS markup)** / B(JS)/ C(i18n)/ E(资产)/ F(后端)/ **V(验证)** | D 合并 A(同 v2-terminal.html 文件),Group A 强制 single-fixer 协议;新增 V Group(工具栈+baseline+ritual+e2e fallback) |

**为什么改**:Phase 8 D 改 v2-extras.js / v2-terminal.html `<style>`(2 文件),R8 时无冲突。R9 v1 把 D Group 误标可独立,critique-engineer E1.1 实证 D 实际全在 v2-terminal.html `<style>` 内,与 A 同文件 → 必须合并 + single-fixer。

---

## 3. Baseline Contract(R9 实测起点 + 验证手段分流)

### Disclaimer
R8 文档"a11y 97 / CLS 0"是文档化错误(可能只截 mobile + 漏 desktop CLS)。**verifier-final 用 R9 实测起点判过/不过**,不再信 R8 文档。

### 客观子维(lighthouse@12 + axe-core CLI 验)

| 指标 | R9 入口 | R9 出口目标 |
|---|---|---|
| desktop a11y | 92 | ≥ 95 |
| desktop CLS | 0.809 | < 0.1 |
| mobile a11y | 97 | ≥ 95 |
| mobile perf | 38 | ≥ 50(回 R8 45 + buffer) |
| mobile CLS | 0 | 0 |
| SEO | 100 | 100 |
| BP | 96 | ≥ 95 |
| EN-mode i18n 残留 | ~70-80% | < 5% |

### 主观子维(static audit 复跑 + single-persona e2e 验)

| 子维 | R9 入口 | R9 出口(路线 A 真做)| R9 出口(路线 B placeholder)|
|---|---|---|---|
| L1.6 检索反思(护城河)| 3.5 | **4.5** | 4.0 |
| L1.4 Bloom Create(capstone)| 4.0 | **4.5** | 4.0 |
| L1.4 Bloom Evaluate(quiz)| — | 4.0 | 3.5(占位)|
| L2.7 时效准确 | 3.5 | ≥ 4.5 | ≥ 4.5 |
| L2.11 跨章节链接 | 2.5 | ≥ 4.0 | ≥ 4.0 |
| L3.16 多语言 | 2.0 | ≥ 4.0 | ≥ 4.0 |

---

## 4. Trade-off Table(user 终审必选)

| 项 | 路线 A · 真做 | 路线 B · 诚实 placeholder | 影响 |
|---|---|---|---|
| **B6 quiz**(L1.6) | **12h**:9 章 × 1 题 Evaluate 级(双 prompt 评分对比 / 输出 rubric / 反例识别)+ 1h global rubric | **8h**:18 题 retrieval / true-false 为主 | 出口 4.5(承诺)vs 4.0(诚实)|
| **E1 capstone**(L1.4) | **14h**:任务 1.5h + 真半成品 zip 5h + 双语 rubric 3h + 反思 1h + 交互式自评 form 5h | **8h**:任务 1.5h + zip stub 2h + paper rubric 1h + 反思 1h + paper checklist 2.5h | 出口 4.5 vs 4.0 + "v1.1 完整 capstone" 标注 |

**user 决策影响**:
- 双 A 真做:**~94h**,出口总分预估 **70-72**(标杆均 57)
- 双 B placeholder:**~85h**,出口总分预估 **68**
- 混合(A+B):~89h,出口 ~70

---

## 5. File-lock Protocol(Single-fixer 协议)

### 强制规则
- **Group A 全程 1 个 long-running fixer agent**(整 17h critical path)
- 跨 A.markup → A.style 串行 commit by commit
- 禁 spawn 多个 A 的 fixer
- 每 sub-task 完成立即 commit + push
- team-lead 等 push 落定再发下一个 sub-task description

### 其他 Group 协议
- B / C / E 不同文件可并发
- B6 内部 B6a → B6b 串行(题目质量审 1 pass)
- E1 内部 capstone 五件套串行(任务 → repo → rubric → 反思 → form)

### 实证依据
- Phase 8 R8 实证(memory `feedback_team_checkpoints.md`)
- Senior Issue S2.1 致命 P0

---

## 6. Tooling(强制 verifier-final 工具栈)

### 客观验证
```bash
npx lighthouse@12 --headless --preset=desktop http://localhost:8765/site/v2-terminal.html
npx lighthouse@12 --headless --preset=mobile http://localhost:8765/site/v2-terminal.html
npx axe-core http://localhost:8765/site/v2-terminal.html
npx pa11y http://localhost:8765/site/v2-terminal.html
```

### 主观验证(claude-in-chrome single-persona,1 instance × 3 persona × 30min)
- beginner persona 测 5-min first-success path
- intermediate persona 测 30-min 团队接入
- advanced persona 测 60-min SDET 深用(简化版)

### 禁用
- ❌ chrome-devtools-mcp 并发(R8/R9 两次实证 page-closed)
- ❌ 4+ persona 并发(memory `feedback_browser_tools.md`)

---

## 7. Ritual Budget

### Budget
- **章末 ≤ 4 ritual** 默认显示
- > 4 ritual 自动折叠(`<details>`)
- mobile 默认折叠

### 分档显示策略

| Ritual | beginner | intermediate | advanced |
|---|---|---|---|
| `check yourself` | 1 | 1 | 1 |
| `mark-read` | ✓ | ✓ | ✓ |
| **quiz**(B6 新)| 1 retrieval | 1-2 Apply/Analyze | 1-2 Evaluate |
| 章末"相关阅读"(A7 新)| 1 卡 | 2-3 卡 | 3 卡 |
| **capstone 入口**(E1 新)| — | 折叠 | 完整 |
| 反思 prompt 章末聚集 | — | 折叠 | 折叠 |

### Tweaks 面板 progress 开关合并(避新认知)
原 `progress: on / off` → `progress: show / minimal / off`
- `minimal`:只显 mark-read,隐 check / quiz / capstone / 相关阅读

---

## 8. Rolling Cost(R8 + R9 累计)

| 轮次 | 工时 | 累计 | 出口分数(总分 85)| ROI |
|---|---|---|---|---|
| Phase 8 R8 | 50h | 50h | ~60(估算)| 每 5h 提 1 子维 |
| **Round 9 final** | **85-94h**(双 trade-off)| **135-144h** | **68-72**(标杆均 57)| 每 8.5-9.5h 提 1 子维 |

**边际 ROI 递减**:R8 → R9 单子维成本翻 1.7-1.9 倍(33% 性价比下降)。

**user 决策意义**:R9 后基本到行业第一梯队边缘,继续 R10 边际 ROI 进一步降低。

---

## 9. Risk Register

| # | Risk | 严重度 | 修复 |
|---|---|---|---|
| **R1** | 整体 Mayer 警戒线只解决组件层,新加 ritual 反加 章末数量 | P1 | Ritual Budget(章末 ≤ 4)+ 分档显隐 + mobile 折叠 + progress: minimal mode |
| **R2** | R8 baseline 不可信 | P0 | baseline 表加 R9 实测起点 + R8 不可信 disclaimer + verifier 用 R9 起点判过/不过 |
| **R3** | single-fixer 文件锁协议没文档化 | P0 | Group A 强制 single-fixer 协议(本 spec)+ commit-by-commit |
| **R4** | capstone / quiz 出口分数虚高 user 信任风险 | P0 | trade-off table(user 决策)+ baseline 表 placeholder vs 真做标注 |
| **R5** | R8 + R9 累计 135-144h 边际 ROI 递减 | P1 | Executive Summary 标注 + user 知 vs 不知决策 |

---

## 10. v1.1 Deferred List

- 真完整 Bloom Create capstone(交互式自评 + 评分 logic + 多 surface 反馈)
- B6 quiz Evaluate 真做(若 R9 走 placeholder 路线)
- cross-persona ZPD 27-cell 对应表(若 A3.5 sweep 出 > 6 错锁)
- B5 假终端真"任意输入解析"(无 ground truth 问题待解)
- Vercel preview deploy 跑 lighthouse 看实际 LCP
- iPad PointerEvents 真机回归(B1 加键盘 nav 后需复测)
- 320px 极窄屏 reflow 复测
- 配置模板包真用户 onboarding 验证
- ch.06 拆 ch-cmds + ch06-mcp 命名
- chapter id ↔ DOM anchor 统一
- light mode toggle(`prefers-color-scheme`)
- ritual 真账号跨设备进度同步

---

## 11. Reference

- **Plan**: `/Users/jliu/.claude/plans/team-ui-ux-wild-fountain.md`(Round 9 plan)
- **Final proposal**: `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/OPTIMIZATION_PROPOSAL_final.md`(45 项 / 85-94h)
- **17-criteria matrix**: `/Users/jliu/Projects/cc-tutorial/docs/r9-tutorial-quality/17-criteria-matrix.md`
- **Phase A benchmarks (4 reports)**: `../../r9-tutorial-quality/team-reports/benchmark-{anthropic,openai,thirdparty,interactive}.md`
- **Phase B audits (3 lens) + persona (3 档)**: `../../r9-tutorial-quality/team-reports/{audit-pedagogy,audit-content,audit-ux}.md` + `persona-{beginner,intermediate,advanced}.md`
- **Phase C v1 + critique-1 (双 critic)**: `../../r9-tutorial-quality/OPTIMIZATION_PROPOSAL_v1.md` + `../../r9-tutorial-quality/team-reports/critique-1-{pedagogist,engineer}.md`
- **Phase D v2 + critique-2 senior**: `../../r9-tutorial-quality/OPTIMIZATION_PROPOSAL_v2.md` + `../../r9-tutorial-quality/team-reports/critique-2-senior.md`
- **Memory**:
  - `feedback_browser_tools.md` — chrome-devtools-mcp / claude-in-chrome 并发限制
  - `feedback_team_checkpoints.md` — verifier 后 Phase 5 follow-up sweep
  - `project_context.md` — cc-tutorial 项目结构
