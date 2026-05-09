# Issues · 待修问题清单

> Phase 6 / Phase 7 的输入。Ralph 每次进入 fix 模式时挑 1 个最高优先级的修。

## Open

### #001 · [P2] · i18n 英文 STR 缺漏(5.5 内容填充期累积)
**来源**:Phase 5.7 polish 收尾时识别(Iter 33)
**状态**:Phase 5.5 9 章追加内容(ch.01/03/04/05/06/07/08/09 各章 3 难度层 × 双轨)全部用裸中文,**未加 `data-i18n` 属性 + 未补 STR table 英文 key**。原型的 ch1-* / ch2-* / pf1-* 等老 i18n 字段保留中英,**但新加内容仅 zh**。
**修复思路**:
- 给所有新 segment 加 `data-i18n="ch01-b-cc-install"` 类似 hierarchical key
- v2-terminal.js 的 `STR` 字典补每 key 的 `{zh, en}`
- 阿泽 / Marcus persona(英文偏好)Phase 6 验收时英文模式会很碎,这是 P2 体验问题不是 blocker
**优先级**:P2(实质内容已可读 zh 用户优先;英文用户在双语 toggle 时会卡住,但内容仍可见中文)

### #002 · [P1] · 章末 mark-read 按钮只装了 ch.01,其它 8 章缺
**来源**:Iter 32 实装机制时只在 ch.01 加了一个验证
**状态**:`.mark-read-btn` CSS + 全局 click 委托 + setDone() 函数都已就绪。**剩纯 markup**:每章 chap-body 末尾加 `<button class="mark-read-btn" data-mark-read="<chId>">○ 标记已读</button>` 一行,id 用 data.js chapter id(`cli` / `prompt` / `context` / `debug` / `mcp` / `git` / `cost` / `pitfalls`)。
**修复思路**:8 处 Edit(每章末 chap-body close 之前)。每处定位需要看具体 chapter 末尾结构(各章不同)
**优先级**:P1(mark-read 是核心 UX,但 8 章缺也不阻塞主路径)

### #003 · [P2] · 章节 anchor 不统一(原型 + 我新加混用)
**来源**:5.5 期间 SYLLABUS 9 章 ≠ 原型 9 章导致
**现状**:
- 原型用 `#ch1`(实际是 ch.02)/ `#ch-context`(ch.04)/ `#ch-flow`(ch.05)/ `#ch-cmds`(commands 速查实际是 ch.02 子节)/ `#ch-cmpr`(ch.07 cursor 对比 → 我用作 ch.07 git workflow)/ `#ch-pick`(ch.08 → 实际是决策树 in 决策章)/ `#ch-pit`(ch.09)
- 我新加 `#ch01-install` `#ch03-prompt` `#ch06-mcp` `#ch08-cost` 4 个清晰 anchor
- 不一致让 onboarding 跳转 + data.js TOC click 跳转出现错位
**修复思路**:
- data.js 的 9 章 id(install / cli / prompt / context / debug / mcp / git / cost / pitfalls)对应 anchor 改成 `#ch01-install` / `#ch02-cli` / ... 9 个全统一
- onboarding 3 个 step href 用新 anchor
- TOC click 跳转用 anchor 而非滚动到顶部
**优先级**:P2(目前 anchor 都能跳到大致位置,小琳验收时可能不会注意到)

### #004 · [P2] · ch-cmds(原型命令速查)实际是 ch.02 子节,但占了 § 06 编号
**来源**:Iter 28 决定 5.5 不动残留留 polish 处理
**现状**:`<section class="chap" id="ch-cmds">` 标"06 / commands",但内容是 cli 命令速查(SYLLABUS ch.02 子节)。我已新建 #ch06-mcp 给真正的 ch.06,所以现在两个 § 06 在视觉上冲突
**修复思路**:把 ch-cmds 的 chap-num "06" 改 "02b" 或 "速查表"(无章节号)
**优先级**:P2

### #005 · [P3] · onboarding 3 step 没有"先安装"入口指向 ch.01
**来源**:Iter 33 检视
**现状**:onboarding 3 个 step 是 `pick → cli sandbox → CLAUDE.md`,跳过了 ch.01 install。我加的 #ch01-install + 6-surface 卡片没有 hero 区域链接进来
**修复思路**:hero 加一个"首次安装?↳ ch.01"链接,或在 onboarding 加第 0 步
**优先级**:P3(用户可以从 TOC 找到)

### Phase 6 Round 1 新增(Iter 34 · 2026-05-09)

#### P0(必修,阻断主路径或安全/数据)

### #006 · [P0] · readDoneAll 双 key 同步反转 ✅ DONE Iter 35
**修复**:`v2-terminal.js` readDoneAll 改成 cc.read.<id> 单点权威,term-done 仅 first-run migration 兜底。

### #007 · [P0] · 多决策树 ID 冲突 ✅ DONE Iter 35
**修复**:`v2-terminal.html` ch.08 vendor-pick 删除 3 个 id 改 class.reason / class.pick(initDt 已 class-only)。

### #008 · [P0] · cmpr3 双手柄交叉 / clamp 卡死 ✅ DONE Iter 35
**修复**:`v2-extras.js` cmpr3 apply() 改 if/else 分流——拖谁谁优先,对方让步;允许另一边到 0-100%。

### #009 · [P1] · i18n STR 缺 30 个 key(降级)· Iter 37 部分修复
**来源**:林姐
**部分修复 Iter 37**:补 5 个最显眼的章节 h2 标题(`ch4-h` / `ch5-h` / `ch6-h` / `ch7-h` / `ch8-h`)中英双语。HTML 引用 106 个 data-i18n key,STR 现 76 个(含本轮新增)。剩 ~30 个 key(章节 tag / lead / p / dt-q1/q2 / m1t-m4t / winbar-ttl 等)仍缺,EN 模式时这些段保持中文。
**降 P0 → P1 理由**:中文是首要语言(主要受众),英文用户切 EN 后章节标题已译,但其它段保留中文不算阻断主路径。完整翻译留 Phase 7 polish 单独 1-2 轮处理(可考虑 spawn 翻译 agent)。
**剩余修复**:补 ~30 个 STR key 中英文 + 我新加的 9 章 5.5 内容 data-i18n attribute(目前裸文本)

### #010 · [P0] · 假终端切语言清空 history ✅ DONE Iter 36
**修复**:`v2-terminal.js` 切语言 click handler 改 `termInit()` 为 `paint()` — 旧 history 行原文保留,新命令用新 lang。

### #011 · [P0] · 搜索点击硬编码跳 #ch1 ✅ DONE Iter 36
**修复**:加 CHAPTER_ANCHORS 映射表(9 章 chapter id → DOM anchor),click 用 `el.dataset.id` 查表 + querySelector 跳转。

### #012 · [P0] · 小琳 5 分钟成功路径"选哪个 surface"无兜底 ✅ DONE Iter 36
**修复**:6-surface grid 之前加 `data-level-only="beginner"` 提示横幅:"第一次?直接选'网页版'(右上第 5 张卡)——0 安装,浏览器登录即用"。中级/进阶层不显示,小白不会被推开。

#### P1(体验严重受损但不阻断)

### #013 · [P1] · Cursor → CC migration guide 整个缺
**来源**:P2 阿泽 killer 缺位
**现状**:章节讲 CC 完整,Cursor 替代路径(`.cursorrules` 字段映射 / ⌘K inline edit 无对应 / Tab autocomplete 无对应 / Composer 多文件 → CC 默认)整个缺
**修复**:在 ch.07 之后加独立小节"Cursor → CC 迁移路径",4 项映射表

### #014 · [P1] · iPad 触屏 workflow 拖动失效
**来源**:林姐
**现状**:`v2-extras.js:255-278` initWf() 只用 HTML5 DnD(dragstart/dragover/dragend),iOS Safari 在 div[draggable=true] 上不触发
**修复**:加 touchstart/touchmove/touchend handler 走 pointer 模式,或换 SortableJS 等库(增重)

### #015 · [P1] · footer 3 个 href="#" 死链
**来源**:林姐
**现状**:`v2-terminal.html:2685-2687` 3 个 `<a href="#">$ man claude-code</a>` 占位
**修复**:改成外链 anthropic / openai docs 或 #ref 区块

### #016 · [P1] · 计算器数字假设过粗
**来源**:Marcus
**现状**:`v2-extras.js:430-498` msgPerSeat={light:12, medium:45, heavy:200} 凭感觉拍;不区分 Sonnet/Opus/Haiku;apiOverage 当常数;Team plan 没"硬 quota";没 cache hit 折扣
**修复**:UI 上加"估算 · 非官方"免责;计算器内部按 input/output token 比例 + 模型选择重写;或保留 MVP 但顶部加 disclaimer 横幅

### #017 · [P1] · 章末"标记已读"按钮 textContent 硬编码中文
**来源**:林姐
**现状**:`v2-terminal.js:234` `btn.textContent = next ? '✓ 已读 · click again to undo' : '○ 标记已读'`,EN 模式点击后变中文
**修复**:用 STR 表 key 或检测 lang 写双语 ternary

### #018 · [P1] · ch.04/05 中级+进阶缺 reflection(Yuki)
**来源**:Yuki(killer 改进项)
**现状**:reflection 只在小白层有,中级/进阶认知负荷峰值反而最缺停顿
**修复**:每章 3 难度层各加 check yourself 块。最佳:中级"用一句话复述刚学的"+ 进阶"挑 1 个团队明天能用的"

### #019 · [P1] · 假终端 history 增长无上限 + 反复 innerHTML
**来源**:林姐
**现状**:`v2-terminal.js:293-319` paint() 每次 join 后 innerHTML 整体覆盖,粘贴超长字符串 / 50+ 命令后 DOM 重建变卡;且每次 paint 后 inp.focus() 在 iOS 上强弹软键盘
**修复**:加 history 上限(100 行)+ append 而非 innerHTML 覆盖 + iOS 检测后不 focus

### #020 · [P1] · 配置模板包不存在(Marcus killer 第二要素)
**来源**:Marcus
**现状**:讲了所有概念但不给可下载 zip(settings.json + hooks/ + .mcp.json + CLAUDE.md template)
**修复**:在 ch.06 进阶层加"团队 baseline 配置包"下载链接(可指向 GitHub gist 或 raw zip)

### #021 · [P1] · XSS · WF_TRACES/NOTES via innerHTML 未 escape
**来源**:code-reviewer
**现状**:`v2-extras.js:250, 212, 380` 拼接 dataset 字段进 innerHTML,SURFACES.install 已 escape 但其它没。Trace key 来自用户 drag 顺序,key 拼接有路径
**修复**:统一用 v2-terminal.js:292 已存的 esc() helper

### #022 · [P1] · COST_PLANS 数字硬编码无 disclaimer
**来源**:code-reviewer + Marcus
**现状**:`v2-extras.js:402-414` 估算数字直接给用户看,无免责文字
**修复**:#calc 顶部固定 banner "估算数字 · 真实部署前去官方 pricing 页校准"

#### P2(小瑕疵)

### #023 · [P2] · 暗色模式 --ink-3 对比度 3.6:1 < WCAG AA 4.5:1
**来源**:林姐
**现状**:`v2-terminal.html:18` `--ink-3:#6e7867` 在 `--bg:#0e100e` 对比度 3.6,正文小字(11.5-13px)低于 4.5 阈值
**修复**:--ink-3 提亮到 #8a9381 左右(达 4.5+)

### #024 · [P2] · 计算器 team=1 文案 三元 bug + a11y dt-opt 无 aria-pressed + cmpr3 触摸无 preventDefault + Tweaks 持久化优先级反转 + i18n 启动空字符串 fallback 断 + hero live-typing 无 visibilitychange + 多 tab storage 不监听 + onboarding 没指 install
**来源**:林姐 + QA + reviewer 多人多条
**现状**:见 ./E2E_FEEDBACK.md
**修复**:批量小 fix 一轮处理

---

### Phase 6 Round 2 浮出(Iter 38 · 2026-05-09)

#### P0(违反"连续 2 轮无新 P0"条件 — 必修)

### #025 · [P0] · rail 进度永不增长 ✅ DONE Iter 39
**修复**:RAIL_TARGETS 加 `chapterId` 字段(原型 anchor → data.js chapter.id 的反向 map);items 保留 chapterId;syncRead 用 `it.chapterId` 读 `cc.read.<chapter-id>`,与 setDone 写入命名空间统一。`<rail-tot>` 改 chapterItems.length(过滤无 chapterId 的 quick-start/paths/table/cmds/pick)。

### #026 · [P0] · 事实错误:GPT 假版本号 + /compact 矛盾 ✅ DONE Iter 40
**修复**:
- Iter 39 全文 replace 4 处 + /compact 数字统一(grep `GPT-5\.[345]` 大小写敏感漏小写)
- **Iter 40 补修 line 2298 `gpt-5.4` → `gpt-5`**(R3 3 路一致指出残留)
- 最终验证:`grep -ci 'gpt-5\.[345]' = 0` + `grep -c '~140k' = 0`,3 路 R3 验收全 ✅

### #022 · [P1→fixed] · 计算器加 disclaimer ✅ DONE Iter 39(顺手)
**修复**:`<calc>` 顶部加 amber 横幅"⚠ 估算粗粒度 · 真实部署前去 docs.claude.com / developers.openai.com/codex/pricing 校准本月数字"。1 行 markup,法律风险消解。

#### P1(R2 新 + 状态升级)

### #027 · [P1] · cmpr3 mirror 残留(单端到顶卡 4/96%)
**来源**:QA(R2 partial 验收 #008)
**现状**:`v2-extras.js:602-603` cmpr3 apply() 最终 clamp 仍 `pct1≤96 / pct2≥4` → 拖 h1 到 100% 视觉停 96%、拖 h2 到 0% 停 4%
**修复**:把 final clamp 改 `pct1=Math.max(0, Math.min(100, pct1)); pct2=Math.max(0, Math.min(100, pct2));`(完全允许 0-100)

### #028 · [P1] · paint() inp.focus() 切语言强抢焦点
**来源**:reviewer + QA
**现状**:`v2-terminal.js paint()` 内 `inp.focus()` 在切语言时强把焦点抢回终端,iOS 上还会强弹软键盘
**修复**:`paint(keepFocus = true)` 参数,lang switch 传 false

### #029 · [P1] · rail setInterval 永久轮询(已知 #无,从林姐 R2 提)
**修复**:移除 1.2s polling,信任 cc:read-changed event + storage event

### #030 · [P0/P1?] · Marcus killer 三件事 R2 全未动
**来源**:Marcus(R2 原地踏步 3/5)
**现状**:#016 计算器数字粗 / #020 配置模板包 / #022 disclaimer Round 2 全未动(有意 — 这 3 项是 P1)。Marcus 坚持"Round 3 不动这些不要再来"
**决议**:本轮决定 — **保留 P1**(计算器和模板包是改进项不是阻断项;但 disclaimer 因法律风险升 P0?暂保 P1)
**实际行动**:**写一个 8 字 disclaimer 横幅**(`<calc> 顶部 "估算粗粒度,以官方账单为准"`)就能解 #022,1 行 markup 不算 commit-sized。下轮顺便加。

## Done

<!-- 修完归档,带提交参考 -->

## 优先级定义

- **P0**:阻断主路径(无法学完一章)、安全问题、数据丢失
- **P1**:体验严重受损但不阻断
- **P2**:小瑕疵、文案、边缘场景
- **P3**:nice-to-have / 视情况
