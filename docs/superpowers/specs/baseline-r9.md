# 入口/出口 Baseline 表 (R9)

> **Disclaimer**: R8 文档写"a11y 97 / CLS 0",R9 实测 desktop a11y 92 + CLS 0.809。**verifier-final 用 R9 实测起点判过/不过**,不再信 R8 文档。
> **客观子维**(L3.17 a11y/perf):lighthouse@12 CLI + axe-core CLI 跑分。
> **主观子维**(L1.x / L2.x / L3.12-16):static audit 复跑 + single-persona e2e(claude-in-chrome 1 instance × 3 persona × 30min)。

| 指标 | R9 实测起点 | 出口目标 | 验证手段 |
|---|---|---|---|
| desktop a11y | 92 | ≥ 95 | lighthouse@12 + axe-core |
| desktop CLS | **0.809** | **< 0.1** | lighthouse@12 |
| mobile a11y | 97 | ≥ 95 | lighthouse@12 + axe-core |
| mobile perf | 38 | ≥ 50(回 R8 45 + buffer)| lighthouse@12 |
| mobile CLS | 0 | 0 | lighthouse@12 |
| SEO | 100 | 100 | lighthouse@12 |
| BP | 96 | ≥ 95 | lighthouse@12 |
| EN-mode i18n 残留 | ~70-80% | < 5% | static grep + single-persona e2e |
| L1.6 检索反思 (护城河) | 3.5 | **路线 A 4.5 / 路线 B 4.0** | static audit 复跑 |
| L1.4 Bloom Evaluate (新单独) | — | **路线 A 4.0 / 路线 B 3.5(占位)** | static audit |
| L1.4 Bloom Create (capstone) | 4.0 | **路线 A 4.5 / 路线 B 4.0** | static audit + e2e |
| L2.7 时效 | 3.5 | ≥ 4.5 | static audit + WebFetch 复核 |
| L2.11 跨链接 | 2.5 | ≥ 4.0 | static grep |
| L3.16 多语言 | 2.0 | ≥ 4.0 | static grep + lang=en e2e |

## 客观/主观验证手段分流

- **客观**(可 CI 化):lighthouse@12 CLI + axe-core CLI + pa11y + static grep
- **主观**(需 persona e2e):claude-in-chrome single-persona 串行 × 3 persona(beginner / intermediate / advanced)

参见 `verifier-protocol.md` 工具栈细则。
