# Verifier-final Tool Stack Protocol (R9+)

## 客观子维(L3.17 a11y / perf / SEO / BP)
强制工具:
- `npx lighthouse@12 --headless --preset=desktop http://localhost:8765/site/v2-terminal.html`
- `npx lighthouse@12 --headless --preset=mobile http://localhost:8765/site/v2-terminal.html`
- `npx axe-core http://localhost:8765/site/v2-terminal.html`
- `npx pa11y http://localhost:8765/site/v2-terminal.html`

## 主观子维(L1.x / L2.x / L3.12-16)
strategy: claude-in-chrome single-persona 串行,1 instance × 3 persona × 30min = 1.5h
- beginner persona 测 5-min first-success path
- intermediate persona 测 30-min 团队接入
- advanced persona 测 60-min SDET 简化版

## 禁用
- ❌ chrome-devtools-mcp 并发(R8/R9 两次实证 page-closed)
- ❌ 4+ persona 并发(memory feedback_browser_tools.md)

## 实证依据
- audit-ux.md:177(chrome-devtools-mcp 失败)
- persona-advanced.md:4(lighthouse@12 CLI fallback 工作)
- memory feedback_browser_tools.md

---

## 附录 A · esc() audit 结果(交 fixer-B-rest)

R9 Phase E 已把 `site/v2-terminal.js:380` esc() 从 `&,<` 扩到 `&,<,>,",'` 五字符。

**innerHTML 路径 audit**(grep `\.innerHTML\s*=`):非 `lineHtml` 路径走 `innerHTML` 但未必走 esc(),已识别 risk 列表:

| 文件 | 行 | 备注 |
|---|---|---|
| `site/v2-terminal.js` | 120 | `el.innerHTML = STR[k][lang]`(i18n,内容受控) |
| `site/v2-terminal.js` | 192 / 270 / 323 / 326 | template literal 拼 chapter / search,**未过 esc()** |
| `site/v2-terminal.js` | 425 / 430 | tail / term 全量重绘,经 lineHtml 走 esc |
| `site/v2-extras.js` | 163 / 226 / 265 / 435 / 460-470 / 602-628 / 710-723 / 938 / 1016 / 1108 / 1182 / 1226 | 多处 template literal 拼 demo content |
| `site/v1-atelier.js` | 60 / 87 / 123 / 154 / 157 / 223 | 同上 |
| `site/v3-studio.js` | 49 / 72 / 127 / 155 / 158 / 194 | 同上 |

**fixer-B-rest 决策点**:这些 innerHTML 入参当前都是 **作者写入的静态字符串**(STR / TUTORIAL_DATA / TERM_COMMANDS),无 user input 直拼,所以**当前** XSS surface 为 0。但若未来加 user input 路径(评论 / form / share link),需所有 user-side 数据先过 esc()。

短期建议:不动现有 template literal,只在 `site/v2-terminal.js:323/326` 的 `${query}` 类未来字段上加 esc 包裹(目前是写死的 i18n 字符串,无 risk)。

