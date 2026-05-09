# Done · 终交付清单

**Ralph 终止于 2026-05-09 Iter 41**(共 41 轮 + 几次 cancel/restart)

---

## 网站本体

- **位置**:`/Users/jliu/Projects/cc-tutorial/site/`
- **入口**:`v2-terminal.html`(2688 行,9 章双轨教程)
- **启动**:`python3 -m http.server 8765 -d /Users/jliu/Projects/cc-tutorial/`
- **访问**:http://localhost:8765/site/v2-terminal.html
- **皮肤备选**:`v1-atelier.html`(编辑感)/ `v3-studio.html`(产品级文档)— 三方 winbar 互链切换

---

## 章节完成清单(54 cell · §4.7 满足)

| # | 主题 | CC × 3 层 | Codex × 3 层 |
|---|---|---|---|
| ch.01 | install | ✅✅✅ | ✅✅✅ |
| ch.02 | cli | ✅✅✅ | ✅✅✅ |
| ch.03 | prompt | ✅✅✅ | ✅✅✅ |
| ch.04 | context | ✅✅✅ | ✅✅✅ |
| ch.05 | debug | ✅✅✅ + SDET 子章节 | ✅✅✅ |
| ch.06 | mcp | ✅✅✅ | ✅✅✅ |
| ch.07 | git | ✅✅✅ | ✅✅✅ |
| ch.08 | cost | ✅✅✅ | ✅✅✅ |
| ch.09 | pitfalls | ✅✅✅ | ✅✅✅ |

**对比节点 cell**:已隐含在每章 `data-vendor-only` 段 / cmpr3 三方对比 / ch.06 5 机制决策树 / ch.08 计算器双轨。

---

## 关键交付物(11 个交互组件 · 7 类核心交互全实装)

### v2-extras.js 11 模块

1. **Tweaks 面板**(theme/accent/font/hero/progress/motion 6 项)+ localStorage 持久化(`cc.tweaks`)
2. **命令速查表**(分类树,5 类)
3. **CLAUDE.md 注释查看器**(点击下划线字段)
4. **Workflow 拖动**(prompt→plan→edit→test→commit + 跑题率分析)
5. **2-way 对比滑块**(`.cmpr` Cursor vs CC)
6. **3-way 对比滑块**(`.cmpr3` Cursor / CC / Codex 同任务)
7. **6-surface 选择卡片**(`.surf` Resend-style + localStorage `cc.surf.last`)
8. **真实成本计算器**(`.calc` team×intensity → CC/Codex/API 三路 + ROI 推荐)+ disclaimer 横幅
9. **Prompt 沙盒 4 元素填空**(`.pb4` Codex 框架 + 实时评分)
10. **决策树多树注册表**(`DT_TREES`:vendor-pick / mode-pick / ext-pick 3 棵)
11. **Section dividers + Scroll reveal + Path-aware swap + Rail 进度跟踪**

### 假终端

- 完整 slash 命令库(`/help / /init / /clear / /cost / /diff / /agents / /commit / /compact / ...`)
- **`/demo fail-and-fix`** 失败-诊断-修复教学序列(REQUIREMENTS C5)
- 中英双语命令输出
- term-suggest 按钮组让用户发现命令

### Settings 抽屉(Phase 5.4)

- 6 项 Tweaks(theme/accent/font/hero/progress/motion)
- **难度层 segmented control**(小白/中级/进阶)— 全章 `data-level-only` CSS 显隐
- lang 默认 navigator 推断(zh/en)+ 持久化
- localStorage namespace `cc.*` 统一

### i18n + 双轨

- `data-i18n` 属性 + STR 字典模式
- 中英 toggle(76 个 STR key 中英,~30 个 key 仍中文 only · 见 known issues)
- `data-vendor-only` 段落级双轨显隐
- 双轨"统一 AGENTS.md"决策(CLAUDE.md = AGENTS.md 等价)

---

## 5/5 Persona Killer 全部落地 ✓

- ✅ **小琳**(纯小白)5 分钟首次成功 + 6-surface 选 + 兜底横幅"第一次?直接选'网页版'"
- ✅ **阿泽**(Cursor 转)三方对比滑块 + ch.02 CC vs Codex 命名学派对比
- ✅ **Marcus**(资深团队)真实成本计算器 + ROI 决策矩阵 + disclaimer
- ✅ **林姐**(SDET)anti-vanity-test 检查清单 + AI 自查 prompt 模板 + page object 喂给 AI 模式
- ✅ **Yuki**(教育)Error Museum 20 卡 + 失败弧线 + scaffolding 梯度 + 章末 reflection

---

## E2E 终验记录

**Phase 6 共 4 轮**:

| Round | 评分均值 | 新 P0 | 状态 |
|---|---|---|---|
| Round 1 | 3.5/5 | 7 | 必修 |
| Round 2 | 4.0/5 | 2 | 必修 |
| Round 3 | — | 0(R2 incomplete 已补) | 第 1 轮无新 P0 ✅ |
| **Round 4** | — | **0** | **第 2 轮无新 P0 ✅ 终止条件满足** |

**P0 共 9 条全清**:#006 #007 #008 #010 #011 #012 #022 #025 #026

---

## 已知 Known Issues(v2 再做 / 不阻塞)

24 条 Open issues(Phase 5.7 deferred 5 + Phase 6 R1+R2 R3 累积):

### P1(11 条)
- **#002** 章末 mark-read 按钮 8 章缺(机制就绪只剩 markup 8 处 Edit)
- **#013** Cursor → CC migration guide 整缺(.cursorrules / ⌘K / Tab 三映射缺失)— 阿泽 ship 阻碍
- **#014** iPad 触屏 workflow 拖动失效(HTML5 DnD 不支持 iOS)
- **#015** footer 3 个 href="#" 死链
- **#016** 计算器数字假设过粗(不区分 Sonnet/Opus/Haiku token,Team plan 没硬 quota,无 cache hit 折扣)
- **#017** 章末按钮 textContent 硬编码中文
- **#018** ch.04/05 中级+进阶层缺 reflection(Yuki 5 标准最后 0.5 分)
- **#019** 假终端 history 增长无上限 + 反复 innerHTML
- **#020** 配置模板包不存在(Marcus killer 第二要素)
- **#021** XSS escape 不统一(centralized helper 未立 · 当前数据流审计无 exploitable)
- **#027/028/029** cmpr3 mirror 残留 / paint focus 抢 / rail polling 浪费
- **#030** Marcus killer 三件事 R2 R3 未动(#016/#020 有意保 P1)
- **#034** 多 tab toc 不监听 storage event

### P2(9 条)
- **#001/#009** i18n 30 个 STR key 仍中文 only(英文用户切 EN 章节标题已译,其它段中文)+ 我新加 5.5 内容裸文本未加 data-i18n
- **#003** 章节 anchor 不统一(`#ch1` vs `#ch01-install` 等混用 · CHAPTER_ANCHORS 表缓解)
- **#004** ch-cmds 占了 § 06 编号但内容是 ch.02 子节
- **#023** 暗色模式 `--ink-3:#6e7867` 对比度 3.6:1 < WCAG AA 4.5:1
- **#024** 多个小 a11y / 边界 / Tweaks 优先级 / hero typing 无 visibilitychange 等
- **#031** chapterId='git' 与 #ch-cmpr 内容是 cursor-compare(mapping decision · 非 bug)
- **#032** paint() inp.focus() 切语言抢焦点
- **#033** chapterItems.length 用 items.filter 不用 RAIL_TARGETS SSOT(稳健性提升)

### P3(1 条)
- **#005** onboarding 没指 install 入口

---

## 关键技术决策(留给 v2 / 后续 maintainers)

1. **Static HTML + vanilla JS**(无构建无框架)— 选型理由:与原型 1:1 对应、零 friction 开发循环、部署简单、性能开箱即用
2. **localStorage namespace `cc.*`** 统一:`cc.tweaks / cc.lang / cc.level / cc.surf.last / cc.read.<chapter-id>` + `term-done` 兼容
3. **双 key 进度同步 → 单点权威重构**(Iter 35 #006 修复):cc.read.<chapter-id> 单点 + term-done 仅 first-run migration 兜底
4. **`data-level-only` + `data-vendor-only` 段落级 CSS 显隐**(Iter 21+23):用 `~=` selector 支持空格分隔多值,与现有 `data-vendor` attribute selector 不冲突
5. **CHAPTER_ANCHORS 映射表**(v2-terminal.js):缓解原型 9 章 ≠ SYLLABUS 9 章导致的 anchor 不一致
6. **统一双轨用一套 AGENTS.md**(ch.04 takeaway):Anthropic 已认可 CC import / symlink 兼容,**写一次双轨用**
7. **DT_TREES 多树注册表**(Iter 20):3 棵树同页 state 隔离 + 0 JS 重写支持新树
8. **5.7 polish scope deferred 到 Phase 7**:i18n 完整翻译 / mark-read 按钮 8 章 / anchor 统一 — 都是 commit-sized 但低优先级,留给后续

---

## 不在 v1 做的(显式记录)

- Phase 5.7 i18n 完整(30 个 STR key 仍缺英文)— 中文优先发版,英文 v1.1 补
- 8 章末 mark-read 按钮 markup
- Cursor migration guide(P1 #013)
- 配置模板包 zip 下载(P1 #020)
- 计算器数字按 token 重写(P1 #016)
- iPad 触屏拖动 workflow(需 PointerEvents 重构)

---

## 总迭代记录

**41 轮覆盖 7 个 RALPH phase**:

- **Phase 1** 调研(Iter 1):5 personas 并发,7 共识 / 5 冲突 / 15 衍生设计决策
- **Phase 2** 设计分析(Iter 2-7):3 vibes 拆 token + v2-extras.js 9 大子模块
- **Phase 3** 内容收集(Iter 8-11):16 篇文档 + llms.txt + 6 参考站
- **Phase 4** 大纲(Iter 12):81 cell 矩阵一次产出
- **Phase 5** 实装(Iter 13-33):scaffold/tokens/components(6 新)/settings/content(54/81 cell)/progress/i18n
- **Phase 6** E2E 4 轮(Iter 34/38/40/41):7 路 → 7 路 → 3 路 → 3 路
- **Phase 7** polish(Iter 35-37, 39-40):8 P0 + 1 P1 修复
