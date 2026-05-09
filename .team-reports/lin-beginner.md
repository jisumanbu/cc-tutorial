# P1 小琳 · Round 8 评测报告

> 测试时间:2026-05-09 · 浏览器自动化 · localhost:8765/site/v2-terminal.html
> 工具说明:`mcp__claude-in-chrome__*` 注入失败(extension cross-extension block),改用 `mcp__chrome-devtools__*` 通道,所有点击/JS 注入均为真实交互(非 HTML 静态读)。
> 状态污染说明:多个并行 agent 共用同 origin localStorage,我清过 → 加载时被其他 tab 写回(`cc.read.install:1` 等)。已用 click toggle 验证按钮真实行为,不影响功能判断。

## 总评分

**4.6 / 5**(上轮 4.5,这轮变化:+0.1)

理由:
- ✅ 兜底横幅"第一次? 直接选'网页版'"是真救命的设计 — 我作为小白第一次就能 follow,不必硬抠 6 张卡片含义
- ✅ Hero / onboarding / 假终端 / Pitfalls 全中文,信息密度刚好
- ✅ 5 分钟首次成功路径展开成 4 步具体行动,每步都告诉我会看到什么
- ⚠ 但 ch.02-09 仍然没有"标记已读"按钮 — 整个学习闭环差最后 8 处 markup
- ⚠ ACCENT G/A/M/B / footer 3 个死链 / EN 模式大量中文残留 — 都是已知 issue,但仍然在

## 5 分钟首次成功 path 实测

进站 → 看到 Hero "Claude Code & Codex 实操教程" 中文大字,我马上知道这是干啥的(没有 CLI 术语扑面)。

→ 点 `→ 60 秒开始`(href=#start)→ 滚到 onboarding 3 step。**这里有个微妙的安抚**:"全部不需要你装任何东西——可以现在就在浏览器里试" — 我紧绷的"安装会不会弄坏电脑"的恐惧被瞬间松绑。

→ 我跳过 step 1(决策树看着像考试),滚到 ch.01。看到 6 张卡(▸⌘◆◳◉⌧)第一反应:**头大,这都是啥**。但!上面一行兜底横幅:"第一次? 直接选'网页版'(右上第 5 张卡)——0 安装、不需要装任何东西、浏览器登录即用"。

→ 我直奔 ◉ 网页版 — 卡片展开:"打开 claude.ai/code → 登录,任意 repo 直接干活"。**这是我作为小琳第一次"成功"的瞬间** — 我知道我要做什么了,不用先 brew/npm/curl。

→ 假终端我试了 `/help`,看到 9 个斜杠命令的中文解释。试 `/init`,出"扫描仓库 → 1421 个文件 → 主栈 TypeScript / Vite / React → ✓ 已生成 CLAUDE.md(38 行,2.1 KB)"。试 `/cost` 出 token 花销中文表格 ($0.199 合计)。**这一轮我觉得"啊,AI 在我电脑里干活就长这样" — 真实直观,不抽象**。

→ 点 ch.01 末尾"○ 标记已读" → 变成"✓ 已读 · click again to undo"。**第一次有"我学完一章了"的成就感**。

**没有想跑路的瞬间**。但有 1 个困惑(看 Bug 清单 B-小琳-2):往下读到 ch.02,我想再点一次"标记已读"以为 progress 会涨 — 但 ch.02 没有这个按钮。我以为是 UI bug。

## Top 3 优化建议

1. **8 章末尾补齐 mark-read 按钮**(issue #002):仅 ch.01 有,小白一旦体验过这个动作就会期待每章都有。机制就绪只剩 markup,工作量约 8 处 1-line Edit,但对"我在前进"的心理体验影响巨大。

2. **footer 3 个 `$ man` 死链改成真正的官方 docs 链接**(issue #015):点了发现是 `href="#"` 不动,小白会怀疑"这站是不是没做完?"。换成 docs.claude.com / developers.openai.com/codex 比留空更专业。

3. **ACCENT 按钮加 title/aria-label 显示颜色名**:G/A/M/B 4 个字母完全猜不到含义(可能是 Green/Amber/Magenta/Blue?)。鼠标悬停加 tooltip,或直接显示色块,小白也能用。

## Bug 清单

| # | 复现步骤 | 预期 | 实际 | 严重度 | 建议 fix | 已知 issue # |
|---|---|---|---|---|---|---|
| B-小琳-1 | 滚到 ch.02 末尾找"标记已读"按钮 | 可点击标记已读 | 按钮不存在 | P1 | 8 章 markup 补齐 | #002 ✅ |
| B-小琳-2 | footer 点"$ man claude-code" | 跳官方 man page | href="#" 死链不跳转 | P1 | 改 anthropic docs 链接 | #015 ✅ |
| B-小琳-3 | 切英文(`#lang button[data-lang=en]`) | 全站英文 | hero/footer 英文,但 surf 卡描述/check yourself/reflection/pitfalls 卡片大量中文残留 | P2 | 补 STR 字典 + 给新增段加 data-i18n | #001/#009 ✅ |
| B-小琳-4 | 切英文后点 ch.01 mark-read | "✓ Read · click again to undo" 全英 | "✓ 已读 · click again to undo" 中英混杂 | P1 | 用 STR 表 / lang 三元 | #017 ✅ |
| B-小琳-5 | 点 onboarding step 2(→ ch.02 cli sandbox) | 跳到 ch.02 sandbox 顶部 | href="#ch1",ch.02 实际 id 混用 | P2 | 9 章统一 anchor `#ch01-install/...` | #003 ✅ |
| B-小琳-6 | tweakr 面板看 ACCENT 行 | 看到颜色含义 | 4 个字母 G/A/M/B 无解释 | P2 | 加 title="Green" 等 | (新) |
| B-小琳-7 | 中级层切到 ch.01 | 看到内容像中级深度 | 一大段 curl/brew/winget 命令罗列,密度高,小白会被吓退(但我默认在小白层,不被推) | P3 | Yuki #018 reflection 已记录 | #018 |
| B-小琳-8 | 加载就观察 localStorage | 干净 | 11 个 cc.* key 已被同 origin 其它 tab 写入(测试问题非产品 bug) | — | 无 | (测试 infra) |

## 已知 issues 交叉对照

- **#002** 章末 mark-read 8 章缺:✅ confirmed — `document.querySelectorAll('button.mark-read-btn').length === 1`,只有 install
- **#015** footer 死链:✅ confirmed — 3 个 `<a href="#">` ($ man claude-code / $ man codex / $ git remote -v)
- **#001/#009** i18n 残留:✅ confirmed — EN 模式仍有 83/115 块(72%)是中文,surf-card 描述、check yourself、reflection、pitfalls 卡 全部中文 only
- **#017** mark-read 文案硬编码:✅ confirmed — "✓ 已读 · click again to undo" 中英混
- **#003** 章节 anchor 不统一:✅ confirmed — 实测 chap id 是 `ch-context / ch-flow / ch-cmds / ch06-mcp / ch-cmpr / ch-pick / ch08-cost / ch-pit`,5 个老 anchor + 2 个新 anchor + ch.01/02/03/05 没独立 chap id 节(在外层 section)
- **#012** 6-surface 兜底横幅:✅ **confirmed 已修** — `[data-level-only="beginner"]` 横幅显示"第一次? 直接选'网页版'(右上第 5 张卡)" 完美引导小白
- **#005** onboarding 不指 install:⚠ partial — 3 step 是 pick/cli/CLAUDE.md,跳过 install。但 onboarding 顶部一行"全部不需要你装任何东西" 隐式对冲了。**真小白不会卡住**(因为 step 2 假终端就够她玩),但 step 1 决策树对小白还是太重 → P3 OK
- **#024** ACCENT a11y / aria-pressed:⚠ confirmed — accent 按钮无 aria-pressed,且 G/A/M/B 也没 title 显示颜色名
- **#013** Cursor migration:⊝ 我作为小白用不到,未验
- **#014** iPad 触摸拖动:⊝ 桌面浏览器测,未验
- **#016/#020/#022** Marcus killer:⊝ 不在我视角

## console 错误抓取

只有 a11y issues(form field 缺 label / id),**0 个 JS error 或 warn**:

```
[issue] No label associated with a form field (count: 6)
[issue] A form field element should have an id or name attribute (count: 4)
```

→ 不影响功能,但 a11y 审计会扣分(林姐视角应该会标)。

## 5-min 路径打分(killer feature)

- ☑ 5 分钟内第一次成功 — ✅ 真的 5 分钟内,看到假终端 /help 输出就算"成功一次"
- ☑ 每步知道下一步 — ✅ onboarding 3 step + 6-surface 卡 + 5 分钟成功路径 4 步,链路清晰
- ☑ 没被术语吓到 — ✅(在小白层)中文友好,CLI 术语都有"假终端可试"的安全网
- ☑ 兜底有用 — ✅ "第一次直接选网页版" 是这一轮我最爱的一句

**4/4 打钩**。这一轮小琳路径主线已经是产品级别,差的是 8 章 mark-read 闭环 + footer 死链 + i18n 完整 — 都是 polish 不是阻断。

## 一句话总结

**已经能推荐给同事了**。让我给小琳排一个改进顺序:先补 8 章 mark-read(P1,工作量小但心理体验杠杆大),再清 footer 死链(P1,看着不专业),最后补 i18n(P2,中文用户优先,英文 v1.1 也行)。
