# Quality Gate Protocol (R9 Phase E)

## 每 P0 sub-task 完成后(fixer 自检)
- grep 自检(对应 sub-task 的关键改动)
- axe-core CLI desktop:critical = 0
- lang=en smoke test:console.warn < 5

## 每 Group 完成后(team-lead spawn 1 verifier)
- lighthouse@12 mobile + desktop:a11y ≥ 95 / CLS desktop < 0.1
- 17 子维抽样 5 项 ≥ 入口

## verifier-final(全部完成后)
- 17 子维矩阵全 ≥ 入口
- 5 大护城河项 ≥ 入口
- 三难度档 e2e 复测 ≥ 入口
- ../../r9-tutorial-quality/ROUND_9_DELIVERY.md 写完
